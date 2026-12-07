import { SITE } from '../config/site.mjs';
import {
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
} from '../components/layout.mjs';
import { renderVideoStoryboard } from '../components/exhibits.mjs';

export function renderVideoContentPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="video-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/video-content/')}
        <div class="kicker">Flagship service</div>
        <h1 id="video-h1">Video marketing for tax attorneys.</h1>
        <p class="hero-lead">
          Roughly 45 minutes of guided partner conversation a month, turned into approved video and service-page authority.
        </p>
        <p class="prose-note">
          Partners at tax controversy firms rarely struggle to explain an audit or collection notice across a conference table. They stall when asked to write scripts or manage freelance editors. Bidview prepares the questions, directs the remote recording, edits the batch, and publishes only after your attorney signs off.
        </p>
        <div class="action-group">
          <a class="btn-primary" href="${SITE.contactPath}">Discuss video and marketing for your firm</a>
          <a class="text-link" href="/#offer">See the full monthly program &rarr;</a>
        </div>
      </div>

      <aside class="editorial-excerpt" aria-label="Partner time and approval rules">
        <div class="excerpt-label">Partner time &amp; publication approval gate</div>
        <p style="font-size:0.95rem;color:var(--ink);margin-bottom:12px;">
          <strong>Nothing goes live without written attorney approval.</strong> Your firm reviews one consolidated batch containing the flagship cut, short clips, captions, and companion page text.
        </p>
        <p class="excerpt-annotation">
          Real attorney voice and likeness only. We never synthesize voices or avatars, never disclose identifiable client matter facts, never invent endorsements, and frame every explanation as educational commentary rather than individual legal advice.
        </p>
      </aside>
    </div>
  </section>

  <!-- PARTNER TIME & DIVISION OF WORK FIRST -->
  <section class="band band-surface" aria-labelledby="partner-role-heading">
    <div class="wrap">
      <h2 id="partner-role-heading">What your attorney does versus what Bidview handles.</h2>
      <div class="passage-pair" style="margin-top:28px;">
        <div class="passage-col">
          <h3 style="font-size:1.3rem;margin-bottom:6px;">Your firm&rsquo;s commitment (~45 minutes + review)</h3>
          <ul class="editorial-list">
            <li><strong>Choose priority dispute types:</strong> Point us at the IRS or state tax matters your partners want more of each quarter.</li>
            <li><strong>Speak naturally in one guided session:</strong> Answer real prospect questions in your own words without memorizing a script.</li>
            <li><strong>Approve accuracy and disclaimers:</strong> Sign off on legal precision and state bar advertising compliance before anything publishes.</li>
          </ul>
        </div>

        <div class="passage-col">
          <h3 style="font-size:1.3rem;margin-bottom:6px;">Bidview&rsquo;s production &amp; placement work</h3>
          <ul class="editorial-list">
            <li><strong>Question research:</strong> Pull actual search queries, AI assistant prompts, and intake questions around your priority matters.</li>
            <li><strong>Editing, captions &amp; reviewed transcript:</strong> Cut the flagship YouTube video and short clips with accurate IRC and procedural captions.</li>
            <li><strong>Service-page integration:</strong> Embed lightweight non-autoplay video and structured Q&amp;A copy onto your commercial pages and track inquiries.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- ILLUSTRATIVE STORYBOARD SPECIMEN -->
  <section class="band" aria-labelledby="storyboard-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Example monthly batch</div>
        <h2 id="storyboard-heading">How one audit question becomes three working assets.</h2>
        <p class="prose-note">
          Every substantive claim on the companion page traces directly back to the recorded interview or an approved firm source. Video views are reported as reach diagnostics, while <a href="/intake-tracking/">Intake Tracking</a> measures whether visitors turn into held consultations.
        </p>
      </div>

      ${renderVideoStoryboard()}
    </div>
  </section>

  <!-- STEP-BY-STEP PRODUCTION SEQUENCE -->
  <section class="band band-surface" aria-labelledby="workflow-steps-heading">
    <div class="wrap">
      <h2 id="workflow-steps-heading">The monthly recording and publishing workflow.</h2>
      <ol class="ruled-list" style="margin-top:28px;">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Select real buyer and referral questions</h3>
          <p class="row-body">
            We map questions prospects ask before hiring counsel on payroll tax assessments, civil and eggshell audits, Collection Due Process hearings, Tax Court petitions, and state revenue audits.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">Record a guided remote interview</h3>
          <p class="row-body">
            A producer checks framing and audio, then interviews your attorney on what facts they request first and why the answers change strategy.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Edit, caption, and submit one consolidated review</h3>
          <p class="row-body">
            AI assists internally with raw transcription and rough cuts; human editors verify legal terminology and package the flagship video, clips, captions, and transcript for your attorney&rsquo;s sign-off.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">04</span>
          <h3 class="row-title">Publish to YouTube and priority service pages</h3>
          <p class="row-body">
            Approved videos go live with captions and accessible transcripts on your <a href="/seo/">SEO service pages</a>, supporting both human conversion and accurate <a href="/ai-visibility/">AI visibility</a> citations.
          </p>
        </li>
      </ol>
    </div>
  </section>

  ${renderRelatedServices('/video-content/')}

  ${renderClosingCta({
    heading: 'Discuss video and marketing for your firm.',
    body: 'Share the IRS or state tax disputes your partners want to grow. On a 25-minute call, we walk through the first three interview prompts we would record with your firm and how they connect to your service pages.',
    primaryLabel: 'Discuss video and marketing for your firm',
  })}
  `;

  return renderLayout({
    pathname: '/video-content/',
    title: 'Video Marketing for Tax Attorneys | Tax Attorney Marketing by Bidview',
    description:
      'Turn roughly 45 minutes of guided partner recording into attorney-approved YouTube videos, short clips, reviewed transcripts, and higher-converting tax law service pages.',
    bodyHtml,
  });
}
