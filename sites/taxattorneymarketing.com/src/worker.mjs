// Cloudflare Worker for Tax Attorney Marketing by Bidview (taxattorneymarketing.com)
// Responsibilities:
// 1. Canonical host redirect (www -> apex) on production host.
// 2. Preview indexing shield: sets X-Robots-Tag: noindex, nofollow and serves Disallow: / robots.txt on any preview hostname.
// 3. Server-validated B2B intake at POST /api/contact:
//    - Rejects accidental taxpayer SSNs/EINs/tax-notice dumps before persistence
//    - Flags honeypot spam separately without routing to inbox or counting as a clean lead
//    - Persists legitimate leads to D1 (env.DB) BEFORE returning HTTP 200
//    - Enforces idempotent submissionId retries so network retries never create duplicates
//    - Routes to staging test sink in preview/staging, or Resend only when explicitly enabled

const MAX_BODY_BYTES = 24000;
const UUID_RE = /^[a-f0-9-]{36}$/i;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const SSN_RE = /\b\d{3}-\d{2}-\d{4}\b/;
const EIN_RE = /\b\d{2}-\d{7}\b/;

function jsonReply(status, payload) {
  return Response.json(payload, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function normalizeWebsite(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (!parsed.hostname.includes('.')) return null;
    return parsed.origin + (parsed.pathname === '/' ? '' : parsed.pathname);
  } catch {
    return null;
  }
}

export function classifySourceBucket({ utmSource = '', utmMedium = '', contentId = '' }) {
  const medium = utmMedium.toLowerCase();
  const source = utmSource.toLowerCase();
  if (contentId) return 'video_content';
  if (medium === 'cpc' || medium === 'ppc' || medium === 'paid' || source === 'google_ads') {
    return 'paid_search';
  }
  if (source.includes('chatgpt') || source.includes('perplexity') || source.includes('openai') || medium === 'ai') {
    return 'ai_surface';
  }
  if (source || medium) return 'tagged_campaign';
  return 'unknown';
}

async function readBoundedJson(request) {
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY_BYTES) {
    return { errorStatus: 413, error: 'Submission payload exceeds size limit.' };
  }
  const reader = request.body?.getReader();
  if (!reader) return { errorStatus: 400, error: 'Missing request body.' };

  const chunks = [];
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return { errorStatus: 413, error: 'Submission payload exceeds size limit.' };
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const data = JSON.parse(new TextDecoder().decode(merged));
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { errorStatus: 400, error: 'Invalid submission format.' };
    }
    return { data };
  } catch {
    return { errorStatus: 400, error: 'Invalid JSON body.' };
  }
}

export async function handleContactRequest(request, env, sendFetch = fetch) {
  if (request.method !== 'POST') {
    return jsonReply(405, { error: 'Method not allowed.' });
  }

  const reqUrl = new URL(request.url);
  const originHeader = request.headers.get('Origin');
  if (originHeader && originHeader !== reqUrl.origin) {
    return jsonReply(403, { error: 'Cross-origin submissions are not permitted.' });
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!/^application\/json(?:;|$)/i.test(contentType)) {
    return jsonReply(415, { error: 'JSON request body required.' });
  }

  if (!env.DB) {
    return jsonReply(503, {
      error: 'Lead storage is temporarily unavailable. Please retry in a moment.',
    });
  }

  if (env.CONTACT_RATE_LIMIT) {
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    const rate = await env.CONTACT_RATE_LIMIT.limit({ key: `tam-contact:${ip}` });
    if (!rate.success) {
      return jsonReply(429, {
        error: 'Too many requests from this network. Please wait a minute and try again.',
      });
    }
  }

  const parsed = await readBoundedJson(request);
  if (parsed.error) {
    return jsonReply(parsed.errorStatus, { error: parsed.error });
  }

  const raw = parsed.data;
  const {
    submissionId = '',
    contactName = '',
    workEmail = '',
    firmName = '',
    firmWebsite = '',
    matterTypes = [],
    bottleneck = '',
    problemNote = '',
    fax_number = '',
    landingPage = '/',
    submittedFromPage = '/contact/',
    utmSource = '',
    utmMedium = '',
    utmCampaign = '',
    utmTerm = '',
    utmContent = '',
    contentId = '',
  } = raw;

  const stringFields = [
    submissionId,
    contactName,
    workEmail,
    firmName,
    firmWebsite,
    bottleneck,
    problemNote,
    fax_number,
    landingPage,
    submittedFromPage,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    contentId,
  ];

  if (stringFields.some((v) => typeof v !== 'string') || !Array.isArray(matterTypes)) {
    return jsonReply(400, { error: 'Invalid submission field types.' });
  }

  if (!UUID_RE.test(submissionId)) {
    return jsonReply(400, { error: 'Valid submission identifier required.' });
  }

  // Idempotent retry check FIRST: if this submissionId was already persisted, return the existing receipt cleanly.
  try {
    const existing = await env.DB.prepare(
      'SELECT id, moderation_status, delivery_receipt_id FROM lead_submissions WHERE submission_id = ? LIMIT 1'
    )
      .bind(submissionId)
      .first();

    if (existing) {
      return jsonReply(200, {
        ok: true,
        duplicate: true,
        receiptId: existing.id,
        message: 'Inquiry already recorded. No duplicate submission was created.',
      });
    }
  } catch {
    return jsonReply(503, { error: 'Unable to verify submission state. Please retry.' });
  }

  // Block accidental taxpayer PII (SSNs / EINs) before anything touches storage or email.
  const combinedText = `${contactName} ${firmName} ${problemNote}`;
  if (SSN_RE.test(combinedText) || EIN_RE.test(combinedText)) {
    return jsonReply(422, {
      error:
        'Submission blocked: Social Security and EIN numbers are not accepted. This form is strictly for law firms evaluating B2B marketing services.',
    });
  }

  const cleanName = contactName.trim();
  const cleanEmail = workEmail.trim().toLowerCase();
  const cleanFirm = firmName.trim();
  const normalizedSite = normalizeWebsite(firmWebsite);
  const cleanProblem = problemNote.trim();
  const cleanBottleneck = bottleneck.trim().slice(0, 80);
  const cleanMatters = matterTypes
    .filter((m) => typeof m === 'string' && m.trim().length > 0 && m.length <= 120)
    .slice(0, 8);

  if (
    !cleanName ||
    cleanName.length > 120 ||
    /[\r\n]/.test(cleanName) ||
    !EMAIL_RE.test(cleanEmail) ||
    cleanEmail.length > 254 ||
    !cleanFirm ||
    cleanFirm.length > 160 ||
    !normalizedSite ||
    normalizedSite.length > 240 ||
    cleanProblem.length > 600
  ) {
    return jsonReply(400, {
      error: 'Please check your name, work email, law firm name, and website URL (and keep optional notes under 600 characters).',
    });
  }

  const isFlaggedSpam = Boolean(fax_number.trim());
  const environment = env.ENVIRONMENT || 'staging';
  const deliveryMode = env.CONTACT_DELIVERY_MODE || 'staging_sink';
  const nowIso = new Date().toISOString();
  const leadId = `tam_${submissionId.slice(0, 8)}`;
  const sourceBucket = classifySourceBucket({ utmSource, utmMedium, contentId });
  const leadStage = isFlaggedSpam ? 'flagged_spam' : 'unique_submission';
  const moderationStatus = isFlaggedSpam ? 'flagged_honeypot' : 'clean';

  // Persist to D1 BEFORE acknowledging receipt to user.
  try {
    await env.DB.prepare(
      `INSERT INTO lead_submissions (
        id, submission_id, firm_name, firm_website, contact_name, work_email,
        matter_types_json, bottleneck, problem_note, landing_page, submitted_from_page,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, content_id,
        source_bucket, lead_stage, moderation_status, environment, delivery_status,
        delivery_receipt_id, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        leadId,
        submissionId,
        cleanFirm,
        normalizedSite,
        cleanName,
        cleanEmail,
        JSON.stringify(cleanMatters),
        cleanBottleneck,
        cleanProblem,
        landingPage.slice(0, 200),
        submittedFromPage.slice(0, 200),
        utmSource.slice(0, 120),
        utmMedium.slice(0, 120),
        utmCampaign.slice(0, 120),
        utmTerm.slice(0, 120),
        utmContent.slice(0, 120),
        contentId.slice(0, 120),
        sourceBucket,
        leadStage,
        moderationStatus,
        environment,
        isFlaggedSpam ? 'suppressed_spam' : 'persisted_pending_route',
        '',
        nowIso
      )
      .run();
  } catch {
    return jsonReply(503, {
      error: 'Could not store your inquiry right now. Please retry.',
    });
  }

  // Flagged honeypot submissions stop here: stored as flagged for audit, never routed to inbox.
  if (isFlaggedSpam) {
    return jsonReply(202, {
      ok: true,
      flagged: true,
      receiptId: leadId,
      message: 'Submission logged for review.',
    });
  }

  // Staging sink mode (default until Cameron approves production inbox cutover)
  if (deliveryMode === 'staging_sink') {
    const sinkReceipt = `staging_sink_${submissionId.slice(0, 8)}`;
    if (typeof env.ON_STAGING_DELIVERY === 'function') {
      await env.ON_STAGING_DELIVERY({
        leadId,
        submissionId,
        firmName: cleanFirm,
        firmWebsite: normalizedSite,
        contactName: cleanName,
        workEmail: cleanEmail,
        matterTypes: cleanMatters,
        bottleneck: cleanBottleneck,
        problemNote: cleanProblem,
        sourceBucket,
        landingPage,
        contentId,
      });
    }
    await env.DB.prepare(
      `UPDATE lead_submissions SET delivery_status = 'delivered_staging_sink', delivery_receipt_id = ? WHERE id = ?`
    )
      .bind(sinkReceipt, leadId)
      .run();

    return jsonReply(200, {
      ok: true,
      receiptId: leadId,
      environment,
      message: `Received. Your firm inquiry (${leadId}) has been recorded.`,
    });
  }

  // Production delivery mode: lead is already durably stored in D1 above.
  // Route notification via Resend (if RESEND_API_KEY is configured) or Cloudflare Email Routing (env.EMAIL).
  const textLines = [
    `New B2B Law Firm Inquiry | Tax Attorney Marketing by Bidview`,
    `Receipt ID: ${leadId}`,
    `Firm: ${cleanFirm}`,
    `Website: ${normalizedSite}`,
    `Contact: ${cleanName} <${cleanEmail}>`,
    `Priority Matters: ${cleanMatters.length ? cleanMatters.join('; ') : 'Not specified'}`,
    `Bottleneck: ${cleanBottleneck || 'Not specified'}`,
    `Landing Page: ${landingPage} | Source Bucket: ${sourceBucket}`,
    `UTMs: source=${utmSource || '-'} medium=${utmMedium || '-'} campaign=${utmCampaign || '-'} contentId=${contentId || '-'}`,
    ``,
    `Firm Context:`,
    cleanProblem || '(None provided)',
  ].join('\n');

  if (env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_RECIPIENT_EMAIL) {
    try {
      const emailRes = await sendFetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `tam-contact-${submissionId}`,
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL,
          to: [env.CONTACT_RECIPIENT_EMAIL],
          reply_to: cleanEmail,
          subject: `Tax Law Firm Inquiry: ${cleanFirm}`,
          text: textLines,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (emailRes.ok) {
        const receipt = await emailRes.json().catch(() => ({}));
        await env.DB.prepare(
          `UPDATE lead_submissions SET delivery_status = 'delivered_resend', delivery_receipt_id = ? WHERE id = ?`
        )
          .bind(receipt?.id || 'resend_ok', leadId)
          .run();
        return jsonReply(200, {
          ok: true,
          receiptId: leadId,
          message: `Received. Your firm inquiry (${leadId}) has been recorded and routed to Bidview.`,
        });
      }
    } catch {
      // Fall through to Cloudflare Email Routing or durable D1 confirmation
    }
  }

  if (env.EMAIL && env.CONTACT_RECIPIENT_EMAIL) {
    try {
      const senderAddr = env.CONTACT_CF_SENDER || 'hello@taxattorneymarketing.com';
      const recipientAddr = env.CONTACT_RECIPIENT_EMAIL;
      const rawMime = [
        `From: Tax Attorney Marketing by Bidview <${senderAddr}>`,
        `To: ${recipientAddr}`,
        `Reply-To: ${cleanEmail}`,
        `Message-ID: <${submissionId}@taxattorneymarketing.com>`,
        `Subject: Tax Law Firm Inquiry: ${cleanFirm}`,
        `MIME-Version: 1.0`,
        `Content-Type: text/plain; charset=UTF-8`,
        ``,
        textLines,
      ].join('\r\n');

      const { EmailMessage } = await import('cloudflare:email');
      await env.EMAIL.send(new EmailMessage(senderAddr, recipientAddr, rawMime));

      await env.DB.prepare(
        `UPDATE lead_submissions SET delivery_status = 'delivered_cf_email', delivery_receipt_id = ? WHERE id = ?`
      )
        .bind(`cf_email_${submissionId.slice(0, 8)}`, leadId)
        .run();

      return jsonReply(200, {
        ok: true,
        receiptId: leadId,
        message: `Received. Your firm inquiry (${leadId}) has been recorded and routed to Bidview.`,
      });
    } catch {
      // Lead remains durably stored in D1; mark notification pending rather than dropping or failing user receipt
      await env.DB.prepare(
        `UPDATE lead_submissions SET delivery_status = 'persisted_d1_email_pending' WHERE id = ?`
      )
        .bind(leadId)
        .run();
    }
  } else {
    await env.DB.prepare(
      `UPDATE lead_submissions SET delivery_status = 'persisted_d1_only' WHERE id = ?`
    )
      .bind(leadId)
      .run();
  }

  return jsonReply(200, {
    ok: true,
    receiptId: leadId,
    message: `Received. Your firm inquiry (${leadId}) has been recorded.`,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const canonicalHost = (env.CANONICAL_HOST || 'taxattorneymarketing.com').toLowerCase();
    const requestHost = url.hostname.toLowerCase();
    const isProductionHost = requestHost === canonicalHost && env.ENVIRONMENT === 'production';

    // Redirect www.<canonicalHost> -> https://<canonicalHost>
    if (requestHost === `www.${canonicalHost}`) {
      url.hostname = canonicalHost;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Protect preview / staging from search indexing on robots.txt
    if (!isProductionHost && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    if (url.pathname === '/api/contact') {
      const apiRes = await handleContactRequest(request, env);
      if (!isProductionHost) {
        const headers = new Headers(apiRes.headers);
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        return new Response(apiRes.body, { status: apiRes.status, headers });
      }
      return apiRes;
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResponse.headers);
    if (!isProductionHost) {
      headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
