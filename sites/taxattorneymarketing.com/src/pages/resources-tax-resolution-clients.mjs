import { SITE, ORG_ID, buildCanonicalUrl } from '../config/site.mjs';
import { escapeHtml, renderLayout, renderShortInquiryForm } from '../components/layout.mjs';

export const GUIDE_PATH = '/resources/how-to-get-tax-resolution-clients/';
const GUIDE_TITLE = 'How to Get Tax Resolution Clients | Bidview';
const GUIDE_DESCRIPTION =
  'How tax attorneys, enrolled agents, and CPAs get resolution clients: one seller’s posted lead prices, a CPA referral checklist, and lien-list rules.';
const GUIDE_HEADLINE = 'How to get tax resolution clients.';
const PUBLISHED = '2026-12-07';
const PRICE_CHECK = 'December 7, 2026';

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
    label: 'IRS, Understanding a federal tax lien',
    url: 'https://www.irs.gov/businesses/small-businesses-self-employed/understanding-a-federal-tax-lien',
  },
  cfr1030: {
    label: '31 CFR 10.30, Solicitation (Cornell LII)',
    url: 'https://www.law.cornell.edu/cfr/text/31/10.30',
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
    q: 'How much do bought tax resolution leads cost?',
    a: 'TaxReliefLeadsCo’s pricing page, checked December 7, 2026, lists semi-exclusive web leads from $30 to $185 by debt tier, and shared leads from $12 to $65. Those are that seller’s list prices, not a Bidview study. State prices can differ.',
  },
  {
    q: 'What is the difference between exclusive and shared leads?',
    a: 'On that pricing page, exclusive calls go to one buyer. Semi-exclusive web leads are sold to at most three buyers for seven days from each purchase, then may be resold as shared leads. Read the current card before you buy.',
  },
  {
    q: 'Are CPA referrals better than bought leads?',
    a: 'There is no public price for a CPA referral, and no basis to call one channel better for every firm. A bought lead has a posted price and may be sold to other buyers. Compare spend with consultations you actually hold.',
  },
  {
    q: 'Can I mail people from a tax lien list?',
    a: 'A Notice of Federal Tax Lien is a public IRS filing, not a request for help. 31 CFR 10.30 says a lawful solicitation must identify itself as one and, if applicable, name the source of the list. Check your state rules. This is not legal advice.',
  },
  {
    q: 'How fast should we call a new inquiry?',
    a: 'No public rule sets a required callback time. Decide who calls, during which hours, and what counts as a qualified matter, then judge channels by held consultations. A fast callback does not fix a lead sold to other firms.',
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
      about: 'How tax attorneys, enrolled agents, and CPAs get tax resolution clients',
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
        { '@type': 'ListItem', position: 3, name: 'How to get tax resolution clients', item: pageUrl },
      ],
    },
  ];
}

const STEPS = [
  {
    title: 'Name the matters you will take',
    body: `Write down the resolution matters the firm will handle and the inquiries it will turn away. A payroll trust-fund penalty, a business exam, a lien, a levy, and an offer in compromise are different calls from someone shopping the cheapest way to erase a small balance. That list is what you hand a referring CPA and what you use to screen a purchased lead. Keep it limited to work the attorney, enrolled agent, or CPA is actually prepared to do.`,
  },
  {
    title: 'Decide who calls back, and when',
    body: `No public rule sets a required callback time, so pick the rule yourself and write it down. Name the person who calls, the hours they cover, and the three things they ask first: which tax agency, which notice or balance, and whether the matter is on your list. Record the outcome as a qualified matter, a booked consultation, a held consultation, or not a fit. A fast call does not repair a lead that other firms also bought. The clock tells you whether your own intake is the bottleneck.`,
  },
  {
    title: 'Make CPA referrals easy to send',
    body: `A CPA refers a client they already know. They need a specific ask, not a note that says &ldquo;send anyone with tax debt.&rdquo; Tell them which matters you take, how to introduce a client who has agreed to the introduction, and what you will report back. Do not send the client&rsquo;s tax documents or a case narrative to the CPA unless the client has authorized it. The checklist below is a working habit for the relationship. It is not legal advice about confidentiality or referral fees.`,
  },
  {
    title: 'Read the lead card before you fund a wallet',
    body: `A bought lead is a record from a seller, and other buyers can often purchase it too. ${cite('trlcPricing', "TaxReliefLeadsCo's tax relief lead pricing page")}, checked ${PRICE_CHECK}, listed semi-exclusive web leads from $30.00 (balances under $7,500) to $185.00 ($100,000 or more), and shared leads from $12.00 to $65.00 on those same rows. Exclusive pay-per-call on that card runs from $50.00 to $225.00, and live transfers from $65.00 to $285.00. A separate aged-lead table lists $6.00 for leads 7 to 30 days old and $1.00 for leads 180 days or older, and the page header says aged leads from $0.70. The page also says some states may have custom prices shown before you buy. ${cite('leadsCompany')} says those leads are sold through Tax Relief Leads Co, and it summarizes real-time leads as $12 to $185, with aged leads from $0.70. That $12 to $185 span matches the shared and semi-exclusive columns. It does not include the higher exclusive-call prices. On the same pricing page, exclusive calls go to one buyer. Semi-exclusive web leads are sold to at most three buyers and stay semi-exclusive for seven days from each purchase, then may be resold as shared leads. These are that seller&rsquo;s posted prices, checked ${PRICE_CHECK}, not a Bidview study and not a forecast of consultations.`,
  },
  {
    title: 'Treat a lien list as a solicitation',
    body: `The ${cite('irsLien')} says the IRS files a public Notice of Federal Tax Lien to alert creditors that the government has a legal claim on the taxpayer&rsquo;s property. A mailing list built from those filings is a list of people who have not asked you for help. Under ${cite('cfr1030')}, a practitioner may not use a false, fraudulent, coercive, misleading, or deceptive statement in a solicitation about an IRS matter. Any lawful solicitation must clearly identify itself as a solicitation and, if applicable, identify the source of the information used to choose the recipient. The same section says attorneys may not make a solicitation that their state conduct rules prohibit, and a practitioner may not knowingly accept help from someone who gets clients in a way that section forbids. This page does not say whether a particular letter or referral fee is allowed. Read the rule and your state rules, or ask your own counsel, before you mail or before you pay anyone for a name.`,
  },
  {
    title: 'Publish one page per matter before you scale ads',
    body: `Organic pages and ads do different jobs. ${cite('googleSeo')} says it costs nothing to appear in organic results, advertising with Google does not change a site&rsquo;s presence in those results, and no one can guarantee a #1 ranking. ${cite('googleAds')} says you choose the average daily budget for each campaign, and that served cost is the cost of the clicks or impressions the campaign received. Google does not publish a tax-resolution cost per click, so this guide does not invent one. Give each priority matter its own page, using the same list you gave referring CPAs, and send any ads to that page. See <a href="/seo/">SEO for tax attorneys</a> and <a href="/google-ads/">Google Ads for tax attorneys</a> for how Bidview does that work, the <a href="/resources/seo-for-tax-attorneys/">SEO guide</a> if you want the page-building steps on their own, and <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms</a> for which notices get a page.`,
  },
  {
    title: 'Score every channel by held consultations',
    body: `After a set number of inquiries, compare what you spent with how many consultations you held, separately for bought leads, CPA referrals, organic pages, and ads. Keep an inquiry you cannot source in an Unknown bucket instead of assigning it to the last campaign you remember. Names purchased and clicks billed are inputs. A held consultation on a matter you agreed to take is the count that tells you whether the channel is worth the next month. <a href="/intake-tracking/">Intake tracking</a> is the method for that ledger.`,
  },
];

const CHECKLIST = [
  ['Matter list written', 'The firm has named the resolution matters it will take and the inquiries it will decline.'],
  ['CPAs named', 'You have a short list of CPAs who prepare returns for the clients you want, including people who already refer you other work.'],
  ['One-page brief', 'Each CPA has a note that says which matters you take, who to contact, and how to introduce a client who agreed to the introduction.'],
  ['Client permission', 'You do not send the client’s tax documents or a case narrative back to the CPA unless the client has authorized it.'],
  ['No surprise payment', 'You have not promised a referral fee. Before any payment, read 31 CFR 10.30(d) and your state rules. This checklist does not say a fee is allowed or forbidden.'],
  ['Callback owner', 'One person returns the CPA’s call and the client’s call during hours you have written down.'],
  ['Referral log', 'You record the referrer, the date, the matter type, and whether a consultation was held.'],
  ['List reviewed', 'On a set schedule you see which CPAs sent matters you take, and you tell the others what to stop sending.'],
];

const COMPARISON_ROWS = [
  [
    'Bought leads',
    'The seller’s posted price. On December 7, 2026, TaxReliefLeadsCo listed semi-exclusive web leads from $30 to $185 and shared leads from $12 to $65, by debt tier.',
    'Often other buyers. That page caps semi-exclusive web leads at three buyers, then allows a later shared resale.',
    'Held consultations against what you actually paid, not the sticker alone.',
  ],
  [
    'CPA referrals',
    'No public price per name. You spend time briefing CPAs and following up.',
    'The client is not sold on a lead marketplace unless you put them there.',
    'Whether the matter matches your list, and whether a consultation was held.',
  ],
  [
    'SEO',
    'Google says it costs nothing to appear in organic results. You pay for the work of building and maintaining pages. No one can guarantee a #1 ranking.',
    'The page is on your site. A searcher is not a name you purchased.',
    'Qualified inquiries and held consultations from those pages. Rankings are a diagnostic.',
  ],
  [
    'Google Ads',
    'You set the average daily budget. Google says served cost is the cost of clicks or impressions. This guide has no tax-resolution cost-per-click figure.',
    'You pay for that click. The person may still call other firms.',
    'Held consultations against the amount Google billed. Keep media spend separate from any management fee.',
  ],
];

export function renderTaxResolutionGuidePage() {
  const bodyHtml = `
  <section class="interior-hero guide-hero" aria-labelledby="guide-h1">
    <div class="wrap split-7-5">
      <div>
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/resources/">Resources</a></li>
            <li aria-current="page">How to get tax resolution clients</li>
          </ol>
        </nav>
        <div class="kicker">Practical guide &middot; Updated December 7, 2026</div>
        <h1 id="guide-h1">${GUIDE_HEADLINE}</h1>

        <div class="answer-summary" aria-labelledby="guide-answer-label">
          <div class="excerpt-label" id="guide-answer-label">Short answer</div>
          <p>
            Four ways firms look for tax resolution clients are leads they buy, introductions from CPAs, pages people find in organic search, and Google Ads they pay to show.
          </p>
          <p>
            The lead prices below are one seller&rsquo;s posted rate card on December 7, 2026, not a Bidview study, and a name on a public tax lien filing is not a person who asked for help.
          </p>
          <p>
            Name the matters you will take, give referring CPAs a clear way to send those matters, and judge every channel by consultations you actually hold.
          </p>
        </div>

        <nav class="guide-toc" aria-label="On this page">
          <div class="excerpt-label">On this page</div>
          <ol>
            <li><a href="#guide-steps">The steps</a></li>
            <li><a href="#guide-checklist">CPA referral checklist</a></li>
            <li><a href="#guide-comparison">Channels compared</a></li>
            <li><a href="#guide-faq">FAQ</a></li>
            <li><a href="#guide-sources">Sources</a></li>
          </ol>
        </nav>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'guide_resolution_hero' })}
    </div>
  </section>

  <section class="band" id="guide-steps" aria-labelledby="guide-steps-heading">
    <div class="wrap">
      <h2 id="guide-steps-heading">Seven steps to getting tax resolution clients.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Work through them in order. The first two decide which inquiries are worth a call. The rest decide where those inquiries come from and how you will know if a channel is working. Bidview Marketing is not a lead seller.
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
        <h2 id="guide-checklist-heading">CPA referral-partner checklist.</h2>
        <p class="prose-note">
          Use this with CPAs who already know your firm. It is a practical list for the relationship, not a required process and not legal advice.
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
      <h2 id="guide-comparison-heading">Bought leads, CPA referrals, SEO, and Google Ads.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        The dollar figures are the seller&rsquo;s list prices and Google&rsquo;s own description of ad budgets. They are not Bidview research, and they are not a promise of case volume.
      </p>
      <div class="evidence-block" role="region" aria-label="Comparison of ways to get tax resolution clients">
        <div class="evidence-header">
          <h3 class="evidence-title">Four channels for tax resolution clients</h3>
          <span class="sample-caption">Prices checked December 7, 2026</span>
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
          Lead prices: ${cite('trlcPricing')} and ${cite('leadsCompany')}. Lien filings: ${cite('irsLien')}. Solicitation rule: ${cite('cfr1030')}. Organic results and ranking guarantees: ${cite('googleSeo')}. Ad budgets: ${cite('googleAds')}.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" id="guide-faq" aria-labelledby="guide-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="guide-faq-heading">Questions firms ask about tax resolution clients.</h2>
        <p class="prose-note">
          Short answers. The steps above have the detail, and the sources below are the pages the figures come from.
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
        Vendor prices were read on December 7, 2026 and can change. LeadsCompany&rsquo;s page describes the Tax Relief Leads Co marketplace. It is not a separate price study.
      </p>
      <p class="prose-note" style="margin-top:16px;">
        Next: <a href="/seo/">SEO for tax attorneys</a>, <a href="/google-ads/">Google Ads for tax attorneys</a>, <a href="/resources/tax-resolution-leads-vs-google-ads-and-seo/">tax resolution leads versus Google Ads and SEO</a>, or return to <a href="/resources/">all resources</a>.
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
        ${renderShortInquiryForm({ idPrefix: 'guide-cta', source: 'guide_resolution_cta' })}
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
