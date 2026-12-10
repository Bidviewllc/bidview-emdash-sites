import assert from "node:assert/strict";
import test from "node:test";
import { getCanonicalRedirect } from "../src/lib/canonicalRedirect.ts";

test("redirects http apex and www variants to canonical https://ontariohearing.com", () => {
	const cases = [
		["http://ontariohearing.com/contact-us/?utm=1", "GET", 301, "https://ontariohearing.com/contact-us/?utm=1"],
		["http://www.ontariohearing.com/", "GET", 301, "https://ontariohearing.com/"],
		["https://www.ontariohearing.com/hearing-test/", "HEAD", 301, "https://ontariohearing.com/hearing-test/"],
		["https://www.ontariohearing.com/api/contact", "POST", 308, "https://ontariohearing.com/api/contact"],
	];
	for (const [url, method, expectedStatus, expectedLocation] of cases) {
		const res = getCanonicalRedirect(new Request(url, { method }));
		assert.ok(res, `expected redirect for ${method} ${url}`);
		assert.equal(res.status, expectedStatus);
		assert.equal(res.headers.get("Location"), expectedLocation);
	}
});

test("leaves canonical https apex and preview/local hosts untouched", () => {
	const passthrough = [
		"https://ontariohearing.com/",
		"https://ontariohearing.com/contact-us/",
		"https://ontario-hearing.cameron-239.workers.dev/",
		"http://localhost:4321/",
		"http://127.0.0.1:8787/contact-us/",
	];
	for (const url of passthrough) {
		const res = getCanonicalRedirect(new Request(url));
		assert.equal(res, null, `expected no redirect for ${url}`);
	}
});
