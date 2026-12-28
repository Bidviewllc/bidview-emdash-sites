import { SITE, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderClosingCta, renderLayout } from '../components/layout.mjs';

export const RESOURCES_PATH = '/resources/';

// Guides published under /resources/. Add new guides here; the index, and nothing else, lists them.
export const RESOURCE_GUIDES = [
  {
    href: '/resources/tax-attorney-website-design/',
    kicker: 'Practical guide',
    title: 'Tax attorney website design',
    summary:
      'For firm owners shopping for or redesigning a website: what a tax attorney website should include, how a template, a general agency build, and a tax-specific build compare, and how to keep current URLs through a redesign. Includes a checklist and FAQs. No prices or build timelines are invented.',
    updated: 'December 28, 2026',
  },
  {
    href: '/resources/tax-resolution-leads-vs-google-ads-and-seo/',
    kicker: 'Practical guide',
    title: 'Tax resolution leads versus Google Ads and SEO',
    summary:
      'For firm owners comparing tax resolution leads, exclusive tax debt leads, a tax resolution marketing list built from lien filings, and owned Google Ads plus SEO. Includes cited lead prices, a checklist, a four-channel table, and the solicitation and calling rules to read first.',
    updated: 'December 21, 2026',
  },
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
      <p class="hero-lead" style="max-width:46ch;">
        Plain, sourced guides for partners and marketing leaders at independent U.S. tax controversy and tax law firms.
      </p>
      <div class="answer-summary" aria-labelledby="resources-answer-label">
        <div class="excerpt-label" id="resources-answer-label">Short answer</div>
        <p>
          These guides explain how a tax firm can look for clients, which pages to publish, and how to measure consultations, without treating Bidview as a lead seller or a law firm.
        </p>
        <p>
          Start with the website-design guide if you are shopping for or redesigning a firm site. Use the client-source comparison if you are weighing bought leads against ads and SEO. Use the notice-page guide if the firm wants calls about specific IRS letters.
        </p>
        <p>
          Each guide cites public sources, stays practical, and leaves legal conclusions to the firm&rsquo;s own counsel.
        </p>
      </div>
      <p class="prose-note">
        Each guide explains how a piece of marketing works, what to check, and how to measure it, so your firm can do the work in-house or judge an agency&rsquo;s plan. For Bidview&rsquo;s own SEO service, see <a href="/seo/">SEO for Tax Attorneys</a>. For paid search, see <a href="/google-ads/">Google Ads for tax attorneys</a>. For the consultation ledger, see <a href="/intake-tracking/">intake tracking</a>.
      </p>
    </div>
  </section>

  <section class="band" aria-labelledby="resources-guides-heading">
    <div class="wrap">
      <h2 id="resources-guides-heading">Guides</h2>
      <p class="prose-note" style="margin-bottom:28px;">
        Read the summary, then open the guide that matches the decision in front of the firm. The newest guide covers tax attorney website design. The others compare bought tax resolution leads with owned Google Ads and SEO, and cover IRS notice pages, getting tax resolution clients, and building SEO pages.
      </p>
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

  <section class="band band-surface" aria-labelledby="resources-use-heading">
    <div class="wrap">
      <h2 id="resources-use-heading">How to use these guides.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Name the matters first</h3>
          <p class="row-body">
            Every guide starts from the same list: the IRS and state matters the firm will take, and the inquiries it will decline. Without that list, a bought lead, a lien mailing, and an ad campaign all pull the wrong callers.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Pick the channel question</h3>
          <p class="row-body">
            If the question is whether to buy tax debt leads or run your own search, open <a href="/resources/tax-resolution-leads-vs-google-ads-and-seo/">tax resolution leads versus Google Ads and SEO</a>. If the question is how CPAs, bought leads, SEO, and ads fit together, open <a href="/resources/how-to-get-tax-resolution-clients/">how to get tax resolution clients</a>.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Build the page, then measure</h3>
          <p class="row-body">
            Use <a href="/resources/tax-attorney-website-design/">tax attorney website design</a> when the firm is shopping for or redesigning a site. Use <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms</a> when a CP2000, CP504, or levy search needs its own page. Use <a href="/resources/seo-for-tax-attorneys/">SEO for tax attorneys</a> for the full page map. Judge the work by held consultations, not by names purchased or clicks billed.
          </p>
        </li>
      </ol>
    </div>
  </section>

  ${renderClosingCta({
    heading: 'See what we’d build for your firm.',
    body: 'Send your firm website and the IRS or state tax matters your partners want more of. Bidview reviews your site and replies within one business day.',
  })}
  `;

  return renderLayout({
    pathname: RESOURCES_PATH,
    title: 'Tax Law Firm Marketing Guides | Bidview',
    description:
      'Sourced guides for tax law firm owners: website design, IRS notice pages, tax resolution leads, getting clients, and SEO for controversy firms.',
    bodyHtml,
    graphNodes: [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: 'Tax Law Firm Marketing Guides',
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
