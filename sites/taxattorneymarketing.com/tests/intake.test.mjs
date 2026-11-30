import test from 'node:test';
import assert from 'node:assert/strict';

import worker from '../src/worker.mjs';
import { createLocalWorkerEnv } from '../scripts/dev-server.mjs';

function makePostRequest(payload, { origin = 'https://preview.taxattorneymarketing.workers.dev', ip = '203.0.113.10' } = {}) {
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

test('preview hosts emit X-Robots-Tag noindex and Disallow robots.txt; production canonical redirects www', async () => {
  const env = await createLocalWorkerEnv();

  const previewHome = await worker.fetch(
    new Request('https://taxattorneymarketing.workers.dev/'),
    env
  );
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

  const prodHome = await worker.fetch(
    new Request('https://taxattorneymarketing.com/'),
    prodEnv
  );
  assert.equal(prodHome.status, 200);
  assert.equal(prodHome.headers.get('X-Robots-Tag'), null);
});

test('valid submission persists to SQLite/D1 with UTMs + contentId and reaches staging sink once; duplicate retry is idempotent', async () => {
  const env = await createLocalWorkerEnv();
  const submissionId = '11111111-2222-4333-8444-555555555555';

  const validPayload = {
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
  };

  const firstRes = await worker.fetch(makePostRequest(validPayload), env);
  assert.equal(firstRes.status, 200);
  const firstJson = await firstRes.json();
  assert.equal(firstJson.ok, true);
  assert.equal(firstJson.receiptId, 'tam_11111111');

  // Verify stored once in SQLite/D1 with expected tags and stage
  const rowsAfterFirst = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsAfterFirst.length, 1);
  assert.equal(rowsAfterFirst[0].lead_stage, 'unique_submission');
  assert.equal(rowsAfterFirst[0].moderation_status, 'clean');
  assert.equal(rowsAfterFirst[0].source_bucket, 'video_content');
  assert.equal(rowsAfterFirst[0].landing_page, '/video-content/');
  assert.equal(rowsAfterFirst[0].content_id, 'VID-6672-A');
  assert.equal(rowsAfterFirst[0].delivery_status, 'delivered_staging_sink');
  assert.equal(env._stagingSinkDeliveries.length, 1);

  // Duplicate retry with identical submissionId must not create a second row or second sink message
  const retryRes = await worker.fetch(makePostRequest(validPayload), env);
  assert.equal(retryRes.status, 200);
  const retryJson = await retryRes.json();
  assert.equal(retryJson.ok, true);
  assert.equal(retryJson.duplicate, true);
  assert.equal(retryJson.receiptId, 'tam_11111111');

  const rowsAfterRetry = env.DB._sqlite.prepare('SELECT * FROM lead_submissions').all();
  assert.equal(rowsAfterRetry.length, 1);
  assert.equal(env._stagingSinkDeliveries.length, 1);
});

test('validation failure and accidental taxpayer SSN/EIN payloads are rejected before storage', async () => {
  const env = await createLocalWorkerEnv();

  // Missing required fields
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

  // Taxpayer SSN in note must trigger 422 PII shield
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
  assert.equal(rows[0].delivery_status, 'suppressed_spam');
  assert.equal(env._stagingSinkDeliveries.length, 0);

  // Exhaust remaining 2 requests in window for IP 198.51.100.77, then verify 4th returns 429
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
