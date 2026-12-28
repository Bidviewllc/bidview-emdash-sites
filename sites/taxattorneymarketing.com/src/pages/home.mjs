import { SITE } from '../config/site.mjs';
import { getApprovedCaseStudies } from '../config/proof-staging.mjs';
import { escapeHtml, renderClosingCta, renderLayout, renderShortInquiryForm } from '../components/layout.mjs';
import {
  renderApprovedCaseProofSection,
  renderHeroExcerpt,
  renderScorecardTable,
} from '../components/exhibits.mjs';

export function renderHomePage() {
  const bodyHtml = `
  <!-- 1. HERO -->
  <section class="hero-band" aria-labelledby="home-h1">
    <div class="wrap split-7-5">
      <div>
        <h1 id="home-h1">Marketing for tax attorneys.</h1>
        <p class="hero-lead">
          Turn your attorneys&rsquo; expertise into video people can find, and track which inquiries become consultations.
        </p>
        <p class="prose-note">
          Built for independent U.S. tax controversy and tax law firms handling IRS and state disputes. One guided partner conversation a month powers YouTube, your priority service pages, and consultation-level reporting.
        </p>

        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="/video-content/">How attorney-led video works &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'home_hero' })}
    </div>
  </section>

  <!-- 1b. ILLUSTRATIVE EXCERPT (moved below the hero so the inquiry form sits above the fold) -->
  <section class="band band-surface hero-excerpt-band" aria-label="Illustrative example of attorney judgment">
    <div class="wrap">
      ${renderHeroExcerpt(SITE.founderVideo)}
    </div>
  </section>

  <!-- 2. WHY IT MATTERS IN 2027 (OPEN TYPOGRAPHIC STATEMENT + TWO PLAIN PASSAGES) -->
  <section class="band band-surface" aria-labelledby="why-2027-heading">
    <div class="wrap">
      <div class="kicker">Why tax-firm marketing is shifting in 2027</div>
      <h2 id="why-2027-heading" class="statement-xl">
        AI can explain what an IRS notice is. It can&rsquo;t show a prospective client how you think when one lands on their desk.
      </h2>
      <p class="prose-note">
        Any tool can draft a generic summary of an IRS levy notice in seconds, and search results now answer basic definitions without sending a click. What a business owner, CFO, or referring CPA actually looks for is your attorneys&rsquo; firsthand judgment: the facts you ask for first, the procedural trade-offs you weigh, and when a popular tactic makes a client&rsquo;s position worse.
      </p>

      <div class="passage-pair" aria-label="Comparison between generic tax copy and attorney judgment">
        <div class="passage-col is-muted">
          <p class="passage-heading">Generic IRS notice definition (illustrative)</p>
          <p class="passage-text">
            &ldquo;An IRS LT11 or Letter 1058 means the IRS intends to levy property if the tax balance remains unpaid. Taxpayers may qualify for an installment agreement, Offer in Compromise, or Currently Not Collectible status.&rdquo;
          </p>
          <p class="passage-takeaway">
            Reads like five hundred other websites and pulls callers looking for free instructions or low-dollar debt call centers.
          </p>
        </div>

        <div class="passage-col">
          <p class="passage-heading is-featured">Firsthand attorney judgment (illustrative scenario, not legal advice)</p>
          <p class="passage-text">
            &ldquo;When a business owner brings us a Final Notice of Intent to Levy on payroll taxes, we check the exact 30-day Collection Due Process deadline first, weigh whether an Offer in Compromise would needlessly extend the collection statute, and ask whether a Revenue Officer has already requested Form 4180 interviews.&rdquo;
          </p>
          <p class="passage-takeaway">
            Shows sophisticated prospects and referring CPAs how your firm evaluates real disputes without sharing client facts.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. WHAT BIDVIEW DOES: FLAGSHIP PROGRAM (#offer) -->
  <section id="offer" class="band" aria-labelledby="offer-heading">
    <div class="wrap">
      <div class="split-5-7" style="margin-bottom:40px;">
        <div>
          <div class="kicker">Flagship engagement</div>
          <h2 id="offer-heading">The Attorney-Led Growth Program</h2>
        </div>
        <div>
          <p class="hero-lead" style="font-size:clamp(1.22rem,1.75vw,1.46rem);max-width:44ch;">
            You answer the questions clients already ask. We turn your answers into video and search content that helps the right prospects find your firm, then show you which inquiries turn into consultations.
          </p>
          <p class="prose-note">
            Bidview uses AI behind the scenes for transcription, draft edit assembly, and measurement diagnostics, never to invent legal experience or synthesize an attorney&rsquo;s voice. We target roughly 45 minutes of guided partner recording per monthly cycle plus one consolidated approval. Exact production cadence, revision limits, account/content ownership, and fee are confirmed in writing before signature (first delivery window begins once access and recording are ready, with approval holds tracked separately).
          </p>
        </div>
      </div>

      <ol class="ruled-list">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Record one focused partner conversation</h3>
          <p class="row-body">
            Pick the IRS and state dispute matters your firm wants more of. Bidview researches the questions prospects and referring accountants ask, writes the prompts, and guides a ~45-minute remote interview in your attorney&rsquo;s own words.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Turn approved excerpts into search and referral assets</h3>
          <p class="row-body">
            After written partner sign-off, one conversation becomes a captioned YouTube video, short-form clips, and a reviewed transcript and Q&amp;A placement on the matching commercial service page.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Connect distribution to consultation measurement</h3>
          <p class="row-body">
            In Month 1 you inspect a consultation baseline, your first approved content batch, the distribution plan, and a monthly ledger separating raw inquiries from qualified disputes, booked calls, and held consultations.
          </p>
        </li>
      </ol>

      <div class="sequence-strip" aria-label="Example monthly sequence">
        <div class="sequence-step">
          <div class="sequence-step-label">Step 1 &middot; Partner input</div>
          <p class="sequence-step-title">Interview clip recorded</p>
          <p class="sequence-step-desc">Real attorney explains what facts change the next step on an IRS or state notice.</p>
        </div>
        <div class="sequence-step">
          <div class="sequence-step-label">Step 2 &middot; Owned distribution</div>
          <p class="sequence-step-title">Service-page &amp; YouTube placement</p>
          <p class="sequence-step-desc">Approved video, captions, and structured transcript strengthen the target dispute page.</p>
        </div>
        <div class="sequence-step">
          <div class="sequence-step-label">Step 3 &middot; Outcome visibility</div>
          <p class="sequence-step-title">Held consultation tracking</p>
          <p class="sequence-step-desc">Phone and form inquiries reconcile against firm-defined matter criteria.</p>
        </div>
      </div>

      <div class="action-group">
        <a class="btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
        <span class="sample-caption">Google Ads management is included only when specified in your proposal, with media spend itemized separately.</span>
      </div>
    </div>
  </section>

  <!-- 4. SUPPORTING CHANNELS (CLEAN RULED LIST, OUTCOME FIRST) -->
  <section class="band band-surface" aria-labelledby="channels-heading">
    <div class="wrap">
      <div class="split-5-7" style="margin-bottom:32px;">
        <div>
          <div class="kicker">How prospects find and verify your firm</div>
          <h2 id="channels-heading">Supporting capabilities inside one program.</h2>
        </div>
        <div>
          <p class="prose-note">
            Rather than selling disconnected retainers, every channel below distributes or measures the same attorney-approved expertise.
          </p>
        </div>
      </div>

      <ul class="ruled-list">
        <li class="ruled-row">
          <h3 class="row-title"><a href="/video-content/">Put real partner judgment on <span style="white-space:nowrap;">camera&nbsp;&rarr;</span></a></h3>
          <p class="row-body">
            <strong>Video Content:</strong> Guided remote interviews edited into YouTube videos, short clips, captions, and reviewed service-page transcripts, always gated by partner sign-off.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/seo/">Rank commercial IRS and state dispute <span style="white-space:nowrap;">pages&nbsp;&rarr;</span></a></h3>
          <p class="row-body">
            <strong>SEO for Tax Attorneys:</strong> Separate federal IRS representation pages from state Department of Revenue audit pages, backed by verified bar credentials and eligible office visibility. The <a href="/resources/seo-for-tax-attorneys/">practical SEO guide</a> is the in-house version of that page map.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/ai-visibility/">Verify how AI assistants describe your <span style="white-space:nowrap;">firm&nbsp;&rarr;</span></a></h3>
          <p class="row-body">
            <strong>AI Visibility:</strong> Run fixed controversy prompts across ChatGPT, Google AI Mode, and Perplexity, audit cited sources and credential errors, improve on-site and third-party evidence, and retest.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/google-ads/">Capture urgent dispute searches without debt-mill <span style="white-space:nowrap;">waste&nbsp;&rarr;</span></a></h3>
          <p class="row-body">
            <strong>Google Ads:</strong> Optional scoped paid search matching ads and video-backed landing pages to high-stakes controversies while screening out DIY and low-dollar relief queries.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/intake-tracking/">See which inquiries become held <span style="white-space:nowrap;">consultations&nbsp;&rarr;</span></a></h3>
          <p class="row-body">
            <strong>Intake Tracking:</strong> Deduplicate web and phone leads from inquiry to qualified matter, booked consultation, and held consultation, keeping uncertain sources honestly labeled Unknown.
          </p>
        </li>
      </ul>
    </div>
  </section>

  <!-- 5. MEASUREMENT & PROOF -->
  <section class="band" aria-labelledby="measurement-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Measurement &amp; attribution</div>
        <h2 id="measurement-heading">Held qualified consultations come first.</h2>
        <p class="prose-note">
          Search impressions and video views are useful diagnostics, not business outcomes. Each month we reconcile incoming forms and tracked calls against your firm&rsquo;s qualification criteria so you can separate $50,000 payroll or audit disputes from $2,500 personal tax callers.
        </p>
        <p class="prose-note">
          When a referred business owner types your URL directly after speaking with their CPA, we leave that source labeled <strong>Unknown</strong> rather than claiming agency search credit for your referral network.
        </p>
        <p style="margin-top:18px;">
          <a class="text-link" href="/intake-tracking/">See the full consultation tracking method &rarr;</a>
        </p>
      </div>

      ${renderScorecardTable({ compact: true })}
    </div>
  </section>

  <!-- OPTIONAL GATED CASE PROOF -->
  ${SITE.features.resultsApproved ? renderApprovedCaseProofSection(getApprovedCaseStudies()) : ''}

  <!-- 5b. RESOURCES -->
  <section class="band band-surface" aria-labelledby="guides-heading">
    <div class="wrap">
      <div class="kicker">Resources</div>
      <h2 id="guides-heading">Guides you can use with or without Bidview.</h2>
      <p class="prose-note" style="margin-bottom:24px;">
        The <a href="/resources/">resources hub</a> lists every guide. Start there if you are redesigning a firm website, comparing bought leads, or planning notice pages.
      </p>
      <ul class="ruled-list">
        <li class="ruled-row">
          <h3 class="row-title"><a href="/resources/tax-attorney-website-design/">Tax attorney website design&nbsp;&rarr;</a></h3>
          <p class="row-body">
            What a tax attorney website should include, how a template, a general agency build, and a tax-specific build compare, and how to keep current URLs through a redesign.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/resources/tax-resolution-leads-vs-google-ads-and-seo/">Tax resolution leads versus Google Ads and SEO&nbsp;&rarr;</a></h3>
          <p class="row-body">
            Compare shared tax resolution leads, exclusive bought leads, tax lien mailing lists, and owned Google Ads plus SEO. Lead prices are one seller&rsquo;s posted card, dated and cited.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice pages for tax resolution firms&nbsp;&rarr;</a></h3>
          <p class="row-body">
            Which notices get a page, what a CP504 page should say versus a CP2000 page, and how the call to action and callback rule change. IRS descriptions are linked. Advertising limits cite 31 CFR 10.30.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients&nbsp;&rarr;</a></h3>
          <p class="row-body">
            Steps, a CPA referral checklist, and a comparison of bought leads, CPA referrals, SEO, and Google Ads. Vendor prices are cited and dated. Bidview is not a lead seller.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title"><a href="/resources/seo-for-tax-attorneys/">SEO for tax attorneys: a practical guide&nbsp;&rarr;</a></h3>
          <p class="row-body">
            Eight steps for controversy firms: priority matters, one page per matter, verifiable credentials, and measurement by held consultations.
          </p>
        </li>
      </ul>
    </div>
  </section>

  <!-- 6. FIT & CLOSE -->
  <section class="band" aria-labelledby="fit-heading">
    <div class="wrap">
      <h2 id="fit-heading">Who this fits, and when to pass.</h2>
      <div class="passage-pair" style="margin-top:24px;">
        <div class="passage-col">
          <h3 style="font-size:1.25rem;margin-bottom:4px;">Built for independent controversy firms</h3>
          <p class="prose-note">
            Solo to multi-partner U.S. tax law firms representing businesses or individuals in IRS payroll tax (&sect; 6672), civil and eggshell audits, Appeals, U.S. Tax Court, or state tax disputes, where an attorney can invest ~45 minutes a month on camera and review drafts promptly.
          </p>
        </div>
        <div class="passage-col">
          <h3 style="font-size:1.25rem;margin-bottom:4px;">Wrong fit</h3>
          <p class="prose-note">
            High-volume personal tax relief call centers buying shared leads, firms looking for hands-off AI-generated articles or synthetic video avatars without attorney involvement, or firms seeking guaranteed rankings or case volume.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. CLOSING ACTION -->
  ${renderClosingCta()}
  `;

  return renderLayout({
    pathname: '/',
    title: 'Tax Attorney Marketing & Tax Law Firm Marketing | Bidview',
    description:
      'Bidview turns tax attorney expertise into video people can find, ties it to SEO and AI visibility, and tracks which inquiries become consultations.',
    bodyHtml,
  });
}
