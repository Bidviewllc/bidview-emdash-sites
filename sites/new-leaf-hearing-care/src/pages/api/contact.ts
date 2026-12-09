import type { APIRoute } from 'astro';
import { CONTACT } from '../../data/pricing';
import { saveSubmission, markDelivery } from '../../lib/formSubmissions';

// Native contact-form lead capture for /contact-us/.
// Mirrors /api/pricing-lead: saves every lead to D1 (`form_submissions`) first,
// then sends a plain-text + HTML notification via Resend (`RESEND_API_KEY`).
const FROM = 'New Leaf Hearing Care <noreply@bidview.net>';
const NOTIFY_EMAILS = CONTACT.leadNotify;
const ALLOWED_OFFICES = new Set(['Arvada', 'Littleton', 'Either office']);

interface ContactBody {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  office?: string;
  topic?: string;
  message?: string;
  website?: string;
}

function clean(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen) : '';
}

function cleanMultiline(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function getResendApiKey(): Promise<{ key?: string; inWorkers: boolean }> {
  try {
    const mod = await import('cloudflare:workers');
    const key = (mod as { env?: Record<string, unknown> }).env?.RESEND_API_KEY;
    return { key: typeof key === 'string' && key ? key : undefined, inWorkers: true };
  } catch {
    return { key: undefined, inWorkers: false };
  }
}

export const POST: APIRoute = async ({ request }) => {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot: silently accept spam without storing or emailing.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return Response.json({ ok: true });
  }

  const firstName = clean(body.firstName, 100);
  const lastName = clean(body.lastName, 100);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 40);
  const rawOffice = clean(body.office, 40);
  const office = ALLOWED_OFFICES.has(rawOffice) ? rawOffice : 'Either office';
  const topic = clean(body.topic, 120);
  const message = cleanMultiline(body.message, 2000);

  if (!firstName || !lastName || !email) {
    return Response.json({ error: 'Please enter your first name, last name, and email address.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  // Save to D1 before attempting email delivery so no lead is ever lost.
  const submissionId = await saveSubmission({
    source: 'contact-form',
    firstName,
    lastName,
    email,
    phone: phone || undefined,
    payload: { office, topic: topic || null, message: message || null },
    request,
  });

  const text = [
    'New contact form submission from newleafhearing.com/contact-us/',
    '',
    `Name: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Phone: ${phone || 'not provided'}`,
    `Preferred office: ${office}`,
    topic ? `Topic: ${topic}` : null,
    '',
    message ? `Message:\n${message}` : 'Message: (none)',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const html = `
<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1c2020;">
  <p style="margin:0 0 12px;"><strong>New contact request — New Leaf Hearing Care (${escapeHtml(office)})</strong></p>
  <p style="margin:0 0 12px;">
    <strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}<br>
    <strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br>
    <strong>Phone:</strong> ${phone ? escapeHtml(phone) : 'not provided'}<br>
    <strong>Preferred office:</strong> ${escapeHtml(office)}${topic ? `<br><strong>Topic:</strong> ${escapeHtml(topic)}` : ''}
  </p>
  ${message ? `<p style="margin:0 0 12px;"><strong>Message:</strong><br>${escapeHtml(message).replace(/\n/g, '<br>')}</p>` : ''}
</div>`.trim();

  const { key, inWorkers } = await getResendApiKey();
  if (!key) {
    if (inWorkers) {
      console.error('[contact] RESEND_API_KEY missing on this worker');
      await markDelivery(submissionId, 'failed', 'RESEND_API_KEY missing on this worker');
      return Response.json({ error: 'Email unavailable' }, { status: 500 });
    }
    console.log('[contact] DEV — practice email:\n' + text);
    return Response.json({ ok: true, dev: true });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: NOTIFY_EMAILS,
        reply_to: email,
        subject: `Contact form (${office}): ${firstName} ${lastName}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Resend ${res.status}: ${detail}`);
    }
    await markDelivery(submissionId, 'sent');
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[contact] practice send failed:', err);
    await markDelivery(submissionId, 'failed', String(err));
    return Response.json({ error: 'Email unavailable' }, { status: 500 });
  }
};

export const GET: APIRoute = () =>
  Response.json({ error: 'Method not allowed' }, { status: 405 });
