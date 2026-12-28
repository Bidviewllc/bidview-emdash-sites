import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, buildCanonicalUrl } from '../src/config/site.mjs';
import { setAssetUrls } from '../src/asset-urls.mjs';
import { getApprovedCaseStudies } from '../src/config/proof-staging.mjs';
import { renderHomePage } from '../src/pages/home.mjs';
import { renderVideoContentPage } from '../src/pages/video-content.mjs';
import { renderSeoPage } from '../src/pages/seo.mjs';
import { renderGoogleAdsPage } from '../src/pages/google-ads.mjs';
import { renderAiVisibilityPage } from '../src/pages/ai-visibility.mjs';
import { renderIntakeTrackingPage } from '../src/pages/intake-tracking.mjs';
import { renderAboutPage } from '../src/pages/about.mjs';
import { renderContactPage } from '../src/pages/contact.mjs';
import { renderPrivacyPage } from '../src/pages/privacy.mjs';
import { renderTermsPage } from '../src/pages/terms.mjs';
import { renderNotFoundPage } from '../src/pages/not-found.mjs';
import { renderResultsPage } from '../src/pages/results.mjs';
import { renderResourcesIndexPage } from '../src/pages/resources.mjs';
import { renderSeoGuidePage } from '../src/pages/resources-seo-guide.mjs';
import { renderTaxResolutionGuidePage } from '../src/pages/resources-tax-resolution-clients.mjs';
import { renderIrsNoticeGuidePage } from '../src/pages/resources-irs-notice-pages.mjs';
import { renderTaxResolutionLeadsGuidePage } from '../src/pages/resources-tax-resolution-leads.mjs';
import { renderTaxAttorneyWebsiteDesignGuidePage } from '../src/pages/resources-tax-attorney-website-design.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const FONTS_DIR = path.join(ROOT, 'src/fonts');
const SITE_JS_SOURCE = path.join(ROOT, 'src/scripts/site.js');

function contentHash(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
}

async function writeOrCheckBinary(targetPath, expectedBytes, checkMode, mismatches) {
  if (checkMode) {
    try {
      const actual = await fs.readFile(targetPath);
      if (!actual.equals(expectedBytes)) {
        mismatches.push(path.relative(ROOT, targetPath));
      }
    } catch {
      mismatches.push(path.relative(ROOT, targetPath));
    }
    return;
  }
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, expectedBytes);
}

export function getRouteManifest() {
  const routes = [
    { pathname: '/', outFile: 'index.html', render: renderHomePage, indexable: true, priority: '1.0' },
    { pathname: '/video-content/', outFile: 'video-content/index.html', render: renderVideoContentPage, indexable: true, priority: '0.9' },
    { pathname: '/seo/', outFile: 'seo/index.html', render: renderSeoPage, indexable: true, priority: '0.8' },
    { pathname: '/google-ads/', outFile: 'google-ads/index.html', render: renderGoogleAdsPage, indexable: true, priority: '0.8' },
    { pathname: '/ai-visibility/', outFile: 'ai-visibility/index.html', render: renderAiVisibilityPage, indexable: true, priority: '0.9' },
    { pathname: '/intake-tracking/', outFile: 'intake-tracking/index.html', render: renderIntakeTrackingPage, indexable: true, priority: '0.8' },
    { pathname: '/resources/', outFile: 'resources/index.html', render: renderResourcesIndexPage, indexable: true, priority: '0.6' },
    { pathname: '/resources/seo-for-tax-attorneys/', outFile: 'resources/seo-for-tax-attorneys/index.html', render: renderSeoGuidePage, indexable: true, priority: '0.7' },
    { pathname: '/resources/how-to-get-tax-resolution-clients/', outFile: 'resources/how-to-get-tax-resolution-clients/index.html', render: renderTaxResolutionGuidePage, indexable: true, priority: '0.7' },
    { pathname: '/resources/irs-notice-pages-for-tax-resolution-firms/', outFile: 'resources/irs-notice-pages-for-tax-resolution-firms/index.html', render: renderIrsNoticeGuidePage, indexable: true, priority: '0.7' },
    { pathname: '/resources/tax-resolution-leads-vs-google-ads-and-seo/', outFile: 'resources/tax-resolution-leads-vs-google-ads-and-seo/index.html', render: renderTaxResolutionLeadsGuidePage, indexable: true, priority: '0.7' },
    { pathname: '/resources/tax-attorney-website-design/', outFile: 'resources/tax-attorney-website-design/index.html', render: renderTaxAttorneyWebsiteDesignGuidePage, indexable: true, priority: '0.7' },
    { pathname: '/about/', outFile: 'about/index.html', render: renderAboutPage, indexable: true, priority: '0.7' },
    { pathname: '/contact/', outFile: 'contact/index.html', render: renderContactPage, indexable: true, priority: '0.8' },
    { pathname: '/privacy/', outFile: 'privacy/index.html', render: renderPrivacyPage, indexable: true, priority: '0.3' },
    { pathname: '/terms/', outFile: 'terms/index.html', render: renderTermsPage, indexable: true, priority: '0.3' },
    { pathname: '/404.html', outFile: '404.html', render: renderNotFoundPage, indexable: false, priority: '0.0' },
  ];

  if (SITE.features.resultsApproved) {
    routes.splice(6, 0, {
      pathname: '/results/',
      outFile: 'results/index.html',
      render: () => renderResultsPage(getApprovedCaseStudies()),
      indexable: true,
      priority: '0.8',
    });
  }

  return routes;
}

function buildSitemapXml(routes) {
  const urls = routes
    .filter((r) => r.indexable)
    .map(
      (r) => `  <url>
    <loc>${buildCanonicalUrl(r.pathname)}</loc>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE.canonicalOrigin}/sitemap.xml
`;
}

function buildLlmsTxt() {
  return `# ${SITE.brandName}

> Standalone B2B marketing engineering and attorney-led video growth program operated by Bidview Marketing (${SITE.operatorUrl}) for independent U.S. tax law firms handling IRS and state tax disputes.

## Operator & Audience Boundaries
- Operator: Bidview Marketing (${SITE.operatorUrl}), founded in 2019 by Cameron LiButti (${SITE.founderUrl}).
- Audience: Managing partners, firm owners, and marketing leaders at U.S. tax controversy and tax law firms.
- Important exclusion: ${SITE.brandName} is a B2B marketing services provider, never a law firm, consumer tax helpline, directory, or lead-resale business.

## Core Program & Capabilities
- [Overview & Attorney-Led Growth Program](${SITE.canonicalOrigin}/): Integrated monthly engagement combining guided partner video recording (~45 minutes per cycle), search visibility, AI assistant monitoring, and consultation tracking.
- [Video Marketing for Tax Attorneys](${SITE.canonicalOrigin}/video-content/): Guided partner interviews turned into approved YouTube videos, short clips, captions, reviewed transcripts, and service-page placements. Zero synthetic voice or likeness.
- [SEO for Tax Attorneys](${SITE.canonicalOrigin}/seo/): Matter-specific federal IRS defense pages, state revenue dispute pages, verified attorney credentials, and eligible local visibility.
- [AI Visibility for Tax Attorneys](${SITE.canonicalOrigin}/ai-visibility/): Multi-run fixed prompt testing across ChatGPT, Google AI Mode, and Perplexity, citation and credential accuracy checks, and entity remediation.
- [Google Ads for Tax Attorneys](${SITE.canonicalOrigin}/google-ads/): Optional scoped paid search matching ads and video-backed landing pages to high-stakes disputes while screening out DIY tax relief queries.
- [Intake & Consultation Tracking](${SITE.canonicalOrigin}/intake-tracking/): Deduplicated tracking from inquiry to owner-qualified tax dispute, booked consultation, held consultation, and retained client, with unknown sources separated honestly.
- [Resources](${SITE.canonicalOrigin}/resources/): Practical guides for partners and marketing leaders at independent U.S. tax law firms.
- [SEO for Tax Attorneys: A Practical Guide](${SITE.canonicalOrigin}/resources/seo-for-tax-attorneys/): Step-by-step guide for controversy firms: choosing priority matters, mapping service pages, credentials, local versus national visibility, review rules, and measuring qualified consultations.
- [How to Get Tax Resolution Clients](${SITE.canonicalOrigin}/resources/how-to-get-tax-resolution-clients/): Steps for tax attorneys, enrolled agents, and CPAs comparing bought leads, CPA referrals, SEO, and Google Ads, with cited vendor prices and a CPA referral checklist.
- [IRS Notice Pages for Tax Resolution Firms](${SITE.canonicalOrigin}/resources/irs-notice-pages-for-tax-resolution-firms/): Which IRS notices get their own page, what a CP504 page should say versus a CP2000 page, and how callback rules and 31 CFR 10.30 advertising limits differ.
- [Tax Resolution Leads vs Google Ads and SEO](${SITE.canonicalOrigin}/resources/tax-resolution-leads-vs-google-ads-and-seo/): Compare shared tax resolution leads, exclusive bought leads, tax lien mailing lists, and owned Google Ads plus SEO, with cited vendor prices and the solicitation and calling rules to read first.
- [Tax Attorney Website Design](${SITE.canonicalOrigin}/resources/tax-attorney-website-design/): What a tax attorney website should include, how a template, a general agency build, and a tax-specific build compare, and how to keep current URLs through a redesign.
- [About the Bidview Team](${SITE.canonicalOrigin}/about/): Engineering roots, editorial review governance, and senior account accountability.
- [Contact Bidview](${SITE.canonicalOrigin}/contact/): B2B inquiry form for law firms seeking marketing services.
`;
}

async function writeOrCheckFile(targetPath, expectedContent, checkMode, mismatches) {
  const normalizedExpected = expectedContent.replace(/\r\n/g, '\n');
  if (checkMode) {
    try {
      const actual = (await fs.readFile(targetPath, 'utf8')).replace(/\r\n/g, '\n');
      if (actual !== normalizedExpected) {
        mismatches.push(path.relative(ROOT, targetPath));
      }
    } catch {
      mismatches.push(path.relative(ROOT, targetPath));
    }
    return;
  }
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, normalizedExpected, 'utf8');
}

async function main() {
  const checkMode = process.argv.includes('--check');
  const mismatches = [];
  const routes = getRouteManifest();

  // Copy self-hosted fonts into public/fonts/
  const fontFiles = (await fs.readdir(FONTS_DIR)).filter((name) => !name.startsWith('.'));
  for (const file of fontFiles) {
    const bytes = await fs.readFile(path.join(FONTS_DIR, file));
    await writeOrCheckBinary(path.join(PUBLIC_DIR, 'fonts', file), bytes, checkMode, mismatches);
  }

  // Hash CSS and JS so the worker can serve them with a long immutable cache.
  const cssSource = await fs.readFile(path.join(ROOT, 'src/styles/main.css'), 'utf8');
  const jsSource = await fs.readFile(SITE_JS_SOURCE, 'utf8');
  const cssName = `main.${contentHash(cssSource)}.css`;
  const jsName = `site.${contentHash(jsSource)}.js`;
  await writeOrCheckFile(path.join(PUBLIC_DIR, 'assets', cssName), cssSource, checkMode, mismatches);
  await writeOrCheckFile(path.join(PUBLIC_DIR, 'assets', jsName), jsSource, checkMode, mismatches);
  setAssetUrls({ css: `/assets/${cssName}`, js: `/assets/${jsName}` });

  if (!checkMode) {
    const assetsDir = path.join(PUBLIC_DIR, 'assets');
    const keep = new Set([cssName, jsName]);
    for (const file of await fs.readdir(assetsDir)) {
      if (/^(main|site)(?:\.[a-f0-9]+)?\.(css|js)$/.test(file) && !keep.has(file)) {
        await fs.unlink(path.join(assetsDir, file));
      }
    }
  }

  // Render every route
  for (const route of routes) {
    const html = route.render();
    await writeOrCheckFile(path.join(PUBLIC_DIR, route.outFile), html, checkMode, mismatches);
  }

  // Ensure gated /results/ directory does not linger when resultsApproved is false
  if (!SITE.features.resultsApproved && !checkMode) {
    await fs.rm(path.join(PUBLIC_DIR, 'results'), { recursive: true, force: true });
  }

  // Write sitemap.xml, robots.txt, and llms.txt
  await writeOrCheckFile(path.join(PUBLIC_DIR, 'sitemap.xml'), buildSitemapXml(routes), checkMode, mismatches);
  await writeOrCheckFile(path.join(PUBLIC_DIR, 'robots.txt'), buildRobotsTxt(), checkMode, mismatches);
  await writeOrCheckFile(path.join(PUBLIC_DIR, 'llms.txt'), buildLlmsTxt(), checkMode, mismatches);

  if (checkMode) {
    if (mismatches.length > 0) {
      console.error('Build output out of sync for:', mismatches.join(', '));
      process.exit(1);
    }
    console.log(`Verified ${routes.length} routes + assets in sync.`);
  } else {
    console.log(`Built ${routes.length} routes, assets, sitemap.xml, robots.txt, and llms.txt into public/.`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
