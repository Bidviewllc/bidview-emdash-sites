import { SITE, buildCanonicalUrl } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';

export const GOOGLE_ADS_PATH = '/google-ads/';

const SOURCES = {
  googleAdsBudget: {
    label: 'Google Ads Help, Manage your spend in Google Ads',
    url: 'https://support.google.com/google-ads/answer/1704424',
  },
  negativeKeywords: {
    label: 'Google Ads Help, About negative keywords',
    url: 'https://support.google.com/google-ads/answer/2453972',
  },
  misrepresentation: {
    label: 'Google Ads Policy, Misrepresentation',
    url: 'https://support.google.com/adspolicy/answer/6020955',
  },
  googleSeo: {
    label: 'Google Search Central, Do you need an SEO?',
    url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
  },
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
export const GOOGLE_ADS_FAQS = [
  {
    q: 'When does Google Ads belong in a tax firm’s plan?',
    a: 'Paid search is optional and scoped only when a proposal says so. Media spend is itemized separately. It can help when the firm can answer priority dispute searches and has intake that can screen callers. It is a poor fit for firms that want cheap shared-lead volume.',
  },
  {
    q: 'Should each IRS notice get its own campaign?',
    a: 'Split campaigns when the searcher’s question changes. A CP2000 mismatch, a CP504 intent to levy, and a wage levy are different calls. Send each ad to the matching page. A rare letter can stay inside a related campaign.',
  },
  {
    q: 'Which searches should a tax firm exclude?',
    a: 'Exclude DIY relief queries, IRS phone-number lookups, refund-status checks, routine tax-prep searches, and geographies the firm will not take. Google says negative keywords keep ads off searches that are similar but wrong for the offer.',
  },
  {
    q: 'Where should a tax controversy ad send the click?',
    a: 'Send it to the page for that matter, not the homepage and not a general tax-relief article. The page should say who the matter is for, what the attorney reviews first, and how to book a consultation, without promising an outcome.',
  },
  {
    q: 'What can a tax controversy ad not promise?',
    a: 'Do not promise to stop a levy, erase a balance, or reach a dollar result. 31 CFR 10.30 bars misleading statements about IRS matters. Google’s misrepresentation policy bars unreliable claims. A partner should approve the ad. This is not a ruling on one ad.',
  },
];

function renderFaqItems() {
  return GOOGLE_ADS_FAQS.map(
    (item, i) => `
        <div class="faq-item">
          <h3 class="faq-question" id="ads-faq-${i + 1}">${escapeHtml(item.q)}</h3>
          <p class="faq-answer">${escapeHtml(item.a)}</p>
        </div>`
  ).join('');
}

function buildGoogleAdsGraphNodes() {
  const pageUrl = buildCanonicalUrl(GOOGLE_ADS_PATH);
  return [
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      isPartOf: { '@id': `${pageUrl}#webpage` },
      mainEntity: GOOGLE_ADS_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

const CAMPAIGN_ROWS = [
  [
    'Payroll tax and trust-fund penalty',
    'Business owners and responsible persons facing IRS payroll assessments.',
    'A dedicated payroll page that names the matter and the first facts the attorney asks for.',
    'Personal back-tax shoppers and DIY installment-plan searches.',
  ],
  [
    'CP2000 mismatch',
    'People whose third-party income does not match the return. The IRS says that notice is not a bill.',
    'The CP2000 page, with the response date treated as a review item, not a levy emergency.',
    'Refund-status checks and “what is a CP2000” definition searches with no hiring intent.',
  ],
  [
    'CP504 intent to levy',
    'People the IRS told to pay or contact the IRS immediately.',
    'The CP504 page, with a same-day conversation offer and no promise to stop collection.',
    'Generic “tax relief” ads that hide the notice type.',
  ],
  [
    'Levy or wage garnishment',
    'People facing a seizure. The IRS says a levy takes property. Searchers often type garnishment.',
    'The levy page, using both words, with a direct call path.',
    'Consumer credit-repair and bankruptcy-mill queries the firm does not take.',
  ],
  [
    'State revenue exam',
    'Businesses facing a state residency, sales-tax, or responsible-officer exam where counsel is admitted.',
    'The matching state page, only for states the firm actually handles.',
    'States where the firm holds no license or declines the work.',
  ],
];

export function renderGoogleAdsPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="ads-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/google-ads/')}
        <div class="kicker">Optional scoped paid search</div>
        <h1 id="ads-h1">Google Ads for tax attorneys.</h1>

        <div class="answer-summary" aria-labelledby="ads-answer-label">
          <div class="excerpt-label" id="ads-answer-label">Short answer</div>
          <p>
            Google Ads for a tax controversy firm works when each campaign matches a matter the firm will take, the ad lands on that matter’s page, and intake screens out DIY and low-dollar relief searches.
          </p>
          <p>
            Bidview includes paid search only when a proposal says so, with media spend itemized separately, and judges the work by held consultations rather than clicks.
          </p>
          <p>
            This page is for firm owners. It is not a taxpayer helpline, and it does not publish a cost-per-click figure.
          </p>
        </div>

        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="/intake-tracking/">See how spend reconciles to consultations &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'google_ads_hero' })}
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <aside class="editorial-excerpt" aria-label="Paid search scope terms">
        <div class="excerpt-label">Commercial scope &amp; honesty</div>
        <p style="font-size:0.95rem;color:var(--ink);margin-bottom:12px;">
          <strong>Included only when specified in your proposal, with media spend itemized separately.</strong>
        </p>
        <p class="excerpt-annotation">
          ${cite('googleAdsBudget')} says you choose the average daily budget for each campaign, and that served cost is the cost of the clicks or impressions the campaign received. We publish no CPC claims or lead forecasts. ${cite('googleSeo')} says advertising with Google does not change a site&rsquo;s presence in organic results.
        </p>
      </aside>
    </div>
  </section>

  <section class="band band-surface" aria-labelledby="ads-intent-heading">
    <div class="wrap">
      <h2 id="ads-intent-heading">Separating viable legal disputes from relief-mill search noise.</h2>
      <p class="prose-note" style="margin-top:16px;">
        Broad tax-relief campaigns compete with national call centers for small installment-plan callers. A controversy firm usually wants a different searcher: a business owner, a responsible person on a payroll assessment, or a CPA looking for counsel on a notice the firm actually takes.
      </p>
      <div class="passage-pair" style="margin-top:28px;">
        <div class="passage-col">
          <p class="passage-heading is-featured">High-stakes dispute searches we target</p>
          <ul class="editorial-list">
            <li>IRS payroll tax attorney and Trust Fund Recovery Penalty (&sect; 6672) defense</li>
            <li>Business, partnership, and high-net-worth IRS audit representation</li>
            <li>U.S. Tax Court petitions, Collection Due Process hearings, and levy releases</li>
            <li>Eggshell audit defense, voluntary disclosures, and criminal tax referrals</li>
            <li>State Department of Revenue residency and sales/use tax audits</li>
          </ul>
        </div>

        <div class="passage-col is-muted">
          <p class="passage-heading">DIY &amp; bargain searches we exclude</p>
          <ul class="editorial-list">
            <li>&ldquo;Pennies on the dollar&rdquo; and &ldquo;IRS tax forgiveness program&rdquo; queries</li>
            <li>IRS customer-service phone lookups, transcript logins, and refund status checks</li>
            <li>Routine annual CPA tax preparation and free low-income clinic searches</li>
            <li>Low-balance personal back-tax terms below your minimum engagement threshold</li>
            <li>Geographies where your firm holds no licensure or declines representation</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="band" aria-labelledby="ads-campaigns-heading">
    <div class="wrap">
      <h2 id="ads-campaigns-heading">Build campaigns around the notice or matter, not one tax-relief bucket.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        A single campaign named &ldquo;tax relief&rdquo; mixes people who want a cheap settlement with people holding a levy notice. Split the work when the question changes. The ${cite('cp2000')} says a CP2000 explains proposed changes from a third-party mismatch and is not a bill. The ${cite('cp504')} says a CP504 is a notice of intent to levy and tells the person to pay or contact the IRS immediately. The ${cite('levy')} says a levy is a legal seizure, different from a lien, and lists wages among property that can be levied. Those are different ads, different pages, and different callback rules. The <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice page guide</a> covers what each page should say.
      </p>
      <div class="evidence-block" role="region" aria-label="Campaign structure by tax matter">
        <div class="evidence-header">
          <h3 class="evidence-title">One campaign family per matter the firm will take</h3>
          <span class="sample-caption">Planning structure, not performance data</span>
        </div>
        <div class="table-scroll">
          <table class="report-table comparison-table">
            <thead>
              <tr>
                <th scope="col">Campaign</th>
                <th scope="col">Who the searcher is</th>
                <th scope="col">Where the click lands</th>
                <th scope="col">What to keep out</th>
              </tr>
            </thead>
            <tbody>
              ${CAMPAIGN_ROWS.map(
                (row) => `
              <tr>
                <th scope="row">${row[0]}</th>
                <td data-label="Who the searcher is">${row[1]}</td>
                <td data-label="Where the click lands">${row[2]}</td>
                <td data-label="What to keep out">${row[3]}</td>
              </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="evidence-footnote">
          CP2000: ${cite('cp2000')}. CP504: ${cite('cp504')}. Levy: ${cite('levy')}. Skip city versions of the same campaign.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" aria-labelledby="ads-negatives-heading">
    <div class="wrap">
      <h2 id="ads-negatives-heading">Negative keywords are a screening list, not a one-time upload.</h2>
      <p class="prose-note">
        ${cite('negativeKeywords')} says negative keywords exclude search terms so ads can focus on the searches that match the offer. For Search campaigns, Google notes that negative keywords do not match close variants, so a firm still has to add singular and plural forms it wants to block. Review the search-terms report on a set schedule. Add a term when it is clearly the wrong caller: IRS phone numbers, refund status, free tax help, pennies-on-the-dollar, and routine return preparation. Do not add a term that would also block a controversy search the firm wants, such as a payroll levy or a Tax Court petition.
      </p>
      <p class="prose-note">
        Keep a shared negative list for account-wide junk, and a campaign-level list for matter-specific junk. A CP2000 campaign can exclude levy-release promises if the firm is not taking collection work that week. A payroll campaign can exclude personal 1040 settlement shopping. Write the list down so a partner can see what the ads will not show for.
      </p>
    </div>
  </section>

  <section class="band" aria-labelledby="ads-landing-heading">
    <div class="wrap">
      <h2 id="ads-landing-heading">Land the click on the matching page, then log the notice.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Dedicated campaigns per dispute type</h3>
          <p class="row-body">
            Payroll defense, civil audit representation, notice-specific collection work, and state tax controversy run in separate campaigns with explicit &ldquo;tax attorney&rdquo; ad copy so callers know they are contacting licensed legal counsel.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Landing pages backed by real partner video</h3>
          <p class="row-body">
            Routing paid traffic to a page with <a href="/video-content/">approved attorney video</a> helps serious business owners recognize the firm&rsquo;s competence. The page still has to say who the matter is for, what the attorney asks first, and how a consultation is booked. A CP504 ad opens the CP504 page. The <a href="/seo/">SEO service pages</a> are the same pages organic search should use. See the <a href="/resources/seo-for-tax-attorneys/">practical SEO guide</a> if the firm is building those pages in-house.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Intake that records the matter and the source</h3>
          <p class="row-body">
            A billed click is not a consultation. Name who calls, during which hours, and that a CP504 or levy inquiry goes ahead of a CP2000 mismatch the day it arrives. No public rule sets a required callback minute count. Record the outcome as a qualified matter, a booked consultation, a held consultation, or not a fit. Keep an inquiry you cannot source in Unknown. <a href="/intake-tracking/">Intake Tracking</a> is that ledger. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> puts ad spend next to bought leads and CPA referrals. <a href="/resources/tax-resolution-leads-vs-google-ads-and-seo/">Tax resolution leads versus Google Ads and SEO</a> compares shared leads, exclusive bought leads, lien lists, and owned ads plus SEO. The <a href="/resources/">resources hub</a> lists every guide.
          </p>
        </li>
      </ol>
    </div>
  </section>

  <section class="band band-surface" aria-labelledby="ads-compliance-heading">
    <div class="wrap">
      <h2 id="ads-compliance-heading">Advertising guardrails a partner should read before an ad goes live.</h2>
      <p class="prose-note">
        ${cite('ecfr1030')} says a practitioner may not, with respect to any IRS matter, use a public communication or private solicitation containing a false, fraudulent, or coercive statement or claim, or a misleading or deceptive one. Any lawful solicitation must clearly identify itself as a solicitation and, if applicable, identify the source of the information used to choose the recipient. The same section says attorneys may not make a solicitation that their state conduct rules prohibit. ${cite('misrepresentation')} says Google does not allow ads that make inaccurate claims or claims that entice the user with an improbable result as the likely outcome. It also says ads that use negative life events to induce fear or pressure immediate action are not allowed.
      </p>
      <p class="prose-note">
        Practical checks before launch: the ad names the firm, not the IRS; it does not promise to stop a levy, release wages, or settle for a stated fraction; it does not imply IRS employment; and the landing page matches the ad. A partner approves the ad and the page. This section does not decide whether one ad is allowed. Read the cited rules and your state rules, or ask your own counsel. The same claim review belongs on the organic pages those ads support.
      </p>
    </div>
  </section>

  <section class="band" id="ads-faq" aria-labelledby="ads-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="ads-faq-heading">Questions firms ask about Google Ads.</h2>
        <p class="prose-note">
          Short answers. The sections above have the campaign, landing, and intake detail. Held consultations are the count.
        </p>
      </div>
      <div class="faq-list">${renderFaqItems()}
      </div>
    </div>
  </section>

  ${renderRelatedServices('/google-ads/')}

  ${renderClosingCta({
    heading: 'Decide whether paid search belongs in your Month 1 plan.',
    body: 'Not every tax firm needs Google Ads right away. On our 25-minute call, we look at your priority matters and intake capacity to see whether video and organic work alone, or an added paid search scope, makes sense.',
  })}
  `;

  return renderLayout({
    pathname: GOOGLE_ADS_PATH,
    title: 'Google Ads for Tax Attorneys | Bidview',
    description:
      'Google Ads for tax law firms: campaigns by IRS notice type, negative keywords, matching landing pages, intake logging, and advertising guardrails.',
    bodyHtml,
    graphNodes: buildGoogleAdsGraphNodes(),
  });
}
