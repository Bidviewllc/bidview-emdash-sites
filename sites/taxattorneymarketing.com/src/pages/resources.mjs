import { SITE, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderClosingCta, renderLayout } from '../components/layout.mjs';

export const RESOURCES_PATH = '/resources/';

// Guides published under /resources/. Add new guides here; the index, and nothing else, lists them.
export const RESOURCE_GUIDES = [
  {
    href: '/resources/irs-notice-pages-for-tax-resolution-firms/',
    kicker: 'Practical guide',
    title: 'IRS notice pages for tax resolution firms',
    summary:
      'Which notices get a page, what a CP504 page should say versus a CP2000 page, and how the call to action and callback rule change. IRS descriptions are linked. Advertising limits cite 31 CFR 10.30.',
    updated: 'December 14, 2026',
  },
  {
    href: '/resources/how-to-get-tax-resolution-clients/',
    kicker: 'Practical guide',
    title: 'How to get tax resolution clients',
    summary:
      'Steps for tax attorneys, enrolled agents, and CPAs: name the matters you will take, set a callback rule, use a CPA referral checklist, and compare bought leads, referrals, SEO, and Google Ads. Lead prices are one seller’s posted card, dated and cited.',
    updated: 'December 7, 2026',
  },
  {
    href: '/resources/seo-for-tax-attorneys/',
    kicker: 'Practical guide',
    title: 'SEO for tax attorneys: a practical guide',
    summary:
      'Eight steps for independent tax controversy firms: choose priority IRS and state matters, map one service page to each, show verifiable credentials, decide between local and national visibility, review claims, and measure qualified consultations. Includes a checklist, a page-type comparison, and FAQs.',
    updated: 'December 4, 2026',
  },
];

export function renderResourcesIndexPage() {
  const pageUrl = buildCanonicalUrl(RESOURCES_PATH);
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="resources-h1">
    <div class="wrap">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li aria-current="page">Resources</li>
        </ol>
      </nav>
      <div class="kicker">Resources</div>
      <h1 id="resources-h1">Practical guides for tax law firm marketing.</h1>
      <p class="hero-lead" style="max-width:40ch;">
        Plain, sourced guides for partners and marketing leaders at independent U.S. tax controversy and tax law firms.
      </p>
      <p class="prose-note">
        Each guide explains how a piece of marketing works, what to check, and how to measure it, so your firm can do the work in-house or judge an agency&rsquo;s plan. For Bidview&rsquo;s own SEO service, see <a href="/seo/">SEO for Tax Attorneys</a>.
      </p>
    </div>
  </section>

  <section class="band" aria-labelledby="resources-guides-heading">
    <div class="wrap">
      <h2 id="resources-guides-heading">Guides</h2>
      <ul class="ruled-list">
        ${RESOURCE_GUIDES.map(
          (g) => `
        <li class="ruled-row">
          <div>
            <div class="excerpt-label">${escapeHtml(g.kicker)} &middot; Updated ${escapeHtml(g.updated)}</div>
            <h3 class="row-title"><a href="${escapeHtml(g.href)}">${escapeHtml(g.title)} &rarr;</a></h3>
          </div>
          <p class="row-body">${escapeHtml(g.summary)}</p>
        </li>`
        ).join('')}
      </ul>
    </div>
  </section>

  ${renderClosingCta({
    heading: 'See what we’d build for your firm.',
    body: 'Send your firm website and the IRS or state tax matters your partners want more of. Bidview reviews your site and replies within one business day.',
  })}
  `;

  return renderLayout({
    pathname: RESOURCES_PATH,
    title: 'Resources: Guides for Tax Law Firm Marketing | Tax Attorney Marketing by Bidview',
    description:
      'Practical, sourced marketing guides for partners and marketing leaders at independent U.S. tax controversy firms, including IRS notice pages, SEO, and tax resolution clients.',
    bodyHtml,
    graphNodes: [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: 'Resources: Guides for Tax Law Firm Marketing',
        isPartOf: { '@id': `${SITE.canonicalOrigin}/#website` },
        hasPart: RESOURCE_GUIDES.map((g) => ({
          '@type': 'Article',
          '@id': `${buildCanonicalUrl(g.href)}#article`,
          headline: g.title,
          url: buildCanonicalUrl(g.href),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.canonicalOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: pageUrl },
        ],
      },
    ],
  });
}
