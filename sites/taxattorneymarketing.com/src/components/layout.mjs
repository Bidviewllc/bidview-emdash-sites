import {
  SITE,
  SERVICE_PAGES,
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  getServiceNavItems,
} from '../config/site.mjs';
import { assetUrls } from '../asset-urls.mjs';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderClosingCta({
  heading = 'See what we’d build for your firm.',
  body = 'Bring the IRS or state tax controversy matters your partners want more of. On a 25-minute working call, we agree on one priority matter type and walk through an example Month 1 recording and page plan. No generic free audit pitch.',
  primaryLabel = SITE.primaryCtaLabel,
  primaryHref = SITE.contactPath,
  secondaryLabel = 'Review the program structure',
  secondaryHref = SITE.offerAnchor,
} = {}) {
  return `
  <section class="band band-warm" aria-labelledby="closing-cta-heading">
    <div class="wrap split-7-5">
      <div>
        <h2 id="closing-cta-heading">${escapeHtml(heading)}</h2>
        <p class="prose-note">${escapeHtml(body)}</p>
      </div>
      <div>
        <div class="action-group" style="margin-top:6px;">
          <a class="btn-primary" href="${escapeHtml(primaryHref)}">${escapeHtml(primaryLabel)}</a>
          <a class="text-link" href="${escapeHtml(secondaryHref)}">${escapeHtml(secondaryLabel)} &rarr;</a>
        </div>
        <p class="sample-caption" style="margin-top:16px;">
          For law firm owners, partners, and marketing leaders only. Operated by Bidview Marketing, not a law firm.
        </p>
      </div>
    </div>
  </section>`;
}

export function renderRelatedServices(excludeHref) {
  const items = getServiceNavItems().filter((item) => item.href !== excludeHref);
  return `
  <section class="band" aria-labelledby="connected-system-heading">
    <div class="wrap">
      <h2 id="connected-system-heading">How the rest of the program connects.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Attorney video works best when the same priority matters are reinforced across search pages, assistant benchmarks, optional paid search, and consultation tracking.
      </p>
      <ul class="ruled-list">
        ${items
          .map(
            (item) => `
          <li class="ruled-row">
            <h3 class="row-title"><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)} &rarr;</a></h3>
            <p class="row-body">${escapeHtml(item.summary)}</p>
          </li>`
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}

// Google Search Console verification meta + GA4 tag. Both are config-driven (SITE.analytics).
// The GA4 loader checks the hostname at runtime so preview hosts (*.workers.dev, localhost) never send hits.
function renderGoogleHeadTags() {
  const { ga4MeasurementId = '', googleSiteVerification = '' } = SITE.analytics || {};
  const tags = [];
  if (googleSiteVerification) {
    tags.push(`<meta name="google-site-verification" content="${escapeHtml(googleSiteVerification)}" />`);
  }
  if (SITE.features.productionAnalytics && /^G-[A-Z0-9]+$/.test(ga4MeasurementId)) {
    tags.push(
      `<script>(function(){if(location.hostname!=='${SITE.canonicalHost}')return;var loaded=false,id='${ga4MeasurementId}';window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag('js',new Date());window.gtag('config',id);function load(){if(loaded)return;loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);}['pointerdown','keydown','touchstart','scroll'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});if('requestIdleCallback'in window)requestIdleCallback(load,{timeout:4000});else setTimeout(load,4000);})();</script>`
    );
  }
  return tags.map((tag) => `\n  ${tag}`).join('');
}

// Pages whose hero carries the short inquiry form; the sticky mobile CTA jumps to that form instead of /contact/.
const FORM_ABOVE_FOLD_PATHS = [
  '/',
  '/seo/',
  '/video-content/',
  '/google-ads/',
  '/ai-visibility/',
  '/intake-tracking/',
  '/resources/seo-for-tax-attorneys/',
  '/resources/how-to-get-tax-resolution-clients/',
  '/resources/irs-notice-pages-for-tax-resolution-firms/',
  '/resources/tax-resolution-leads-vs-google-ads-and-seo/',
  '/resources/tax-attorney-website-design/',
];

// Short hero inquiry form (home and /seo/). Posts to the same /api/contact handler as the full
// contact form. Field ids are prefixed per form so each form on a page stays unique.
export function renderShortInquiryForm({ idPrefix = 'hero', source = 'hero' } = {}) {
  const id = (name) => `${idPrefix}-${name}`;
  return `
  <div class="hero-inquiry" id="${idPrefix}-inquiry">
    <div class="excerpt-label">For law firms only (not a law firm)</div>
    <p class="hero-inquiry-title">See what we&rsquo;d build for your firm.</p>
    <p class="hero-inquiry-note">Share four details. Bidview reviews your firm website and replies within one business day.</p>
    <form id="${idPrefix}-firm-form" class="intake-form hero-inquiry-form js-firm-inquiry" method="post" action="/api/contact" novalidate data-form-source="${escapeHtml(source)}">
      <div class="hp-trap" aria-hidden="true">
        <label for="${id('fax_number')}">Leave this field blank</label>
        <input type="text" id="${id('fax_number')}" name="fax_number" tabindex="-1" autocomplete="off" />
      </div>
      <input type="hidden" name="submissionId" id="${id('submissionId')}" value="" />
      <input type="hidden" name="landingPage" id="${id('landingPage')}" value="/" />
      <input type="hidden" name="utmSource" id="${id('utmSource')}" value="" />
      <input type="hidden" name="utmMedium" id="${id('utmMedium')}" value="" />
      <input type="hidden" name="utmCampaign" id="${id('utmCampaign')}" value="" />
      <input type="hidden" name="utmTerm" id="${id('utmTerm')}" value="" />
      <input type="hidden" name="utmContent" id="${id('utmContent')}" value="" />
      <input type="hidden" name="contentId" id="${id('contentId')}" value="" />

      <div class="field-row">
        <div class="field-group">
          <label class="field-label" for="${id('contactName')}">Your name &amp; role <span class="req" aria-hidden="true">*</span></label>
          <input class="text-input" type="text" id="${id('contactName')}" name="contactName" required maxlength="120" autocomplete="name" />
        </div>
        <div class="field-group">
          <label class="field-label" for="${id('workEmail')}">Work email <span class="req" aria-hidden="true">*</span></label>
          <input class="text-input" type="email" id="${id('workEmail')}" name="workEmail" required maxlength="254" autocomplete="email" />
        </div>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label class="field-label" for="${id('firmName')}">Law firm name <span class="req" aria-hidden="true">*</span></label>
          <input class="text-input" type="text" id="${id('firmName')}" name="firmName" required maxlength="160" autocomplete="organization" />
        </div>
        <div class="field-group">
          <label class="field-label" for="${id('firmWebsite')}">Firm website <span class="req" aria-hidden="true">*</span></label>
          <input class="text-input" type="url" id="${id('firmWebsite')}" name="firmWebsite" required maxlength="240" autocomplete="url" placeholder="https://" />
        </div>
      </div>

      <div id="${id('form-status')}" class="form-status" role="status" aria-live="polite" hidden></div>

      <div class="action-group" style="margin-top:4px;">
        <button type="submit" class="btn-primary" id="${id('contact-submit-btn')}">Send Firm Inquiry</button>
        <span class="sample-caption"><a href="/contact/">Full inquiry form</a> &middot; <a href="/privacy/">Privacy Notice</a></span>
      </div>
    </form>
  </div>`;
}

export function renderServiceBreadcrumb(pathname) {
  const service = SERVICE_PAGES[pathname];
  if (!service) return '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li aria-current="page">${escapeHtml(service.breadcrumbLabel)}</li>
          </ol>
        </nav>`;
}

export function renderLayout({
  pathname,
  title,
  description,
  bodyHtml,
  extraJsonLd = [],
  graphNodes = [],
  ogType = 'website',
  noindex = false,
}) {
  const canonicalUrl = buildCanonicalUrl(pathname);
  const serviceItems = getServiceNavItems();
  const fullJsonLd = buildOrganizationJsonLd(canonicalUrl, title, description, pathname);
  // graphNodes are extra schema.org nodes (Article, FAQPage, CollectionPage, BreadcrumbList)
  // merged into the single sitewide @graph object. The script is one object, not an array.
  if (graphNodes.length > 0) {
    fullJsonLd['@graph'].push(...graphNodes);
  }
  for (const extra of extraJsonLd) {
    if (!extra || typeof extra !== 'object') continue;
    if (Array.isArray(extra['@graph'])) {
      fullJsonLd['@graph'].push(...extra['@graph']);
    } else {
      const { '@context': _context, ...node } = extra;
      fullJsonLd['@graph'].push(node);
    }
  }

  const flatNavItems = [
    { href: '/video-content/', label: 'Video Content' },
    { href: '/seo/', label: 'SEO' },
    { href: '/ai-visibility/', label: 'AI Visibility' },
    { href: '/google-ads/', label: 'Google Ads' },
    { href: '/intake-tracking/', label: 'Intake Tracking' },
  ];
  if (SITE.features.resultsApproved) {
    flatNavItems.push({ href: '/results/', label: 'Results' });
  }
  flatNavItems.push({ href: '/resources/', label: 'Resources' });
  flatNavItems.push({ href: '/about/', label: 'About' });

  const desktopNavHtml = flatNavItems
    .map((item) => {
      const isCurrent = item.href === pathname;
      return `<li><a class="nav-link" href="${escapeHtml(item.href)}"${isCurrent ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  const mobileNavHtml = `
    <ul class="mobile-nav-links">
      <li><a href="/"${pathname === '/' ? ' aria-current="page"' : ''}>Overview</a></li>
      ${flatNavItems
        .map(
          (item) =>
            `<li><a href="${escapeHtml(item.href)}"${item.href === pathname ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a></li>`
        )
        .join('')}
      <li><a href="/contact/"${pathname === '/contact/' ? ' aria-current="page"' : ''}>Contact</a></li>
    </ul>
    <a class="btn-primary" style="width:100%;" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
  `;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  ${noindex ? '<meta name="robots" content="noindex, nofollow" />' : '<meta name="robots" content="index, follow" />'}
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:site_name" content="${escapeHtml(SITE.brandName)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${escapeHtml(assetUrls.css)}" />
  <script type="application/ld+json">${JSON.stringify(fullJsonLd)}</script>${renderGoogleHeadTags()}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand-lockup" href="/">
        <span class="brand-wordmark">Tax Attorney Marketing <span>by Bidview</span></span>
        <span class="brand-disclosure">B2B marketing for law firms, not legal representation</span>
      </a>

      <nav class="primary-nav" aria-label="Primary navigation">
        <ul class="nav-list">
          ${desktopNavHtml}
        </ul>
      </nav>

      <div class="header-actions">
        <a class="btn-primary btn-header" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
        <button type="button" class="mobile-nav-toggle" data-mobile-toggle aria-expanded="false" aria-controls="mobile-drawer">
          Menu
        </button>
      </div>
    </div>

    <div id="mobile-drawer" class="mobile-drawer" data-mobile-drawer data-open="false">
      ${mobileNavHtml}
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  ${
    pathname === '/contact/'
      ? ''
      : `<div class="sticky-mobile-cta" data-sticky-cta>
    <a class="btn-primary" href="${FORM_ABOVE_FOLD_PATHS.includes(pathname) ? '#hero-inquiry' : SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
  </div>`
  }

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-wordmark">${escapeHtml(SITE.brandName)}</div>
          <p style="color:#AEB7C6;font-size:0.86rem;line-height:1.6;">
            Attorney-led video, search visibility, AI assistant monitoring, and consultation tracking for independent U.S. tax controversy and tax law firms.
          </p>
          <p style="margin-top:12px;font-size:0.82rem;color:#95A0B2;">
            Operated by <a href="${escapeHtml(SITE.operatorUrl)}" style="color:#F6F4EE;">Bidview Marketing</a>. Founded by <a href="${escapeHtml(SITE.founderUrl)}" style="color:#F6F4EE;">Cameron LiButti</a>.
          </p>
        </div>

        <div>
          <div class="footer-heading">Program</div>
          <ul class="footer-links">
            ${serviceItems
              .map(
                (item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`
              )
              .join('')}
          </ul>
        </div>

        <div>
          <div class="footer-heading">Company</div>
          <ul class="footer-links">
            <li><a href="/#offer">Attorney-Led Growth Program</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li><a href="/about/">About the Bidview Team</a></li>
            <li><a href="/contact/">Contact</a></li>
            <li><a href="/privacy/">Privacy Notice</a></li>
            <li><a href="/terms/">Terms of Use</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">Law-Firm-Only Notice</div>
          <p style="color:#AEB7C6;font-size:0.82rem;line-height:1.58;">
            This website offers B2B marketing services to licensed law firms. Bidview Marketing is not a law firm, does not provide legal or tax advice, and does not accept taxpayer inquiries or confidential tax records.
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${escapeHtml(SITE.operatorName)}. All rights reserved.</span>
        <span><a href="/llms.txt">llms.txt</a> &middot; <a href="/sitemap.xml">Sitemap</a></span>
      </div>
    </div>
  </footer>

  <script src="${escapeHtml(assetUrls.js)}" defer></script>
</body>
</html>`;
}
