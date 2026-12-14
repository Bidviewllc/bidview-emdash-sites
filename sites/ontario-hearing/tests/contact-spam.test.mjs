import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { quarantineReason } from "../src/lib/contactSpam.ts";

// Exercise the actual route with local SQLite and no network.
const stub = "data:text/javascript,export const env = {}";
const hooks = registerHooks({
	resolve(specifier, context, next) {
		return specifier === "cloudflare:workers" ? { url: stub, shortCircuit: true } : next(specifier, context);
	},
});
const { env } = await import(stub);
const { POST } = await import("../src/pages/api/contact.ts");
hooks.deregister();

const pitches = [
	["Queremos publicar una noticia de su empresa en periódicos digitales.", "press-placement"],
	["PUBLICAR una noticia en PERIÓDICOS\nDIGITALES con visibilidad en Google y ChatGPT", "press-placement"],
	["We publish press releases in 50 news outlets.", "press-placement"],
	["Website Marketing Audit for $195", "marketing-audit"],
	["We offer SEO services and backlinks.", "search-marketing"],
	["Our team can improve your ChatGPT visibility.", "search-marketing"],
	["Read the news and earn $50,000 per month https://example.org", "income-promotion"],
	[Array.from({ length: 6 }, (_, i) => 'https://example.org/item/' + i).join('\n'), "bulk-links"],
];
const inquiries = [
	"Which models do you stock? https://example.org/a https://example.org/b https://example.org/c",
	"Quiero programar una prueba de audición. Los encontré en Google.",
	"I found your website on ChatGPT. Does a hearing test cost $195?",
	"Do you offer free hearing tests? Could we schedule a call about insurance?",
	"I work in marketing. Could you adjust my hearing aids?",
	"Is this model compatible? https://example.org/devices/42",
	"Does your team treat tinnitus? I read a newspaper article about it.",
	"Please send details about the reviewed product. Title: Hearing aid review.",
];

test("recognizes campaigns without using language, price, or referral source alone", () => {
	for (const [message, reason] of pitches) assert.equal(quarantineReason(message), reason);
	for (const message of inquiries) assert.equal(quarantineReason(message), null);
});

function setup(t) {
	const sql = new DatabaseSync(":memory:");
	t.after(() => sql.close());
	env.DB = {
		prepare(query) {
			const stmt = sql.prepare(query);
			let params = [];
			return {
				bind(...values) { params = values; return this; },
				async run() { return { success: true, meta: stmt.run(...params) }; },
			};
		},
	};
	env.TURNSTILE_SECRET = "fake";
	env.RESEND_API_KEY = "fake";
	const state = { sql, emails: [], verified: true, checks: 0 };
	t.mock.method(globalThis, "fetch", async (url, opts) => {
		if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
			state.checks++;
			return Response.json({ success: state.verified, action: "contact", hostname: "ontariohearing.com" });
		}
		state.emails.push({ url, body: JSON.parse(opts.body) });
		return Response.json({});
	});
	return state;
}

function submit(message, json = false, fields = {}) {
	const data = {
		firstName: "Example", lastName: "Visitor", email: "visitor@example.org",
		reason: "Schedule a hearing test", phone: "5550100", message,
		"cf-turnstile-response": "test", ...fields,
	};
	return POST({ request: new Request("https://ontariohearing.com/api/contact", {
		method: "POST", body: json ? JSON.stringify(data) : new URLSearchParams(data),
		headers: json ? { "content-type": "application/json" } : {},
	}) });
}

test("repeated catalog links require distinct paths on a known host", () => {
	const urls = ["one", "two", "three"].map(path => "https://www.staldekor.ru/" + path);
	assert.equal(quarantineReason(urls.join(" ")), "bulk-links");
	assert.equal(quarantineReason(Array(6).fill(urls[0]).join(" ")), null);
	assert.equal(quarantineReason(urls.join(" ").replaceAll(".ru/", ".ru.example.org/")), null);
});

test("quarantine preserves the submission and gives the same success response without email", async t => {
	const state = setup(t);
	for (const [i, [message, reason]] of pitches.entries()) {
		const res = await submit(message, i % 2 === 0);
		if (i % 2 === 0) assert.deepEqual(await res.json(), { ok: true });
		else assert.equal(res.headers.get("location"), "https://ontariohearing.com/thank-you-for-contacting-us/");
		const row = state.sql.prepare("SELECT * FROM contact_quarantine WHERE message=?").get(message);
		assert.deepEqual([row.name, row.email, row.phone, row.extra, row.reason],
			["Example Visitor", "visitor@example.org", "5550100", "Schedule a hearing test", reason]);
		assert.ok(row.id && row.created_at);
	}
	assert.equal(state.checks, pitches.length);
	assert.equal(state.emails.length, 0);
	assert.equal(state.sql.prepare("SELECT count(*) AS n FROM sqlite_master WHERE name='contact_submissions'").get().n, 0);
});

test("ordinary messages still create leads and notify once each", async t => {
	const state = setup(t);
	for (const message of inquiries) {
		assert.equal((await submit(message)).status, 303);
		assert.equal(state.emails.at(-1).url, "https://api.resend.com/emails");
		assert.ok(state.emails.at(-1).body.text.includes(message));
	}
	assert.equal(state.emails.length, inquiries.length);
	assert.equal(state.sql.prepare("SELECT count(*) AS n FROM contact_submissions").get().n, inquiries.length);
});

test("honeypot and failed verification precede classification and storage", async t => {
	const state = setup(t);
	state.verified = false;
	for (const message of [pitches[0][0], inquiries[0]]) {
		assert.equal((await submit(message, false, { website: "filled" })).status, 303);
		assert.equal((await submit(message, true)).status, 400);
	}
	assert.equal(state.checks, 2);
	assert.equal(state.emails.length, 0);
	assert.equal(state.sql.prepare("SELECT count(*) AS n FROM sqlite_master").get().n, 0);
});

test("quarantine failure never sends the pitch or falsely reports success", async t => {
	const state = setup(t);
	t.mock.method(console, "error", () => {});
	state.sql.exec("CREATE TABLE contact_quarantine (wrong_column TEXT)");
	assert.equal((await submit(pitches[0][0])).status, 503);
	delete env.DB;
	assert.equal((await submit(pitches[0][0], true)).status, 503);
	assert.equal(state.emails.length, 0);
});
