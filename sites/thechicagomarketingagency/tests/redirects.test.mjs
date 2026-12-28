import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { legacyTarget, requestRedirect, retiredComboTarget, retiredRedirectList } from "../src/lib/redirects.mjs";
import { CODE_LASTMOD } from "../src/data/content-lastmod.mjs";

const LIVE = [
	"lincoln-park",
	"wicker-park",
	"logan-square",
	"river-north",
	"the-loop",
	"west-loop",
	"bucktown",
	"lakeview",
	"old-town",
	"gold-coast",
	"streeterville",
	"hyde-park",
	"pilsen",
	"bridgeport",
	"andersonville",
	"uptown",
	"edgewater",
	"rogers-park",
	"ravenswood",
	"lincoln-square",
	"albany-park",
	"irving-park",
	"avondale",
	"humboldt-park",
	"ukrainian-village",
	"west-town",
	"south-loop",
	"bronzeville",
	"chinatown",
	"little-italy",
];

test("retired neighborhood service URLs redirect once to the service page", () => {
	const rows = retiredRedirectList();
	assert.equal(rows.length, 23 * 7);
	const places = new Set(rows.map((row) => row.source.split("/")[1]));
	for (const live of LIVE) assert.equal(places.has(live), false);
	for (const row of rows) {
		assert.equal(retiredComboTarget(row.source), row.target);
		assert.equal(retiredComboTarget(row.source.slice(0, -1)), row.target);
		const slashed = requestRedirect(new URL(`https://thechicagomarketingagency.com${row.source}`), "GET");
		const bare = requestRedirect(new URL(`https://thechicagomarketingagency.com${row.source.slice(0, -1)}?x=1`), "GET");
		assert.equal(slashed, `https://thechicagomarketingagency.com${row.target}`);
		assert.equal(bare, `https://thechicagomarketingagency.com${row.target}?x=1`);
	}
});

test("live neighborhood service URLs and real pages are not redirected", () => {
	assert.equal(retiredComboTarget("/lincoln-park/seo/"), null);
	assert.equal(retiredComboTarget("/services/seo/"), null);
	assert.equal(requestRedirect(new URL("https://thechicagomarketingagency.com/services/seo/"), "GET"), null);
	assert.equal(requestRedirect(new URL("https://thechicagomarketingagency.com/lincoln-park/seo/"), "GET"), null);
});

test("www redirects to the apex in one hop and keeps path and query", () => {
	assert.equal(
		requestRedirect(new URL("https://www.thechicagomarketingagency.com/"), "GET"),
		"https://thechicagomarketingagency.com/",
	);
	assert.equal(
		requestRedirect(new URL("https://www.thechicagomarketingagency.com/blog?utm=1"), "HEAD"),
		"https://thechicagomarketingagency.com/blog/?utm=1",
	);
	assert.equal(
		requestRedirect(new URL("https://www.thechicagomarketingagency.com/edison-park/content-marketing/"), "GET"),
		"https://thechicagomarketingagency.com/services/content-marketing/",
	);
	assert.equal(requestRedirect(new URL("https://www.thechicagomarketingagency.com/contact"), "POST"), null);
	assert.equal(
		requestRedirect(new URL("https://www.thechicagomarketingagency.com/contact"), "GET"),
		"https://thechicagomarketingagency.com/contact/",
	);
	assert.equal(
		requestRedirect(new URL("https://thechicagomarketingagency.example.workers.dev/edison-park/seo"), "GET"),
		"https://thechicagomarketingagency.example.workers.dev/services/seo/",
	);
});

test("apex HTTP redirects to HTTPS in one hop and keeps path, slash, and query", () => {
	assert.equal(
		requestRedirect(new URL("http://thechicagomarketingagency.com/"), "GET"),
		"https://thechicagomarketingagency.com/",
	);
	assert.equal(
		requestRedirect(new URL("http://thechicagomarketingagency.com/about"), "HEAD"),
		"https://thechicagomarketingagency.com/about/",
	);
	assert.equal(
		requestRedirect(new URL("http://thechicagomarketingagency.com/contact"), "GET"),
		"https://thechicagomarketingagency.com/contact/",
	);
	assert.equal(
		requestRedirect(new URL("http://thechicagomarketingagency.com/free-seo-audit?x=1"), "GET"),
		"https://thechicagomarketingagency.com/free-seo-audit/?x=1",
	);
	assert.equal(
		requestRedirect(new URL("http://www.thechicagomarketingagency.com/pricing"), "GET"),
		"https://thechicagomarketingagency.com/pricing/",
	);
	assert.equal(requestRedirect(new URL("http://thechicagomarketingagency.com/contact"), "POST"), null);
	assert.equal(requestRedirect(new URL("https://thechicagomarketingagency.com/"), "GET"), null);
});

test("slashless form and marketing URLs 301 to the trailing-slash canonical", () => {
	assert.equal(
		requestRedirect(new URL("https://thechicagomarketingagency.com/contact"), "GET"),
		"https://thechicagomarketingagency.com/contact/",
	);
	assert.equal(
		requestRedirect(new URL("https://thechicagomarketingagency.com/free-seo-audit"), "GET"),
		"https://thechicagomarketingagency.com/free-seo-audit/",
	);
	assert.equal(
		requestRedirect(new URL("https://thechicagomarketingagency.com/pricing"), "GET"),
		"https://thechicagomarketingagency.com/pricing/",
	);
	assert.equal(requestRedirect(new URL("https://thechicagomarketingagency.com/contact/"), "GET"), null);
	assert.equal(requestRedirect(new URL("https://thechicagomarketingagency.com/contact"), "POST"), null);
});

test("legacy blog URLs redirect once to the final HTTPS page", () => {
	assert.equal(legacyTarget("/blog/google-ads-chicago"), "/services/paid-advertising/");
	assert.equal(legacyTarget("/blog/google-ads-chicago/"), "/services/paid-advertising/");
	assert.equal(
		requestRedirect(new URL("http://thechicagomarketingagency.com/blog/google-ads-chicago"), "GET"),
		"https://thechicagomarketingagency.com/services/paid-advertising/",
	);
	assert.equal(
		requestRedirect(new URL("https://www.thechicagomarketingagency.com/blog/local-seo-chicago-businesses/"), "GET"),
		"https://thechicagomarketingagency.com/services/seo/",
	);
});

test("code lastmod dates are real dates and cover repo pages", () => {
	const required = [
		"/",
		"/privacy-policy/",
		"/industries/dentists/",
		"/industries/construction/",
		"/suburbs/libertyville/",
		"/suburbs/evanston/",
		"/lincoln-park/",
		"/services/seo/",
		"/services/paid-advertising/",
		"/services/web-design/",
		"/services/social-media/",
	];
	for (const path of required) {
		assert.match(CODE_LASTMOD[path], /^\d{4}-\d{2}-\d{2}$/);
	}
	assert.equal(CODE_LASTMOD["/privacy-policy/"], "2026-11-24");
	assert.equal(CODE_LASTMOD["/industries/dentists/"], "2026-12-06");
	assert.equal(CODE_LASTMOD["/suburbs/evanston/"], "2026-11-24");
	assert.equal(CODE_LASTMOD["/services/seo/"], "2026-12-21");
	assert.equal(Object.values(CODE_LASTMOD).some((day) => day > "2026-12-28"), false);
	assert.equal(CODE_LASTMOD["/industries/fitness/"], "2026-12-28");
	assert.equal(CODE_LASTMOD["/industries/financial-services/"], "2026-12-28");

	const sitemap = readFileSync(new URL("../src/lib/sitemap.ts", import.meta.url), "utf8");
	const block = (name, next) => sitemap.slice(sitemap.indexOf(`const ${name}`), sitemap.indexOf(`const ${next}`));
	const slugs = (text) => [...text.matchAll(/"([a-z0-9-]+)"/g)].map((match) => match[1]);
	const industries = slugs(block("INDUSTRIES", "PAGE_PATHS"));
	assert.ok(industries.includes("construction"));
	for (const slug of industries) {
		assert.match(CODE_LASTMOD[`/industries/${slug}/`], /^\d{4}-\d{2}-\d{2}$/);
	}
	const services = slugs(block("SERVICES", "INDUSTRIES"));
	assert.equal(services.length, 7);
	for (const slug of services) {
		assert.match(CODE_LASTMOD[`/services/${slug}/`], /^\d{4}-\d{2}-\d{2}$/);
	}
	const proof = readFileSync(new URL("../src/lib/proof.ts", import.meta.url), "utf8");
	const neighborhoods = slugs(proof.slice(proof.indexOf("NEIGHBORHOOD_SLUGS"), proof.indexOf("] as const")));
	assert.equal(neighborhoods.length, 30);
	for (const slug of neighborhoods) {
		assert.match(CODE_LASTMOD[`/${slug}/`], /^\d{4}-\d{2}-\d{2}$/);
	}

	const depth = readFileSync(new URL("../src/lib/depth.ts", import.meta.url), "utf8");
	const title = depth.match(/title: "([^"]+)"/)[1];
	assert.equal(title, "Chicago SEO company for local businesses");
	assert.ok(title.length <= 60);
	assert.match(title, /Chicago SEO company/);
});
