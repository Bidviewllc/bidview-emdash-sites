import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';
import { renderScorecardTable } from '../components/exhibits.mjs';

export function renderIntakeTrackingPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="intake-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/intake-tracking/')}
        <div class="kicker">Consultation attribution</div>
        <h1 id="intake-h1">Intake and consultation tracking for tax law firms.</h1>
        <p class="hero-lead">
          Follow inquiries from first visit or phone call to qualified tax matter, booked consultation, held consultation, and retained client.
        </p>
        <p class="prose-note">
          Raw lead counts hide wasted intake hours when callers want $2,000 personal back-tax help or an IRS phone number. Bidview reconciles web submissions and tracked calls against your firm&rsquo;s own qualification rules without exposing confidential case records.
        </p>
        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="/#offer">Review Month 1 deliverables &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'intake_hero' })}
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <aside class="editorial-excerpt" aria-label="Infrastructure note">
        <div class="excerpt-label">Service, not another software login</div>
        <p style="font-size:0.95rem;color:var(--ink);margin-bottom:12px;">
          <strong>Bidview&rsquo;s internal engineering tooling backs this reporting; your firm is not asked to buy or manage software.</strong>
        </p>
        <p class="excerpt-annotation">
          No personally identifying taxpayer information, SSNs, or case documents enter marketing analytics. Disposition reconciliation uses simple status markers confirmed with your intake lead.
        </p>
      </aside>
    </div>
  </section>

  <!-- FIVE-STAGE PATH -->
  <section class="band band-surface" aria-labelledby="stages-heading">
    <div class="wrap">
      <h2 id="stages-heading">The five stages we reconcile every month.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Inquiry captured</h3>
          <p class="row-body">
            Web form submission or tracked call recorded with landing page, UTM parameters, and video/content ID when available, deduplicated when the same caller both submits a form and phones the office. When the landing page is a notice page, log the notice type too. The <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice page guide</a> is what those pages should contain.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Qualified matter</h3>
          <p class="row-body">
            Filtered against owner-defined criteria (IRS or state dispute type, minimum tax balance or complexity, and eligible jurisdiction), separating viable controversies from screened-out callers.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Consultation booked</h3>
          <p class="row-body">
            Scheduled attorney or senior intake consultation matched to the deduplicated prospect record rather than double-counted as a second lead.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">04</span>
          <h3 class="row-title">Consultation held</h3>
          <p class="row-body">
            Distinguishes kept consultations from no-shows and cancellations so <a href="/video-content/">Video Content</a>, <a href="/seo/">SEO</a>, <a href="/ai-visibility/">AI Visibility</a>, and <a href="/google-ads/">Google Ads</a> are judged on real conversations.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">05</span>
          <h3 class="row-title">Retained client (where available)</h3>
          <p class="row-body">
            Recorded as an aggregate count when your firm chooses to report signed engagements, respecting cohort lag while business owners consult their accountants.
          </p>
        </li>
      </ol>
    </div>
  </section>

  <!-- SAMPLE SCORECARD & HONESTY RULES -->
  <section class="band" aria-labelledby="ledger-detail-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Reporting honesty</div>
        <h2 id="ledger-detail-heading">Deduplication, reporting windows, and Unknown source.</h2>
        <p class="prose-note">
          Many of a tax law firm&rsquo;s best clients arrive after a CPA referral, type the firm&rsquo;s URL directly, or call from a saved number. When no reliable source tag supports attribution, we leave the record in <strong>Unknown</strong> rather than claiming credit for organic search or video. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> is the working checklist for those CPA introductions, and for judging a bought lead by consultations you actually held. <a href="/resources/tax-resolution-leads-vs-google-ads-and-seo/">Tax resolution leads versus Google Ads and SEO</a> compares shared leads, exclusive bought leads, lien lists, and owned search. The <a href="/resources/">resources hub</a> lists every guide.
        </p>
        <p class="prose-note">
          Video views, engaged page visits, and Search Console impressions are reported separately as diagnostic signals, and only attributed to a video or page when source data supports it.
        </p>
      </div>

      ${renderScorecardTable({ compact: false })}
    </div>
  </section>

  ${renderRelatedServices('/intake-tracking/')}

  ${renderClosingCta({
    heading: 'Start with a clean consultation baseline in Month 1.',
    body: 'On a 25-minute working call, we look at how your firm currently handles web and phone intake, agree on what qualifies as a real controversy matter, and show how your Month 1 baseline works.',
  })}
  `;

  return renderLayout({
    pathname: '/intake-tracking/',
    title: 'Intake & Consultation Tracking for Tax Law Firms | Bidview',
    description:
      'Track tax firm inquiries from first call or form to qualified matter, booked consult, held consultation, and retained client. Unknown sources stay apart.',
    bodyHtml,
  });
}
