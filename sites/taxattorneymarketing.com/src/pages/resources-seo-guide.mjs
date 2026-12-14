import { SITE, ORG_ID, buildCanonicalUrl } from '../config/site.mjs';
import {
  escapeHtml,
  renderLayout,
  renderShortInquiryForm,
} from '../components/layout.mjs';

export const GUIDE_PATH = '/resources/seo-for-tax-attorneys/';
const GUIDE_TITLE = 'SEO for Tax Attorneys: A Practical Guide | Tax Attorney Marketing by Bidview';
const GUIDE_DESCRIPTION =
  'A step-by-step SEO guide for independent U.S. tax controversy firms: choose priority matters, map service pages, show credentials, and measure qualified consultations.';
const GUIDE_HEADLINE = 'SEO for tax attorneys: a practical guide.';
const PUBLISHED = '2026-12-04';

const SOURCES = {
  clio2024: {
    label: 'Clio 2024 Legal Trends Report',
    url: 'https://www.clio.com/wp-content/uploads/2024/10/2024-Legal-Trends-Report-Full-Publication.pdf',
  },
  ecfr1030: {
    label: '31 CFR 10.30, Solicitation (eCFR)',
    url: 'https://www.ecfr.gov/current/title-31/subtitle-A/part-10/subpart-B/section-10.30',
  },
  googleSpam: {
    label: 'Google Search Central, Spam policies for Google web search',
    url: 'https://developers.google.com/search/docs/essentials/spam-policies',
  },
  googleSeo: {
    label: 'Google Search Central, Do you need an SEO?',
    url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
  },
};

function cite(key) {
  const s = SOURCES[key];
  return `<a href="${s.url}" rel="noopener">${escapeHtml(s.label)}</a>`;
}

// FAQ copy lives in one place so the visible answers and the FAQPage schema always match.
export const GUIDE_FAQS = [
  {
    q: 'What does SEO for tax attorneys involve?',
    a: 'It means building service pages around the specific IRS and state tax disputes your firm wants, showing verifiable attorney credentials on those pages, keeping technical basics clean, and judging results by qualified controversy inquiries and held consultations rather than traffic alone.',
  },
  {
    q: 'How long does SEO take for a tax law firm?',
    a: 'There is no fixed timeline, and no one can promise one. Google advises being wary of anyone who guarantees rankings. Judge progress on a steady schedule by watching Search Console queries for your priority dispute pages and by counting qualified inquiries and held consultations.',
  },
  {
    q: 'Should a tax controversy firm focus on local SEO or national organic search?',
    a: 'It depends on the matters. State revenue disputes are tied to one jurisdiction, so local visibility and a real office profile matter there. Many federal IRS matters can be handled for clients in other states, so national organic pages built around the dispute usually matter more.',
  },
  {
    q: 'Do tax attorneys need city pages?',
    a: 'Usually not. Pages that only swap a city name add little for the reader, and Google’s spam policies list pages targeted at specific regions or cities that funnel users to one page as doorway abuse. Build pages around matters and jurisdictions your attorneys actually handle.',
  },
  {
    q: 'How do we know if SEO is bringing in the right clients?',
    a: 'Track each inquiry from source to outcome: qualified controversy matter, booked consultation, held consultation, and retained client where your firm records it. Keep inquiries with no reliable source in an Unknown bucket instead of crediting them to search.',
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
      about: 'Search engine optimization for tax attorneys and tax controversy law firms',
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
        { '@type': 'ListItem', position: 3, name: 'SEO for tax attorneys: a practical guide', item: pageUrl },
      ],
    },
  ];
}

const STEPS = [
  {
    title: 'Choose the matters you want more of',
    body: `Before touching keywords, have the partners agree on a short list of priority matters, such as Trust Fund Recovery Penalty defense, civil examinations of businesses and high-net-worth individuals, Collection Due Process hearings, U.S. Tax Court petitions, or eggshell and criminal tax referrals. Write down the inquiries you do not want, too. Generic back-tax and debt-relief searches can bring volume from people looking for a low-cost settlement, and those callers crowd out the disputes your firm is built for. That list decides which pages get built first.`,
  },
  {
    title: 'Map one service page to each priority matter',
    body: `Taxpayers and the professionals who refer them search by the problem in front of them: a notice, a penalty, an audit, a lien. A single &ldquo;Tax Resolution&rdquo; page has to compete for all of those searches at once and explains none of them well. Give each priority matter its own page that says who the matter is for, what the attorney reviews first, how the process runs, and what happens in a first consultation. Then check Google Search Console for the queries that already bring impressions to your site, and use the questions your intake staff hear on first calls to fill gaps.`,
  },
  {
    title: 'Write pages that answer the hiring questions',
    body: `A page can rank and still lose the consultation if it never says how the firm works. In the ${cite('clio2024')}, prospective clients who visited law firm websites struggled to understand the step-by-step process of hiring or working with a lawyer, or to find any pricing information. For a controversy page, that means explaining the stages of the matter, what documents to gather, and how a consultation is booked, in plain language a business owner or a referring CPA can follow. Reviewed partner video and transcripts can show how your attorneys think through the dispute, which generic copy cannot.`,
  },
  {
    title: 'Show credentials a reader can verify',
    body: `Put bar admissions, U.S. Tax Court admission, LL.M. degrees, and prior government service on attorney bios, and tie those bios to the pages the attorney reviews. Keep credentials accurate and current. The same ${cite('clio2024')} reports that 35% of law firms say referrals from other legal professionals generate the most potential client leads. A referring CPA or attorney who checks your site before passing along a client should find the same facts they would hear from you directly.`,
  },
  {
    title: 'Decide between local and national visibility',
    body: `Federal IRS practice can reach clients across state lines, while state revenue disputes, such as residency examinations or sales and use tax assessments, are tied to the states where your attorneys are admitted. Treat Google Business Profile and local visibility as something to manage only where your firm staffs a real physical office. Skip sets of city pages that repeat the same copy with a new place name. Google&rsquo;s spam policies describe doorway abuse as including &ldquo;multiple domain names or pages targeted at specific regions or cities that funnel users to one page&rdquo; (${cite('googleSpam')}).`,
  },
  {
    title: 'Review claims before anything is published',
    body: `Tax controversy marketing sits under more than one set of rules. Under ${cite('ecfr1030')}, a practitioner may not, with respect to any IRS matter, use any form of public communication containing a false, fraudulent, or coercive statement or claim, or a misleading or deceptive one. Your state bar&rsquo;s advertising rules apply on top of that. In practice, avoid promising outcomes, implying special influence with the IRS, or presenting past results as a prediction. Have a partner approve each page before it goes live.`,
  },
  {
    title: 'Fix the technical basics',
    body: `Make sure every priority page can be crawled and indexed, has a unique title and description, points to itself with a canonical tag, and appears in your sitemap. Link related pages to each other: a notice explainer should point to the service page for that dispute, and service pages should link to the attorney bios behind them. Redirect old URLs permanently when pages move. None of this replaces good pages, but broken basics can keep good pages from being found.`,
  },
  {
    title: 'Measure qualified consultations and respond fast',
    body: `Rankings and impressions are diagnostics. The number that matters is how many qualified controversy inquiries become held consultations. Log each inquiry&rsquo;s source, matter type, and outcome, and keep inquiries with no reliable source marked as Unknown. Then look at response time. In its 2024 secret-shop study of 500 law firms, the ${cite('clio2024')} found that 67% of the firms it emailed did not respond at all. A firm that answers priority inquiries quickly gets more from every visit its pages earn. For how those consultations compare with bought leads and CPA referrals, see <a href="/resources/how-to-get-tax-resolution-clients/">how to get tax resolution clients</a>.`,
  },
];

const CHECKLIST = [
  ['Priority matters agreed', 'Partners have named the IRS and state disputes they want more of, and the inquiries they want to screen out.'],
  ['One page per priority matter', 'Each priority dispute has its own service page instead of sharing one general tax resolution page.'],
  ['Hiring questions answered', 'Each page explains who the matter is for, how the process runs, and how a consultation is booked.'],
  ['Credentials verifiable', 'Attorney bios list current bar admissions, Tax Court admission, and relevant degrees, and are linked from the pages they review.'],
  ['Local only where real', 'Business profiles match real staffed offices, and there are no near-duplicate city pages.'],
  ['Claims reviewed', 'No promised outcomes or implied IRS influence; pages checked against Circular 230 and your state bar rules before publishing.'],
  ['Technical basics clean', 'Pages are indexable, have unique titles and self-referencing canonicals, and are listed in the sitemap.'],
  ['Internal links in place', 'Explainers link to the matching service page, and service pages link to attorney bios and contact.'],
  ['Consultations tracked', 'Inquiries are logged by source, matter type, and outcome through to held consultations, with Unknown kept separate.'],
  ['Response time owned', 'Someone is responsible for answering new inquiries from priority matters the same business day.'],
];

const COMPARISON_ROWS = [
  [
    'Matter-specific controversy page',
    'A taxpayer, business owner, or referring professional facing one defined dispute',
    'Explain the dispute, the firm&rsquo;s approach, credentials, and the consultation',
    'Priority service architecture',
  ],
  [
    'General &ldquo;tax resolution&rdquo; page',
    'Mixed searches, including low-balance debt relief',
    'Introduce the firm&rsquo;s tax work and route readers to specific matters',
    'Hub that links to matter pages, not the main target',
  ],
  [
    'Notice or procedure explainer',
    'Someone trying to understand a letter or deadline',
    'Explain the notice and point to the matching service page',
    'Supporting content linked to a service page',
  ],
  [
    'Attorney bio',
    'A prospect or referring CPA checking who would handle the matter',
    'Show verifiable admissions, Tax Court status, and experience',
    'Linked from every service page the attorney reviews',
  ],
  [
    'City or location page',
    'A search that includes a place name',
    'Only useful with real office and jurisdiction detail',
    'Avoid near-duplicates; doorway pages risk Google spam policies',
  ],
];

export function renderSeoGuidePage() {
  const bodyHtml = `
  <section class="interior-hero guide-hero" aria-labelledby="guide-h1">
    <div class="wrap split-7-5">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li aria-current="page">SEO for tax attorneys</li>
          </ol>
        </nav>
        <div class="kicker">Practical guide &middot; Updated December 4, 2026</div>
        <h1 id="guide-h1">${GUIDE_HEADLINE}</h1>

        <div class="answer-summary" aria-labelledby="guide-answer-label">
          <div class="excerpt-label" id="guide-answer-label">Short answer</div>
          <p>
            SEO for tax attorneys works best when each priority IRS or state tax dispute gets its own service page, those pages show credentials a client or referring CPA can verify, and results are judged by qualified controversy inquiries and held consultations rather than traffic.
          </p>
          <p>
            The steps below put that in order, from choosing matters to measuring consultations, for partners and marketing leaders at independent U.S. tax controversy firms who want to do the work themselves or judge an agency&rsquo;s plan. For how Bidview approaches this as a service, see <a href="/seo/">SEO for Tax Attorneys</a>.
          </p>
        </div>

        <nav class="guide-toc" aria-label="On this page">
          <div class="excerpt-label">On this page</div>
          <ol>
            <li><a href="#guide-steps">The eight steps</a></li>
            <li><a href="#guide-checklist">SEO checklist</a></li>
            <li><a href="#guide-comparison">Page types compared</a></li>
            <li><a href="#guide-faq">FAQ</a></li>
            <li><a href="#guide-sources">Sources</a></li>
          </ol>
        </nav>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'guide_seo_hero' })}
    </div>
  </section>

  <!-- STEPS -->
  <section class="band" id="guide-steps" aria-labelledby="guide-steps-heading">
    <div class="wrap">
      <h2 id="guide-steps-heading">Eight steps to SEO for a tax controversy firm.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Work through them in order. The first two decide what gets built; the rest decide whether those pages earn trust and whether you can tell if they are working.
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

  <!-- CHECKLIST -->
  <section class="band band-surface" id="guide-checklist" aria-labelledby="guide-checklist-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-checklist-heading">Tax attorney SEO checklist.</h2>
        <p class="prose-note">
          Use this to review your current site or an agency proposal. The items follow the steps above.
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

  <!-- COMPARISON TABLE -->
  <section class="band" id="guide-comparison" aria-labelledby="guide-comparison-heading">
    <div class="wrap">
      <h2 id="guide-comparison-heading">Which page does which job?</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Most tax firm websites mix these page types. Separating them keeps each page aimed at one reader and one next step.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of tax law firm page types">
        <div class="evidence-header">
          <h3 class="evidence-title">Page types on a tax controversy firm website</h3>
          <span class="sample-caption">Planning comparison, not performance data</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Page type</th>
                <th scope="col">Who it serves</th>
                <th scope="col">Its job</th>
                <th scope="col">Where it fits</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARISON_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="Who it serves">${row[1]}</td>
                <td data-label="Its job">${row[2]}</td>
                <td data-label="Where it fits">${row[3]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="evidence-footnote">
          Doorway note: Google lists &ldquo;multiple domain names or pages targeted at specific regions or cities that funnel users to one page&rdquo; among its examples of doorway abuse (${cite('googleSpam')}).
        </p>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="band band-surface" id="guide-faq" aria-labelledby="guide-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-faq-heading">Questions tax attorneys ask about SEO.</h2>
        <p class="prose-note">
          Google also publishes advice on evaluating SEO help, including the questions to ask before hiring (${cite('googleSeo')}).
        </p>
      </div>
      <div class="faq-list">${renderFaqItems()}
      </div>
    </div>
  </section>

  <!-- SOURCES -->
  <section class="band" id="guide-sources" aria-labelledby="guide-sources-heading">
    <div class="wrap">
      <h2 id="guide-sources-heading" style="font-size:clamp(1.5rem,2.2vw,1.9rem);">Sources</h2>
      <ol class="sources-list">
        ${Object.values(SOURCES)
          .map((s) => `<li><a href="${s.url}" rel="noopener">${escapeHtml(s.label)}</a></li>`)
          .join('\n        ')}
      </ol>
      <p class="prose-note" style="margin-top:24px;">
        Next: <a href="/seo/">see how Bidview builds SEO for tax attorneys</a>, or return to <a href="/resources/">all resources</a>.
      </p>
    </div>
  </section>

  <!-- CTA with inquiry form -->
  <section class="band band-warm" id="guide-inquiry" aria-labelledby="guide-cta-heading">
    <div class="wrap split-7-5">
      <div>
        <h2 id="guide-cta-heading">Want a second set of eyes on your firm&rsquo;s pages?</h2>
        <p class="prose-note">
          Send your firm website and the IRS or state tax matters your partners want more of. Bidview reviews your site against this checklist and replies within one business day. On a 25-minute working call, we agree on one priority matter type and walk through an example page plan.
        </p>
        <p class="sample-caption" style="margin-top:16px;">
          For law firm owners, partners, and marketing leaders only. Operated by Bidview Marketing, not a law firm.
        </p>
      </div>
      <div>
        ${renderShortInquiryForm({ idPrefix: 'guide-cta', source: 'guide_seo_cta' })}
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
