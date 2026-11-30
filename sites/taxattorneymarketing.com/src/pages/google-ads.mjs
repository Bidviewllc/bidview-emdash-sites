import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
} from '../components/layout.mjs';
import { renderMatterScreeningMatrix } from '../components/exhibits.mjs';

export function renderGoogleAdsPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="ads-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Google Ads for Tax Attorneys' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">Optional Scoped Paid Search &middot; 03</div>
          <h1 id="ads-h1">Google Ads for tax attorneys.</h1>
          <p class="lead">
            Capture urgent IRS and state dispute searches while screening out DIY filers and low-dollar tax debt noise.
          </p>
          <p class="subhead">
            Paid search in tax law burns budget quickly when broad-match campaigns bid on general &ldquo;IRS help&rdquo; queries alongside national tax relief call centers. When scoped into your engagement, Bidview aligns ad groups and landing pages to specific high-stakes matters and reconciles ad spend against qualified consultations.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
            <a class="btn btn-secondary" href="/intake-tracking/">See how spend reconciles to intake</a>
          </div>
        </div>

        <aside class="sheet-card accent-top" aria-label="Paid search commercial scope">
          <span class="mono-tag specimen" style="margin-bottom:12px;">Commercial Scope Rule</span>
          <h3>Scoped Separately, Zero CPC Promises</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li><strong>Included only when specified:</strong> Google Ads management is added when immediate paid demand makes sense for your priority matters, with media spend itemized and paid directly to Google.</li>
            <li><strong>No fabricated CPC or lead forecasts:</strong> Auction costs vary sharply by jurisdiction and dispute type. We evaluate real search terms and conversion quality rather than pitching theoretical projections.</li>
            <li><strong>Attorney-video landing pages:</strong> Ads route to matter-specific pages featuring your partner&rsquo;s reviewed video so callers self-qualify before clicking to call.</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="ads-discipline-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Paid Search Discipline</div>
        <h2 id="ads-discipline-heading">Three controls that keep tax law ad budgets out of lead-mill auctions.</h2>
        <p>
          National tax resolution marketers bid aggressively on emotional debt-forgiveness terms because their sales floors pitch templated installment plans at volume. An independent tax law firm needs the opposite filter.
        </p>
      </div>

      <div class="grid-3">
        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">CONTROL 01</div>
          <h3>Matter-Matched Campaigns &amp; Ad Copy</h3>
          <p style="font-size:0.9rem;">
            Separate campaigns for distinct legal disputes, such as IRS payroll tax defense, civil/eggshell audit representation, Tax Court petitions, or state sales tax audits. Ad copy explicitly identifies licensed tax attorney representation rather than generic &ldquo;tax relief.&rdquo;
          </p>
        </article>

        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">CONTROL 02</div>
          <h3>Aggressive Negative-Keyword &amp; Query Screening</h3>
          <p style="font-size:0.9rem;">
            Continuous search-term pruning blocks budget drain from IRS customer-service phone lookups, refund trackers, free tax clinics, routine CPA tax prep, low-balance forgiveness queries, and out-of-jurisdiction geographies.
          </p>
        </article>

        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">CONTROL 03</div>
          <h3>Landing Pages With Real Partner Judgment</h3>
          <p style="font-size:0.9rem;">
            Sending paid traffic to a generic contact form invites unqualified calls. Pairing dedicated landing pages with <a href="/video-content/">approved partner video</a> clarifies minimum dispute complexity and builds immediate trust with business owners.
          </p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="ads-screening-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Query &amp; Intake Filtering</div>
        <h2 id="ads-screening-heading">Matching paid intent to disputes that justify legal representation.</h2>
      </div>

      ${renderMatterScreeningMatrix()}
    </div>
  </section>

  <section class="section" aria-labelledby="ads-reconciliation-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Spend-to-Consultation Reconciliation</div>
          <h2 id="ads-reconciliation-heading">Judge campaigns by held consultations on qualified matters, never raw ad conversions.</h2>
        </div>
        <div>
          <p>
            Google&rsquo;s default conversion pixel counts every 30-second wrong-number call as a &ldquo;lead,&rdquo; which trains automated bidding to chase cheap, unqualified callers. Through <a href="/intake-tracking/">Intake Tracking</a>, we separate raw paid submissions from owner-qualified controversy matters, booked consultations, and held calls where your firm reports them.
          </p>
        </div>
      </div>
    </div>
  </section>

  ${renderRelatedServices('/google-ads/')}

  ${renderClosingCta({
    eyebrow: 'Scoped Paid + Organic Alignment',
    heading: 'Decide whether Google Ads belongs in your firm’s plan.',
    body: 'Not every tax firm needs paid search in Month 1. On our fit call, we look at the specific matters you want, your intake capacity, and whether organic + video alone or a scoped Google Ads layer makes more sense.',
  })}
  `;

  return renderLayout({
    pathname: '/google-ads/',
    title: 'Google Ads for Tax Attorneys | Tax Law Paid Search by Bidview',
    description:
      'High-intent Google Ads management for tax law firms: match campaigns and video-backed landing pages to real IRS and state disputes, screen out DIY searches, and reconcile spend to consultations.',
    bodyHtml,
  });
}
