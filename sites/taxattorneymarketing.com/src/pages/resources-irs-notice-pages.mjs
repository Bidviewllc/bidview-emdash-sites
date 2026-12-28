import { SITE, ORG_ID, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderLayout, renderShortInquiryForm } from '../components/layout.mjs';

export const GUIDE_PATH = '/resources/irs-notice-pages-for-tax-resolution-firms/';
const GUIDE_TITLE = 'IRS Notice Pages for Tax Firms | Bidview';
const GUIDE_DESCRIPTION =
  'Which IRS notices get a page on a tax firm site, what a CP504 page should say versus a CP2000 page, and how fast those inquiries should be called.';
const GUIDE_HEADLINE =
  'IRS notice pages for tax resolution firms: which notices get a page and what goes on it.';
const PUBLISHED = '2026-12-14';

const SOURCES = {
  cp2000: {
    label: 'IRS, Understanding your CP2000 series notice',
    url: 'https://www.irs.gov/individuals/understanding-your-cp2000-series-notice',
  },
  cp504: {
    label: 'IRS, Understanding your CP504 notice',
    url: 'https://www.irs.gov/individuals/understanding-your-cp504-notice',
  },
  levy: {
    label: 'IRS, What is a levy?',
    url: 'https://www.irs.gov/businesses/small-businesses-self-employed/what-is-a-levy',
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
    q: 'Should each IRS notice get its own page?',
    a: 'Not every notice number needs a page. Give a page to the notices your firm will actually take, when the searcher wants something different. A CP2000 mismatch and a CP504 intent to levy are different questions. A rare letter can stay a short section on a related page.',
  },
  {
    q: 'What goes on a CP504 page compared with a CP2000 page?',
    a: 'A CP2000 page explains a proposed mismatch. The IRS says that notice is not a bill. A CP504 page should say the IRS calls it a notice of intent to levy and tells the person to pay or call immediately. Do not promise to stop collection on either page.',
  },
  {
    q: 'How fast should a firm call a CP504 inquiry?',
    a: 'No public rule sets a callback time. The IRS tells the recipient of a CP504 to pay or contact the IRS immediately. Put those inquiries ahead of a CP2000 mismatch the day they arrive, and write down who calls and during which hours.',
  },
  {
    q: 'What can tax resolution ads not say?',
    a: '31 CFR 10.30 says a practitioner may not use a false, fraudulent, coercive, misleading, or deceptive statement about an IRS matter. A lawful solicitation must identify itself as one and, if applicable, name the source of the list. This is not a ruling on one ad.',
  },
  {
    q: 'Is a wage garnishment page the same as a levy page?',
    a: 'People often search garnishment for what the IRS calls a levy on wages. The IRS says a levy seizes property, and it lists wages among property that can be levied. One page can use both words and link the IRS levy page.',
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
      about: 'Which IRS notices get a page on a tax resolution firm website, and what each page should say',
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
        { '@type': 'ListItem', position: 3, name: 'IRS notice pages for tax resolution firms', item: pageUrl },
      ],
    },
  ];
}

const STEPS = [
  {
    title: 'Name the notices the firm will take',
    body: `Write down the notices the firm wants calls about, and the ones it will turn away. A CP2000 underreporter notice, a CP504 intent to levy, and a wage levy are different matters from a person shopping the cheapest way to erase a small balance. That list is the same one you hand a referring CPA. Keep a page only for work the attorney, enrolled agent, or CPA is prepared to do. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> starts with that same list.`,
  },
  {
    title: 'Give a page to a notice when the question changes',
    body: `A single &ldquo;IRS notice&rdquo; page has to answer every letter at once and explains none of them well. Split the page when the searcher wants a different answer. The ${cite('cp2000')} says the CP2000 series covers cases where income or payment information from third parties, such as employers or financial institutions, does not match the return. The difference may increase tax, decrease it, or not change it. The notice explains proposed changes. The IRS says the notice is not a bill, and a response may be required. The ${cite('cp504')} says a CP504 is a Notice of Intent to Levy under Internal Revenue Code section 6331(d). If the amount is not paid immediately, the IRS can levy income and bank accounts and seize property, including a state income tax refund. The IRS calls it a final reminder that it intends to levy wages, bank accounts, or a state tax refund, and says to pay or contact the IRS immediately. The ${cite('levy')} says a levy is a legal seizure of property to satisfy a tax debt, and that a lien is only a legal claim. It lists wages among property the IRS can levy. People often type &ldquo;garnishment&rdquo; for that wage levy. The same IRS page says the IRS will usually levy only after it has assessed the tax, sent a notice and demand, and sent a Final Notice of Intent to Levy and Notice of Your Right to a Hearing at least 30 days before the levy. It notes that a levy on a state tax refund can come with the hearing notice after the levy. Do not treat a CP504 and that hearing notice as the same letter. Link the IRS page and let the reader see the distinction. Skip city versions of the same notice page.`,
  },
  {
    title: 'Say what the IRS says, then what the firm reviews',
    body: `On the firm&rsquo;s page, quote the job of the notice in the IRS&rsquo;s words and link the IRS page. Then say who the page is for: a business owner, or the CPA who prepares that person&rsquo;s returns, who has this letter and wants counsel the firm actually provides. Say what the attorney asks for first: which notice, which tax years, and whether a levy has already started. Say how a consultation is booked. Do not tell the reader the legal result of their letter. This guide is for the firm building the page. It is not advice to a taxpayer. If the firm is shopping for or redesigning the site those notice pages sit on, see <a href="/resources/tax-attorney-website-design/">tax attorney website design</a>.`,
  },
  {
    title: 'Match the call to action and the callback to the notice',
    body: `A CP2000 page can offer a review of the notice and the response date printed on it. The IRS does not call that notice a bill. A CP504 page should offer a same-day conversation, because the IRS tells the recipient to pay or contact the IRS immediately. A levy or wage-garnishment page should offer a direct call for a seizure that may already be underway. None of those buttons should promise to stop a levy, release wages, or reach a dollar result. No public rule sets a required callback minute count. Write the firm&rsquo;s own rule: who calls, during which hours, and that a CP504 or levy inquiry goes ahead of a CP2000 mismatch the day it arrives. <a href="/intake-tracking/">Intake tracking</a> is where you record the notice type and whether a consultation was held.`,
  },
  {
    title: 'Review what the page and the ads can say',
    body: `Before a notice page or an ad goes live, a partner reads it against ${cite('ecfr1030')}. That section says a practitioner may not, with respect to any IRS matter, use a public communication or private solicitation containing a false, fraudulent, or coercive statement or claim, or a misleading or deceptive one. Any lawful solicitation must clearly identify itself as a solicitation and, if applicable, identify the source of the information used to choose the recipient. The same section says enrolled agents, enrolled retirement plan agents, and registered tax return preparers may not use &ldquo;certified&rdquo; for that designation or imply an employer relationship with the IRS. It also says attorneys may not make a solicitation that their state conduct rules prohibit. This guide does not decide whether one ad is allowed. Keep outcome promises, levy-release promises, and implied IRS employment off the page, and have a partner approve the page and the ad. <a href="/seo/">SEO for tax attorneys</a> is how Bidview builds the pages those ads should land on.`,
  },
  {
    title: 'Send the click to that page and log the notice',
    body: `An ad about a CP504 should open the CP504 page, not the homepage and not a general tax-relief article. The page the person lands on is the one your intake note should name. Record the notice, the source, and the outcome: qualified matter, booked consultation, held consultation, or not a fit. Keep an inquiry you cannot source in an Unknown bucket. <a href="/intake-tracking/">Intake tracking</a> is that ledger. <a href="/seo/">SEO for tax attorneys</a> is the service-page structure around it.`,
  },
];

const CHECKLIST = [
  ['Notices named', 'The firm has written which IRS notices it will take and which inquiries it will decline.'],
  ['Separate pages where the question changes', 'CP2000, CP504, and levy or wage-garnishment searches do not share one generic notice page when the firm wants those calls.'],
  ['IRS pages linked', 'Each notice page links the IRS description of that notice, including the CP2000 series, the CP504, or the levy explanation.'],
  ['CP2000 wording', 'The CP2000 page says the IRS describes proposed changes from a third-party mismatch and says the notice is not a bill.'],
  ['CP504 wording', 'The CP504 page says the IRS calls it a notice of intent to levy and tells the recipient to pay or contact the IRS immediately.'],
  ['Levy wording', 'The levy page uses the IRS definition, a legal seizure, and the word garnishment where searchers use it for a wage levy.'],
  ['No outcome promise', 'The page does not promise to stop a levy, release wages, or reach a dollar result.'],
  ['Callback rule written', 'One person is named, with hours. CP504 and levy inquiries go ahead of a CP2000 mismatch the day they arrive. No public rule sets a minute count.'],
  ['Claims checked', 'A partner has read the page and any ad against 31 CFR 10.30 and the firm’s state rules. This checklist does not say a particular ad is allowed.'],
  ['Ads land on the matching page', 'A CP504 ad opens the CP504 page. Intake logs the notice type through to a held consultation, with Unknown kept separate.'],
];

const COMPARISON_ROWS = [
  [
    'CP2000',
    'What a proposed mismatch means, and whether a response is required.',
    'The IRS says the notice explains proposed changes and is not a bill. A response may be required by the date on the notice.',
    'Offer a review of the notice and the date printed on it. Name the matters the firm takes.',
    'Same business day. It does not jump ahead of a levy call. No public rule sets a minute count.',
  ],
  [
    'CP504',
    'Whether the IRS is about to levy, and what to do today.',
    'The IRS calls it a notice of intent to levy and says to pay or contact the IRS immediately. It can levy income, bank accounts, and a state tax refund.',
    'Offer a same-day conversation. Do not promise to stop a levy.',
    'Ahead of a CP2000 inquiry the day it arrives. Write down who calls and the hours.',
  ],
  [
    'Levy or wage garnishment',
    'A seizure of wages, a bank account, or other property, including searches that say garnishment.',
    'The IRS says a levy is a legal seizure, different from a lien, and lists wages as property it can levy. It usually sends a hearing notice at least 30 days before most levies. A state refund levy can differ.',
    'A direct call for a levy that may already be underway. Still no outcome promise.',
    'First in that day’s queue. Name who answers and during which hours.',
  ],
];

export function renderIrsNoticeGuidePage() {
  const bodyHtml = `
  <section class="interior-hero guide-hero" aria-labelledby="guide-h1">
    <div class="wrap split-7-5">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li aria-current="page">IRS notice pages</li>
          </ol>
        </nav>
        <div class="kicker">Practical guide &middot; Updated December 14, 2026</div>
        <h1 id="guide-h1">${GUIDE_HEADLINE}</h1>

        <div class="answer-summary" aria-labelledby="guide-answer-label">
          <div class="excerpt-label" id="guide-answer-label">Short answer</div>
          <p>
            Build a page for each IRS notice your firm will actually take when the searcher&rsquo;s question changes.
          </p>
          <p>
            The IRS says a CP2000 proposes changes because third-party income does not match the return, and that the notice is not a bill, while a CP504 is a notice of intent to levy that tells the person to pay or contact the IRS immediately.
          </p>
          <p>
            A levy or wage-garnishment page is for a seizure, and the page&rsquo;s call to action and callback rule should match that urgency without promising an outcome.
          </p>
        </div>

        <nav class="guide-toc" aria-label="On this page">
          <div class="excerpt-label">On this page</div>
          <ol>
            <li><a href="#guide-steps">The steps</a></li>
            <li><a href="#guide-checklist">Notice-page checklist</a></li>
            <li><a href="#guide-comparison">CP2000, CP504, and levy pages</a></li>
            <li><a href="#guide-faq">FAQ</a></li>
            <li><a href="#guide-sources">Sources</a></li>
          </ol>
        </nav>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'guide_irs_notice_hero' })}
    </div>
  </section>

  <section class="band" id="guide-steps" aria-labelledby="guide-steps-heading">
    <div class="wrap">
      <h2 id="guide-steps-heading">Six steps for IRS notice pages.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Work through them in order. The first two decide which notices get a page. The rest decide what the page says, how fast you call, and how you will know if the page is worth keeping. This is a guide for firms, not a taxpayer helpline.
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
        <h2 id="guide-checklist-heading">IRS notice-page checklist.</h2>
        <p class="prose-note">
          Use this on the firm&rsquo;s site or on an agency draft. It follows the steps above. It is not legal advice about a notice or an ad.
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
      <h2 id="guide-comparison-heading">CP2000, CP504, and levy pages.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        The urgency column is the IRS&rsquo;s own description of the notice, not a Bidview study and not a promise about what the IRS will do in one case.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of CP2000, CP504, and levy pages">
        <div class="evidence-header">
          <h3 class="evidence-title">Three notice pages, side by side</h3>
          <span class="sample-caption">Planning comparison, not performance data</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Search intent</th>
                <th scope="col">Urgency</th>
                <th scope="col">Call to action</th>
                <th scope="col">Call-back speed</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARISON_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="Search intent">${row[1]}</td>
                <td data-label="Urgency">${row[2]}</td>
                <td data-label="Call to action">${row[3]}</td>
                <td data-label="Call-back speed">${row[4]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="evidence-footnote">
          CP2000: ${cite('cp2000')}. CP504: ${cite('cp504')}. Levy, including wages: ${cite('levy')}. Advertising and solicitation: ${cite('ecfr1030')}.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" id="guide-faq" aria-labelledby="guide-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-faq-heading">Questions firms ask about IRS notice pages.</h2>
        <p class="prose-note">
          Short answers. The steps above have the detail, and the sources below are the IRS and eCFR pages the descriptions come from.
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
        IRS notice pages were read on December 14, 2026. The IRS can change a notice description. 31 CFR 10.30 is cited from the eCFR. This page does not say whether a particular letter, ad, or referral fee is allowed.
      </p>
      <p class="prose-note" style="margin-top:16px;">
        Next: <a href="/seo/">SEO for tax attorneys</a>, <a href="/intake-tracking/">intake tracking</a>, <a href="/resources/tax-attorney-website-design/">tax attorney website design</a>, or return to <a href="/resources/">all resources</a>.
      </p>
    </div>
  </section>

  <section class="band band-warm" id="guide-inquiry" aria-labelledby="guide-cta-heading">
    <div class="wrap split-7-5">
      <div>
        <h2 id="guide-cta-heading">Want a second set of eyes on your notice pages?</h2>
        <p class="prose-note">
          Send your firm website and the IRS notices your partners want more of. Bidview reviews the site and replies within one business day. On a 25-minute working call, we agree on one notice page and how those inquiries should be logged.
        </p>
        <p class="sample-caption" style="margin-top:16px;">
          For law firm owners, partners, and marketing leaders only. Operated by Bidview Marketing, not a law firm and not a taxpayer helpline.
        </p>
      </div>
      <div>
        ${renderShortInquiryForm({ idPrefix: 'guide-cta', source: 'guide_irs_notice_cta' })}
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
