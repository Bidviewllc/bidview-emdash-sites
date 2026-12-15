import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import worker, { DELIVERY_STATUS, canonicalRedirect } from '../src/worker.mjs';
import { createLocalWorkerEnv } from '../scripts/dev-server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_JS_PATH = path.resolve(__dirname, '../src/scripts/site.js');

function makePostRequest(
  payload,
  { origin = 'https://preview.taxattorneymarketing.workers.dev', ip = '203.0.113.10' } = {}
) {
  return new Request(`${origin}/api/contact`, {
    method: 'POST',
    headers: {
      Origin: origin,
      'Content-Type': 'application/json',
      'CF-Connecting-IP': ip,
    },
    body: JSON.stringify(payload),
  });
}

function buildSamplePayload(submissionId, overrides = {}) {
  return {
    submissionId,
    contactName: 'Jordan Ellis, Managing Partner',
    workEmail: 'jellis@ellistaxlaw.example',
    firmName: 'Ellis & Vance Tax Law PLLC',
    firmWebsite: 'ellistaxlaw.example',
    matterTypes: ['IRS Payroll Tax & Trust Fund Defense (§ 6672)'],
    bottleneck: 'low_quality_leads',
    problemNote: 'Two-partner tax controversy firm in Illinois looking to grow payroll defense consultations.',
    fax_number: '',
    landingPage: '/video-content/',
    submittedFromPage: '/contact/',
    utmSource: 'youtube',
    utmMedium: 'video',
    utmCampaign: 'q1_controversy',
    contentId: 'VID-6672-A',
    ...overrides,
  };
}

// Minimal DOM harness to execute public/assets/site.js against Worker responses in-process.
async function mountContactFormHarness(fetchImpl, initialSubmissionId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee') {
  const siteJsSource = await fs.readFile(SITE_JS_PATH, 'utf8');

  let submitHandler = null;
  let resetCalls = 0;

  const statusEl = { hidden: true, className: '', textContent: '' };
  const submitBtn = { disabled: false, textContent: 'Submit Firm Inquiry' };
  const submissionIdInput = { value: initialSubmissionId };

  const fields = {
    submissionId: submissionIdInput,
    contactName: { value: 'Jordan Ellis, Managing Partner' },
    workEmail: { value: 'jellis@ellistaxlaw.example' },
    firmName: { value: 'Ellis & Vance Tax Law PLLC' },
    firmWebsite: { value: 'https://ellistaxlaw.example' },
    bottleneck: { value: 'referral_bound' },
    problemNote: { value: 'Looking to grow IRS payroll defense and state audit consultations.' },
    fax_number: { value: '' },
    landingPage: { value: '/video-content/' },
    utmSource: { value: 'linkedin' },
    utmMedium: { value: 'organic' },
    utmCampaign: { value: '' },
    utmTerm: { value: '' },
    utmContent: { value: '' },
    contentId: { value: 'VID-6672-A' },
  };

  const checkedMatter = { value: 'IRS Payroll Tax & Trust Fund Defense (§ 6672)' };

  const form = {
    querySelector(selector) {
      const id = String(selector).replace(/^#/, '');
      return elementsById[id] || null;
    },
    ...fields,
    querySelectorAll(sel) {
      if (sel === 'input[name="matterTypes"]:checked') return [checkedMatter];
      return [];
    },
    addEventListener(type, fn) {
      if (type === 'submit') submitHandler = fn;
    },
    reset() {
      resetCalls += 1;
      fields.contactName.value = '';
      fields.workEmail.value = '';
      fields.firmName.value = '';
      fields.firmWebsite.value = '';
      fields.bottleneck.value = '';
      fields.problemNote.value = '';
    },
  };

  const elementsById = {
    'firm-contact-form': form,
    'form-status': statusEl,
    'contact-submit-btn': submitBtn,
    ...fields,
  };

  let uuidCounter = 0;
  const sessionStore = new Map([
    [
      'tam_attribution_v1',
      JSON.stringify({ landingPage: '/video-content/', utmSource: 'linkedin', utmMedium: 'organic', contentId: 'VID-6672-A' }),
    ],
  ]);

  const sandboxWindow = {
    location: { pathname: '/contact/', search: '' },
    crypto: {
      randomUUID() {
        uuidCounter += 1;
        return `99999999-0000-4000-8000-${String(uuidCounter).padStart(12, '0')}`;
      },
    },
  };

  const sandbox = {
    window: sandboxWindow,
    sessionStorage: {
      getItem: (k) => sessionStore.get(k) ?? null,
      setItem: (k, v) => sessionStore.set(k, v),
    },
    document: {
      querySelectorAll: (selector) => (selector === 'form.js-firm-inquiry' ? [form] : []),
      querySelector: () => null,
      addEventListener: () => {},
      getElementById: (id) => elementsById[id] || null,
    },
    URLSearchParams,
    fetch: fetchImpl,
  };

  vm.runInNewContext(siteJsSource, sandbox, { filename: 'site.js' });
  assert.equal(typeof submitHandler, 'function', 'Expected site.js to register form submit listener');

  return {
    fields,
    statusEl,
    submitBtn,
    get resetCalls() {
      return resetCalls;
    },
    async submit() {
      await submitHandler({ preventDefault() {} });
    },
  };
}

test('preview hosts emit X-Robots-Tag noindex and Disallow robots.txt; production canonical redirects www', async () => {
  const env = await createLocalWorkerEnv();

  const previewHome = await worker.fetch(new Request('https://taxattorneymarketing.workers.dev/'), env);
  assert.equal(previewHome.status, 200);
  assert.equal(previewHome.headers.get('X-Robots-Tag'), 'noindex, nofollow');

  const previewRobots = await worker.fetch(
    new Request('https://taxattorneymarketing.workers.dev/robots.txt'),
    env
  );
  assert.equal(await previewRobots.text(), 'User-agent: *\nDisallow: /\n');

  const prodEnv = { ...env, ENVIRONMENT: 'production' };
  const wwwRes = await worker.fetch(
    new Request('https://www.taxattorneymarketing.com/video-content/'),
    prodEnv
  );
  assert.equal(wwwRes.status, 301);
  assert.equal(wwwRes.headers.get('Location'), 'https://taxattorneymarketing.com/video-content/');

  const prodHome = await worker.fetch(new Request('https://taxattorneymarketing.com/'), prodEnv);
  assert.equal(prodHome.status, 200);
  assert.equal(prodHome.headers.get('X-Robots-Tag'), null);
});

test('production http requests redirect once to the matching https URL', async () => {
  const env = await createLocalWorkerEnv();
  const prodEnv = { ...env, ENVIRONMENT: 'production' };

  const cases = [
    ['http://taxattorneymarketing.com/', 'https://taxattorneymarketing.com/'],
    ['http://taxattorneymarketing.com/seo', 'https://taxattorneymarketing.com/seo/'],
    ['http://taxattorneymarketing.com/seo/', 'https://taxattorneymarketing.com/seo/'],
    ['http://www.taxattorneymarketing.com/seo', 'https://taxattorneymarketing.com/seo/'],
    ['https://www.taxattorneymarketing.com/seo', 'https://taxattorneymarketing.com/seo/'],
    ['https://www.taxattorneymarketing.com/', 'https://taxattorneymarketing.com/'],
    ['https://taxattorneymarketing.com/seo', 'https://taxattorneymarketing.com/seo/'],
    ['http://taxattorneymarketing.com/seo?utm=1', 'https://taxattorneymarketing.com/seo/?utm=1'],
    ['http://taxattorneymarketing.com/sitemap.xml', 'https://taxattorneymarketing.com/sitemap.xml'],
  ];

  for (const [from, to] of cases) {
    const res = await worker.fetch(new Request(from), prodEnv);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get('Location'), to, from);
    const follow = await worker.fetch(new Request(to), prodEnv);
    assert.equal(follow.status, 200, `follow-up of ${from} must not redirect again`);
    assert.equal(canonicalRedirect(new Request(to), 'taxattorneymarketing.com'), null);
  }

  const hiddenHttp = await worker.fetch(
    new Request('https://taxattorneymarketing.com/', {
      headers: { 'CF-Visitor': '{"scheme":"http"}' },
    }),
    prodEnv
  );
  assert.equal(hiddenHttp.status, 301);
  assert.equal(hiddenHttp.headers.get('Location'), 'https://taxattorneymarketing.com/');

  const previewHttp = await worker.fetch(new Request('http://taxattorneymarketing.workers.dev/'), env);
  assert.equal(previewHttp.status, 200);
  assert.equal(previewHttp.headers.get('Location'), null);

  const localHttp = await worker.fetch(new Request('http://127.0.0.1:4388/'), env);
  assert.equal(localHttp.status, 200);
  assert.equal(localHttp.headers.get('Location'), null);

  const post = await worker.fetch(
    new Request('http://taxattorneymarketing.com/api/contact', { method: 'POST' }),
    prodEnv
  );
  assert.equal(post.status, 308);
  assert.equal(post.headers.get('Location'), 'https://taxattorneymarketing.com/api/contact');
});

test('valid submission persists to SQLite/D1 and retry after success never sends again', async () => {
  const env = await createLocalWorkerEnv();
  const submissionId = '11111111-2222-4333-8444-555555555555';
  const validPayload = buildSamplePayload(submissionId);

  const firstRes = await worker.fetch(makePostRequest(validPayload), env);
  assert.equal(firstRes.status, 200);
  const firstJson = await firstRes.json();
  assert.equal(firstJson.ok, true);
  assert.equal(firstJson.saved, true);
  assert.equal(firstJson.delivered, true);
  assert.equal(firstJson.receiptId, 'tam_11111111');

  const rowsAfterFirst = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsAfterFirst.length, 1);
  assert.equal(rowsAfterFirst[0].lead_stage, 'unique_submission');
  assert.equal(rowsAfterFirst[0].moderation_status, 'clean');
  assert.equal(rowsAfterFirst[0].source_bucket, 'video_content');
  assert.equal(rowsAfterFirst[0].landing_page, '/video-content/');
  assert.equal(rowsAfterFirst[0].content_id, 'VID-6672-A');
  assert.equal(rowsAfterFirst[0].delivery_status, DELIVERY_STATUS.ACCEPTED);
  assert.equal(rowsAfterFirst[0].delivery_receipt_id, 'staging_sink_11111111');
  assert.equal(env._stagingSinkDeliveries.length, 1);
  assert.equal(env._fakeSender.rawDispatchCalls, 1);

  // Retry after confirmed acceptance returns 200 without invoking the sender again
  const retryRes = await worker.fetch(makePostRequest(validPayload), env);
  assert.equal(retryRes.status, 200);
  const retryJson = await retryRes.json();
  assert.equal(retryJson.ok, true);
  assert.equal(retryJson.delivered, true);
  assert.equal(retryJson.duplicate, true);
  assert.equal(retryJson.receiptId, 'tam_11111111');

  const rowsAfterRetry = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsAfterRetry.length, 1);
  assert.equal(env._stagingSinkDeliveries.length, 1);
  assert.equal(env._fakeSender.rawDispatchCalls, 1);
});

test('failed send followed by successful retry leaves one D1 row and one accepted notification (Resend fake sender)', async () => {
  const acceptedEmails = [];
  let resendAttempts = 0;

  const fakeResendFetch = async (url, init) => {
    assert.equal(url, 'https://api.resend.com/emails');
    resendAttempts += 1;
    const body = JSON.parse(init.body);
    const idemKey = init.headers['Idempotency-Key'];

    if (resendAttempts === 1) {
      return new Response(JSON.stringify({ message: 'Upstream MTA unavailable' }), { status: 503 });
    }

    acceptedEmails.push({ idemKey, body });
    return new Response(JSON.stringify({ id: 're_accepted_001' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const baseEnv = await createLocalWorkerEnv({ rateLimitPerMin: 20 });
  const env = {
    ...baseEnv,
    CONTACT_DELIVERY_MODE: 'resend',
    RESEND_API_KEY: 're_test_key_only',
    SEND_FETCH: fakeResendFetch,
  };

  const submissionId = '77777777-2222-4333-8444-555555555555';
  const initialPayload = buildSamplePayload(submissionId);

  // Attempt 1: D1 row is saved, Resend returns 503 -> Worker returns 502 with delivered: false
  const firstRes = await worker.fetch(makePostRequest(initialPayload), env);
  assert.equal(firstRes.status, 502);
  const firstJson = await firstRes.json();
  assert.equal(firstJson.ok, false);
  assert.equal(firstJson.saved, true);
  assert.equal(firstJson.delivered, false);

  let rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.FAILED_RETRYABLE);
  assert.equal(rows[0].delivery_receipt_id, '');
  assert.equal(rows[0].delivery_attempts, 1);
  assert.equal(acceptedEmails.length, 0);

  // Attempt 2: Retry with same submissionId recovers using stored D1 inquiry (even if client payload varies)
  const retryPayload = buildSamplePayload(submissionId, {
    problemNote: 'Transient retry note that should be ignored in favor of stored inquiry',
  });
  const secondRes = await worker.fetch(makePostRequest(retryPayload), env);
  assert.equal(secondRes.status, 200);
  const secondJson = await secondRes.json();
  assert.equal(secondJson.ok, true);
  assert.equal(secondJson.saved, true);
  assert.equal(secondJson.delivered, true);
  assert.equal(secondJson.recovered, true);
  assert.equal(secondJson.receiptId, 'tam_77777777');

  rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 1, 'Must keep strictly one row per submissionId');
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.ACCEPTED);
  assert.equal(rows[0].delivery_receipt_id, 're_accepted_001');
  assert.equal(rows[0].delivery_attempts, 2);
  assert.equal(acceptedEmails.length, 1, 'Must produce exactly one accepted notification');
  assert.equal(acceptedEmails[0].idemKey, `tam-contact-${submissionId}`);
  assert.match(acceptedEmails[0].body.text, /Two-partner tax controversy firm in Illinois/);

  // Attempt 3: Retry after success returns 200 without calling Resend again
  const thirdRes = await worker.fetch(makePostRequest(initialPayload), env);
  assert.equal(thirdRes.status, 200);
  const thirdJson = await thirdRes.json();
  assert.equal(thirdJson.ok, true);
  assert.equal(thirdJson.delivered, true);
  assert.equal(thirdJson.duplicate, true);
  assert.equal(resendAttempts, 2, 'Resend must not be called after acceptance is recorded');
  assert.equal(acceptedEmails.length, 1);
});

test('repeat failures never show success or clear the form in site.js; recovery clears form and rotates submissionId', async () => {
  let failSending = true;
  const env = await createLocalWorkerEnv({
    rateLimitPerMin: 20,
    senderBehavior: async ({ recordAccepted }) => {
      if (failSending) {
        return { accepted: false, errorCode: 'simulated_provider_outage' };
      }
      const receiptId = recordAccepted('staging_recovered_99');
      return { accepted: true, receiptId };
    },
  });

  const initialSubId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
  const ui = await mountContactFormHarness(
    (pathUrl, init) =>
      worker.fetch(
        new Request(`https://preview.taxattorneymarketing.workers.dev${pathUrl}`, {
          method: init.method,
          headers: {
            Origin: 'https://preview.taxattorneymarketing.workers.dev',
            ...init.headers,
          },
          body: init.body,
        }),
        env
      ),
    initialSubId
  );

  // Failure #1
  await ui.submit();
  assert.equal(ui.statusEl.hidden, false);
  assert.match(ui.statusEl.className, /\bis-error\b/);
  assert.equal(ui.statusEl.className.includes('is-success'), false);
  assert.equal(ui.resetCalls, 0, 'Form must not reset on failure #1');
  assert.equal(ui.fields.firmName.value, 'Ellis & Vance Tax Law PLLC');
  assert.equal(ui.fields.submissionId.value, initialSubId);
  assert.equal(ui.submitBtn.textContent, 'Retry Firm Inquiry');

  // Failure #2 (repeat failure with same submissionId — must NOT false-positive as duplicate success!)
  await ui.submit();
  assert.equal(ui.statusEl.hidden, false);
  assert.match(ui.statusEl.className, /\bis-error\b/);
  assert.equal(ui.statusEl.className.includes('is-success'), false);
  assert.equal(ui.resetCalls, 0, 'Form must not reset on repeat failure #2');
  assert.equal(ui.fields.firmName.value, 'Ellis & Vance Tax Law PLLC');
  assert.equal(ui.fields.problemNote.value, 'Looking to grow IRS payroll defense and state audit consultations.');
  assert.equal(ui.fields.submissionId.value, initialSubId);
  assert.equal(env._stagingSinkDeliveries.length, 0);

  const rowsDuringOutage = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsDuringOutage.length, 1);
  assert.equal(rowsDuringOutage[0].delivery_status, DELIVERY_STATUS.FAILED_RETRYABLE);
  assert.equal(rowsDuringOutage[0].delivery_attempts, 2);

  // Recovery on Attempt #3
  failSending = false;
  await ui.submit();
  assert.match(ui.statusEl.className, /\bis-success\b/);
  assert.equal(ui.resetCalls, 1, 'Form clears once provider accepts notification');
  assert.equal(ui.fields.firmName.value, '');
  assert.notEqual(ui.fields.submissionId.value, initialSubId, 'Rotates submissionId after confirmed delivery');
  assert.equal(ui.submitBtn.textContent, 'Submit Firm Inquiry');
  assert.equal(env._stagingSinkDeliveries.length, 1);

  const rowsAfterRecovery = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsAfterRecovery.length, 1);
  assert.equal(rowsAfterRecovery[0].delivery_status, DELIVERY_STATUS.ACCEPTED);
  assert.equal(rowsAfterRecovery[0].delivery_receipt_id, 'staging_recovered_99');
});

test('overlapping concurrent retries do not send twice while first attempt holds D1 lease', async () => {
  let releaseSend;
  const sendGate = new Promise((resolve) => {
    releaseSend = resolve;
  });
  let notifyStarted;
  const startedGate = new Promise((resolve) => {
    notifyStarted = resolve;
  });

  const env = await createLocalWorkerEnv({
    rateLimitPerMin: 20,
    sendLeaseMs: 15_000,
    senderBehavior: async ({ recordAccepted }) => {
      notifyStarted();
      await sendGate;
      const receiptId = recordAccepted('lease_msg_01');
      return { accepted: true, receiptId };
    },
  });

  const submissionId = '88888888-2222-4333-8444-555555555555';
  const payload = buildSamplePayload(submissionId);

  // Start Request A (holds D1 lease while awaiting sendGate)
  const firstPromise = worker.fetch(makePostRequest(payload), env);
  await startedGate;

  // Overlapping Request B arrives while Request A is mid-flight
  const overlappingRes = await worker.fetch(makePostRequest(payload), env);
  assert.equal(overlappingRes.status, 409);
  const overlappingJson = await overlappingRes.json();
  assert.equal(overlappingJson.ok, false);
  assert.equal(overlappingJson.delivered, false);
  assert.equal(overlappingJson.inFlight, true);
  assert.equal(env._fakeSender.rawDispatchCalls, 1, 'Overlapping retry must not invoke sender concurrently');

  // Complete Request A
  releaseSend();
  const firstRes = await firstPromise;
  assert.equal(firstRes.status, 200);
  const firstJson = await firstRes.json();
  assert.equal(firstJson.delivered, true);

  const rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.ACCEPTED);
  assert.equal(env._stagingSinkDeliveries.length, 1);
  assert.equal(env._fakeSender.rawDispatchCalls, 1);
});

test('ambiguous provider timeout: replays safely via Idempotency-Key without sending twice, and blocks blind resend on non-idempotent transports', async () => {
  // Part A: Resend-like provider that accepted Attempt 1 right before network response timed out
  let nowMs = 1_700_000_000_000;
  const providerInbox = [];
  const providerIdempotencyStore = new Map();

  const fakeTimeoutResendFetch = async (_url, init) => {
    const idemKey = init.headers['Idempotency-Key'];
    const body = JSON.parse(init.body);

    if (providerIdempotencyStore.has(idemKey)) {
      // Idempotent replay returns cached receipt without sending a second email
      return new Response(JSON.stringify({ id: providerIdempotencyStore.get(idemKey) }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Provider accepts & sends email #1, then network times out before Worker receives HTTP response!
    const receiptId = 're_timeout_recovered_01';
    providerIdempotencyStore.set(idemKey, receiptId);
    providerInbox.push({ idemKey, body });

    const timeoutErr = new Error('The operation was aborted due to timeout');
    timeoutErr.name = 'TimeoutError';
    throw timeoutErr;
  };

  const baseEnv = await createLocalWorkerEnv({
    rateLimitPerMin: 20,
    ambiguousCooldownMs: 3_000,
  });
  const resendEnv = {
    ...baseEnv,
    CONTACT_DELIVERY_MODE: 'resend',
    RESEND_API_KEY: 're_test_key_only',
    SEND_FETCH: fakeTimeoutResendFetch,
    CHECK_DELIVERY_STATUS: undefined,
    NOW_MS: () => nowMs,
  };

  const subId = 'cccccccc-2222-4333-8444-555555555555';
  const payload = buildSamplePayload(subId);

  // Attempt 1 hits ambiguous timeout -> returns 504 (delivered: false)
  const attempt1 = await worker.fetch(makePostRequest(payload), resendEnv);
  assert.equal(attempt1.status, 504);
  const json1 = await attempt1.json();
  assert.equal(json1.delivered, false);
  assert.equal(json1.ambiguous, true);
  assert.equal(providerInbox.length, 1);

  // Immediate knee-jerk retry during 3s cooldown returns 409 without touching fetch
  nowMs += 500;
  const cooldownRetry = await worker.fetch(makePostRequest(payload), resendEnv);
  assert.equal(cooldownRetry.status, 409);
  assert.equal(providerInbox.length, 1);

  // Retry after cooldown replays identical Idempotency-Key + stored inquiry -> recovers receipt, 1 email sent total!
  nowMs += 4_000;
  const recoveryRes = await worker.fetch(makePostRequest(payload), resendEnv);
  assert.equal(recoveryRes.status, 200);
  const recoveryJson = await recoveryRes.json();
  assert.equal(recoveryJson.ok, true);
  assert.equal(recoveryJson.delivered, true);
  assert.equal(recoveryJson.recovered, true);
  assert.equal(providerInbox.length, 1, 'Provider must not send a duplicate email on timeout recovery');

  const row = resendEnv.DB._sqlite.prepare('SELECT * FROM lead_submissions WHERE submission_id = ?').get(subId);
  assert.equal(row.delivery_status, DELIVERY_STATUS.ACCEPTED);
  assert.equal(row.delivery_receipt_id, 're_timeout_recovered_01');

  // Part B: Non-idempotent custom transport without status lookup must NOT blindly send a second time after timeout
  let nonIdempotentSendCalls = 0;
  const nonIdempotentFn = async () => {
    nonIdempotentSendCalls += 1;
    const err = new Error('Socket hang up after write');
    err.name = 'TimeoutError';
    throw err;
  };
  nonIdempotentFn.supportsIdempotencyKey = false;

  let nonIdemClock = 1_700_000_100_000;
  const rawBaseEnv = await createLocalWorkerEnv({ rateLimitPerMin: 20, ambiguousCooldownMs: 1_000 });
  const nonIdemEnv = {
    ...rawBaseEnv,
    SEND_NOTIFICATION: nonIdempotentFn,
    CHECK_DELIVERY_STATUS: undefined,
    NOW_MS: () => nonIdemClock,
  };

  const nonIdemSubId = 'dddddddd-2222-4333-8444-555555555555';
  const firstNonIdem = await worker.fetch(makePostRequest(buildSamplePayload(nonIdemSubId)), nonIdemEnv);
  assert.equal(firstNonIdem.status, 504);
  assert.equal(nonIdempotentSendCalls, 1);

  nonIdemClock += 2_000;
  const secondNonIdem = await worker.fetch(makePostRequest(buildSamplePayload(nonIdemSubId)), nonIdemEnv);
  assert.equal(secondNonIdem.status, 502);
  const secondNonIdemJson = await secondNonIdem.json();
  assert.equal(secondNonIdemJson.delivered, false);
  assert.equal(secondNonIdemJson.ambiguous, true);
  assert.equal(nonIdempotentSendCalls, 1, 'Non-idempotent transport must not blindly resend after ambiguous timeout');
});

test('validation failure and accidental taxpayer SSN/EIN payloads are rejected before storage', async () => {
  const env = await createLocalWorkerEnv();

  const badRes = await worker.fetch(
    makePostRequest({
      submissionId: '22222222-2222-4333-8444-555555555555',
      contactName: '',
      workEmail: 'not-an-email',
      firmName: '',
      firmWebsite: '',
    }),
    env
  );
  assert.equal(badRes.status, 400);

  const ssnRes = await worker.fetch(
    makePostRequest({
      submissionId: '33333333-2222-4333-8444-555555555555',
      contactName: 'John Taxpayer',
      workEmail: 'john@example.com',
      firmName: 'Personal Tax Help',
      firmWebsite: 'example.com',
      problemNote: 'Received CP504 notice, my SSN is 123-45-6789 please help.',
    }),
    env
  );
  assert.equal(ssnRes.status, 422);
  const ssnJson = await ssnRes.json();
  assert.match(ssnJson.error, /Social Security and EIN numbers are not accepted/);

  const rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 0);
  assert.equal(env._stagingSinkDeliveries.length, 0);
});

test('honeypot flagged submission is quarantined from inbox sink and rate limiter blocks bursts', async () => {
  const env = await createLocalWorkerEnv({ rateLimitPerMin: 3 });

  const spamRes = await worker.fetch(
    makePostRequest(
      {
        submissionId: '44444444-2222-4333-8444-555555555555',
        contactName: 'Bot Sender',
        workEmail: 'bot@spam.example',
        firmName: 'Spam Corp',
        firmWebsite: 'https://spam.example',
        fax_number: '+1-800-555-0199',
      },
      { ip: '198.51.100.77' }
    ),
    env
  );
  assert.equal(spamRes.status, 202);
  const spamJson = await spamRes.json();
  assert.equal(spamJson.flagged, true);

  const rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].lead_stage, 'flagged_spam');
  assert.equal(rows[0].moderation_status, 'flagged_honeypot');
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.SUPPRESSED_SPAM);
  assert.equal(env._stagingSinkDeliveries.length, 0);

  for (let i = 0; i < 2; i++) {
    await worker.fetch(
      makePostRequest(
        {
          submissionId: `5555555${i}-2222-4333-8444-555555555555`,
          contactName: 'Test',
          workEmail: 'bad',
          firmName: '',
          firmWebsite: '',
        },
        { ip: '198.51.100.77' }
      ),
      env
    );
  }

  const limitedRes = await worker.fetch(
    makePostRequest(
      {
        submissionId: '66666666-2222-4333-8444-555555555555',
        contactName: 'Jordan Ellis',
        workEmail: 'jellis@ellistaxlaw.example',
        firmName: 'Ellis Tax Law',
        firmWebsite: 'https://ellistaxlaw.example',
      },
      { ip: '198.51.100.77' }
    ),
    env
  );
  assert.equal(limitedRes.status, 429);
});

test('cloudflare_email mode: sends once through the EMAIL binding with a stable Message-ID, never calls Resend, and caps ambiguous replays', async () => {
  class FakeEmailMessage {
    constructor(from, to, raw) {
      this.from = from;
      this.to = to;
      this.raw = raw;
    }
  }

  // Part A: accepted send
  const sent = [];
  let fetchCalls = 0;
  const baseEnv = await createLocalWorkerEnv({ rateLimitPerMin: 20 });
  const cfEnv = {
    ...baseEnv,
    CONTACT_DELIVERY_MODE: 'cloudflare_email',
    CONTACT_RECIPIENT_EMAIL: 'cameron@bidviewmarketing.com',
    CONTACT_CF_SENDER: 'hello@taxattorneymarketing.com',
    // A leftover Resend key must not change the transport in cloudflare_email mode.
    RESEND_API_KEY: 're_test_key_only',
    CONTACT_FROM_EMAIL: 'Tax Attorney Marketing by Bidview <contact@bidviewmedia.com>',
    SEND_FETCH: async () => {
      fetchCalls += 1;
      return new Response('{}', { status: 500 });
    },
    EMAIL_MESSAGE_CLASS: FakeEmailMessage,
    EMAIL: { send: async (msg) => { sent.push(msg); } },
  };

  const subId = 'eeeeeeee-1111-4222-8333-444444444444';
  const okRes = await worker.fetch(makePostRequest(buildSamplePayload(subId)), cfEnv);
  assert.equal(okRes.status, 200);
  const okJson = await okRes.json();
  assert.equal(okJson.delivered, true);
  assert.equal(sent.length, 1);
  assert.equal(fetchCalls, 0, 'Resend must not be called in cloudflare_email mode');
  assert.equal(sent[0].from, 'hello@taxattorneymarketing.com');
  assert.equal(sent[0].to, 'cameron@bidviewmarketing.com');
  assert.match(sent[0].raw, new RegExp(`Message-ID: <${subId}@taxattorneymarketing\.com>`));

  const dupRes = await worker.fetch(makePostRequest(buildSamplePayload(subId)), cfEnv);
  assert.equal(dupRes.status, 200);
  assert.equal(sent.length, 1, 'An accepted inquiry must never send again');

  // Part B: every send times out. Replays stop at the hard cap of 3 total sends.
  let clock = 1_700_000_200_000;
  let timeoutSends = 0;
  const timeoutBase = await createLocalWorkerEnv({ rateLimitPerMin: 20, ambiguousCooldownMs: 1_000 });
  const timeoutEnv = {
    ...timeoutBase,
    CONTACT_DELIVERY_MODE: 'cloudflare_email',
    CONTACT_RECIPIENT_EMAIL: 'cameron@bidviewmarketing.com',
    EMAIL_MESSAGE_CLASS: FakeEmailMessage,
    EMAIL: {
      send: async () => {
        timeoutSends += 1;
        const err = new Error('send timed out');
        err.name = 'TimeoutError';
        throw err;
      },
    },
    CHECK_DELIVERY_STATUS: undefined,
    NOW_MS: () => clock,
  };

  const timeoutSubId = 'ffffffff-1111-4222-8333-444444444444';
  for (let i = 0; i < 5; i += 1) {
    const res = await worker.fetch(makePostRequest(buildSamplePayload(timeoutSubId)), timeoutEnv);
    assert.equal(res.status, 502);
    const json = await res.json();
    assert.equal(json.saved, true);
    assert.equal(json.delivered, false);
    clock += 2_000;
  }
  assert.equal(timeoutSends, 3, 'Cloudflare email replays must stop at 3 total sends');

  const rows = timeoutEnv.DB._sqlite.prepare('SELECT * FROM lead_submissions WHERE submission_id = ?').all(timeoutSubId);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.AMBIGUOUS_TIMEOUT);
});

test('worker sets long immutable cache on static assets and short cache on HTML', async () => {
  const env = await createLocalWorkerEnv();
  const origin = 'https://taxattorneymarketing.com';

  const html = await worker.fetch(new Request(`${origin}/`), env);
  assert.equal(html.status, 200);
  assert.equal(html.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate');

  const assetsDir = path.resolve(__dirname, '../public/assets');
  const assetFiles = (await fs.readdir(assetsDir)).filter((f) => /\.(css|js)$/.test(f));
  assert.ok(assetFiles.length >= 2, 'Expected hashed CSS and JS in public/assets');
  for (const file of assetFiles) {
    const res = await worker.fetch(new Request(`${origin}/assets/${file}`), env);
    assert.equal(res.status, 200, `Expected 200 for /assets/${file}`);
    assert.equal(res.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
  }

  const fontRes = await worker.fetch(new Request(`${origin}/fonts/newsreader-latin.woff2`), env);
  assert.equal(fontRes.status, 200);
  assert.equal(fontRes.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
  assert.match(fontRes.headers.get('Content-Type') || '', /font\/woff2|application\/octet-stream/);

  const imageRes = await worker.fetch(new Request(`${origin}/images/cameron-libutti-portrait.webp`), env);
  assert.equal(imageRes.status, 200);
  assert.equal(imageRes.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const missing = await worker.fetch(new Request(`${origin}/fonts/does-not-exist.woff2`), env);
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('Cache-Control'), 'no-store');

  const sitemap = await worker.fetch(new Request(`${origin}/sitemap.xml`), env);
  assert.equal(sitemap.status, 200);
  assert.equal(sitemap.headers.get('Cache-Control'), 'public, max-age=300');
});

test('inquiry script queues form_start and generate_lead through the gtag stub', async () => {
  const siteJs = await fs.readFile(SITE_JS_PATH, 'utf8');
  assert.match(siteJs, /gtag\('event', 'form_start'/);
  assert.match(siteJs, /gtag\('event', 'generate_lead'/);
  assert.match(siteJs, /form\.addEventListener\('focusin', trackFormStart\)/);
});

test('marketing pitch is suppressed even on retry while an SEO prospect reaches the sink', async () => {
  const env = await createLocalWorkerEnv({ rateLimitPerMin: 5 });
  const pitch = buildSamplePayload('44444444-2222-4333-8444-555555555555', {
    problemNote: 'Website Marketing Audit for $195',
  });
  for (let i = 0; i < 2; i++) {
    const response = await worker.fetch(makePostRequest(pitch), env);
    assert.equal((await response.json()).flagged, true);
    assert.equal(env._stagingSinkDeliveries.length, 0);
  }
  const rows = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].moderation_status, 'flagged_marketing-audit');
  assert.equal(rows[0].delivery_status, DELIVERY_STATUS.SUPPRESSED_SPAM);
  await worker.fetch(makePostRequest(buildSamplePayload('55555555-2222-4333-8444-555555555555', {
    problemNote: 'Could we schedule a call about SEO services and a free website audit?',
  })), env);
  assert.equal(env._stagingSinkDeliveries.length, 1);
});
