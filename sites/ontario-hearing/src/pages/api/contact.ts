export const prerender = false;

import { env } from "cloudflare:workers";
import { quarantineReason } from "../../lib/contactSpam.ts";

const LEAD_TO   = "info@ontariohearing.com";
const LEAD_FROM = "noreply@bidview.net";
const SITE      = "Ontario Hearing Center";
const THANK_YOU = "/thank-you-for-contacting-us/";
const RESEND_API = "https://api.resend.com/emails";
const TURNSTILE_HOSTNAMES = new Set(["ontariohearing.com", "www.ontariohearing.com"]);
const TURNSTILE_RETRY = "Security check failed. Please go back and try again.";
const TURNSTILE_UNAVAILABLE = "The security check is temporarily unavailable. Please try again in a moment.";

function esc(s: string): string {
	return (s || "").replace(/[\r\n]+/g, " ").trim();
}
function redirectTo(path: string, base: string): Response {
	return new Response(null, { status: 303, headers: { Location: new URL(path, base).toString() } });
}
async function saveToD1(d: Record<string, string>): Promise<void> {
	const db = (env as any).DB;
	if (!db) return;
	try {
		await db.prepare(
			`CREATE TABLE IF NOT EXISTS contact_submissions (
				id TEXT PRIMARY KEY, name TEXT, email TEXT, phone TEXT,
				extra TEXT, message TEXT, created_at TEXT
			)`
		).run();
		await db
			.prepare(
				`INSERT INTO contact_submissions (id, name, email, phone, extra, message, created_at)
				 VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`
			)
			.bind(crypto.randomUUID(), d.name, d.email, d.phone, d.extra || "", d.message)
			.run();
	} catch (err) {
		console.error("D1 save failed (non-fatal):", err);
	}
}

// Keep suspected pitches out of both the normal lead list and notifications.
async function quarantine(d: Record<string, string>, reason: string): Promise<boolean> {
	const db = (env as any).DB;
	if (!db) return false;
	try {
		await db.prepare(
			`CREATE TABLE IF NOT EXISTS contact_quarantine (
				id TEXT PRIMARY KEY, name TEXT, email TEXT, phone TEXT,
				extra TEXT, message TEXT, created_at TEXT NOT NULL, reason TEXT NOT NULL
			)`
		).run();
		const result = await db.prepare(
			`INSERT INTO contact_quarantine (id, name, email, phone, extra, message, created_at, reason)
			 VALUES (?, ?, ?, ?, ?, ?, datetime('now'), ?)`
		).bind(crypto.randomUUID(), d.name, d.email, d.phone, d.extra, d.message, reason).run();
		return result.success && result.meta.changes === 1;
	} catch {
		return false;
	}
}

export async function POST({ request }: { request: Request }) {
	const ct = request.headers.get("content-type") || "";
	const wantsJson = ct.includes("application/json");
	const data: Record<string, unknown> = {};

	try {
		if (wantsJson) {
			Object.assign(data, await request.json());
		} else {
			const form = await request.formData();
			form.forEach((v, k) => { if (typeof v === "string") data[k] = v; });
		}
	} catch {
		return new Response("Bad request", { status: 400 });
	}

	const ok = () => wantsJson
		? new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "content-type": "application/json" } })
		: redirectTo(THANK_YOU, request.url);
	const fail = (msg: string, status: number) => wantsJson
		? new Response(JSON.stringify({ ok: false, error: msg }), { status, headers: { "content-type": "application/json" } })
		: new Response(msg, { status });

	// Silently discard spam caught by the honeypot.
	if (typeof data.website === "string" && data.website.trim()) {
		return redirectTo(THANK_YOU, request.url);
	}

	const getRaw = (key: string) => {
		const value = data[key];
		return typeof value === "string" ? value.trim() : "";
	};
	const get = (key: string) => esc(getRaw(key));

	const firstName = get("firstName");
	const lastName  = get("lastName");
	const name      = [firstName, lastName].filter(Boolean).join(" ");
	const email     = get("email");
	const phone     = get("phone");
	const reason    = get("reason");
	const message   = getRaw("message");

	if (!firstName || !email || !message) {
		return fail("Please complete your name, email, and message.", 400);
	}

	const token = getRaw("cf-turnstile-response");
	if (!token || token.length > 2048) return fail(TURNSTILE_RETRY, 400);

	const secret = (env as { TURNSTILE_SECRET?: string }).TURNSTILE_SECRET;
	if (!secret) {
		console.error("Ontario contact form: TURNSTILE_SECRET is not configured");
		return fail(TURNSTILE_UNAVAILABLE, 503);
	}

	try {
		const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ secret, response: token }),
			signal: AbortSignal.timeout(5000),
		});
		if (!response.ok) {
			console.error("Ontario contact form: Turnstile returned status", response.status);
			return fail(TURNSTILE_UNAVAILABLE, 503);
		}

		const result = await response.json() as {
			success?: boolean;
			action?: string;
			hostname?: string;
			"error-codes"?: string[];
		};
		if (result["error-codes"]?.some(code => ["internal-error", "missing-input-secret", "invalid-input-secret"].includes(code))) {
			console.error("Ontario contact form: Turnstile could not verify submissions");
			return fail(TURNSTILE_UNAVAILABLE, 503);
		}
		if (result.success !== true || result.action !== "contact" || !TURNSTILE_HOSTNAMES.has(result.hostname ?? "")) {
			return fail(TURNSTILE_RETRY, 400);
		}
	} catch {
		console.error("Ontario contact form: Turnstile verification request failed");
		return fail(TURNSTILE_UNAVAILABLE, 503);
	}

	const submission = { name, email, phone, extra: reason, message };
	const match = quarantineReason(message);
	if (match) {
		if (!(await quarantine(submission, match))) {
			console.error("Ontario contact form: quarantine storage unavailable");
			return fail("Unable to save your message. Please try again later.", 503);
		}
		return ok();
	}

	await saveToD1(submission);

	const textBody = [
		`Name:    ${name}`,
		`Email:   ${email}`,
		phone  ? `Phone:   ${phone}`  : null,
		reason ? `Topic:   ${reason}` : null,
		"",
		"Message:",
		message,
		"",
		`— Submitted via ${SITE} contact form`,
	].filter((l) => l !== null).join("\n");

	const resendKey = (env as any).RESEND_API_KEY;
	if (!resendKey) {
		console.error("RESEND_API_KEY not configured — lead saved to D1 only");
		return ok();
	}

	try {
		const res = await fetch(RESEND_API, {
			method: "POST",
			headers: {
				"Authorization": `Bearer ${resendKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from: `${SITE} <${LEAD_FROM}>`,
				to: [LEAD_TO],
				reply_to: `${name} <${email}>`,
				subject: `New Lead — ${name}`,
				text: textBody,
			}),
		});
		if (!res.ok) {
			const err = await res.text();
			console.error("Resend send failed (lead in D1):", res.status, err);
		}
	} catch (err) {
		console.error("Resend fetch failed (lead in D1):", err);
	}

	return ok();
}

export function GET() {
	return new Response("Method not allowed", { status: 405 });
}
