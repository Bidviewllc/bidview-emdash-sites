import { quarantineReason } from "../../../shared/contactSpam.mjs";
// Cloudflare Worker for Tax Attorney Marketing by Bidview (taxattorneymarketing.com)
// Responsibilities:
// 1. Canonical redirect on the production host: http -> https, www -> apex, and
//    extensionless page paths -> trailing slash, collapsed into one redirect so
//    those rules do not chain. Preview hosts keep their own host and scheme.
// 2. Preview indexing shield: sets X-Robots-Tag: noindex, nofollow and serves Disallow: / robots.txt on any preview hostname.
// 3. Server-validated B2B intake at POST /api/contact:
//    - Rejects accidental taxpayer SSNs/EINs before persistence
//    - Flags honeypot spam separately without routing to inbox or counting as a clean lead
//    - Keeps strictly one inquiry row per submissionId in D1 (env.DB)
//    - Distinguishes "saved in D1" from "notification accepted by provider":
//      * Uses an atomic D1 lease to block overlapping concurrent retries
//      * Recovers failed deliveries from the stored D1 inquiry without inserting a second row
//      * Handles ambiguous provider timeouts via status reconciliation and per-submission Idempotency-Key
//        (and refuses blind re-sends on transports without idempotency guarantees)
//      * Production transport is the Cloudflare Email Routing binding (CONTACT_DELIVERY_MODE = "cloudflare_email").
//        It has no idempotency key, so a send that ends ambiguously is replayed up to a hard cap of
//        MAX_CLOUDFLARE_EMAIL_ATTEMPTS total sends. Every send carries the same Message-ID (submissionId),
//        so mail clients thread a duplicate with the first copy.
//      * Returns HTTP 200 (delivered: true) ONLY after provider acceptance is recorded

const MAX_BODY_BYTES = 24000;
const UUID_RE = /^[a-f0-9-]{36}$/i;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const SSN_RE = /\b\d{3}-\d{2}-\d{4}\b/;
const EIN_RE = /\b\d{2}-\d{7}\b/;

const DEFAULT_SEND_LEASE_MS = 15_000;
const DEFAULT_AMBIGUOUS_COOLDOWN_MS = 3_000;
const MAX_CLOUDFLARE_EMAIL_ATTEMPTS = 3;


const LONG_CACHE_ASSET = /\.(?:css|js|mjs|woff2|woff|ttf|otf|webp|png|jpe?g|gif|svg|ico)$/i;
const SHORT_CACHE_TEXT = new Set(['/sitemap.xml', '/robots.txt', '/llms.txt']);

function needsTrailingSlash(pathname, method) {
  return (
    (method === 'GET' || method === 'HEAD') &&
    pathname.length > 1 &&
    !pathname.endsWith('/') &&
    !pathname.startsWith('/api/') &&
    !/\.[a-z0-9]+$/i.test(pathname)
  );
}

// Live checks on this zone showed http://taxattorneymarketing.com/ returning 200
// and the slash redirect preserving http in Location, so request.url still carries
// the visitor scheme. CF-Visitor is also honored: some edge paths rewrite request.url
// to https while the browser connection was http. CF-Visitor reflects that connection,
// so the follow-up request after this redirect is https and does not loop.
function visitorScheme(request) {
  const raw = request.headers.get('CF-Visitor');
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && (parsed.scheme === 'http' || parsed.scheme === 'https')) return parsed.scheme;
  } catch {
    return null;
  }
  return null;
}

export function canonicalRedirect(request, canonicalHost = 'taxattorneymarketing.com') {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const apex = String(canonicalHost || 'taxattorneymarketing.com').toLowerCase();
  const onSiteHost = host === apex || host === `www.${apex}`;

  if (!onSiteHost) {
    if (!needsTrailingSlash(url.pathname, request.method)) return null;
    const next = new URL(url.toString());
    next.pathname = `${next.pathname}/`;
    return { location: next.toString(), status: 301 };
  }

  const target = new URL(url.toString());
  target.protocol = 'https:';
  target.hostname = apex;
  target.port = '';
  if (needsTrailingSlash(target.pathname, request.method)) {
    target.pathname = `${target.pathname}/`;
  }

  const schemeIsHttp = url.protocol === 'http:' || visitorScheme(request) === 'http';
  const pathChanged = target.pathname !== url.pathname;
  const hostChanged = host !== apex;
  if (!schemeIsHttp && !pathChanged && !hostChanged) return null;

  // 301 for page navigations. 308 for other methods so a POST body is not dropped
  // the way browsers drop it when following a 301.
  const status = request.method === 'GET' || request.method === 'HEAD' ? 301 : 308;
  return { location: target.toString(), status };
}

export function cacheControlForPath(pathname, status) {
  if (status !== 200 && status !== 304) return 'no-store';
  if (LONG_CACHE_ASSET.test(pathname)) return 'public, max-age=31536000, immutable';
  if (SHORT_CACHE_TEXT.has(pathname)) return 'public, max-age=300';
  return 'public, max-age=0, must-revalidate';
}

export const DELIVERY_STATUS = Object.freeze({
  SUPPRESSED_SPAM: 'suppressed_spam',
  SAVED_PENDING: 'saved_pending',
  SENDING: 'sending',
  FAILED_RETRYABLE: 'failed_retryable',
  AMBIGUOUS_TIMEOUT: 'ambiguous_timeout',
  ACCEPTED: 'accepted',
});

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

function parseStoredMatters(matterTypesJson) {
  try {
    const parsed = JSON.parse(matterTypesJson || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildNotificationMessageFromRow(row) {
  const matters = parseStoredMatters(row.matter_types_json);
  const text = [
    `New B2B Law Firm Inquiry | Tax Attorney Marketing by Bidview`,
    `Receipt ID: ${row.id}`,
    `Firm: ${row.firm_name}`,
    `Website: ${row.firm_website}`,
    `Contact: ${row.contact_name} <${row.work_email}>`,
    `Priority Matters: ${matters.length ? matters.join('; ') : 'Not specified'}`,
    `Bottleneck: ${row.bottleneck || 'Not specified'}`,
    `Landing Page: ${row.landing_page} | Source Bucket: ${row.source_bucket}`,
    `UTMs: source=${row.utm_source || '-'} medium=${row.utm_medium || '-'} campaign=${row.utm_campaign || '-'} contentId=${row.content_id || '-'}`,
    ``,
    `Firm Context:`,
    row.problem_note || '(None provided)',
  ].join('\n');

  return {
    subject: `Tax Law Firm Inquiry: ${row.firm_name}`,
    replyTo: row.work_email,
    text,
    matters,
  };
}

function isAcceptedRow(row) {
  return Boolean(
    row &&
      row.delivery_status === DELIVERY_STATUS.ACCEPTED &&
      typeof row.delivery_receipt_id === 'string' &&
      row.delivery_receipt_id.length > 0
  );
}

function isAmbiguousTransportError(err) {
  if (!err || typeof err !== 'object') return true;
  if (err.beforeDispatch === true || err.retryable === true && err.ambiguous === false) {
    return false;
  }
  if (err.ambiguous === true) return true;
  const name = String(err.name || '');
  if (name === 'TimeoutError' || name === 'AbortError') return true;
  return true;
}

async function markAccepted(db, leadId, providerReceiptId, nowIso) {
  await db
    .prepare(
      `UPDATE lead_submissions
       SET delivery_status = ?,
           delivery_receipt_id = ?,
           delivered_at = ?,
           delivery_lease_until_ms = 0,
           delivery_last_error = ''
       WHERE id = ?`
    )
    .bind(DELIVERY_STATUS.ACCEPTED, providerReceiptId, nowIso, leadId)
    .run();
}

async function markFailedRetryable(db, leadId, errorCode) {
  await db
    .prepare(
      `UPDATE lead_submissions
       SET delivery_status = ?,
           delivery_lease_until_ms = 0,
           delivery_last_error = ?
       WHERE id = ? AND delivery_status != ?`
    )
    .bind(DELIVERY_STATUS.FAILED_RETRYABLE, String(errorCode || 'send_failed').slice(0, 160), leadId, DELIVERY_STATUS.ACCEPTED)
    .run();
}

async function markAmbiguousTimeout(db, leadId, cooldownUntilMs, errorCode) {
  await db
    .prepare(
      `UPDATE lead_submissions
       SET delivery_status = ?,
           delivery_lease_until_ms = ?,
           delivery_last_error = ?
       WHERE id = ? AND delivery_status != ?`
    )
    .bind(
      DELIVERY_STATUS.AMBIGUOUS_TIMEOUT,
      cooldownUntilMs,
      String(errorCode || 'ambiguous_timeout').slice(0, 160),
      leadId,
      DELIVERY_STATUS.ACCEPTED
    )
    .run();
}

function getTransportCapabilities(env, deliveryMode) {
  if (deliveryMode === 'staging_sink') {
    const customFn = env.SEND_NOTIFICATION || env.ON_STAGING_DELIVERY;
    // Default staging sink (or a sender declaring supportsIdempotencyKey !== false when using SEND_STAGING_NOTIFICATION)
    if (env.SEND_NOTIFICATION) {
      return {
        supportsIdempotencyKey: env.SEND_NOTIFICATION.supportsIdempotencyKey === true,
      };
    }
    if (customFn && customFn.supportsIdempotencyKey === false) {
      return { supportsIdempotencyKey: false };
    }
    return { supportsIdempotencyKey: true };
  }

  // Production default: Cloudflare Email Routing binding. No idempotency key, bounded replay after ambiguity.
  if (deliveryMode === 'cloudflare_email') {
    return { supportsIdempotencyKey: false, ambiguousReplayLimit: MAX_CLOUDFLARE_EMAIL_ATTEMPTS };
  }

  // Optional Resend mode: Resend enforces Idempotency-Key natively.
  if (env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_RECIPIENT_EMAIL) {
    return { supportsIdempotencyKey: true };
  }
  return { supportsIdempotencyKey: false };
}

// True when a send may be repeated after a prior attempt ended without a confirmed outcome.
function canReplayAfterAmbiguity(env, deliveryMode, row) {
  const caps = getTransportCapabilities(env, deliveryMode);
  if (caps.supportsIdempotencyKey) return true;
  const limit = Number(caps.ambiguousReplayLimit || 0);
  return limit > 0 && Number(row.delivery_attempts || 0) < limit;
}

async function dispatchToProvider(row, env, { sendFetch, idempotencyKey, attempt }) {
  const deliveryMode = env.CONTACT_DELIVERY_MODE || 'staging_sink';
  const msg = buildNotificationMessageFromRow(row);

  if (deliveryMode === 'staging_sink') {
    const inquiryPayload = {
      leadId: row.id,
      submissionId: row.submission_id,
      idempotencyKey,
      attempt,
      firmName: row.firm_name,
      firmWebsite: row.firm_website,
      contactName: row.contact_name,
      workEmail: row.work_email,
      matterTypes: msg.matters,
      bottleneck: row.bottleneck,
      problemNote: row.problem_note,
      sourceBucket: row.source_bucket,
      landingPage: row.landing_page,
      contentId: row.content_id,
    };

    if (typeof env.SEND_NOTIFICATION === 'function') {
      const res = await env.SEND_NOTIFICATION(inquiryPayload);
      if (!res || res.accepted !== true || !res.receiptId) {
        if (res && res.inFlight === true) {
          return { outcome: 'in_flight', errorCode: 'provider_in_flight' };
        }
        if (res && res.ambiguous === true) {
          return { outcome: 'ambiguous', errorCode: res.errorCode || 'staging_ambiguous' };
        }
        return { outcome: 'rejected', errorCode: (res && res.errorCode) || 'staging_rejected' };
      }
      return { outcome: 'accepted', receiptId: String(res.receiptId) };
    }

    if (typeof env.ON_STAGING_DELIVERY === 'function') {
      const res = await env.ON_STAGING_DELIVERY(inquiryPayload);
      if (res && res.accepted === false) {
        return { outcome: 'rejected', errorCode: res.errorCode || 'staging_sink_rejected' };
      }
      const receiptId = (res && res.receiptId) || `staging_sink_${row.submission_id.slice(0, 8)}`;
      return { outcome: 'accepted', receiptId };
    }

    return {
      outcome: 'accepted',
      receiptId: `staging_sink_${row.submission_id.slice(0, 8)}`,
    };
  }

  // Optional Resend HTTP transport (supports Idempotency-Key deduplication on retries).
  // Skipped when CONTACT_DELIVERY_MODE is "cloudflare_email".
  if (deliveryMode !== 'cloudflare_email' && env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_RECIPIENT_EMAIL) {
    const emailRes = await sendFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_RECIPIENT_EMAIL],
        reply_to: msg.replyTo,
        subject: msg.subject,
        text: msg.text,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    // Resend returns 409 when an identical Idempotency-Key request is still in-flight upstream
    if (emailRes.status === 409) {
      return { outcome: 'in_flight', errorCode: 'resend_concurrent_in_flight' };
    }

    if (!emailRes.ok) {
      return { outcome: 'rejected', errorCode: `resend_http_${emailRes.status}` };
    }

    let receipt;
    try {
      receipt = await emailRes.json();
    } catch {
      return { outcome: 'ambiguous', errorCode: 'resend_2xx_invalid_json' };
    }

    if (!receipt || typeof receipt.id !== 'string' || !receipt.id.trim()) {
      return { outcome: 'ambiguous', errorCode: 'resend_2xx_missing_receipt_id' };
    }

    return { outcome: 'accepted', receiptId: receipt.id.trim() };
  }

  // Cloudflare Email Routing binding (production transport; non-idempotent, stable Message-ID per submission)
  if (env.EMAIL && env.CONTACT_RECIPIENT_EMAIL) {
    const senderAddr = env.CONTACT_CF_SENDER || 'hello@taxattorneymarketing.com';
    const recipientAddr = env.CONTACT_RECIPIENT_EMAIL;
    const rawMime = [
      `From: Tax Attorney Marketing by Bidview <${senderAddr}>`,
      `To: ${recipientAddr}`,
      `Reply-To: ${msg.replyTo}`,
      `Message-ID: <${row.submission_id}@taxattorneymarketing.com>`,
      `Subject: ${msg.subject}`,
      `MIME-Version: 1.0`,
      `Content-Type: text/plain; charset=UTF-8`,
      ``,
      msg.text,
    ].join('\r\n');

    const EmailMessage = env.EMAIL_MESSAGE_CLASS || (await import('cloudflare:email')).EmailMessage;
    try {
      await env.EMAIL.send(new EmailMessage(senderAddr, recipientAddr, rawMime));
      return { outcome: 'accepted', receiptId: `cf_email_${row.submission_id.slice(0, 8)}` };
    } catch (cfErr) {
      const msgText = String((cfErr && cfErr.message) || '');
      const isTimeout =
        (cfErr && (cfErr.name === 'TimeoutError' || cfErr.name === 'AbortError')) ||
        /timed?\s*out/i.test(msgText);
      return isTimeout
        ? { outcome: 'ambiguous', errorCode: 'cf_email_timeout' }
        : { outcome: 'rejected', errorCode: `cf_email_rejected: ${msgText}`.slice(0, 160) };
    }
  }

  return { outcome: 'missing_config', errorCode: 'missing_notification_provider_config' };
}

async function deliverStoredInquiry(row, env, { sendFetch, nowMs, isRetry }) {
  if (isAcceptedRow(row)) {
    return jsonReply(200, {
      ok: true,
      saved: true,
      delivered: true,
      duplicate: true,
      receiptId: row.id,
      message: `Received. Your firm inquiry (${row.id}) has already been recorded.`,
    });
  }

  const leaseDurationMs = Number(env.CONTACT_SEND_LEASE_MS ?? DEFAULT_SEND_LEASE_MS);
  const ambiguousCooldownMs = Number(env.CONTACT_AMBIGUOUS_COOLDOWN_MS ?? DEFAULT_AMBIGUOUS_COOLDOWN_MS);
  const leaseExpiresAt = nowMs + leaseDurationMs;

  // If another request holds an active send lease (or ambiguous timeout grace cooldown), do not send concurrently.
  if (Number(row.delivery_lease_until_ms || 0) > nowMs) {
    return jsonReply(409, {
      ok: false,
      saved: true,
      delivered: false,
      inFlight: true,
      receiptId: row.id,
      error:
        'Your inquiry is saved and notification delivery is currently in progress. Please wait a few seconds before retrying.',
    });
  }

  const priorAttemptWasAmbiguous =
    row.delivery_status === DELIVERY_STATUS.AMBIGUOUS_TIMEOUT ||
    row.delivery_status === DELIVERY_STATUS.SENDING;

  // Atomically claim the send lease in D1 so overlapping retries cannot both dispatch.
  let claimRes;
  try {
    claimRes = await env.DB.prepare(
      `UPDATE lead_submissions
       SET delivery_status = ?,
           delivery_lease_until_ms = ?,
           delivery_attempts = delivery_attempts + 1
       WHERE id = ?
         AND delivery_status IN (?, ?, ?, ?)
         AND delivery_lease_until_ms <= ?`
    )
      .bind(
        DELIVERY_STATUS.SENDING,
        leaseExpiresAt,
        row.id,
        DELIVERY_STATUS.SAVED_PENDING,
        DELIVERY_STATUS.FAILED_RETRYABLE,
        DELIVERY_STATUS.AMBIGUOUS_TIMEOUT,
        DELIVERY_STATUS.SENDING,
        nowMs
      )
      .run();
  } catch {
    return jsonReply(503, {
      ok: false,
      saved: true,
      delivered: false,
      receiptId: row.id,
      error: 'Could not coordinate notification delivery right now. Please retry.',
    });
  }

  const claimedChanges = Number(claimRes?.meta?.changes ?? 0);
  if (claimedChanges === 0) {
    const latest = await env.DB.prepare('SELECT * FROM lead_submissions WHERE id = ? LIMIT 1')
      .bind(row.id)
      .first();

    if (isAcceptedRow(latest)) {
      return jsonReply(200, {
        ok: true,
        saved: true,
        delivered: true,
        duplicate: true,
        receiptId: latest.id,
        message: `Received. Your firm inquiry (${latest.id}) has been recorded.`,
      });
    }

    return jsonReply(409, {
      ok: false,
      saved: true,
      delivered: false,
      inFlight: true,
      receiptId: row.id,
      error:
        'Your inquiry is saved and notification delivery is currently in progress. Please wait a few seconds before retrying.',
    });
  }

  const attemptNumber = Number(row.delivery_attempts || 0) + 1;
  const idempotencyKey = row.delivery_idempotency_key || `tam-contact-${row.submission_id}`;
  const deliveryMode = env.CONTACT_DELIVERY_MODE || 'staging_sink';

  // If the prior attempt ended ambiguously (timeout / dropped response / expired in-flight lease):
  // 1. Reconcile against provider status lookup first if available.
  // 2. Otherwise only replay if the active transport enforces Idempotency-Key deduplication.
  if (priorAttemptWasAmbiguous) {
    if (typeof env.CHECK_DELIVERY_STATUS === 'function') {
      try {
        const check = await env.CHECK_DELIVERY_STATUS({
          leadId: row.id,
          submissionId: row.submission_id,
          idempotencyKey,
        });

        if (check && check.status === 'accepted' && check.receiptId) {
          await markAccepted(env.DB, row.id, String(check.receiptId), new Date(nowMs).toISOString());
          return jsonReply(200, {
            ok: true,
            saved: true,
            delivered: true,
            recovered: true,
            receiptId: row.id,
            message: `Received. Your firm inquiry (${row.id}) has been recorded.`,
          });
        }

        if (check && check.status === 'in_flight') {
          await markAmbiguousTimeout(env.DB, row.id, nowMs + ambiguousCooldownMs, 'reconcile_still_in_flight');
          return jsonReply(409, {
            ok: false,
            saved: true,
            delivered: false,
            inFlight: true,
            receiptId: row.id,
            error:
              'Your inquiry is saved and notification delivery is still processing. Please wait a moment and retry.',
          });
        }

        if (!check || check.status !== 'not_found') {
          if (!canReplayAfterAmbiguity(env, deliveryMode, row)) {
            await markAmbiguousTimeout(
              env.DB,
              row.id,
              nowMs + ambiguousCooldownMs,
              'ambiguous_unverified_non_idempotent_transport'
            );
            return jsonReply(502, {
              ok: false,
              saved: true,
              delivered: false,
              ambiguous: true,
              receiptId: row.id,
              error:
                'Your inquiry is saved, but the prior delivery attempt could not be verified yet. Automatic duplicate resend was blocked.',
            });
          }
        }
      } catch {
        // Fall through to idempotency capability check below
        if (!canReplayAfterAmbiguity(env, deliveryMode, row)) {
          await markAmbiguousTimeout(env.DB, row.id, nowMs + ambiguousCooldownMs, 'reconcile_check_failed');
          return jsonReply(502, {
            ok: false,
            saved: true,
            delivered: false,
            ambiguous: true,
            receiptId: row.id,
            error:
              'Your inquiry is saved, but delivery confirmation is still unavailable. Automatic duplicate resend was blocked.',
          });
        }
      }
    } else {
      if (!canReplayAfterAmbiguity(env, deliveryMode, row)) {
        await markAmbiguousTimeout(
          env.DB,
          row.id,
          nowMs + ambiguousCooldownMs,
          'ambiguous_prior_attempt_non_idempotent_transport'
        );
        return jsonReply(502, {
          ok: false,
          saved: true,
          delivered: false,
          ambiguous: true,
          receiptId: row.id,
          error:
            'Your inquiry is saved, but the prior notification attempt timed out without confirmation. Automatic duplicate resend was blocked.',
        });
      }
    }
  }

  try {
    const dispatchResult = await dispatchToProvider(row, env, {
      sendFetch,
      idempotencyKey,
      attempt: attemptNumber,
    });

    if (dispatchResult.outcome === 'accepted') {
      await markAccepted(env.DB, row.id, dispatchResult.receiptId, new Date(nowMs).toISOString());
      return jsonReply(200, {
        ok: true,
        saved: true,
        delivered: true,
        recovered: isRetry,
        environment: row.environment,
        receiptId: row.id,
        message: `Received. Your firm inquiry (${row.id}) has been recorded.`,
      });
    }

    if (dispatchResult.outcome === 'missing_config') {
      await markFailedRetryable(env.DB, row.id, dispatchResult.errorCode);
      return jsonReply(503, {
        ok: false,
        saved: true,
        delivered: false,
        receiptId: row.id,
        error:
          'Your inquiry is saved, but notification routing is not configured yet. Please retry shortly.',
      });
    }

    if (dispatchResult.outcome === 'in_flight') {
      await markAmbiguousTimeout(env.DB, row.id, nowMs + ambiguousCooldownMs, dispatchResult.errorCode);
      return jsonReply(409, {
        ok: false,
        saved: true,
        delivered: false,
        inFlight: true,
        receiptId: row.id,
        error:
          'Your inquiry is saved and notification delivery is still in progress. Please wait a moment and retry.',
      });
    }

    if (dispatchResult.outcome === 'ambiguous') {
      await markAmbiguousTimeout(env.DB, row.id, nowMs + ambiguousCooldownMs, dispatchResult.errorCode);
      return jsonReply(502, {
        ok: false,
        saved: true,
        delivered: false,
        ambiguous: true,
        receiptId: row.id,
        error:
          'Your inquiry is saved, but we could not confirm notification acceptance. Click Retry Firm Inquiry to verify.',
      });
    }

    // Explicit non-acceptance ('rejected')
    await markFailedRetryable(env.DB, row.id, dispatchResult.errorCode);
    return jsonReply(502, {
      ok: false,
      saved: true,
      delivered: false,
      receiptId: row.id,
      error:
        'Your inquiry is saved, but notification delivery failed. Click Retry Firm Inquiry to send again.',
    });
  } catch (err) {
    if (isAmbiguousTransportError(err)) {
      await markAmbiguousTimeout(
        env.DB,
        row.id,
        nowMs + ambiguousCooldownMs,
        (err && (err.code || err.name)) || 'transport_timeout'
      );
      return jsonReply(504, {
        ok: false,
        saved: true,
        delivered: false,
        ambiguous: true,
        receiptId: row.id,
        error:
          'Your inquiry is saved, but the notification service timed out before confirming receipt. Click Retry Firm Inquiry to confirm.',
      });
    }

    await markFailedRetryable(env.DB, row.id, (err && (err.code || err.name)) || 'pre_dispatch_error');
    return jsonReply(502, {
      ok: false,
      saved: true,
      delivered: false,
      receiptId: row.id,
      error:
        'Your inquiry is saved, but notification delivery could not be completed. Click Retry Firm Inquiry to try again.',
    });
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

  const nowMs = typeof env.NOW_MS === 'function' ? Number(env.NOW_MS()) : Date.now();

  // Check if this submissionId was already saved in D1.
  // If found, check whether notification was actually accepted; if unresolved, recover delivery using the stored row.
  let existing;
  try {
    existing = await env.DB.prepare('SELECT * FROM lead_submissions WHERE submission_id = ? LIMIT 1')
      .bind(submissionId)
      .first();
  } catch {
    return jsonReply(503, { error: 'Unable to verify submission state. Please retry.' });
  }

  if (existing) {
    if (
      existing.moderation_status === 'flagged_honeypot' ||
      existing.delivery_status === DELIVERY_STATUS.SUPPRESSED_SPAM
    ) {
      return jsonReply(202, {
        ok: true,
        flagged: true,
        saved: true,
        delivered: false,
        duplicate: true,
        receiptId: existing.id,
        message: 'Submission logged for review.',
      });
    }

    return deliverStoredInquiry(existing, env, {
      sendFetch,
      nowMs,
      isRetry: true,
    });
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

  const contentReason = quarantineReason(cleanProblem, true);
  const isFlaggedSpam = Boolean(fax_number.trim() || contentReason);
  const environment = env.ENVIRONMENT || 'staging';
  const nowIso = new Date(nowMs).toISOString();
  const leadId = `tam_${submissionId.slice(0, 8)}`;
  const idempotencyKey = `tam-contact-${submissionId}`;
  const sourceBucket = classifySourceBucket({ utmSource, utmMedium, contentId });
  const leadStage = isFlaggedSpam ? 'flagged_spam' : 'unique_submission';
  const moderationStatus = fax_number.trim() ? 'flagged_honeypot'
    : contentReason ? `flagged_${contentReason}` : 'clean';
  const initialDeliveryStatus = isFlaggedSpam
    ? DELIVERY_STATUS.SUPPRESSED_SPAM
    : DELIVERY_STATUS.SAVED_PENDING;

  // Insert once per submission_id (ON CONFLICT DO NOTHING prevents racing initial inserts from failing or duplicating).
  let insertChanges = 0;
  try {
    const insertRes = await env.DB.prepare(
      `INSERT INTO lead_submissions (
        id, submission_id, firm_name, firm_website, contact_name, work_email,
        matter_types_json, bottleneck, problem_note, landing_page, submitted_from_page,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content, content_id,
        source_bucket, lead_stage, moderation_status, environment, delivery_status,
        delivery_receipt_id, created_at, delivery_attempts, delivery_lease_until_ms,
        delivery_idempotency_key, delivery_last_error, delivered_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, '', '')
      ON CONFLICT(submission_id) DO NOTHING`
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
        initialDeliveryStatus,
        '',
        nowIso,
        idempotencyKey
      )
      .run();
    insertChanges = Number(insertRes?.meta?.changes ?? 0);
  } catch {
    return jsonReply(503, {
      error: 'Could not store your inquiry right now. Please retry.',
    });
  }

  let storedRow;
  try {
    storedRow = await env.DB.prepare('SELECT * FROM lead_submissions WHERE submission_id = ? LIMIT 1')
      .bind(submissionId)
      .first();
  } catch {
    return jsonReply(503, {
      error: 'Could not load stored inquiry state. Please retry.',
    });
  }

  if (!storedRow) {
    return jsonReply(503, {
      error: 'Could not confirm inquiry persistence. Please retry.',
    });
  }

  // Flagged submissions stop here: stored as flagged for audit, never routed to inbox.
  if (
    storedRow.moderation_status === 'flagged_honeypot' ||
    storedRow.delivery_status === DELIVERY_STATUS.SUPPRESSED_SPAM
  ) {
    return jsonReply(202, {
      ok: true,
      flagged: true,
      saved: true,
      delivered: false,
      receiptId: storedRow.id,
      message: 'Submission logged for review.',
    });
  }

  return deliverStoredInquiry(storedRow, env, {
    sendFetch,
    nowMs,
    isRetry: insertChanges === 0,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const canonicalHost = (env.CANONICAL_HOST || 'taxattorneymarketing.com').toLowerCase();
    const requestHost = url.hostname.toLowerCase();
    const isProductionHost = requestHost === canonicalHost && env.ENVIRONMENT === 'production';

    // One hop to the canonical URL: https, apex host, and a trailing slash on page paths.
    // Doing these separately would chain (http /seo -> https /seo -> https /seo/).
    const redirect = canonicalRedirect(request, canonicalHost);
    if (redirect) {
      return Response.redirect(redirect.location, redirect.status);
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
      const apiRes = await handleContactRequest(request, env, env.SEND_FETCH || fetch);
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
    headers.set('Cache-Control', cacheControlForPath(url.pathname, assetResponse.status));

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
