import { SITE, ORG_ID, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderLayout, renderShortInquiryForm } from '../components/layout.mjs';

export const GUIDE_PATH = '/resources/tax-resolution-leads-vs-google-ads-and-seo/';
const GUIDE_TITLE = 'Tax Resolution Leads vs Ads and SEO | Bidview';
const GUIDE_DESCRIPTION =
  'Compare shared tax resolution leads, exclusive bought leads, tax lien lists, and owned Google Ads plus SEO. Cited prices and rules to read first.';
const GUIDE_HEADLINE = 'Tax resolution leads versus Google Ads and SEO.';
const PUBLISHED = '2026-12-21';
const PRICE_CHECK = 'December 21, 2026';
const PRIOR_PRICE_CHECK = 'December 7, 2026';

const SOURCES = {
  trlcPricing: {
    label: `TaxReliefLeadsCo, Tax relief lead pricing (checked ${PRICE_CHECK})`,
    url: 'https://taxreliefleadsco.com/pricing',
  },
  leadsCompany: {
    label: `LeadsCompany, Buy tax relief leads (checked ${PRICE_CHECK})`,
    url: 'https://leadscompany.com/leads/tax-relief',
  },
  irsLien: {
    label: 'IRS, Understanding a federal tax lien (reviewed December 9, 2026)',
    url: 'https://www.irs.gov/businesses/small-businesses-self-employed/understanding-a-federal-tax-lien',
  },
  ecfr1030: {
    label: '31 CFR 10.30, Solicitation (eCFR)',
    url: 'https://www.ecfr.gov/current/title-31/subtitle-A/part-10/subpart-B/section-10.30',
  },
  usc227: {
    label: '47 U.S.C. 227, Restrictions on use of telephone equipment (Cornell LII)',
    url: 'https://www.law.cornell.edu/uscode/text/47/227',
  },
  fccRobocalls: {
    label: 'FCC, Stop unwanted robocalls and texts (reviewed December 9, 2026)',
    url: 'https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts',
  },
  googleSeo: {
    label: 'Google Search Central, Do you need an SEO?',
    url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
  },
  googleAds: {
    label: 'Google Ads Help, Manage your spend in Google Ads',
    url: 'https://support.google.com/google-ads/answer/1704424',
  },
};

function cite(key, text) {
  const s = SOURCES[key];
  return `<a href="${s.url}" rel="noopener">${escapeHtml(text || s.label)}</a>`;
}

// FAQ copy lives in one place so the visible answers and the FAQPage schema always match.
// Each answer stays under 50 words.
export const GUIDE_FAQS = [
  {
    q: 'How much do tax resolution leads cost?',
    a: 'TaxReliefLeadsCo’s pricing page, checked December 21, 2026, lists semi-exclusive web leads from $30 to $185 by debt tier, and shared leads from $12 to $65. Those are that seller’s list prices, not a Bidview study. State prices can differ.',
  },
  {
    q: 'What is the difference between shared and exclusive tax debt leads?',
    a: 'On that pricing page, exclusive calls go to one buyer. Semi-exclusive web leads are sold to at most three buyers for seven days from each purchase, then may be resold as shared leads. Read the current card before you buy.',
  },
  {
    q: 'Can I buy tax debt leads and skip Google Ads?',
    a: 'You can buy leads. That does not build a page on your site. A bought lead has a posted price and may be sold to other buyers. Google Ads and SEO send a searcher to a page you control. Judge both by held consultations.',
  },
  {
    q: 'Is a tax resolution marketing list the same as a bought lead?',
    a: 'No. A bought lead is a record from a seller, often from a person who asked for help. A tax lien mailing list is built from public IRS filings. Those people have not asked you for help. Read 31 CFR 10.30 before you mail.',
  },
  {
    q: 'What should we check before calling a bought lead?',
    a: 'Ask the seller for the consent record, the source URL, and how many buyers received the same person. Then have counsel read 47 U.S.C. 227 and the FCC calling rules. This page does not say a particular call is allowed.',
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
      about: 'Comparing bought tax resolution leads, tax lien mailing lists, Google Ads, and SEO for tax law firms',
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
        { '@type': 'ListItem', position: 3, name: 'Tax resolution leads versus Google Ads and SEO', item: pageUrl },
      ],
    },
  ];
}

const STEPS = [
  {
    title: 'Name the matters you will take',
    body: `Write down the resolution matters the firm will handle and the inquiries it will turn away. A payroll trust-fund penalty, a business exam, a lien, a levy, and an offer in compromise are different calls from someone shopping the cheapest way to erase a small balance. That list is what you use to screen a purchased lead, a name on a mailing list, and a click from an ad. Keep it limited to work the attorney is prepared to do. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> starts with that same list.`,
  },
  {
    title: 'Separate a bought lead from a mailing list',
    body: `Firms searching for tax resolution leads, or looking to buy tax debt leads, are usually offered one of two products. A bought lead is a record from a seller. The person typically asked someone for help. A tax resolution marketing list built from lien filings is a list of people who have not asked you for help. The ${cite('irsLien')} says the IRS files a public Notice of Federal Tax Lien to alert creditors that the government has a legal claim on the taxpayer&rsquo;s property. Treat those as different channels. Do not score them as one &ldquo;lead&rdquo; bucket.`,
  },
  {
    title: 'Read the lead card before you fund a wallet',
    body: `If a price for tax relief leads is part of the decision, use a posted card and the date you read it. ${cite('trlcPricing', "TaxReliefLeadsCo's tax relief lead pricing page")}, checked ${PRICE_CHECK}, listed semi-exclusive web leads from $30.00 (balances under $7,500) to $185.00 ($100,000 or more), and shared leads from $12.00 to $65.00 on those same rows. Exclusive pay-per-call on that card runs from $50.00 to $225.00, and live transfers from $65.00 to $285.00. Those are the same ranges this site already cited on ${PRIOR_PRICE_CHECK}. A separate aged-lead table lists $6.00 for leads 7 to 30 days old and $1.00 for leads 180 days or older, and the page header says aged leads from $0.70. The page also says some states may have custom prices shown before you buy. ${cite('leadsCompany')} says those leads are sold through Tax Relief Leads Co, and it summarizes real-time leads as $12 to $185, with aged leads from $0.70. That $12 to $185 span matches the shared and semi-exclusive columns. It does not include the higher exclusive-call prices. These are that seller&rsquo;s posted prices, not a Bidview study and not a forecast of consultations.`,
  },
  {
    title: 'Ask who else gets an exclusive tax debt lead',
    body: `On the same pricing page, exclusive calls go to one buyer. Semi-exclusive web leads are sold to at most three buyers and stay semi-exclusive for seven days from each purchase, then may be resold as shared leads. Shared leads on that card can go to additional buyers. Ask the seller, in writing, how many firms can receive the same person, how long exclusivity lasts, and whether the record can be resold. A lower sticker price on a shared lead is not the same product as an exclusive call. Bidview Marketing is not a lead seller.`,
  },
  {
    title: 'Treat a lien list as a solicitation, and check calling rules',
    body: `Under ${cite('ecfr1030')}, a practitioner may not use a false, fraudulent, coercive, misleading, or deceptive statement in a solicitation about an IRS matter. Any lawful solicitation must clearly identify itself as a solicitation and, if applicable, identify the source of the information used to choose the recipient. The same section says attorneys may not make a solicitation that their state conduct rules prohibit. Before you call or text a bought lead, read ${cite('usc227')} and the ${cite('fccRobocalls')}. Those sources describe consent rules for autodialed, prerecorded, and certain wireless calls and texts. Ask the seller for the consent language, timestamp, and source URL. This page does not say whether a particular letter, call, or text is allowed. Read the rules and your state rules, or ask your own counsel.`,
  },
  {
    title: 'Build the owned pages before you scale ads',
    body: `Owned Google Ads and SEO send a searcher to a page on your site. ${cite('googleSeo')} says it costs nothing to appear in organic results, advertising with Google does not change a site&rsquo;s presence in those results, and no one can guarantee a #1 ranking. ${cite('googleAds')} says you choose the average daily budget for each campaign, and that served cost is the cost of the clicks or impressions the campaign received. Google does not publish a tax-resolution cost per click, so this guide does not invent one. Give each priority matter its own page, and send any ads to that page. See <a href="/google-ads/">Google Ads for tax attorneys</a>, <a href="/seo/">SEO for tax attorneys</a>, and <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms</a>.`,
  },
  {
    title: 'Score every channel by held consultations',
    body: `After a set number of inquiries, compare what you spent with how many consultations you held, separately for shared leads, exclusive bought leads, lien-list mail, organic pages, and ads. Keep an inquiry you cannot source in an Unknown bucket. Names purchased, letters mailed, and clicks billed are inputs. A held consultation on a matter you agreed to take is the count that tells you whether the channel is worth the next month. <a href="/intake-tracking/">Intake tracking</a> is the method for that ledger.`,
  },
];

const CHECKLIST = [
  ['Matter list written', 'The firm has named the resolution matters it will take and the inquiries it will decline.'],
  ['Lead card dated', 'If you buy leads, you have the seller’s current card, the check date, and the shared versus exclusive rules in writing.'],
  ['Buyer count confirmed', 'You know how many firms can receive the same person, and when a semi-exclusive lead can be resold.'],
  ['Consent packet requested', 'For a bought lead you plan to call or text, you have asked for the consent language, timestamp, and source URL. Counsel has read 47 U.S.C. 227. This checklist does not say a call is allowed.'],
  ['Lien list treated as mail', 'A tax lien mailing list is not scored as a person who asked for help. A partner has read 31 CFR 10.30 before any letter goes out.'],
  ['Owned page exists', 'Each priority matter you advertise has its own page on the firm site. Ads do not land on the homepage.'],
  ['Callback owner named', 'One person returns bought-lead calls, ad calls, and form inquiries during hours you have written down.'],
  ['Channels scored apart', 'Shared leads, exclusive leads, lien-list mail, SEO, and Google Ads each have their own spend and held-consultation count.'],
  ['Unknown kept separate', 'An inquiry you cannot source stays in Unknown. It is not assigned to the last campaign you remember.'],
];

const COMPARISON_ROWS = [
  [
    'Shared lead brokers',
    'The seller’s posted price. On December 21, 2026, TaxReliefLeadsCo listed shared leads from $12 to $65 by debt tier.',
    'Other buyers. That page describes shared leads as available to additional buyers.',
    'Held consultations against what you actually paid, including leads other firms also received.',
  ],
  [
    'Exclusive bought leads',
    'On that same card, exclusive calls run from $50 to $225, and live transfers from $65 to $285. Semi-exclusive web leads run from $30 to $185.',
    'Exclusive calls go to one buyer. Semi-exclusive web leads are sold to at most three buyers for seven days, then may be resold as shared.',
    'Held consultations, and whether the exclusivity window matched what the seller wrote down.',
  ],
  [
    'Tax lien mailing lists',
    'This guide has no public list price. You pay for the list, the letter, and the staff time to handle replies.',
    'Anyone who can pull the same public Notice of Federal Tax Lien filings.',
    'Replies that become held consultations, after a partner has read 31 CFR 10.30. A filing is not a request for help.',
  ],
  [
    'Owned Google Ads plus SEO',
    'Google says it costs nothing to appear in organic results. You set the average daily ad budget. This guide has no tax-resolution cost-per-click figure.',
    'The page is on your site. A searcher may still call other firms. You are not buying a name from a broker.',
    'Held consultations from those pages and ads. Rankings and click counts stay diagnostics.',
  ],
];

export function renderTaxResolutionLeadsGuidePage() {
  const bodyHtml = `
  <section class="interior-hero guide-hero" aria-labelledby="guide-h1">
    <div class="wrap split-7-5">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li aria-current="page">Tax resolution leads versus ads and SEO</li>
          </ol>
        </nav>
        <div class="kicker">Practical guide &middot; Updated December 21, 2026</div>
        <h1 id="guide-h1">${GUIDE_HEADLINE}</h1>

        <div class="answer-summary" aria-labelledby="guide-answer-label">
          <div class="excerpt-label" id="guide-answer-label">Short answer</div>
          <p>
            Tax resolution leads sold by a broker, a tax resolution marketing list built from lien filings, and Google Ads plus SEO on pages you own are different products.
          </p>
          <p>
            The lead prices below are one seller&rsquo;s posted rate card on December 21, 2026, not a Bidview study, and a name on a public tax lien filing is not a person who asked for help.
          </p>
          <p>
            Name the matters you will take, read the card and the solicitation rules before you buy or mail, and judge every channel by consultations you actually hold.
          </p>
        </div>

        <nav class="guide-toc" aria-label="On this page">
          <div class="excerpt-label">On this page</div>
          <ol>
            <li><a href="#guide-steps">The steps</a></li>
            <li><a href="#guide-checklist">Lead-buying checklist</a></li>
            <li><a href="#guide-comparison">Four channels compared</a></li>
            <li><a href="#guide-faq">FAQ</a></li>
            <li><a href="#guide-sources">Sources</a></li>
          </ol>
        </nav>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'guide_leads_hero' })}
    </div>
  </section>

  <section class="band" id="guide-steps" aria-labelledby="guide-steps-heading">
    <div class="wrap">
      <h2 id="guide-steps-heading">Seven steps before you buy tax debt leads or fund ads.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Work through them in order. The first two decide which inquiries are worth a call. The rest decide what you pay, which rules to read, and how you will know if a channel is working. Bidview Marketing is not a lead seller.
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
        <h2 id="guide-checklist-heading">Checklist before you buy leads or mail a list.</h2>
        <p class="prose-note">
          Use this with a partner before a wallet is funded or a letter goes out. It is a practical list, not a required process and not legal advice.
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
      <h2 id="guide-comparison-heading">Shared leads, exclusive leads, lien lists, and owned ads plus SEO.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        The dollar figures are the seller&rsquo;s list prices and Google&rsquo;s own description of ad budgets. They are not Bidview research, and they are not a promise of case volume.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of tax resolution lead channels">
        <div class="evidence-header">
          <h3 class="evidence-title">Four ways firms look for tax resolution work</h3>
          <span class="sample-caption">Prices checked December 21, 2026</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Channel</th>
                <th scope="col">What you pay</th>
                <th scope="col">Who else gets the person</th>
                <th scope="col">What to judge</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARISON_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="What you pay">${row[1]}</td>
                <td data-label="Who else gets the person">${row[2]}</td>
                <td data-label="What to judge">${row[3]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="evidence-footnote">
          Lead prices: ${cite('trlcPricing')} and ${cite('leadsCompany')}. Lien filings: ${cite('irsLien')}. Solicitation rule: ${cite('ecfr1030')}. Calling rules: ${cite('usc227')} and ${cite('fccRobocalls')}. Organic results: ${cite('googleSeo')}. Ad budgets: ${cite('googleAds')}.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" id="guide-faq" aria-labelledby="guide-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-faq-heading">Questions firms ask about tax resolution leads.</h2>
        <p class="prose-note">
          Short answers. The steps above have the detail, and the sources below are the pages the figures and rules come from.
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
        Vendor prices were read on December 21, 2026 and can change. The same ranges were already cited on this site on December 7, 2026. LeadsCompany&rsquo;s page describes the Tax Relief Leads Co marketplace. It is not a separate price study. This page does not say whether a particular letter, call, or text is allowed.
      </p>
      <p class="prose-note" style="margin-top:16px;">
        Next: <a href="/google-ads/">Google Ads for tax attorneys</a>, <a href="/seo/">SEO for tax attorneys</a>, <a href="/intake-tracking/">intake tracking</a>, <a href="/resources/how-to-get-tax-resolution-clients/">how to get tax resolution clients</a>, or return to <a href="/resources/">all resources</a>.
      </p>
    </div>
  </section>

  <section class="band band-warm" id="guide-inquiry" aria-labelledby="guide-cta-heading">
    <div class="wrap split-7-5">
      <div>
        <h2 id="guide-cta-heading">Want a second set of eyes on how your firm gets clients?</h2>
        <p class="prose-note">
          Send your firm website and the resolution matters your partners want more of. Bidview reviews the site and replies within one business day. On a 25-minute working call, we agree on one priority matter and walk through where consultations should be tracked.
        </p>
        <p class="sample-caption" style="margin-top:16px;">
          For law firm owners, partners, and marketing leaders only. Operated by Bidview Marketing, not a law firm and not a lead seller.
        </p>
      </div>
      <div>
        ${renderShortInquiryForm({ idPrefix: 'guide-cta', source: 'guide_leads_cta' })}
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
