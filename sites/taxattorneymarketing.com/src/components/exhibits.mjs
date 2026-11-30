// Editorial evidence components: plain typographic excerpts, ruled storyboards, and clean report tables.
// Every illustrative example is labeled inline in plain prose without dashboard chrome.

export function renderHeroExcerpt(founderVideo) {
  if (founderVideo && founderVideo.videoUrl) {
    return `
    <figure class="editorial-excerpt" style="margin:0;">
      <div class="excerpt-label">${founderVideo.speakerLabel} &middot; ${founderVideo.durationLabel}</div>
      <video controls preload="none"${founderVideo.posterUrl ? ` poster="${founderVideo.posterUrl}"` : ''} style="width:100%;border-radius:2px;background:#141820;">
        <source src="${founderVideo.videoUrl}" type="video/mp4" />
        ${founderVideo.captionsUrl ? `<track kind="captions" src="${founderVideo.captionsUrl}" srclang="en" label="English captions" default />` : ''}
      </video>
      <details style="margin-top:12px;">
        <summary style="cursor:pointer;font-size:0.84rem;font-weight:600;color:var(--ink);">Read transcript summary</summary>
        <p class="sample-caption" style="margin-top:8px;">${founderVideo.transcriptSummary}</p>
      </details>
    </figure>`;
  }

  return `
  <aside class="editorial-excerpt" aria-label="Illustrative example of attorney judgment">
    <div class="excerpt-label">Illustrative issue-spotting excerpt (not a client quote or legal advice)</div>
    <blockquote class="excerpt-quote">
      &ldquo;When an IRS Revenue Officer issues Letter 1153 proposing a Trust Fund Recovery Penalty, the first things we check are who actually controlled payroll disbursements in that quarter, whether the bank signature cards match what was told to the IRS, and how many days remain on the 60-day protest clock.&rdquo;
    </blockquote>
    <p class="excerpt-annotation">
      Recorded in one 45-minute guided partner interview; published after attorney sign-off to YouTube and your payroll defense page.
    </p>
  </aside>`;
}

export function renderScorecardTable({ compact = false } = {}) {
  return `
  <div class="evidence-block" role="region" aria-label="Sample consultation scorecard">
    <div class="evidence-header">
      <h3 class="evidence-title">Sample Monthly Consultation Ledger</h3>
      <span class="sample-caption">Illustrative sample format, not client results</span>
    </div>
    <div class="table-scroll">
      <table class="report-table">
        <thead>
          <tr>
            <th>Source</th>
            <th class="num">Inquiries</th>
            ${compact ? '' : '<th class="num">Screened Out</th>'}
            <th class="num">Qualified</th>
            <th class="num">Booked</th>
            <th class="num">Held</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Practice pages + partner video</td>
            <td class="num">19</td>
            ${compact ? '' : '<td class="num">7</td>'}
            <td class="num">12</td>
            <td class="num">9</td>
            <td class="num">8</td>
          </tr>
          <tr>
            <td>AI assistant referrals</td>
            <td class="num">6</td>
            ${compact ? '' : '<td class="num">1</td>'}
            <td class="num">5</td>
            <td class="num">4</td>
            <td class="num">4</td>
          </tr>
          <tr>
            <td>YouTube &amp; short clips</td>
            <td class="num">4</td>
            ${compact ? '' : '<td class="num">1</td>'}
            <td class="num">3</td>
            <td class="num">3</td>
            <td class="num">2</td>
          </tr>
          <tr>
            <td>Unknown (direct URL &amp; CPA referrals)</td>
            <td class="num">11</td>
            ${compact ? '' : '<td class="num">2</td>'}
            <td class="num">9</td>
            <td class="num">8</td>
            <td class="num">7</td>
          </tr>
          <tr class="total-row">
            <td>Deduplicated monthly total</td>
            <td class="num">40</td>
            ${compact ? '' : '<td class="num">11</td>'}
            <td class="num">29</td>
            <td class="num">24</td>
            <td class="num">21</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="evidence-footnote">
      Sample numbers illustrate reporting structure only. Screened-out callers represent low-balance debt or out-of-scope inquiries defined by the firm. Approval delays and video view counts are tracked separately as operational diagnostics.
    </p>
  </div>`;
}

export function renderVideoStoryboard() {
  return `
  <div class="evidence-block" role="region" aria-label="Illustrative video storyboard">
    <div class="evidence-header">
      <h3 class="evidence-title">Illustrative Storyboard: One Partner Prompt to Published Batch</h3>
      <span class="sample-caption">Editorial illustration, not a client outcome claim</span>
    </div>
    <p style="font-size:0.93rem;margin-bottom:18px;">
      <strong>Prompt asked in recording session:</strong> &ldquo;An IRS Revenue Agent asked to interview our business owner directly during a civil audit. Should the owner attend?&rdquo;
    </p>
    <div class="table-scroll">
      <table class="report-table">
        <thead>
          <tr>
            <th>Published Asset</th>
            <th>Format</th>
            <th>Placement</th>
            <th>Role in Buyer Decision</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Flagship YouTube video</strong></td>
            <td>6 to 9 min, captioned</td>
            <td>Firm YouTube channel + practice page</td>
            <td>Walks through Form 2848 authority, eggshell audit exposure, and document scope without sharing client facts.</td>
          </tr>
          <tr>
            <td><strong>Short-form excerpts</strong></td>
            <td>Vertical cuts (45 to 75 sec)</td>
            <td>YouTube Shorts &amp; LinkedIn</td>
            <td>Single-issue answers on specific audit turning points reviewed and approved in the same batch.</td>
          </tr>
          <tr>
            <td><strong>Practice-page update</strong></td>
            <td>Reviewed transcript &amp; Q&amp;A</td>
            <td>Priority audit defense page</td>
            <td>Gives prospective clients, vetting CPAs, and search/AI crawlers specific reasoning tied to the attorney&rsquo;s bio.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="evidence-footnote">
      Mandatory attorney approval applies to every video cut, caption file, and page excerpt prior to publication. Exact monthly clip counts and distribution scope are confirmed per firm before signature.
    </p>
  </div>`;
}

export function renderAiVisibilitySampleTable() {
  return `
  <div class="evidence-block" role="region" aria-label="Sample AI visibility benchmark report">
    <div class="evidence-header">
      <h3 class="evidence-title">Sample Fixed-Prompt AI Visibility Benchmark</h3>
      <span class="sample-caption">Clearly labeled sample report, zero invented client outcomes</span>
    </div>
    <div class="table-scroll">
      <table class="report-table">
        <thead>
          <tr>
            <th>Prompt Tested (3 Runs Per Window)</th>
            <th>Surface &amp; Market</th>
            <th class="num">Named</th>
            <th>Sources Cited</th>
            <th>Accuracy Check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>&ldquo;Who represents businesses in IRS payroll tax disputes in Illinois?&rdquo;</td>
            <td>ChatGPT &middot; Illinois</td>
            <td class="num">2 / 3</td>
            <td>State bar profile, legal directory, firm payroll page</td>
            <td>Accurate on IRC &sect; 6672 defense; omitted state revenue audit work.</td>
          </tr>
          <tr>
            <td>&ldquo;Tax controversy attorney for high-net-worth IRS audit appeal&rdquo;</td>
            <td>Google AI Mode &middot; National</td>
            <td class="num">0 / 3</td>
            <td>Competitor practice guides, ABA Tax Section articles</td>
            <td>Attorney bio lacked structured U.S. Tax Court admission and standalone Appeals page.</td>
          </tr>
          <tr>
            <td>&ldquo;Law firm for California FTB residency audit dispute&rdquo;</td>
            <td>Perplexity &middot; Los Angeles</td>
            <td class="num">1 / 3</td>
            <td>Outdated third-party directory profile</td>
            <td>Directory wrongly listed annual CPA return prep; flagged for correction before retest.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="evidence-footnote">
      Sample benchmark format only. In live reporting, prompt mentions, source citations, AI-attributed qualified inquiries, and retained clients are kept in separate columns so visibility diagnostics are never conflated with signed cases.
    </p>
  </div>`;
}

export function renderApprovedCaseProofSection(approvedCases) {
  if (!approvedCases || approvedCases.length === 0) return '';
  const item = approvedCases[0];

  return `
  <section class="band band-surface" aria-labelledby="case-proof-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Reviewed Case Study</div>
        <h2 id="case-proof-heading">${item.title}</h2>
        <p class="sample-caption">${item.period} &middot; ${item.source}</p>
        <p style="margin-top:14px;"><a class="text-link" href="/results/">Read full methodology and limitations &rarr;</a></p>
      </div>
      <div>
        <p>${item.outcome}</p>
        <p class="sample-caption" style="margin-top:14px;"><strong>What this data does not prove:</strong> ${item.limitations}</p>
      </div>
    </div>
  </section>`;
}
