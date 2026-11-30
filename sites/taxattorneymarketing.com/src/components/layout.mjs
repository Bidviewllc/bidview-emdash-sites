import {
  SITE,
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  getPrimaryNavItems,
  getServiceNavItems,
} from '../config/site.mjs';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBreadcrumb(items) {
  const trail = items
    .map((item, idx) => {
      if (idx === items.length - 1 || !item.href) {
        return `<span aria-current="page">${escapeHtml(item.label)}</span>`;
      }
      return `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a><span aria-hidden="true">/</span>`;
    })
    .join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${trail}</nav>`;
}

export function renderClosingCta({
  eyebrow = 'First-Month Fit Conversation',
  heading = 'Agree on one priority tax matter and see what we would build first.',
  body = 'Bring the controversy work your partners want more of, whether IRS payroll defense, high-net-worth audits, or state tax disputes. On a 25-minute working call, we walk through a concrete first-month recording and search plan for your firm. No generic free audit pitch and no pressure.',
  primaryLabel = SITE.primaryCtaLabel,
  primaryHref = SITE.contactPath,
  secondaryLabel = 'Review the program structure',
  secondaryHref = SITE.offerAnchor,
} = {}) {
  return `
  <section class="closing-band" aria-labelledby="closing-cta-heading">
    <div class="wrap closing-grid">
      <div>
        <div class="eyebrow eyebrow-light">${escapeHtml(eyebrow)}</div>
        <h2 id="closing-cta-heading">${escapeHtml(heading)}</h2>
        <p>${escapeHtml(body)}</p>
      </div>
      <div>
        <div class="cta-row" style="margin-top:0;">
          <a class="btn btn-primary" href="${escapeHtml(primaryHref)}">${escapeHtml(primaryLabel)}</a>
          <a class="btn btn-outline-light" href="${escapeHtml(secondaryHref)}">${escapeHtml(secondaryLabel)}</a>
        </div>
        <p style="margin-top:16px;font-family:var(--font-mono);font-size:0.72rem;color:#9AA4B6;">
          For law firm owners, partners, and marketing directors only. Operated by Bidview Marketing.
        </p>
      </div>
    </div>
  </section>`;
}

export function renderRelatedServices(excludeHref) {
  const items = getServiceNavItems().filter((item) => item.href !== excludeHref);
  return `
  <section class="section section-paper-warm" aria-labelledby="connected-system-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Connected Architecture</div>
        <h2 id="connected-system-heading">Every piece of the program reinforces the same priority matters.</h2>
        <p>Attorney video does not sit isolated on a YouTube channel. Each approved recording supports search pages, AI visibility accuracy, optional paid search, and consultation-level reporting.</p>
      </div>
      <div class="grid-2">
        ${items
          .map(
            (item) => `
          <article class="sheet-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;">
              <span class="mono-tag">${escapeHtml(item.badge || 'Program Pillar')}</span>
              <a href="${escapeHtml(item.href)}" style="font-family:var(--font-mono);font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;">Explore &rarr;</a>
            </div>
            <h3><a href="${escapeHtml(item.href)}" style="text-decoration:none;">${escapeHtml(item.label)}</a></h3>
            <p>${escapeHtml(item.summary)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

export function renderLayout({
  pathname,
  title,
  description,
  bodyHtml,
  extraJsonLd = [],
  noindex = false,
}) {
  const canonicalUrl = buildCanonicalUrl(pathname);
  const navItems = getPrimaryNavItems();
  const serviceItems = getServiceNavItems();
  const baseJsonLd = buildOrganizationJsonLd(canonicalUrl, title, description);
  const fullJsonLd = [...baseJsonLd, ...extraJsonLd];

  const desktopNavHtml = navItems
    .map((item) => {
      if (item.children) {
        const isChildActive = item.children.some((c) => c.href === pathname);
        return `
        <li class="nav-dropdown" data-dropdown data-open="false">
          <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-haspopup="true"${isChildActive ? ' style="font-weight:600;color:var(--ink);"' : ''}>
            <span>${escapeHtml(item.label)}</span>
            <svg class="nav-caret" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="nav-dropdown-menu" role="menu">
            ${item.children
              .map(
                (child) => `
              <a class="dropdown-item" role="menuitem" href="${escapeHtml(child.href)}"${child.href === pathname ? ' aria-current="page"' : ''}>
                <span class="dropdown-item-title">${escapeHtml(child.label)}</span>
                <span class="dropdown-item-desc">${escapeHtml(child.desc)}</span>
              </a>`
              )
              .join('')}
          </div>
        </li>`;
      }
      const isCurrent = item.href === pathname;
      return `<li><a class="nav-link" href="${escapeHtml(item.href)}"${isCurrent ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  const mobileNavHtml = `
    <ul class="mobile-nav-links">
      <li><a href="/"${pathname === '/' ? ' aria-current="page"' : ''}>Overview</a></li>
      <li><a href="/video-content/"${pathname === '/video-content/' ? ' aria-current="page"' : ''}>Video Content <span class="mono-tag specimen">Flagship</span></a></li>
      <li class="mobile-nav-group-label">Search, AI &amp; Paid</li>
      <li><a href="/seo/"${pathname === '/seo/' ? ' aria-current="page"' : ''}>SEO for Tax Attorneys</a></li>
      <li><a href="/ai-visibility/"${pathname === '/ai-visibility/' ? ' aria-current="page"' : ''}>AI Visibility</a></li>
      <li><a href="/google-ads/"${pathname === '/google-ads/' ? ' aria-current="page"' : ''}>Google Ads</a></li>
      <li class="mobile-nav-group-label">Measurement &amp; Operator</li>
      <li><a href="/intake-tracking/"${pathname === '/intake-tracking/' ? ' aria-current="page"' : ''}>Intake Tracking</a></li>
      ${SITE.features.resultsApproved ? `<li><a href="/results/"${pathname === '/results/' ? ' aria-current="page"' : ''}>Results</a></li>` : ''}
      <li><a href="/about/"${pathname === '/about/' ? ' aria-current="page"' : ''}>About Bidview</a></li>
      <li><a href="/contact/"${pathname === '/contact/' ? ' aria-current="page"' : ''}>Contact</a></li>
    </ul>
    <a class="btn btn-primary" style="width:100%;" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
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
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(SITE.brandName)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/main.css" />
  <script type="application/ld+json">${JSON.stringify(fullJsonLd)}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <div class="operator-bar" role="region" aria-label="Operator disclosure">
    <div class="wrap operator-bar-inner">
      <span>Operated by <a href="${escapeHtml(SITE.operatorUrl)}" rel="noopener">Bidview Marketing</a> &middot; B2B Marketing Engineering for U.S. Tax Law Firms</span>
      <span class="operator-notice">Not a law firm or taxpayer helpline</span>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand-lockup" href="/">
        <span class="brand-mark" aria-hidden="true"><span>&sect;</span></span>
        <span class="brand-text">
          <span class="brand-name">Tax Attorney Marketing</span>
          <span class="brand-byline">by Bidview Marketing</span>
        </span>
      </a>

      <nav class="primary-nav" aria-label="Primary navigation">
        <ul class="nav-list">
          ${desktopNavHtml}
        </ul>
      </nav>

      <div class="header-cta-group">
        <a class="btn btn-primary btn-sm header-cta-desktop" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
        <button type="button" class="mobile-nav-toggle" data-mobile-toggle aria-expanded="false" aria-controls="mobile-drawer">
          <span>Menu</span>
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

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-brand-title">${escapeHtml(SITE.brandName)}</div>
          <p style="color:#9DA7B8;font-size:0.86rem;line-height:1.6;">
            Attorney-led video, search visibility, AI assistant monitoring, and consultation tracking built specifically for independent U.S. tax controversy and tax law firms.
          </p>
          <p style="margin-top:14px;font-family:var(--font-mono);font-size:0.71rem;color:#828D9F;">
            Operated by <a href="${escapeHtml(SITE.operatorUrl)}" style="color:#E2E6EE;">Bidview Marketing</a>. Founded by <a href="${escapeHtml(SITE.founderUrl)}" style="color:#E2E6EE;">Cameron LiButti</a>.
          </p>
        </div>

        <div>
          <div class="footer-col-title">Program Capabilities</div>
          <ul class="footer-links">
            ${serviceItems
              .map(
                (item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`
              )
              .join('')}
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Firm &amp; Governance</div>
          <ul class="footer-links">
            <li><a href="/#offer">Attorney-Led Growth Program</a></li>
            <li><a href="/about/">About the Bidview Team</a></li>
            <li><a href="/contact/">Discuss Your Firm</a></li>
            <li><a href="/privacy/">Privacy Notice</a></li>
            <li><a href="/terms/">Terms of Use</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Important Notice</div>
          <p style="color:#9DA7B8;font-size:0.81rem;line-height:1.58;">
            This website offers B2B marketing services to licensed law firms. Bidview Marketing is not a law firm, does not provide legal or tax advice, and does not accept taxpayer case inquiries or confidential tax records.
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${escapeHtml(SITE.operatorName)}. All rights reserved.</span>
        <span>Canonical host: <code>${escapeHtml(SITE.canonicalHost)}</code> &middot; <a href="/llms.txt">llms.txt</a> &middot; <a href="/sitemap.xml">Sitemap</a></span>
      </div>
    </div>
  </footer>

  <script src="/assets/site.js" defer></script>
</body>
</html>`;
}
