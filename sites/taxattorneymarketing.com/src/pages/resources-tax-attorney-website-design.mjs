import { SITE, ORG_ID, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderLayout, renderShortInquiryForm } from '../components/layout.mjs';

export const GUIDE_PATH = '/resources/tax-attorney-website-design/';
const GUIDE_TITLE = 'Tax Attorney Website Design | Bidview';
const GUIDE_DESCRIPTION =
  'What a tax attorney website should include, how template, agency, and tax-specific builds compare, and how to keep rankings through a redesign.';
const GUIDE_HEADLINE = 'Tax attorney website design: what a firm site should include.';
const PUBLISHED = '2026-12-28';
const SOURCE_CHECK = 'December 28, 2026';

const SOURCES = {
  googleMove: {
    label: 'Google Search Central, How to move a site',
    url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  },
  googleRedirects: {
    label: 'Google Search Central, Redirects and Google Search',
    url: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
  },
  googleHosting: {
    label: 'Google Search Central, Changing your hosting',
    url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes',
  },
  googleSeo: {
    label: 'Google Search Central, Do you need an SEO?',
    url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
  },
  googleStarter: {
    label: 'Google Search Central, SEO Starter Guide',
    url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
  },
  ecfr1030: {
    label: '31 CFR 10.30, Solicitation (eCFR)',
    url: 'https://www.ecfr.gov/current/title-31/subtitle-A/part-10/subpart-B/section-10.30',
  },
};

function cite(key) {
  const s = SOURCES[key];
  return `<a href="${s.url}" rel="noopener">${escapeHtml(s.label)}</a>`;
}

// FAQ copy lives in one place so the visible answers and the FAQPage schema always match.
// Each answer stays under 50 words.
export const GUIDE_FAQS = [
  {
    q: 'What should a tax attorney website include?',
    a: 'Service pages for the IRS and state matters the firm takes, attorney names and credentials the firm can verify, a clear way to request a consultation, and a record of where each inquiry came from. Skip city copies of the same page.',
  },
  {
    q: 'How long does a tax attorney website build take?',
    a: 'No public source sets a build length for a tax firm site. The calendar depends on how many matter pages you need, how fast partners review drafts, whether URLs change, and whether forms and calls connect to intake.',
  },
  {
    q: 'How can a firm keep existing rankings through a redesign?',
    a: 'Keep URLs that already earn visits when you can. If a URL must change, Google recommends a permanent server-side redirect from the old URL to the matching new page, and it says those redirects do not cause a loss in PageRank.',
  },
  {
    q: 'Who writes the content on a tax attorney website?',
    a: 'A partner should supply the judgment: which matters the firm takes, what the attorney asks first, and which claims the firm will not make. A writer can draft from that. A partner should approve the page before it goes live.',
  },
  {
    q: 'How should the site connect to intake, CRM, and follow-up?',
    a: 'Each form and tracked call should record the landing page and source. Intake should mark the inquiry as a qualified matter, a booked consultation, a held consultation, or not a fit. Keep an inquiry you cannot source in Unknown.',
  },
];

function renderFaqItems() {
  return GUIDE_FAQS.map(
    (item, i) => `
        <div class="faq-item">
          <h3 class="faq-question" id="faq-${i + 1}">${escapeHtml(item.q)}</h3>
          <p class="faq-answer">${escapeHtml(item.a)}</p>
        </div>`
  ).join('');
}

export function buildGuideGraphNodes() {
  const pageUrl = buildCanonicalUrl(GUIDE_PATH);
  return [
    {
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      headline: GUIDE_HEADLINE,
      description: GUIDE_DESCRIPTION,
      url: pageUrl,
      inLanguage: 'en-US',
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      about: 'What a tax attorney website should include, and how firm owners can compare a template, a general agency build, and a tax-specific build',
      citation: Object.values(SOURCES).map((s) => s.url),
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      isPartOf: { '@id': `${pageUrl}#webpage` },
      mainEntity: GUIDE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.canonicalOrigin}/` },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE.canonicalOrigin}/resources/` },
        { '@type': 'ListItem', position: 3, name: 'Tax attorney website design', item: pageUrl },
      ],
    },
  ];
}

const STEPS = [
  {
    title: 'Name the matters and the visitors the site is for',
    body: `Write down the IRS and state matters the firm will take, and the inquiries it will turn away. A payroll trust-fund penalty, a business exam, a CP504 intent to levy, and a state residency audit are different pages from a person shopping the cheapest way to erase a small balance. The site is for a business owner, a CFO, or a referring CPA who already has a dispute and wants counsel the firm actually provides. It is not a taxpayer helpline. Keep a page only for work the attorney is prepared to do. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> starts with that same list.`,
  },
  {
    title: 'List what the site must include before anyone designs a homepage',
    body: `A tax attorney website should include a page for each priority matter, attorney names with credentials the firm can verify, a clear way to request a consultation, and a record of the landing page and source on every form and tracked call. ${cite('googleStarter')} says to organize a site so people and search engines can see how pages relate, to use descriptive URLs, and to give each piece of content one URL. ${cite('googleSeo')} says no one can guarantee a #1 ranking. Do not put every tax problem on one &ldquo;Tax Resolution&rdquo; page. When a notice search needs its own page, use <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms</a>. <a href="/seo/">SEO for tax attorneys</a> is how Bidview maps those matter pages.`,
  },
  {
    title: 'Choose how the site will be built',
    body: `A template or DIY site, a general agency build, and a tax-specific build can all produce pages. They differ in who writes the copy, whether matter pages exist, how claims are reviewed, and whether inquiries are logged through to a held consultation. ${cite('googleSeo')} says a useful time to bring in search help is when you are considering a redesign, so the site can be planned before launch. Ask any builder who writes the pages, who approves claims, what happens to current URLs, and how a form inquiry reaches intake. This guide does not quote a price. A posted fee, if you need one, belongs in the proposal you actually receive.`,
  },
  {
    title: 'Write the pages from partner judgment',
    body: `A partner should say which matters the firm takes, what the attorney asks for first, and which claims the firm will not make. A writer can draft from that interview. The page should name who it is for, what happens in a consultation, and how to book one. Do not tell a visitor the legal result of their letter. Attorney video, if the firm uses it, belongs on the same matter pages after a partner approves the recording. This guide is for firm owners shopping for or redesigning a website. It is not advice to a taxpayer.`,
  },
  {
    title: 'Review claims before the site goes live',
    body: `Before a matter page or an ad goes live, a partner reads it against ${cite('ecfr1030')}. That section says a practitioner may not, with respect to any IRS matter, use a public communication or private solicitation containing a false, fraudulent, or coercive statement or claim, or a misleading or deceptive one. Any lawful solicitation must clearly identify itself as a solicitation and, if applicable, identify the source of the information used to choose the recipient. The same section says attorneys may not make a solicitation that their state conduct rules prohibit. This guide does not decide whether one page or ad is allowed. Keep outcome promises and implied IRS employment off the site, and have a partner approve the pages.`,
  },
  {
    title: 'Keep current URLs, or redirect each old URL to the matching page',
    body: `If the redesign keeps the same URLs, Google&rsquo;s ${cite('googleHosting')} covers a hosting change that does not alter the user-visible URL: test the new copy, remove any temporary crawl or index block, then watch Search Console. If a URL must change, ${cite('googleMove')} says to map each old URL to the matching new page, use server-side permanent redirects such as 301 or 308, avoid sending many old URLs to the homepage, and keep those redirects for as long as possible, generally at least 1 year. The same page says 301 and other permanent redirects do not cause a loss in PageRank, and that rankings can fluctuate while Google recrawls. ${cite('googleRedirects')} says Google treats a permanent redirect as a signal that the new URL should be canonical. Do not change the domain, the CMS, and the layout in one step if you can separate them. Google recommends changing one thing at a time.`,
  },
  {
    title: 'Connect forms and calls to intake, CRM, and follow-up',
    body: `A new homepage does not help if a form lands in an inbox nobody owns. Each form and tracked call should record the landing page and the source. Intake, whether that is a person, a CRM, or both, should mark the inquiry as a qualified matter, a booked consultation, a held consultation, or not a fit. Name who follows up, and during which hours. Keep an inquiry you cannot source in Unknown. If the firm runs ads, send each ad to the matching matter page, not the homepage. <a href="/google-ads/">Google Ads for tax attorneys</a> covers that landing-page rule. <a href="/intake-tracking/">Intake tracking</a> is the ledger for those stages.`,
  },
  {
    title: 'Judge the site by held consultations',
    body: `After launch, watch whether priority matter pages receive inquiries and whether those inquiries become held consultations. Rankings, impressions, and a new design are diagnostics. ${cite('googleStarter')} says every change takes time to show in Google, and that you likely want to wait a few weeks to assess whether the work had a beneficial effect. That note is about search results, not a website-build calendar. Keep an inquiry you cannot source in Unknown. <a href="/seo/">SEO for tax attorneys</a> is the service-page structure around those pages.`,
  },
];

const CHECKLIST = [
  ['Matters named', 'The firm has written which IRS and state matters it will take and which inquiries it will decline.'],
  ['One page per priority matter', 'Priority disputes do not share one generic tax-resolution page when the firm wants those calls.'],
  ['Credentials the firm can verify', 'Attorney names, bar admissions, and other credentials on the site match what the firm can document.'],
  ['Consultation path is clear', 'Each matter page says how to request a consultation, and a named person owns the follow-up.'],
  ['Partner judgment on the page', 'A partner supplied what the attorney asks first and which claims the firm will not make. A writer may draft. A partner approved the page.'],
  ['Claims checked', 'A partner has read the pages and any ads against 31 CFR 10.30 and the firm’s state rules. This checklist does not say a particular page is allowed.'],
  ['URL map written', 'If any URL changes, each old URL has a matching new page. Current URLs that already earn visits stay in place when they can.'],
  ['Permanent redirects planned', 'Changed URLs use a permanent server-side redirect to the matching page, not the homepage. Google says to keep those redirects generally at least 1 year.'],
  ['Forms and calls reach intake', 'Each form and tracked call records the landing page and source, then moves through qualified matter, booked consultation, and held consultation.'],
  ['Unknown kept separate', 'An inquiry you cannot source stays in Unknown. It is not assigned to the last campaign you remember.'],
];

const COMPARISON_ROWS = [
  [
    'Who writes the pages',
    'Often the firm, from template text or a short brief.',
    'Often the agency, from a general professional-services brief.',
    'A writer drafts from partner judgment about the matters the firm takes.',
  ],
  [
    'Matter pages',
    'Often one services page, unless the firm writes the rest.',
    'Depends on the brief. Tax disputes may share one page with other practice areas.',
    'One page per priority IRS or state matter the firm will take.',
  ],
  [
    'Claims review',
    'The firm must arrange its own partner review.',
    'Depends on whether a partner reads IRS-matter claims before launch.',
    'A partner reviews pages and ads against 31 CFR 10.30 and state rules before launch.',
  ],
  [
    'Intake, CRM, and follow-up',
    'Often a form that emails the office. Source and outcome may not be logged.',
    'Depends on the scope. Ask whether the landing page and source are recorded.',
    'Forms and tracked calls record the landing page and source through to a held consultation.',
  ],
  [
    'Redesign and current URLs',
    'URL changes are easy to miss if the template picks new paths.',
    'Ask for a URL map and permanent redirects before launch.',
    'Keep current URLs when you can. Map each changed URL to the matching new page.',
  ],
  [
    'How you judge the work',
    'Held consultations from the pages the firm actually published.',
    'Held consultations, not a new look or a ranking promise.',
    'Held consultations on matters the firm agreed to take. Rankings stay diagnostics.',
  ],
];

export function renderTaxAttorneyWebsiteDesignGuidePage() {
  const bodyHtml = `
  <section class="interior-hero guide-hero" aria-labelledby="guide-h1">
    <div class="wrap split-7-5">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li aria-current="page">Tax attorney website design</li>
          </ol>
        </nav>
        <div class="kicker">Practical guide &middot; Updated December 28, 2026</div>
        <h1 id="guide-h1">${GUIDE_HEADLINE}</h1>

        <div class="answer-summary" aria-labelledby="guide-answer-label">
          <div class="excerpt-label" id="guide-answer-label">Short answer</div>
          <p>
            A tax attorney website should show the IRS and state matters the firm takes, name the attorneys who handle them, and make it easy to request a consultation.
          </p>
          <p>
            A template, a general agency, and a tax-specific build can all produce a site. They differ in who writes the pages, how claims are reviewed, and whether inquiries are logged through to a held consultation.
          </p>
          <p>
            If you redesign, keep the URLs that already earn visits, or redirect each old URL to the matching new page.
          </p>
        </div>

        <nav class="guide-toc" aria-label="On this page">
          <div class="excerpt-label">On this page</div>
          <ol>
            <li><a href="#guide-steps">The steps</a></li>
            <li><a href="#guide-checklist">Website checklist</a></li>
            <li><a href="#guide-comparison">Three ways to build the site</a></li>
            <li><a href="#guide-faq">FAQ</a></li>
            <li><a href="#guide-sources">Sources</a></li>
          </ol>
        </nav>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'guide_website_design_hero' })}
    </div>
  </section>

  <section class="band" id="guide-steps" aria-labelledby="guide-steps-heading">
    <div class="wrap">
      <h2 id="guide-steps-heading">Eight steps for a tax attorney website.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Work through them in order. The first two decide what the site must include. The rest decide who builds it, who writes it, how claims are reviewed, how current URLs survive a redesign, and how inquiries reach intake. This is a guide for firm owners, not a taxpayer helpline.
      </p>
      <ol class="ruled-list">
        ${STEPS.map(
          (step, i) => `
        <li class="ruled-row-numbered">
          <span class="row-num">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="row-title">${step.title}</h3>
          <p class="row-body">${step.body}</p>
        </li>`
        ).join('')}
      </ol>
    </div>
  </section>

  <section class="band band-surface" id="guide-checklist" aria-labelledby="guide-checklist-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-checklist-heading">Tax attorney website checklist.</h2>
        <p class="prose-note">
          Use this on the firm&rsquo;s current site or on a builder&rsquo;s draft. It follows the steps above. It is not legal advice about a page or an ad.
        </p>
      </div>
      <ul class="guide-checklist">
        ${CHECKLIST.map(
          ([label, detail]) => `
        <li><strong>${label}.</strong> ${detail}</li>`
        ).join('')}
      </ul>
    </div>
  </section>

  <section class="band" id="guide-comparison" aria-labelledby="guide-comparison-heading">
    <div class="wrap">
      <h2 id="guide-comparison-heading">Template or DIY, a general agency, and a tax-specific build.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        The table compares practical work, not prices. This guide has no public fee for any of the three. Judge the finished site by held consultations on matters the firm takes.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of tax attorney website builds">
        <div class="evidence-header">
          <h3 class="evidence-title">Three ways firms get a website</h3>
          <span class="sample-caption">Planning comparison, not performance data</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Criterion</th>
                <th scope="col">Template or DIY</th>
                <th scope="col">General agency build</th>
                <th scope="col">Tax-specific build</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARISON_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="Template or DIY">${row[1]}</td>
                <td data-label="General agency build">${row[2]}</td>
                <td data-label="Tax-specific build">${row[3]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="evidence-footnote">
          Site structure: ${cite('googleStarter')}. Hiring search help around a redesign: ${cite('googleSeo')}. URL changes: ${cite('googleMove')} and ${cite('googleRedirects')}. Hosting with the same URLs: ${cite('googleHosting')}. Advertising and solicitation: ${cite('ecfr1030')}.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" id="guide-faq" aria-labelledby="guide-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-faq-heading">Questions firm owners ask about a tax attorney website.</h2>
        <p class="prose-note">
          Short answers. The steps above have the detail, and the sources below are the Google and eCFR pages the redesign and advertising notes come from.
        </p>
      </div>
      <div class="faq-list">${renderFaqItems()}
      </div>
    </div>
  </section>

  <section class="band" id="guide-sources" aria-labelledby="guide-sources-heading">
    <div class="wrap">
      <h2 id="guide-sources-heading" style="font-size:clamp(1.5rem,2.2vw,1.9rem);">Sources</h2>
      <ol class="sources-list">
        ${Object.values(SOURCES)
          .map((s) => `<li><a href="${s.url}" rel="noopener">${escapeHtml(s.label)}</a></li>`)
          .join('\n        ')}
      </ol>
      <p class="prose-note" style="margin-top:24px;">
        Google Search Central pages and 31 CFR 10.30 were read on ${SOURCE_CHECK}. Google can change its site-move and redirect guidance. This page does not say whether a particular page, ad, or solicitation is allowed, and it does not set a build timeline or a price.
      </p>
      <p class="prose-note" style="margin-top:16px;">
        Next: <a href="/seo/">SEO for tax attorneys</a>, <a href="/intake-tracking/">intake tracking</a>, <a href="/google-ads/">Google Ads for tax attorneys</a>, <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms</a>, or return to <a href="/resources/">all resources</a>.
      </p>
    </div>
  </section>

  <section class="band band-warm" id="guide-inquiry" aria-labelledby="guide-cta-heading">
    <div class="wrap split-7-5">
      <div>
        <h2 id="guide-cta-heading">Want a second set of eyes on your firm website?</h2>
        <p class="prose-note">
          Send your firm website and the IRS or state tax matters your partners want more of. Bidview reviews the site and replies within one business day. On a 25-minute working call, we agree on one priority matter page and how those inquiries should be logged.
        </p>
        <p class="sample-caption" style="margin-top:16px;">
          For law firm owners, partners, and marketing leaders only. Operated by Bidview Marketing, not a law firm and not a taxpayer helpline.
        </p>
      </div>
      <div>
        ${renderShortInquiryForm({ idPrefix: 'guide-cta', source: 'guide_website_design_cta' })}
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    pathname: GUIDE_PATH,
    title: GUIDE_TITLE,
    description: GUIDE_DESCRIPTION,
    bodyHtml,
    graphNodes: buildGuideGraphNodes(),
    ogType: 'article',
  });
}
