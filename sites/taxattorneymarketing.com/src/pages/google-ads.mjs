import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';

export function renderGoogleAdsPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="ads-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/google-ads/')}
        <div class="kicker">Optional scoped paid search</div>
        <h1 id="ads-h1">Google Ads for tax attorneys.</h1>
        <p class="hero-lead">
          Match paid search and landing pages to high-stakes tax disputes while screening out DIY and low-dollar debt searches.
        </p>
        <p class="prose-note">
          Broad tax-relief ad campaigns waste budget competing with national call centers for $2,500 installment-plan callers. When scoped into your proposal, Bidview builds tightly filtered dispute campaigns, routes clicks to pages featuring your partner&rsquo;s approved video, and reconciles spend to qualified consultations.
        </p>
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
          Paid search auction costs vary sharply by jurisdiction and dispute type. We publish no CPC claims or lead forecasts, and evaluate performance strictly on qualified consultations where your firm reports them.
        </p>
      </aside>
    </div>
  </section>

  <!-- INTENT CONTRAST -->
  <section class="band band-surface" aria-labelledby="ads-intent-heading">
    <div class="wrap">
      <h2 id="ads-intent-heading">Separating viable legal disputes from relief-mill search noise.</h2>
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

  <!-- THREE CONTROLS -->
  <section class="band" aria-labelledby="ads-controls-heading">
    <div class="wrap">
      <h2 id="ads-controls-heading">How we run paid search when it belongs in your scope.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Dedicated campaigns per dispute type</h3>
          <p class="row-body">
            Payroll defense, civil audit representation, and state tax controversy run in separate campaigns with explicit &ldquo;tax attorney&rdquo; ad copy so callers know they are contacting licensed legal counsel.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Landing pages backed by real partner video</h3>
          <p class="row-body">
            Routing paid traffic to a page with <a href="/video-content/">approved attorney video</a> helps serious business owners recognize your competence immediately while discouraging free-advice callers.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Reconciliation against held consultations</h3>
          <p class="row-body">
            Instead of letting ad platforms optimize toward 30-second wrong-number phone calls, <a href="/intake-tracking/">Intake Tracking</a> reconciles paid spend against owner-qualified matters and held consultations. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> puts that ad spend next to bought leads and CPA referrals, using cited prices rather than a guessed cost per click.
          </p>
        </li>
      </ol>
    </div>
  </section>

  ${renderRelatedServices('/google-ads/')}

  ${renderClosingCta({
    heading: 'Decide whether paid search belongs in your Month 1 plan.',
    body: 'Not every tax firm needs Google Ads right away. On our 25-minute call, we look at your priority matters and intake capacity to see whether video + organic alone or an added paid search scope makes sense.',
  })}
  `;

  return renderLayout({
    pathname: '/google-ads/',
    title: 'Google Ads for Tax Attorneys | Tax Law Paid Search by Bidview',
    description:
      'Scoped Google Ads management for independent U.S. tax law firms: match ads and video-backed landing pages to real IRS and state disputes, exclude DIY queries, and reconcile spend to consultations.',
    bodyHtml,
  });
}
