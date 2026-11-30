import { SITE, getServiceNavItems } from '../config/site.mjs';
import { getApprovedCaseStudies } from '../config/proof-staging.mjs';
import { escapeHtml, renderClosingCta, renderLayout } from '../components/layout.mjs';
import {
  renderApprovedCaseProofSection,
  renderFounderTeardownModule,
  renderHeroLedgerExhibit,
  renderMatterScreeningMatrix,
  renderRedlineComparison,
  renderScorecardExhibit,
  renderVideoStoryboardExhibit,
} from '../components/exhibits.mjs';

export function renderHomePage() {
  const serviceItems = getServiceNavItems();
  const offer = SITE.offerBaseline;

  const bodyHtml = `
  <!-- 1. HERO & PRIMARY CTA -->
  <section class="hero" aria-labelledby="home-h1">
    <div class="wrap hero-grid">
      <div>
        <div class="eyebrow">Tax Attorney Marketing &amp; Tax Law Firm Marketing</div>
        <h1 id="home-h1">Marketing for tax attorneys.</h1>
        <p class="lead">Turn more of the right tax inquiries into booked consultations.</p>
        <p class="subhead">
          Bidview turns your expertise into attorney-led video, gets that content in front of the right people, and helps your firm see what turns into a consultation.
        </p>

        <div class="cta-row">
          <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="btn btn-secondary" href="/video-content/">${escapeHtml(SITE.secondaryCtaLabel)}</a>
        </div>

        <div class="hero-guardrail" aria-label="Program boundaries">
          <span>Built for IRS &amp; state tax controversy firms</span>
          <span>Roughly 45 min partner recording per month</span>
          <span>Zero lead resale or directory spam</span>
        </div>
      </div>

      ${renderHeroLedgerExhibit()}
    </div>
  </section>

  <!-- FIVE CONNECTED SERVICE ROUTES -->
  <section class="capability-strip" aria-label="Five integrated marketing capabilities">
    <div class="wrap capability-grid">
      ${serviceItems
        .map(
          (item, i) => `
        <a class="capability-cell" href="${escapeHtml(item.href)}">
          <div>
            <div class="capability-top">
              <span class="capability-index">0${i + 1}</span>
              ${item.badge ? `<span class="mono-tag specimen">${escapeHtml(item.badge)}</span>` : ''}
            </div>
            <h2 class="capability-title" style="margin-top:8px;">${escapeHtml(item.label)}</h2>
            <p class="capability-desc" style="margin-top:6px;">${escapeHtml(item.summary)}</p>
          </div>
          <span class="capability-arrow">Inspect Service &rarr;</span>
        </a>`
        )
        .join('')}
    </div>
  </section>

  <!-- 2. WHY NOW: IN 2027, SHOW WHAT ONLY YOUR ATTORNEYS KNOW -->
  <section class="section" aria-labelledby="why-now-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Why Tax Law Firm Marketing Is Shifting in 2027</div>
          <h2 id="why-now-heading">AI can explain what an IRS notice is. It can&rsquo;t show a prospective client how you think when one lands on their desk.</h2>
        </div>
        <div>
          <p>
            Any software tool can summarize Internal Revenue Code sections in ten seconds. It cannot supply an attorney&rsquo;s firsthand experience with IRS Appeals or take professional responsibility for judgment under pressure. Your firm&rsquo;s real advantage is what your attorneys know from doing the work: the facts they ask for first, the procedural trade-offs they weigh, and the moments when they tell a business owner a popular tactic makes their position worse.
          </p>
        </div>
      </div>

      ${renderRedlineComparison()}

      <div class="grid-3" style="margin-top:28px;">
        <div class="sheet-card">
          <h4>Capture Expertise Before Distribution</h4>
          <p style="font-size:0.9rem;">
            Google search, AI answers, YouTube, and your practice pages are ways business owners and referring CPAs discover or verify your firm. The partner&rsquo;s judgment is the asset those channels carry.
          </p>
        </div>
        <div class="sheet-card">
          <h4>AI Behind the Scenes, Humans on Record</h4>
          <p style="font-size:0.9rem;">
            Bidview uses AI internally for transcription, rough edit assembly, and measurement diagnostics, never to synthesize an attorney&rsquo;s voice or invent legal judgment. Every cut requires attorney approval.
          </p>
        </div>
        <div class="sheet-card">
          <h4>Closes Warm CPA &amp; Legal Referrals</h4>
          <p style="font-size:0.9rem;">
            When an outside CPA gives a panicked business owner two tax attorneys to call, the partner whose practice page shows calm, specific issue-spotting earns trust before the first phone call.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. FLAGSHIP OFFER: ATTORNEY-LED GROWTH PROGRAM (/#offer) -->
  <section id="offer" class="section section-paper-warm" aria-labelledby="offer-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Flagship Engagement</div>
        <h2 id="offer-heading">The Attorney-Led Growth Program</h2>
        <p class="lead" style="font-size:1.36rem;">
          &ldquo;You answer the questions clients already ask. We turn your answers into video and search content that helps the right prospects find your firm, then show you which inquiries turn into consultations.&rdquo;
        </p>
        <p>
          Tax law firm marketing breaks when one vendor shoots video, a second writes generic SEO articles, and nobody reconciles either effort against intake. Bidview runs editorial planning, guided partner recording, editing, distribution, search visibility, and consultation tracking as one integrated monthly engagement.
        </p>
      </div>

      <div class="offer-frame">
        <div class="offer-banner">
          <span class="offer-banner-title">${escapeHtml(offer.programName)}</span>
          <span class="offer-banner-note">${escapeHtml(offer.statusLabel)}</span>
        </div>

        <div class="offer-body">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;">
            <div>
              <h3 style="margin-bottom:6px;">Proposed Monthly Production &amp; Search Baseline</h3>
              <p style="font-size:0.92rem;">Designed around roughly 45 minutes of partner recording plus one consolidated review cycle, rather than a second job for your attorneys.</p>
            </div>
            <span class="mono-tag">Scoped &amp; Confirmed Before Signature</span>
          </div>

          <div class="deliverables-grid">
            ${offer.deliverables
              .map(
                (d) => `
              <div class="deliverable-box">
                <div class="deliverable-count">${escapeHtml(d.count)}</div>
                <div class="deliverable-unit">${escapeHtml(d.unit)}</div>
                <p class="deliverable-detail">${escapeHtml(d.detail)}</p>
              </div>`
              )
              .join('')}
          </div>

          <div class="offer-columns">
            <div>
              <h4>What Your Firm Does (And What We Need)</h4>
              <ul class="check-list" style="margin-top:14px;">
                <li>Choose the IRS or state dispute types your partners want more of</li>
                <li>Provide website, analytics, YouTube, and call/intake tracking access during onboarding</li>
                <li>Join one guided ~45-minute remote recording session per monthly cycle</li>
                <li>Complete one consolidated accuracy and Bar-compliance review per batch</li>
                <li>Confirm monthly which inquiries met your qualification rules and held consultations</li>
              </ul>
            </div>

            <div>
              <h4>What Bidview Handles End to End</h4>
              <ul class="check-list" style="margin-top:14px;">
                ${offer.includedPillars.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
                <li>${escapeHtml(offer.optionalAddOn)}</li>
              </ul>
            </div>

            <div>
              <h4>What You Inspect in Month One</h4>
              <ul class="check-list" style="margin-top:14px;">
                <li>Historical consultation baseline and owner-defined matter qualification rules</li>
                <li>First recorded and attorney-approved flagship video, clips, and transcript batch</li>
                <li>Priority practice-page placement plan and distribution schedule</li>
                <li>Initial consultation ledger separating qualified inquiries from booked and held calls</li>
                <li>Written scope, revision limits, account ownership, and handoff terms before signature (delivery window starts once access and recording are complete; approval holds are tracked separately)</li>
              </ul>
            </div>
          </div>

          <div style="margin-top:30px;padding-top:24px;border-top:1px solid var(--rule);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">
            <p style="font-size:0.86rem;color:var(--muted);max-width:66ch;margin:0;">
              <strong>Commercial transparency:</strong> Monthly fee, exact production cadence, revision limits, and term are confirmed with Bidview leadership after scoping your priority practice areas and optional paid search needs. No guaranteed rankings, reach, or case volume.
            </p>
            <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. LABELED WORKFLOW & STORYBOARD EXAMPLE -->
  <section class="section" aria-labelledby="workflow-specimen-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Inside One Monthly Cycle</div>
          <h2 id="workflow-specimen-heading">How one partner answer turns into search, video, and referral proof.</h2>
        </div>
        <div>
          <p>
            Attorneys stall on marketing when someone hands them a blank page or asks them to film scripted commercials. We research the exact questions business owners and taxpayers ask, interview your attorney in plain conversation, and turn the approved recording into multi-channel assets.
          </p>
          <p style="margin-top:12px;">
            <a href="/video-content/" style="font-weight:600;">Walk through the full Video Content workflow &rarr;</a>
          </p>
        </div>
      </div>

      ${renderVideoStoryboardExhibit()}

      <div style="margin-top:28px;">
        ${renderFounderTeardownModule(SITE.founderVideo, SITE.contactPath)}
      </div>
    </div>
  </section>

  <!-- 5. DISTRIBUTION & INTAKE MEASUREMENT -->
  <section class="section section-sheet" aria-labelledby="measurement-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Marketing Engineering &amp; Attribution</div>
          <h2 id="measurement-heading">Count held consultations on real disputes, rather than raw clicks or video views.</h2>
        </div>
        <div>
          <p>
            Search Console impressions and YouTube views tell us whether distribution is working, so we treat them as diagnostics. Your monthly scorecard reconciles inquiries to the numbers a managing partner actually runs the firm on: qualified disputes, booked consultations, and held consultations.
          </p>
        </div>
      </div>

      ${renderScorecardExhibit()}

      <div class="grid-3" style="margin-top:28px;">
        <div class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);text-transform:uppercase;margin-bottom:6px;">Traditional &amp; Local Search</div>
          <h3><a href="/seo/" style="text-decoration:none;">SEO for Tax Attorneys</a></h3>
          <p style="font-size:0.89rem;">Separate federal IRS controversy authority from state revenue agency pages, backed by verified attorney credentials and reviewed transcripts.</p>
        </div>
        <div class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);text-transform:uppercase;margin-bottom:6px;">Assistant Recommendations</div>
          <h3><a href="/ai-visibility/" style="text-decoration:none;">AI Visibility Monitoring</a></h3>
          <p style="font-size:0.89rem;">Run fixed controversy prompt sets across ChatGPT, Google AI Mode, and Perplexity, audit cited sources, and fix wrong credential claims.</p>
        </div>
        <div class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);text-transform:uppercase;margin-bottom:6px;">Scoped Paid Capture &amp; Ledger</div>
          <h3><a href="/google-ads/" style="text-decoration:none;">Google Ads</a> &amp; <a href="/intake-tracking/" style="text-decoration:none;">Intake Tracking</a></h3>
          <p style="font-size:0.89rem;">Pair optional high-intent dispute campaigns with negative-keyword screening and deduplicated phone-plus-form consultation tracking.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. BUYER FIT & DISQUALIFIERS -->
  <section class="section" aria-labelledby="fit-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Matter Screening &amp; Firm Fit</div>
        <h2 id="fit-heading">Built for independent tax controversy firms, and honest about who should pass.</h2>
        <p>
          National tax resolution call centers spend millions chasing $2,500 personal back-tax leads. Independent tax attorneys win when their marketing attracts complex business, payroll, audit, and state controversy work while discouraging callers looking for free DIY relief.
        </p>
      </div>

      ${renderMatterScreeningMatrix()}

      <div class="grid-2" style="margin-top:26px;">
        <div class="sheet-card">
          <h4>Strong Fit</h4>
          <ul class="check-list" style="margin-top:12px;">
            <li>Independent U.S. tax law firms (solo founders to multi-partner boutiques) representing businesses or HNW individuals in IRS or state disputes</li>
            <li>Partners willing to invest ~45 minutes per month on camera and review batches promptly so expertise stays authentic</li>
            <li>Firms with clear intake ownership that can confirm whether booked consultations were held and met matter thresholds</li>
          </ul>
        </div>

        <div class="sheet-card">
          <h4>Wrong Fit (Save Your Retainer)</h4>
          <ul class="check-list disqualify" style="margin-top:12px;">
            <li>Non-attorney tax relief call centers buying high-volume shared leads or running &ldquo;pennies on the dollar&rdquo; scripts</li>
            <li>Firms looking for 100% hands-off AI-generated blogs or synthetic avatar videos with zero partner participation</li>
            <li>Firms seeking guaranteed 30-day ranking promises rather than compounding authority and disciplined consultation measurement</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 6B. CASE PROOF (RENDERED ONLY WHEN APPROVED IN PROOF-STAGING) -->
  ${SITE.features.resultsApproved ? renderApprovedCaseProofSection(getApprovedCaseStudies()) : ''}

  <!-- 7. CLOSING CTA -->
  ${renderClosingCta({
    eyebrow: 'First-Month Plan on the Fit Call',
    heading: 'Pick one priority tax matter. See what we would build for your firm.',
    body: 'We do not pitch generic free SEO audits or force you through a multi-call sales maze. Share your firm website and the controversy work you want more of, and we will walk through a concrete Month 1 recording and search plan.',
  })}
  `;

  return renderLayout({
    pathname: '/',
    title: 'Tax Attorney Marketing & Tax Law Firm Marketing | Bidview',
    description:
      'Bidview produces attorney-led video and connects it to SEO, AI visibility, Google Ads, and consultation tracking for independent U.S. tax law firms.',
    bodyHtml,
  });
}
