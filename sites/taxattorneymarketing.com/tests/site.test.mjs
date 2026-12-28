import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, buildCanonicalUrl } from '../src/config/site.mjs';
import { STAGED_CASE_STUDIES } from '../src/config/proof-staging.mjs';
import { renderResultsPage } from '../src/pages/results.mjs';
import { getRouteManifest } from '../scripts/build.mjs';
import { GUIDE_FAQS as RESOLUTION_FAQS } from '../src/pages/resources-tax-resolution-clients.mjs';
import { GUIDE_FAQS as IRS_NOTICE_FAQS } from '../src/pages/resources-irs-notice-pages.mjs';
import { GUIDE_FAQS as LEADS_FAQS } from '../src/pages/resources-tax-resolution-leads.mjs';
import { GUIDE_FAQS as WEBSITE_DESIGN_FAQS } from '../src/pages/resources-tax-attorney-website-design.mjs';
import { VIDEO_FAQS } from '../src/pages/video-content.mjs';
import { SEO_FAQS } from '../src/pages/seo.mjs';
import { GOOGLE_ADS_FAQS } from '../src/pages/google-ads.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

const BANNED_BUZZWORDS = [
  'leverage',
  'synergy',
  'streamline',
  'empower',
  'holistic',
  'game-changer',
  'unlock',
  'best-in-class',
  'cutting-edge',
  'next-level',
  'dive deep',
  'circle back',
  'low-hanging fruit',
  'move the needle',
  'thought leader',
  'world-class',
  'unleash',
  'transformative',
  'revolutionary',
  'paradigm',
  'journey',
];

const BANNED_ROSTER_OR_TOOLS = ['Marj', 'Annavi', 'Ralf', 'ClickUp'];

function stripHtmlToVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

test('all expected core routes build and gated /results/ stays omitted', async () => {
  const routes = getRouteManifest();
  assert.equal(SITE.features.resultsApproved, false);
  assert.equal(routes.some((r) => r.pathname === '/results/'), false);

  for (const route of routes) {
    const filePath = path.join(PUBLIC_DIR, route.outFile);
    const stat = await fs.stat(filePath);
    assert.ok(stat.size > 500, `Expected non-empty HTML at ${route.outFile}`);
  }

  await assert.rejects(
    fs.stat(path.join(PUBLIC_DIR, 'results/index.html')),
    'Expected /results/ not to exist before case proof clearance'
  );
});

test('unique titles, descriptions, single H1, self-referencing canonicals, and valid JSON-LD', async () => {
  const routes = getRouteManifest();
  const seenTitles = new Set();
  const seenDescriptions = new Set();

  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch, `Missing <title> on ${route.pathname}`);
    const title = titleMatch[1].trim();
    assert.equal(seenTitles.has(title), false, `Duplicate title "${title}" on ${route.pathname}`);
    seenTitles.add(title);

    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    assert.ok(descMatch, `Missing meta description on ${route.pathname}`);
    const desc = descMatch[1].trim();
    assert.equal(seenDescriptions.has(desc), false, `Duplicate description on ${route.pathname}`);
    seenDescriptions.add(desc);

    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    assert.equal(h1Matches.length, 1, `Expected exactly 1 H1 on ${route.pathname}, found ${h1Matches.length}`);

    const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonicalMatch, `Missing canonical link on ${route.pathname}`);
    assert.equal(canonicalMatch[1], buildCanonicalUrl(route.pathname));

    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `Missing JSON-LD on ${route.pathname}`);
    const parsedLd = JSON.parse(ldMatch[1]);
    assert.equal(Array.isArray(parsedLd), false, `JSON-LD must be one object, not an array, on ${route.pathname}`);
    assert.equal(parsedLd['@context'], 'https://schema.org', `Missing @context on ${route.pathname}`);
    const graph = parsedLd['@graph'];
    assert.ok(Array.isArray(graph), `Missing @graph on ${route.pathname}`);
    for (const type of ['Organization', 'WebSite', 'WebPage']) {
      assert.ok(graph.some((n) => n['@type'] === type), `Missing ${type} on ${route.pathname}`);
    }
    const org = graph.find((n) => n['@type'] === 'Organization' && n['@id'] === 'https://taxattorneymarketing.com/#organization');
    assert.ok(org, `Missing stable Organization #organization on ${route.pathname}`);
    assert.equal(org.parentOrganization.name, 'Bidview Marketing');
    const forbidden = ['MarketingAgency', 'LocalBusiness', 'PostalAddress', 'AggregateRating', 'Review'];
    for (const t of forbidden) {
      assert.equal(ldMatch[1].includes(`"${t}"`), false, `Forbidden schema type ${t} on ${route.pathname}`);
    }
    assert.equal(/"(telephone|address)"\s*:/.test(ldMatch[1]), false, `telephone/address must not appear in JSON-LD on ${route.pathname}`);
    const servicePaths = ['/video-content/', '/seo/', '/ai-visibility/', '/google-ads/', '/intake-tracking/'];
    const serviceNodes = graph.filter((n) => n['@type'] === 'Service');
    if (servicePaths.includes(route.pathname)) {
      assert.equal(serviceNodes.length, 1, `Expected one Service node on ${route.pathname}`);
      assert.equal(serviceNodes[0].provider['@id'], 'https://taxattorneymarketing.com/#organization');
      assert.equal(serviceNodes[0].areaServed.name, 'United States');
      const crumbs = graph.filter((n) => n['@type'] === 'BreadcrumbList');
      assert.equal(crumbs.length, 1, `Expected one BreadcrumbList on ${route.pathname}`);
      assert.deepEqual(
        crumbs[0].itemListElement.map((item) => item.name),
        ['Home', crumbs[0].itemListElement[1].name]
      );
      assert.equal(crumbs[0].itemListElement[0].item, 'https://taxattorneymarketing.com/');
      assert.equal(crumbs[0].itemListElement[1].item, buildCanonicalUrl(route.pathname));
      assert.match(html, new RegExp(`<nav class="breadcrumb"[\\s\\S]*aria-current="page">${crumbs[0].itemListElement[1].name}</li>`));
    } else {
      assert.equal(serviceNodes.length, 0, `Unexpected Service node on ${route.pathname}`);
    }

    // Verify no autoplay video
    assert.equal(/<video\b[^>]*autoplay/i.test(html), false, `Autoplay video prohibited on ${route.pathname}`);
  }
});

test('all internal links and homepage #offer anchor resolve cleanly', async () => {
  const routes = getRouteManifest();
  const validPaths = new Set(routes.map((r) => r.pathname));
  validPaths.add('/favicon.svg');
  validPaths.add('/sitemap.xml');
  validPaths.add('/robots.txt');
  validPaths.add('/llms.txt');
  validPaths.add('/api/contact');

  async function addPublicFiles(relDir, urlPrefix) {
    const dir = path.join(PUBLIC_DIR, relDir);
    let entries = [];
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.isFile()) validPaths.add(`${urlPrefix}/${entry.name}`);
    }
  }
  await addPublicFiles('assets', '/assets');
  await addPublicFiles('fonts', '/fonts');
  await addPublicFiles('images', '/images');

  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  assert.match(homeHtml, /id="offer"/, 'Homepage must expose #offer section');
  assert.match(homeHtml, /<h1[^>]*>Marketing for tax attorneys\.<\/h1>/);

  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');
    const hrefs = [...html.matchAll(/\bhref="([^"]+)"/g)].map((m) => m[1]);

    for (const href of hrefs) {
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
        continue;
      }
      const [pathnamePart, hashPart] = href.split('#');
      const targetPath = pathnamePart || route.pathname;
      assert.ok(
        validPaths.has(targetPath),
        `Broken internal link "${href}" found on ${route.pathname}`
      );
      if (targetPath === '/' && hashPart === 'offer') {
        assert.match(homeHtml, /id="offer"/);
      }
    }

    // Verify any local <img> exists on disk and declares explicit width + height (preventing CLS)
    const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const tag of imgTags) {
      const srcMatch = tag.match(/\bsrc="([^"]+)"/);
      assert.ok(srcMatch, `<img> missing src on ${route.pathname}`);
      const src = srcMatch[1];
      assert.match(tag, /\bwidth="\d+"/, `<img> missing explicit width on ${route.pathname}`);
      assert.match(tag, /\bheight="\d+"/, `<img> missing explicit height on ${route.pathname}`);
      if (src.startsWith('/')) {
        const diskPath = path.join(PUBLIC_DIR, src);
        const stat = await fs.stat(diskPath);
        assert.ok(stat.size > 0, `Image ${src} is empty on ${route.pathname}`);
      }
    }
  }
});

test('Bidview voice & PRD compliance: zero em dashes, banned buzzwords, 10/80/10, or unapproved stats', async () => {
  const routes = getRouteManifest();

  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');
    const visible = stripHtmlToVisibleText(html);

    assert.equal(
      html.includes('\u2014') || html.includes('&mdash;') || html.includes('&#8212;'),
      false,
      `Found prohibited em dash on ${route.pathname}`
    );
    assert.equal(
      visible.includes(' -- '),
      false,
      `Found prohibited double-hyphen separator in visible prose on ${route.pathname}`
    );

    for (const word of BANNED_BUZZWORDS) {
      const re = new RegExp(`\\b${word.replace('-', '\\-')}\\b`, 'i');
      assert.equal(re.test(visible), false, `Found banned buzzword "${word}" on ${route.pathname}`);
    }

    assert.equal(/10\s*\/\s*80\s*\/\s*10/.test(visible), false, `Internal 10/80/10 ratio must not appear on ${route.pathname}`);
    assert.equal(/practice[- ]pages?/i.test(visible), false, `Prohibited "practice page(s)" phrasing found on ${route.pathname}`);
    assert.equal(/\b40%/.test(visible), false, `Unverified founder stat 40% must not appear on ${route.pathname}`);
    assert.equal(/\$3,500/.test(visible), false, `Informal $3,500 anchor must not appear on ${route.pathname}`);

    for (const token of BANNED_ROSTER_OR_TOOLS) {
      const re = new RegExp(`\\b${token}\\b`, 'i');
      assert.equal(re.test(visible), false, `Prohibited token "${token}" found on ${route.pathname}`);
    }
  }

  const llmsTxt = await fs.readFile(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');
  assert.equal(llmsTxt.includes('\u2014'), false, 'llms.txt must not contain em dashes');
  assert.equal(llmsTxt.includes('/results/'), false, 'llms.txt must not link gated /results/');

  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/video-content\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/ai-visibility\//);
  assert.equal(sitemap.includes('/results/'), false);
  assert.equal(sitemap.includes('404.html'), false);
});

test('staged Michael Raff case study never leaks before approval, and renders cleanly once cleared', async () => {
  const routes = getRouteManifest();
  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');
    assert.equal(/Michael Raff|rafflawllc/i.test(html), false, `Unapproved client name leaked onto ${route.pathname}`);
  }

  // Simulate post-clearance rendering of /results/
  const prevFlag = SITE.features.resultsApproved;
  try {
    SITE.features.resultsApproved = true;
    const clearedCases = STAGED_CASE_STUDIES.map((c) => ({ ...c, approvedForPublicSite: true }));
    const resultsHtml = renderResultsPage(clearedCases);
    assert.match(resultsHtml, /35 to 145/);
    assert.match(resultsHtml, /2,829 to 26,257/);
    assert.match(resultsHtml, /What This Data Does Not Prove/);
    assert.equal(resultsHtml.includes('\u2014'), false, 'Rendered /results/ must contain zero em dashes');
  } finally {
    SITE.features.resultsApproved = prevFlag;
  }
});

test('pages self-host fonts, preload the LCP families, and defer gtag', async () => {
  const routes = getRouteManifest();
  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const cssHref = homeHtml.match(/<link rel="stylesheet" href="([^"]+)"/);
  assert.ok(cssHref, 'Missing stylesheet href');
  assert.match(cssHref[1], /^\/assets\/main\.[a-f0-9]{10}\.css$/);
  const jsSrc = homeHtml.match(/<script src="([^"]+)" defer><\/script>/);
  assert.ok(jsSrc, 'Missing deferred site.js');
  assert.match(jsSrc[1], /^\/assets\/site\.[a-f0-9]{10}\.js$/);
  await fs.stat(path.join(PUBLIC_DIR, cssHref[1].slice(1)));
  await fs.stat(path.join(PUBLIC_DIR, jsSrc[1].slice(1)));

  const css = await fs.readFile(path.join(PUBLIC_DIR, cssHref[1].slice(1)), 'utf8');
  assert.match(css, /font-display:\s*swap/);
  assert.match(css, /url\('\/fonts\/newsreader-latin\.woff2'\)/);
  assert.match(css, /url\('\/fonts\/plus-jakarta-sans-latin\.woff2'\)/);
  assert.match(css, /url\('\/fonts\/jetbrains-mono-latin\.woff2'\)/);
  assert.match(css, /body:has\(\.sticky-mobile-cta\)/);

  for (const file of ['newsreader-latin.woff2', 'plus-jakarta-sans-latin.woff2', 'jetbrains-mono-latin.woff2']) {
    const stat = await fs.stat(path.join(PUBLIC_DIR, 'fonts', file));
    assert.ok(stat.size > 1000, `Expected font ${file} to be present`);
  }

  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');
    assert.equal(html.includes('fonts.googleapis.com'), false, `Google Fonts CSS still referenced on ${route.pathname}`);
    assert.equal(html.includes('fonts.gstatic.com'), false, `fonts.gstatic still referenced on ${route.pathname}`);
    assert.match(html, /rel="preload" href="\/fonts\/newsreader-latin\.woff2"/);
    assert.match(html, /rel="preload" href="\/fonts\/plus-jakarta-sans-latin\.woff2"/);
    assert.match(html, /requestIdleCallback/);
    assert.match(html, /pointerdown/);
    assert.match(html, /function load\(\)\{if\(loaded\)return;loaded=true;/);
  }
});

test('indexable titles stay at 60 characters and descriptions stay near 155', async () => {
  const routes = getRouteManifest().filter((route) => route.indexable);
  for (const route of routes) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, route.outFile), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/)[1]
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .trim();
    const desc = html.match(/<meta name="description" content="([^"]+)"/)[1]
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .trim();
    assert.ok(title.length <= 60, `${route.pathname} title is ${title.length} characters: ${title}`);
    assert.ok(desc.length <= 155, `${route.pathname} description is ${desc.length} characters: ${desc}`);
    assert.ok(desc.length >= 120, `${route.pathname} description is unexpectedly short: ${desc.length}`);
  }
});

test('resources guide has Article and FAQPage JSON-LD and is cross-linked from /seo/', async () => {
  const guideHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/seo-for-tax-attorneys/index.html'), 'utf8');
  const seoHtml = await fs.readFile(path.join(PUBLIC_DIR, 'seo/index.html'), 'utf8');

  const ldMatch = guideHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on the SEO guide');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  const article = graph.find((n) => n['@type'] === 'Article');
  assert.ok(article, 'Missing Article node on the SEO guide');
  assert.equal(article.publisher['@id'], 'https://taxattorneymarketing.com/#organization');
  assert.equal(article.author['@id'], 'https://taxattorneymarketing.com/#organization');
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node on the SEO guide');
  assert.equal(faq.mainEntity.length, 5);
  assert.equal(faq.mainEntity.every((q) => q['@type'] === 'Question' && q.acceptedAnswer && q.acceptedAnswer.text), true);

  assert.match(seoHtml, /href="\/resources\/seo-for-tax-attorneys\//);
  assert.match(guideHtml, /href="\/seo\//);
  assert.match(guideHtml, /href="\/resources\//);
});

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

test('tax resolution client guide is published, sourced, and linked', async () => {
  const guidePath = 'resources/how-to-get-tax-resolution-clients/index.html';
  const guideHtml = await fs.readFile(path.join(PUBLIC_DIR, guidePath), 'utf8');
  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const resourcesHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const llms = await fs.readFile(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');

  assert.match(homeHtml, /href="\/resources\/how-to-get-tax-resolution-clients\//);
  assert.match(resourcesHtml, /href="\/resources\/how-to-get-tax-resolution-clients\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/how-to-get-tax-resolution-clients\//);
  assert.match(llms, /\/resources\/how-to-get-tax-resolution-clients\//);
  assert.equal(guideHtml.includes('$35 to $150'), false, 'Unverified $35 to $150 range must not be published');
  assert.match(guideHtml, /https:\/\/taxreliefleadsco\.com\/pricing/);
  assert.match(guideHtml, /https:\/\/leadscompany\.com\/leads\/tax-relief/);
  assert.match(guideHtml, /December 7, 2026/);

  const ldMatch = guideHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on the tax resolution guide');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  assert.ok(graph.find((n) => n['@type'] === 'Article'), 'Missing Article node');
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node');
  assert.equal(faq.mainEntity.length, RESOLUTION_FAQS.length);
  assert.ok(graph.find((n) => n['@type'] === 'BreadcrumbList'), 'Missing BreadcrumbList');
  assert.equal(graph.filter((n) => n['@type'] === 'Service').length, 0);

  assert.equal(RESOLUTION_FAQS.length, 5);
  for (const item of RESOLUTION_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    assert.match(guideHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const schemaAnswer = faq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }

  assert.equal(
    guideHtml.includes('the TaxReliefLeadsCo, Tax relief lead pricing'),
    false,
    'Lead-price citation must read as a page name, not a pasted bibliography label'
  );
  assert.match(guideHtml, /TaxReliefLeadsCo's tax relief lead pricing page/);
  assert.match(guideHtml, /checked December 7, 2026/);
  assert.match(guideHtml, /\$30\.00 \(balances under \$7,500\) to \$185\.00/);
  assert.match(guideHtml, /\$12\.00 to \$65\.00/);
});

test('IRS notice guide is published, sourced, and linked from SEO and intake', async () => {
  const guidePath = 'resources/irs-notice-pages-for-tax-resolution-firms/index.html';
  const guideHtml = await fs.readFile(path.join(PUBLIC_DIR, guidePath), 'utf8');
  const resourcesHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');
  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const seoHtml = await fs.readFile(path.join(PUBLIC_DIR, 'seo/index.html'), 'utf8');
  const intakeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'intake-tracking/index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const llms = await fs.readFile(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');
  const robots = await fs.readFile(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
  const resourcesIndex = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');

  assert.match(homeHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(resourcesHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(llms, /\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(guideHtml, /https:\/\/www\.irs\.gov\/individuals\/understanding-your-cp2000-series-notice/);
  assert.match(guideHtml, /https:\/\/www\.irs\.gov\/individuals\/understanding-your-cp504-notice/);
  assert.match(guideHtml, /https:\/\/www\.irs\.gov\/businesses\/small-businesses-self-employed\/what-is-a-levy/);
  assert.match(guideHtml, /https:\/\/www\.ecfr\.gov\/current\/title-31\/subtitle-A\/part-10\/subpart-B\/section-10\.30/);
  assert.match(guideHtml, /href="\/seo\//);
  assert.match(guideHtml, /href="\/intake-tracking\//);
  assert.match(seoHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(intakeHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(guideHtml, /Call-back speed/);
  assert.match(guideHtml, />CP2000</);
  assert.match(guideHtml, />CP504</);
  assert.match(guideHtml, /class="answer-summary"/);
  assert.match(guideHtml, /class="guide-checklist"/);

  assert.match(resourcesIndex, /name="robots" content="index, follow"/);
  assert.match(resourcesIndex, /rel="canonical" href="https:\/\/taxattorneymarketing\.com\/resources\/"/);
  assert.match(robots, /Allow: \//);
  assert.equal(robots.includes('Disallow: /'), false);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/</);

  const ldMatch = guideHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on the IRS notice guide');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  assert.ok(graph.find((n) => n['@type'] === 'Article'), 'Missing Article node');
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node');
  assert.equal(faq.mainEntity.length, IRS_NOTICE_FAQS.length);
  assert.equal(graph.filter((n) => n['@type'] === 'Service').length, 0);
  for (const forbidden of ['LocalBusiness', 'PostalAddress', 'AggregateRating']) {
    assert.equal(ldMatch[1].includes(`"${forbidden}"`), false, `Forbidden schema ${forbidden}`);
  }

  assert.equal(IRS_NOTICE_FAQS.length, 5);
  for (const item of IRS_NOTICE_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    assert.match(guideHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const schemaAnswer = faq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }
});

test('tax resolution client guide is linked from SEO, Google Ads, intake, and the SEO guide', async () => {
  const href = /href="\/resources\/how-to-get-tax-resolution-clients\//;
  for (const file of [
    'seo/index.html',
    'google-ads/index.html',
    'intake-tracking/index.html',
    'resources/seo-for-tax-attorneys/index.html',
  ]) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, file), 'utf8');
    assert.match(html, href, `Missing in-body link on ${file}`);
  }
});

test('video page uses the guide format and service pages open a short inquiry high on the page', async () => {
  const videoHtml = await fs.readFile(path.join(PUBLIC_DIR, 'video-content/index.html'), 'utf8');
  assert.match(videoHtml, /class="answer-summary"/);
  assert.match(videoHtml, /id="video-comparison"/);
  assert.match(videoHtml, /id="hero-inquiry"/);
  assert.match(videoHtml, /href="#hero-inquiry"/);
  assert.equal(/\$\d/.test(videoHtml.slice(videoHtml.indexOf('id="video-comparison"'), videoHtml.indexOf('id="video-faq"'))), false);

  const ldMatch = videoHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on /video-content/');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node on /video-content/');
  assert.equal(faq.mainEntity.length, VIDEO_FAQS.length);
  assert.equal(graph.filter((n) => n['@type'] === 'BreadcrumbList').length, 1);
  assert.equal(VIDEO_FAQS.length, 5);
  for (const item of VIDEO_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    assert.match(videoHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const schemaAnswer = faq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }

  for (const file of [
    'video-content/index.html',
    'seo/index.html',
    'google-ads/index.html',
    'ai-visibility/index.html',
    'intake-tracking/index.html',
  ]) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, file), 'utf8');
    const heroEnd = html.indexOf('</section>');
    const hero = html.slice(0, heroEnd);
    assert.match(hero, /id="hero-inquiry"/, `Missing high inquiry form on ${file}`);
    assert.match(hero, /class="intake-form hero-inquiry-form js-firm-inquiry"/, `Form markup changed on ${file}`);
    assert.match(hero, /action="\/api\/contact"/, `Form action changed on ${file}`);
  }
});

test('tax resolution leads guide is published, sourced, and linked', async () => {
  const guidePath = 'resources/tax-resolution-leads-vs-google-ads-and-seo/index.html';
  const guideHtml = await fs.readFile(path.join(PUBLIC_DIR, guidePath), 'utf8');
  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const resourcesHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');
  const adsHtml = await fs.readFile(path.join(PUBLIC_DIR, 'google-ads/index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const llms = await fs.readFile(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');

  assert.match(homeHtml, /href="\/resources\/tax-resolution-leads-vs-google-ads-and-seo\//);
  assert.match(resourcesHtml, /href="\/resources\/tax-resolution-leads-vs-google-ads-and-seo\//);
  assert.match(adsHtml, /href="\/resources\/tax-resolution-leads-vs-google-ads-and-seo\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/tax-resolution-leads-vs-google-ads-and-seo\//);
  assert.match(llms, /\/resources\/tax-resolution-leads-vs-google-ads-and-seo\//);
  assert.match(guideHtml, /https:\/\/taxreliefleadsco\.com\/pricing/);
  assert.match(guideHtml, /December 21, 2026/);
  assert.match(guideHtml, /\$30/);
  assert.match(guideHtml, /\$12 to \$65/);
  assert.match(guideHtml, /href="\/google-ads\//);
  assert.match(guideHtml, /href="\/seo\//);
  assert.match(guideHtml, /href="\/intake-tracking\//);
  assert.match(guideHtml, /href="\/resources\/how-to-get-tax-resolution-clients\//);
  assert.match(guideHtml, /Shared lead brokers/);
  assert.match(guideHtml, /Exclusive bought leads/);
  assert.match(guideHtml, /Tax lien mailing lists/);
  assert.match(guideHtml, /Owned Google Ads plus SEO/);
  assert.match(guideHtml, /class="answer-summary"/);
  assert.match(guideHtml, /class="guide-checklist"/);

  const ldMatch = guideHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on the leads guide');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  assert.ok(graph.find((n) => n['@type'] === 'Article'), 'Missing Article node');
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node');
  assert.equal(faq.mainEntity.length, LEADS_FAQS.length);
  assert.equal(graph.filter((n) => n['@type'] === 'Service').length, 0);
  assert.equal(LEADS_FAQS.length, 5);
  for (const item of LEADS_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    assert.match(guideHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const schemaAnswer = faq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }
});

test('google ads and SEO pages publish buyer FAQs, and service pages link the resources hub', async () => {
  const adsHtml = await fs.readFile(path.join(PUBLIC_DIR, 'google-ads/index.html'), 'utf8');
  const seoHtml = await fs.readFile(path.join(PUBLIC_DIR, 'seo/index.html'), 'utf8');
  const resourcesHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');

  const adsGraph = JSON.parse(adsHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const adsFaq = adsGraph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(adsFaq, 'Missing FAQPage node on /google-ads/');
  assert.equal(GOOGLE_ADS_FAQS.length, 5);
  assert.equal(adsFaq.mainEntity.length, GOOGLE_ADS_FAQS.length);
  for (const item of GOOGLE_ADS_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    const schemaAnswer = adsFaq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }

  const seoGraph = JSON.parse(seoHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const seoFaq = seoGraph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(seoFaq, 'Missing FAQPage node on /seo/');
  assert.equal(SEO_FAQS.length, 5);
  assert.equal(seoFaq.mainEntity.length, SEO_FAQS.length);
  for (const item of SEO_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    const schemaAnswer = seoFaq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }

  assert.match(resourcesHtml, /href="\/resources\/seo-for-tax-attorneys\//);
  assert.match(resourcesHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/</);

  for (const file of [
    'index.html',
    'video-content/index.html',
    'seo/index.html',
    'google-ads/index.html',
    'ai-visibility/index.html',
    'intake-tracking/index.html',
  ]) {
    const html = await fs.readFile(path.join(PUBLIC_DIR, file), 'utf8');
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    assert.match(main, /href="\/resources\/"/, `Missing in-body /resources/ link on ${file}`);
  }

  const homeMain = (await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8'));
  assert.match(homeMain, /href="\/resources\/seo-for-tax-attorneys\//);
  assert.match(homeMain, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(homeMain, /href="\/resources\/tax-attorney-website-design\//);
});

test('tax attorney website design guide is published, sourced, and linked', async () => {
  const guidePath = 'resources/tax-attorney-website-design/index.html';
  const guideHtml = await fs.readFile(path.join(PUBLIC_DIR, guidePath), 'utf8');
  const homeHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const resourcesHtml = await fs.readFile(path.join(PUBLIC_DIR, 'resources/index.html'), 'utf8');
  const seoHtml = await fs.readFile(path.join(PUBLIC_DIR, 'seo/index.html'), 'utf8');
  const noticeHtml = await fs.readFile(
    path.join(PUBLIC_DIR, 'resources/irs-notice-pages-for-tax-resolution-firms/index.html'),
    'utf8'
  );
  const sitemap = await fs.readFile(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
  const llms = await fs.readFile(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');

  assert.match(homeHtml, /href="\/resources\/tax-attorney-website-design\//);
  assert.match(resourcesHtml, /href="\/resources\/tax-attorney-website-design\//);
  assert.match(seoHtml, /href="\/resources\/tax-attorney-website-design\//);
  assert.match(noticeHtml, /href="\/resources\/tax-attorney-website-design\//);
  assert.match(sitemap, /https:\/\/taxattorneymarketing\.com\/resources\/tax-attorney-website-design\//);
  assert.match(llms, /\/resources\/tax-attorney-website-design\//);
  assert.match(guideHtml, /https:\/\/developers\.google\.com\/search\/docs\/crawling-indexing\/site-move-with-url-changes/);
  assert.match(guideHtml, /https:\/\/developers\.google\.com\/search\/docs\/crawling-indexing\/301-redirects/);
  assert.match(guideHtml, /https:\/\/www\.ecfr\.gov\/current\/title-31\/subtitle-A\/part-10\/subpart-B\/section-10\.30/);
  assert.match(guideHtml, /December 28, 2026/);
  assert.match(guideHtml, /href="\/seo\//);
  assert.match(guideHtml, /href="\/intake-tracking\//);
  assert.match(guideHtml, /href="\/google-ads\//);
  assert.match(guideHtml, /href="\/resources\/irs-notice-pages-for-tax-resolution-firms\//);
  assert.match(guideHtml, /Template or DIY/);
  assert.match(guideHtml, /General agency build/);
  assert.match(guideHtml, /Tax-specific build/);
  assert.match(guideHtml, /class="answer-summary"/);
  assert.match(guideHtml, /class="guide-checklist"/);
  assert.match(guideHtml, /id="hero-inquiry"/);
  assert.equal(/\$\d/.test(guideHtml), false, 'Website design guide must not invent prices');

  const title = guideHtml.match(/<title>([^<]+)<\/title>/)[1].trim();
  const desc = guideHtml.match(/<meta name="description" content="([^"]+)"/)[1].trim();
  assert.ok(title.length <= 60, `title is ${title.length} characters`);
  assert.ok(desc.length >= 140 && desc.length <= 155, `description is ${desc.length} characters`);

  const ldMatch = guideHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD on the website design guide');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  assert.ok(graph.find((n) => n['@type'] === 'Article'), 'Missing Article node');
  const faq = graph.find((n) => n['@type'] === 'FAQPage');
  assert.ok(faq, 'Missing FAQPage node');
  assert.equal(faq.mainEntity.length, WEBSITE_DESIGN_FAQS.length);
  assert.equal(graph.filter((n) => n['@type'] === 'Service').length, 0);
  for (const forbidden of ['LocalBusiness', 'PostalAddress', 'AggregateRating']) {
    assert.equal(ldMatch[1].includes(`"${forbidden}"`), false, `Forbidden schema ${forbidden}`);
  }

  assert.equal(WEBSITE_DESIGN_FAQS.length, 5);
  for (const item of WEBSITE_DESIGN_FAQS) {
    assert.ok(wordCount(item.a) < 50, `FAQ answer is ${wordCount(item.a)} words: ${item.q}`);
    assert.match(guideHtml, new RegExp(item.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const schemaAnswer = faq.mainEntity.find((q) => q.name === item.q);
    assert.equal(schemaAnswer.acceptedAnswer.text, item.a);
  }
});
