import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
} from '../components/layout.mjs';
import {
  renderIntakePipelineExhibit,
  renderScorecardExhibit,
} from '../components/exhibits.mjs';

export function renderIntakeTrackingPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="intake-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Intake & Consultation Tracking' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">Consultation Attribution &middot; 05</div>
          <h1 id="intake-h1">Intake and consultation tracking for tax law firms.</h1>
          <p class="lead">
            Follow every inquiry from first landing page or call to qualified tax dispute, booked consultation, and held consultation.
          </p>
          <p class="subhead">
            Most agency reports celebrate total form fills and phone rings while your intake desk spends all week screening out $2,000 personal debt callers and IRS phone-number lookups. Bidview reconciles web submissions and tracked calls against your firm&rsquo;s own qualification rules so you can see what actually reaches an attorney&rsquo;s calendar.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
            <a class="btn btn-secondary" href="/#offer">See Month 1 inspection</a>
          </div>
        </div>

        <aside class="sheet-card slate-top" aria-label="Reporting honesty rules">
          <span class="mono-tag" style="margin-bottom:12px;">Forensic Reporting Rules</span>
          <h3>What Keeps Our Ledger Honest</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li><strong>Owner-defined qualification:</strong> Your partners define what counts as a qualified matter by dispute type, balance threshold, and jurisdiction.</li>
            <li><strong>Cross-channel deduplication:</strong> When one business owner submits a form and calls ten minutes later, they count as one inquiry.</li>
            <li><strong>Explicit Unknown Source bucket:</strong> Untagged direct visits and CPA referrals are reported separately rather than claimed as agency search wins.</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="pipeline-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Five-Stage Reconciliation</div>
        <h2 id="pipeline-heading">From raw inquiry to retained client, without confidential case exposure.</h2>
        <p>
          Bidview&rsquo;s internal engineering infrastructure powers source capture, deduplication, and monthly reporting behind the scenes. Your firm does not have to buy or learn a separate software product; you receive a clean monthly consultation ledger and review session.
        </p>
      </div>

      ${renderIntakePipelineExhibit()}

      <div class="grid-3" style="margin-top:26px;">
        <div class="sheet-card">
          <h4>Deduplication &amp; Attribution Discipline</h4>
          <p style="font-size:0.89rem;">
            We record landing page, UTM parameters, referrer surface, and video/content ID where available. Repeat submissions, follow-up calls, and duplicate calendar bookings are collapsed into one firm-level prospect record.
          </p>
        </div>

        <div class="sheet-card">
          <h4>Unknown Source &amp; Reporting Windows</h4>
          <p style="font-size:0.89rem;">
            Tax controversy decisions often span weeks while a business owner talks to their accountant. We report inquiries by cohort window and keep direct or unknown sources in their own line item rather than guessing attribution.
          </p>
        </div>

        <div class="sheet-card">
          <h4>Privacy &amp; Privilege Boundaries</h4>
          <p style="font-size:0.89rem;">
            Marketing analytics never receive personally identifying taxpayer data, SSNs, or tax documents. Consultation disposition reconciliation requires only non-confidential status markers (qualified, booked, held, retained).
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="sample-ledger-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Illustrative Output</div>
        <h2 id="sample-ledger-heading">What your monthly consultation scorecard looks like.</h2>
        <p>
          Video views on <a href="/video-content/">Video Content</a> and impressions on <a href="/seo/">SEO</a> or <a href="/ai-visibility/">AI Visibility</a> remain diagnostic indicators. Decisions about where to record next or how to allocate <a href="/google-ads/">Google Ads</a> budget come from held consultations.
        </p>
      </div>

      ${renderScorecardExhibit()}
    </div>
  </section>

  ${renderRelatedServices('/intake-tracking/')}

  ${renderClosingCta({
    eyebrow: 'Baseline Before Guesswork',
    heading: 'Start with a clean consultation baseline in Month 1.',
    body: 'On our fit call, we look at how your firm currently tracks phone and web intake, define what qualifies as a real tax controversy consultation, and show how we establish your baseline.',
  })}
  `;

  return renderLayout({
    pathname: '/intake-tracking/',
    title: 'Intake & Consultation Tracking for Tax Law Firms | Bidview',
    description:
      'Track tax law firm inquiries from landing page or call to qualified dispute, booked consultation, held consultation, and retained client with strict deduplication and unknown-source honesty.',
    bodyHtml,
  });
}
