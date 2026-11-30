import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
} from '../components/layout.mjs';

export function renderAboutPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="about-h1">
    <div class="wrap split-7-5">
      <div>
        <div class="kicker">Operator &amp; team accountability</div>
        <h1 id="about-h1">About the Bidview team.</h1>
        <p class="hero-lead">
          An engineering-led marketing firm built for professionals whose own work starts with diagnosis and evidence.
        </p>
        <p class="prose-note">
          Tax Attorney Marketing is operated by <a href="${escapeHtml(SITE.operatorUrl)}">Bidview Marketing</a>, founded in 2019 by former mechanical engineer <a href="${escapeHtml(SITE.founderUrl)}">Cameron LiButti</a>. Across more than 200 businesses and 170 managed locations, Bidview built its practice on measuring what is actually broken before prescribing work, and holding marketing accountable to real consultations.
        </p>
        <div class="action-group">
          <a class="btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="${escapeHtml(SITE.operatorUrl)}" rel="noopener">Visit BidviewMarketing.com &rarr;</a>
        </div>
      </div>

      <figure class="founder-figure">
        <img
          src="/images/cameron-libutti-portrait.webp"
          alt="Cameron LiButti, Founder and CEO of Bidview Marketing"
          width="760"
          height="950"
          loading="eager"
          decoding="async"
        />
        <figcaption>
          <strong>Cameron LiButti</strong>, Founder &amp; CEO of Bidview Marketing. B.S. Mechanical Engineering (2008); ~5 years as an MEP consulting engineer in Chicago before 13 years in search and marketing.
        </figcaption>
      </figure>
    </div>
  </section>

  <!-- ENGINEERING BACKGROUND & INTERNAL TOOLING -->
  <section class="band band-surface" aria-labelledby="origin-heading">
    <div class="wrap split-6-6">
      <div>
        <h2 id="origin-heading" style="font-size:clamp(1.65rem,2.6vw,2.25rem);">Measure the load before sizing equipment.</h2>
        <p class="prose-note">
          Before entering marketing, Cameron spent roughly five years in Chicago retrofitting boiler and mechanical systems for 1920s and 1930s high-rises and universities. When a building owner asks for new boilers, an engineer audits the distribution system and measures the actual load before anyone buys hardware.
        </p>
        <p class="prose-note">
          Tax controversy attorneys work the same way: you pull IRS transcripts, verify assessment dates, and read the notice before advising a client. We apply that same discipline to practice pages, attorney video, and consultation tracking.
        </p>
      </div>

      <div>
        <h2 style="font-size:clamp(1.65rem,2.6vw,2.25rem);">How the Bidview Harness supports human review.</h2>
        <p class="prose-note">
          Behind the scenes, Bidview runs technical crawls, transcription prep, multi-run AI visibility checks, and intake deduplication on internal software Cameron built (the Bidview Harness). Software handles repetitive data collection and draft assembly so our senior people spend their hours on interview direction, search strategy, and accuracy review, never inventing attorney experience.
        </p>
      </div>
    </div>
  </section>

  <!-- NAMED SENIOR ACCOUNTABILITY -->
  <section class="band" aria-labelledby="people-heading">
    <div class="wrap">
      <h2 id="people-heading">Who runs your account and reviews output.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Your firm works directly with senior operators, with clear human ownership at every step and a hard client approval gate before anything publishes.
      </p>

      <ul class="ruled-list">
        <li class="ruled-row">
          <h3 class="row-title">Cameron LiButti &middot; Founder &amp; Lead Strategist</h3>
          <p class="row-body">
            Leads initial fit conversations, priority matter selection, and overall program and measurement architecture.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Liz &middot; Senior PM &amp; Voice / Video Direction</h3>
          <p class="row-body">
            Architects your monthly interview prompts, directs partner recording sessions so your attorneys sound natural and authoritative, and oversees video, brand, and page presentation.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Erika Haler &middot; Senior Account Manager</h3>
          <p class="row-body">
            Owns ongoing client communication, joins discovery and onboarding, reviews monthly consultation scorecards with your firm, and gives final account sign-off before batches come to you for review.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Vince &amp; Fe &middot; Senior Search &amp; SEO Quality Leads</h3>
          <p class="row-body">
            Lead technical search architecture, practice-page implementation, AI visibility benchmarking, and claim-to-source QA (supported by Arianne on keyword and competitor brief research).
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Your Designated Partner &middot; Final Publication Gate</h3>
          <p class="row-body">
            No video cut, clip, transcript, or practice-page update ever goes live without written approval from your firm.
          </p>
        </li>
      </ul>
    </div>
  </section>

  ${renderClosingCta({
    heading: 'Talk directly with Bidview about your firm.',
    body: 'Share your firm website and the IRS or state disputes you want more of. We review your current search and video footprint ahead of a focused 25-minute working call.',
  })}
  `;

  return renderLayout({
    pathname: '/about/',
    title: 'About the Bidview Team | Tax Attorney Marketing by Bidview',
    description:
      'Meet Cameron LiButti and the senior team at Bidview Marketing behind Tax Attorney Marketing: engineering-led measurement, guided attorney video, and accountable human review.',
    bodyHtml,
  });
}
