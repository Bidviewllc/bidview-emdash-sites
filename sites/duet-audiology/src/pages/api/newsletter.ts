// POST /api/newsletter/
// Saves newsletter signups to D1 and sends a notification email via Resend if configured.
import type { APIRoute } from 'astro';
// @ts-ignore — virtual module provided by Cloudflare runtime
import { env as cfEnv } from 'cloudflare:workers';

export const prerender = false;

const JSON_HEADERS = { 'Content-Type': 'application/json' };

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

async function saveSubscriber(workerEnv: any, email: string): Promise<boolean> {
  const db = workerEnv?.DB;
  if (!db) return false;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          created_at TEXT NOT NULL
        )`
      )
      .run();
    await db
      .prepare(
        `INSERT OR IGNORE INTO newsletter_subscribers (id, email, created_at)
         VALUES (?, ?, datetime('now'))`
      )
      .bind(crypto.randomUUID(), email.toLowerCase())
      .run();
    return true;
  } catch (err) {
    console.error('Newsletter D1 save failed:', err);
    return false;
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'invalid_json' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    // Honeypot: silently accept bot submissions.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS });
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    if (!email || email.length > 254 || !isEmail(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'invalid_email' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const saved = await saveSubscriber(cfEnv, email);

    const apiKey: string = (cfEnv as any)?.RESEND_API_KEY || '';
    const from: string = (cfEnv as any)?.RESEND_FROM || 'Duet Hearing <appointments@duethearing.com>';
    const to: string = (cfEnv as any)?.RESEND_TO || 'info@duethearing.com';

    let emailed = false;
    if (apiKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from,
            to: [to],
            reply_to: email,
            subject: `New newsletter signup — ${email}`,
            text: `New newsletter subscriber from duethearing.com:\n\nEmail: ${email}\n`,
          }),
        });
        emailed = resendRes.ok;
        if (!resendRes.ok) {
          console.error('Newsletter Resend failed:', resendRes.status);
        }
      } catch (err) {
        console.error('Newsletter Resend error:', err);
      }
    }

    if (!saved && !emailed) {
      return new Response(JSON.stringify({ ok: false, error: 'storage_unavailable' }), {
        status: 503,
        headers: JSON_HEADERS,
      });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: 'server_error', detail: String(err?.message || err).slice(0, 200) }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
    status: 405,
    headers: JSON_HEADERS,
  });
