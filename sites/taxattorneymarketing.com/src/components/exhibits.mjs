// Bespoke HTML/SVG editorial exhibits, storyboards, and forensic scorecards.
// Every example is explicitly labeled as an editorial illustration or reporting specimen.

export function renderHeroLedgerExhibit() {
  return `
  <aside class="dossier-box" aria-label="Editorial workflow specimen">
    <div class="dossier-header">
      <span>Workflow Specimen &middot; Matter #TX-6672</span>
      <span class="dossier-status-dot">Labeled Illustration</span>
    </div>

    <div class="exhibit-tabs" role="tablist" aria-label="Inspect monthly workflow stages">
      <button type="button" class="exhibit-tab" role="tab" id="tab-storyboard" aria-controls="panel-storyboard" aria-selected="true" data-exhibit-tab="storyboard">
        01. Partner Cut
      </button>
      <button type="button" class="exhibit-tab" role="tab" id="tab-transcript" aria-controls="panel-transcript" aria-selected="false" tabindex="-1" data-exhibit-tab="transcript">
        02. Reviewed Copy
      </button>
      <button type="button" class="exhibit-tab" role="tab" id="tab-trace" aria-controls="panel-trace" aria-selected="false" tabindex="-1" data-exhibit-tab="trace">
        03. Intake Trace
      </button>
    </div>

    <div id="panel-storyboard" class="exhibit-panel" role="tabpanel" aria-labelledby="tab-storyboard" data-exhibit-panel="storyboard">
      <div class="storyboard-frame">
        <div class="storyboard-meta">
          <span>PROMPT: IRS LETTER 1153 / TRUST FUND PENALTY</span>
          <span>DURATION: 07:42 &middot; NO AUTOPLAY</span>
        </div>
        <p class="storyboard-quote">
          &ldquo;Before we argue willfulness with a Revenue Officer, I ask who actually signed payroll checks during the quarter in question and whether bank signature cards match what the accountant told the IRS.&rdquo;
        </p>
        <div class="chapter-pills">
          <span class="chapter-pill">00:00 What Letter 1153 Triggers</span>
          <span class="chapter-pill">02:15 Form 4180 Interview Risks</span>
          <span class="chapter-pill">05:10 Appeal Deadline &amp; Protest</span>
        </div>
      </div>
      <ul class="trace-chain">
        <li>
          <span>Partner time required</span>
          <code>~45 min guided session</code>
        </li>
        <li>
          <span>Editorial &amp; Bar Rule 7.1 review</span>
          <code>Attorney sign-off required</code>
        </li>
        <li>
          <span>Published assets from 1 answer</span>
          <code>1 YouTube + 4 clips + 1 page</code>
        </li>
      </ul>
    </div>

    <div id="panel-transcript" class="exhibit-panel" role="tabpanel" aria-labelledby="tab-transcript" data-exhibit-panel="transcript" hidden>
      <div class="storyboard-frame">
        <div class="storyboard-meta">
          <span>PRACTICE-PAGE EXCERPT &middot; /IRS-PAYROLL-TAX-DEFENSE/</span>
          <span>CAPTIONED &amp; INDEXABLE</span>
        </div>
        <p style="color:#E5EAF2;font-size:0.89rem;line-height:1.58;margin-bottom:12px;">
          Reviewed video transcripts are structured into clear Q&amp;A sections on the firm&rsquo;s practice page. Prospective business owners, referring CPAs, and AI assistants read the attorney&rsquo;s exact issue-spotting criteria rather than generic ghostwritten filler.
        </p>
        <div class="chapter-pills">
          <span class="chapter-pill">Zero Synthetic Voice</span>
          <span class="chapter-pill">No Client Facts Disclosed</span>
          <span class="chapter-pill">Attorney Bio Linked</span>
        </div>
      </div>
      <ul class="trace-chain">
        <li>
          <span>AI role behind the scenes</span>
          <code>Transcription &amp; draft cuts</code>
        </li>
        <li>
          <span>Source of legal judgment</span>
          <code>100% recorded partner answer</code>
        </li>
      </ul>
    </div>

    <div id="panel-trace" class="exhibit-panel" role="tabpanel" aria-labelledby="tab-trace" data-exhibit-panel="trace" hidden>
      <div class="storyboard-frame">
        <div class="storyboard-meta">
          <span>CONSULTATION RECONCILIATION &middot; ILLUSTRATIVE TRACE</span>
          <span>CONTENT ID: VID-6672-A</span>
        </div>
        <p style="color:#E5EAF2;font-size:0.89rem;line-height:1.58;margin-bottom:12px;">
          Video views stay diagnostic. The monthly scorecard tracks whether visitors from search, YouTube, paid controversy campaigns, or referral checks turn into qualified disputes and held consultations.
        </p>
      </div>
      <ul class="trace-chain">
        <li>
          <span>Screened out ($2k personal debt / DIY)</span>
          <code>Logged separately</code>
        </li>
        <li>
          <span>Qualified payroll dispute inquiry</span>
          <code>Matched to held consult</code>
        </li>
        <li>
          <span>Direct / CPA referral check</span>
          <code>Reported as Unknown/Direct</code>
        </li>
      </ul>
    </div>

    <div class="dossier-footer">
      <span>EDITORIAL STORYBOARD ILLUSTRATION &middot; NOT A CLIENT OUTCOME CLAIM</span>
      <span>BIDVIEW ENGINEERING</span>
    </div>
  </aside>`;
}

export function renderRedlineComparison() {
  return `
  <div class="redline-grid">
    <article class="specimen-sheet specimen-commodity" aria-label="Commodity AI content example">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="mono-tag">What Generic AI Prints</span>
        <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--muted);">SAME ANSWER ON 500 SITES</span>
      </div>
      <h3>Textbook Notice Definitions</h3>
      <div class="specimen-excerpt">
        &ldquo;An IRS CP504 or LT11 notice means the IRS intends to levy your property if your balance remains unpaid. Taxpayers have options including installment agreements, Offers in Compromise, or Currently Not Collectible status.&rdquo;
      </div>
      <ul class="redline-notes">
        <li>
          <span class="redline-marker marker-cut">PROBLEM</span>
          <span>Attracts callers looking for free DIY instructions or national &ldquo;pennies on the dollar&rdquo; call centers.</span>
        </li>
        <li>
          <span class="redline-marker marker-cut">PROBLEM</span>
          <span>Gives a CFO, business owner, or referring CPA zero evidence of how your attorneys actually handle a Revenue Officer.</span>
        </li>
        <li>
          <span class="redline-marker marker-cut">PROBLEM</span>
          <span>AI search summaries already answer basic definitions without sending a click to your website.</span>
        </li>
      </ul>
    </article>

    <article class="specimen-sheet specimen-authority" aria-label="Attorney-led expertise example">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="mono-tag specimen">What Only Your Attorney Knows</span>
        <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);">ILLUSTRATIVE ISSUE-SPOTTING</span>
      </div>
      <h3>Firsthand Judgment on Record</h3>
      <div class="specimen-excerpt">
        &ldquo;When a business owner brings us a Final Notice of Intent to Levy on payroll taxes, the first three things we check are the exact 30-day Collection Due Process deadline, whether filing an Offer in Compromise would toll collection at the cost of extending the statute, and whether the Revenue Officer has already requested Form 4180 interviews.&rdquo;
      </div>
      <ul class="redline-notes">
        <li>
          <span class="redline-marker marker-keep">OUTCOME</span>
          <span>Shows sophisticated business and HNW prospects how you weigh trade-offs without sharing client facts or giving individual legal advice.</span>
        </li>
        <li>
          <span class="redline-marker marker-keep">OUTCOME</span>
          <span>Confirms credibility when a CPA hands your name to a client and they look you up before booking.</span>
        </li>
        <li>
          <span class="redline-marker marker-keep">OUTCOME</span>
          <span>One partner-approved recording powers YouTube, four short clips, and the priority practice page simultaneously.</span>
        </li>
      </ul>
    </article>
  </div>`;
}

export function renderScorecardExhibit() {
  return `
  <div class="ledger-wrap" role="region" aria-label="Sample monthly consultation scorecard">
    <div class="ledger-topbar">
      <span class="ledger-title">Sample Monthly Consultation Scorecard &middot; Tax Controversy Firm</span>
      <span class="mono-tag specimen">Illustrative Reporting Specimen</span>
    </div>
    <div class="table-scroll">
      <table class="ledger-table">
        <thead>
          <tr>
            <th>Channel / Entry Surface</th>
            <th class="num">Raw Inquiries</th>
            <th class="num">Screened Out (Non-Fit)</th>
            <th class="num">Qualified Disputes</th>
            <th class="num">Consults Booked</th>
            <th class="num">Consults Held</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong style="color:var(--ink);">Practice Pages + Embedded Partner Video</strong><br />
              <span style="font-size:0.78rem;color:var(--muted);">Organic search on IRS payroll, audit, and state dispute pages</span>
            </td>
            <td class="num">19</td>
            <td class="num">7</td>
            <td class="num">12</td>
            <td class="num">9</td>
            <td class="num">8</td>
          </tr>
          <tr>
            <td>
              <strong style="color:var(--ink);">AI Assistant &amp; Citation Referrals</strong><br />
              <span style="font-size:0.78rem;color:var(--muted);">Tracked AI referrer URLs + self-reported assistant discovery</span>
            </td>
            <td class="num">6</td>
            <td class="num">1</td>
            <td class="num">5</td>
            <td class="num">4</td>
            <td class="num">4</td>
          </tr>
          <tr>
            <td>
              <strong style="color:var(--ink);">YouTube &amp; Short-Form Distribution</strong><br />
              <span style="font-size:0.78rem;color:var(--muted);">Tagged description links &amp; content-ID landing visits (1,480 views diagnostic)</span>
            </td>
            <td class="num">4</td>
            <td class="num">1</td>
            <td class="num">3</td>
            <td class="num">3</td>
            <td class="num">2</td>
          </tr>
          <tr>
            <td>
              <strong style="color:var(--ink);">Unknown / Direct &amp; Referral Vetting</strong><br />
              <span style="font-size:0.78rem;color:var(--muted);">Direct URL entries, CPA referrals, and untagged phone calls</span>
            </td>
            <td class="num">11</td>
            <td class="num">2</td>
            <td class="num">9</td>
            <td class="num">8</td>
            <td class="num">7</td>
          </tr>
          <tr class="highlight-row">
            <td>Monthly Reconciled Total (Deduplicated by Firm &amp; Caller)</td>
            <td class="num">40</td>
            <td class="num">11</td>
            <td class="num">29</td>
            <td class="num">24</td>
            <td class="num">21</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="ledger-footnote">
      <strong>Illustrative format only, not a client result or forecast.</strong> Screened-out inquiries represent low-balance personal debt, unfiled basic returns, or out-of-jurisdiction matters defined by the firm. Partner approval turnaround and delivery dates are logged in a separate operational row so bottlenecks stay visible.
    </div>
  </div>`;
}

export function renderVideoStoryboardExhibit() {
  return `
  <div class="ledger-wrap" role="region" aria-label="Labeled editorial storyboard example">
    <div class="ledger-topbar">
      <span class="ledger-title">Editorial Storyboard Specimen &middot; One 45-Minute Session to Published Batch</span>
      <span class="mono-tag specimen">Labeled Storyboard Example</span>
    </div>
    <div style="padding:clamp(22px,3vw,34px);display:grid;gap:22px;">
      <div class="grid-2">
        <div style="padding:18px;background:var(--paper);border:1px solid var(--rule);border-radius:var(--radius-sm);">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);text-transform:uppercase;margin-bottom:6px;">Selected Prospect Question</div>
          <h4 style="margin-bottom:8px;">&ldquo;An IRS Revenue Agent asked to interview our business owner directly during a civil audit. Should the owner attend?&rdquo;</h4>
          <p style="font-size:0.86rem;margin:0;">Chosen from real intake questions and search demand on Eggshell and business audit defense pages. Requires zero client-identifying facts.</p>
        </div>
        <div style="padding:18px;background:var(--paper);border:1px solid var(--rule);border-radius:var(--radius-sm);">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--forest);text-transform:uppercase;margin-bottom:6px;">Compliance &amp; Review Gate</div>
          <h4 style="margin-bottom:8px;">Attorney Sign-Off Before Any Asset Publishes</h4>
          <p style="font-size:0.86rem;margin:0;">Real partner voice and likeness only. Educational framing with clear jurisdiction/disclaimer notice, zero uncertified &ldquo;specialist&rdquo; labels, and zero promised audit outcomes.</p>
        </div>
      </div>

      <div class="table-scroll">
        <table class="ledger-table">
          <thead>
            <tr>
              <th>Asset Cut</th>
              <th>Format &amp; Length</th>
              <th>Where It Publishes</th>
              <th>Strategic Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="color:var(--ink);">01. Flagship Partner Video</strong></td>
              <td><code>6 to 9 min &middot; 16:9</code></td>
              <td>Firm YouTube channel + priority practice page</td>
              <td>Demonstrates how the partner evaluates Form 2848 representation, fifth-amendment/eggshell exposure, and document scope.</td>
            </tr>
            <tr>
              <td><strong style="color:var(--ink);">02. Four Short-Form Excerpts</strong></td>
              <td><code>45 to 75 sec &middot; 9:16</code></td>
              <td>YouTube Shorts &amp; partner LinkedIn</td>
              <td>Single-question clips covering specific turning points (e.g., when an IDR signals civil fraud referral risk).</td>
            </tr>
            <tr>
              <td><strong style="color:var(--ink);">03. Reviewed Transcript &amp; Q&amp;A Update</strong></td>
              <td><code>Structured HTML + Captions</code></td>
              <td><code>/irs-business-audit-attorney/</code> practice page</td>
              <td>Gives search engines and AI assistants attributable, partner-reviewed answers tied to the attorney&rsquo;s bio and bar credentials.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="ledger-footnote">
      <strong>Editorial storyboard illustration.</strong> Production cadence, clip counts, and distribution scope are confirmed per firm prior to engagement signature.
    </div>
  </div>`;
}

export function renderAiVisibilityAuditExhibit() {
  return `
  <div class="ledger-wrap" role="region" aria-label="Sample AI Visibility Report">
    <div class="ledger-topbar">
      <span class="ledger-title">Sample AI Visibility Benchmark &amp; Retest Ledger</span>
      <span class="mono-tag specimen">Clearly Labeled Sample Report</span>
    </div>
    <div class="table-scroll">
      <table class="ledger-table">
        <thead>
          <tr>
            <th>Fixed Prompt Tested (3x Per Window)</th>
            <th>Surface &amp; Market</th>
            <th>Firm Named?</th>
            <th>Cited Sources</th>
            <th>Credential / Service Accuracy Check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>&ldquo;Who represents businesses in IRS payroll tax disputes in Illinois?&rdquo;</td>
            <td><code>ChatGPT Search &middot; Chicago, IL</code><br /><span style="font-size:0.74rem;color:var(--muted);">Window: Nov 2026 (3 runs)</span></td>
            <td><span class="mono-tag verified">2 of 3 Runs</span></td>
            <td>State bar profile, Chambers/Super Lawyers listing, firm payroll tax page</td>
            <td>Accurate on IRS &sect; 6672 defense; omitted Illinois IDOR sales/payroll controversy capability.</td>
          </tr>
          <tr>
            <td>&ldquo;Tax controversy attorney for high-net-worth IRS audit appeal&rdquo;</td>
            <td><code>Google AI Mode &middot; U.S. National</code><br /><span style="font-size:0.74rem;color:var(--muted);">Window: Nov 2026 (3 runs)</span></td>
            <td><span class="mono-tag">0 of 3 Runs</span></td>
            <td>Competitor practice guides, ABA Tax Section articles</td>
            <td>Firm bio lacked structured U.S. Tax Court admission data and standalone Appeals practice page.</td>
          </tr>
          <tr>
            <td>&ldquo;Law firm for California FTB residency audit dispute&rdquo;</td>
            <td><code>Perplexity &middot; Los Angeles, CA</code><br /><span style="font-size:0.74rem;color:var(--muted);">Window: Nov 2026 (3 runs)</span></td>
            <td><span class="mono-tag specimen">Flagged Error</span></td>
            <td>Outdated third-party directory profile</td>
            <td>Incorrectly described firm as preparing annual CPA returns; flagged for directory correction and bio schema update.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="ledger-footnote">
      <strong>Sample report illustration with zero invented client outcomes.</strong> In live reporting, prompt mentions, source citations, AI-attributed qualified inquiries, and retained clients are tracked in separate tables so visibility diagnostics are never conflated with signed revenue.
    </div>
  </div>`;
}

export function renderIntakePipelineExhibit() {
  return `
  <div>
    <div class="pipeline-track" role="list" aria-label="Consultation tracking stages">
      <div class="pipeline-node" role="listitem">
        <div class="pipeline-stage-id">Stage 01</div>
        <div class="pipeline-stage-title">Raw Inquiry</div>
        <p class="pipeline-stage-desc">Form submission or tracked phone call captured with landing page, UTM parameters, and content ID where available.</p>
      </div>
      <div class="pipeline-node node-key" role="listitem">
        <div class="pipeline-stage-id">Stage 02</div>
        <div class="pipeline-stage-title">Qualified Matter</div>
        <p class="pipeline-stage-desc">Screened against partner-defined criteria (dispute type, balance threshold, jurisdiction) and deduplicated across phone + web.</p>
      </div>
      <div class="pipeline-node" role="listitem">
        <div class="pipeline-stage-id">Stage 03</div>
        <div class="pipeline-stage-title">Consult Booked</div>
        <p class="pipeline-stage-desc">Calendar or intake confirmation matched to the deduplicated prospect record rather than counted twice.</p>
      </div>
      <div class="pipeline-node node-key" role="listitem">
        <div class="pipeline-stage-id">Stage 04</div>
        <div class="pipeline-stage-title">Consult Held</div>
        <p class="pipeline-stage-desc">Separates kept attorney consultations from no-shows and cancellations so channel quality stays honest.</p>
      </div>
      <div class="pipeline-node" role="listitem">
        <div class="pipeline-stage-id">Stage 05</div>
        <div class="pipeline-stage-title">Retained Client</div>
        <p class="pipeline-stage-desc">Recorded where the firm chooses to report engagement status (engagement count only, zero confidential case details).</p>
      </div>
    </div>
  </div>`;
}

export function renderMatterScreeningMatrix() {
  return `
  <div class="grid-2">
    <div class="sheet-card accent-top">
      <span class="mono-tag verified" style="margin-bottom:12px;">Priority Controversy Intent We Build Around</span>
      <h3>High-Stakes Business &amp; Individual Disputes</h3>
      <ul class="check-list" style="margin-top:16px;">
        <li>IRS Payroll Tax &amp; Trust Fund Recovery Penalty defense (IRC &sect; 6672 / Form 4180)</li>
        <li>High-net-worth, corporate, and partnership civil examinations &amp; IRS Appeals</li>
        <li>U.S. Tax Court petitions, Collection Due Process (CDP) hearings, and jeopardy levies</li>
        <li>Eggshell audits, voluntary disclosures, and criminal tax defense referrals</li>
        <li>State Department of Revenue residency, nexus, and sales/use tax audits</li>
      </ul>
    </div>

    <div class="sheet-card slate-top">
      <span class="mono-tag" style="margin-bottom:12px;">Noise Screened Out Across Copy &amp; Search</span>
      <h3>Lead-Mill &amp; DIY Traffic We Deliberately Repel</h3>
      <ul class="check-list disqualify" style="margin-top:16px;">
        <li>&ldquo;Pennies on the dollar&rdquo; and &ldquo;IRS Fresh Start forgiveness&rdquo; bargain hunters</li>
        <li>Low-balance personal back-tax inquiries below your firm&rsquo;s minimum engagement fee</li>
        <li>Routine annual CPA return preparation, refund status checks, and IRS phone lookups</li>
        <li>Free legal aid requests and DIY notice-response template seekers</li>
        <li>Out-of-state tax disputes where your firm neither holds licensure nor takes engagements</li>
      </ul>
    </div>
  </div>`;
}

export function renderFounderTeardownModule(founderVideo, contactPath) {
  const hasRecordedVideo = Boolean(founderVideo && founderVideo.videoUrl);

  const mediaColumn = hasRecordedVideo
    ? `
      <div class="dossier-box">
        <div class="dossier-header">
          <span>${founderVideo.speakerLabel}</span>
          <span class="dossier-status-dot">${founderVideo.durationLabel} &middot; No Autoplay</span>
        </div>
        <div style="padding:18px;background:#0D1219;">
          <video controls preload="none"${founderVideo.posterUrl ? ` poster="${founderVideo.posterUrl}"` : ''} style="width:100%;border-radius:3px;display:block;background:#000;">
            <source src="${founderVideo.videoUrl}" type="video/mp4" />
            ${founderVideo.captionsUrl ? `<track kind="captions" src="${founderVideo.captionsUrl}" srclang="en" label="English captions" default />` : ''}
            Your browser does not support HTML5 video. Read the transcript summary below.
          </video>
          <details style="margin-top:14px;border-top:1px solid var(--slate-border);padding-top:12px;color:#CBD3E1;">
            <summary style="cursor:pointer;font-family:var(--font-mono);font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;">Read Accessible Transcript Summary</summary>
            <p style="margin-top:10px;font-size:0.85rem;color:#B8C2D4;">${founderVideo.transcriptSummary}</p>
          </details>
        </div>
      </div>`
    : `
      <div class="sheet-card slate-top">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="mono-tag">Founder Diagnostic Outline</span>
          <span style="font-family:var(--font-mono);font-size:0.71rem;color:var(--muted);">${founderVideo.speakerLabel}</span>
        </div>
        <h3 style="margin-bottom:12px;">${founderVideo.headline}</h3>
        <ul class="trace-chain" style="margin-bottom:16px;">
          ${founderVideo.chapters
            .map(
              (ch) => `
            <li style="background:var(--paper);border-color:var(--rule);color:var(--ink);">
              <span>${ch.title}</span>
              <code style="color:var(--vermilion);">${ch.time}</code>
            </li>`
            )
            .join('')}
        </ul>
        <p style="font-size:0.85rem;color:var(--muted);margin-bottom:16px;">
          Want to see how Google and ChatGPT currently handle your firm&rsquo;s top dispute pages? Send your firm URL and we walk through it live on your 25-minute fit call.
        </p>
        <a class="btn btn-secondary btn-sm" href="${contactPath}">Request a live walkthrough for your firm &rarr;</a>
      </div>`;

  return mediaColumn;
}

export function renderApprovedCaseProofSection(approvedCases) {
  if (!approvedCases || approvedCases.length === 0) return '';
  const item = approvedCases[0];

  return `
  <section class="section section-paper-warm" aria-labelledby="case-proof-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Reviewed Case Proof</div>
          <h2 id="case-proof-heading">${item.title}</h2>
        </div>
        <div>
          <p style="font-size:0.9rem;">
            <strong>Verified window:</strong> ${item.period}<br />
            <strong>Source:</strong> ${item.source}
          </p>
          <p style="margin-top:10px;"><a href="/results/" style="font-weight:600;">Inspect full methodology &amp; limitations on /results/ &rarr;</a></p>
        </div>
      </div>

      <div class="deliverables-grid" style="margin-top:0;">
        ${(item.statsStrip || [])
          .map(
            (st) => `
          <div class="sheet-card accent-top" style="padding:20px;">
            <div style="font-family:var(--font-serif);font-size:1.85rem;color:var(--ink);margin-bottom:6px;">${st.value}</div>
            <p style="font-size:0.82rem;color:var(--muted);margin:0;">${st.label}</p>
          </div>`
          )
          .join('')}
      </div>

      ${
        item.clientQuote
          ? `<blockquote class="sheet-card" style="margin:20px 0 0;font-family:var(--font-serif);font-size:1.2rem;color:var(--ink);">
              &ldquo;${item.clientQuote}&rdquo;
              <footer style="margin-top:10px;font-family:var(--font-mono);font-size:0.73rem;color:var(--muted);text-transform:uppercase;">
                ${item.attorneyName} &middot; ${item.firmName}
              </footer>
            </blockquote>`
          : ''
      }

      <p style="margin-top:16px;font-size:0.81rem;color:var(--muted);">
        <strong>What this data does not prove:</strong> ${item.limitations}
      </p>
    </div>
  </section>`;
}
