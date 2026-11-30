import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
} from '../components/layout.mjs';

export function renderAboutPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="about-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'About the Bidview Team' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">Operator &amp; Accountability</div>
          <h1 id="about-h1">About the Bidview team.</h1>
          <p class="lead">
            An engineering-led marketing firm built for professionals whose own work starts with diagnosis and evidence.
          </p>
          <p class="subhead">
            Tax Attorney Marketing is operated by <a href="${escapeHtml(SITE.operatorUrl)}">Bidview Marketing</a>, founded in 2019 by former mechanical engineer <a href="${escapeHtml(SITE.founderUrl)}">Cameron LiButti</a>. Across more than 200 businesses and 170 managed locations, we built our reputation on measuring what is actually broken before prescribing work, and holding marketing accountable to real consultations.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
            <a class="btn btn-secondary" href="${escapeHtml(SITE.operatorUrl)}" rel="noopener">Visit BidviewMarketing.com</a>
          </div>
        </div>

        <aside class="sheet-card accent-top" aria-label="Verified operator credentials">
          <span class="mono-tag" style="margin-bottom:12px;">Operator Facts</span>
          <h3>Bidview Marketing</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li><strong>Founded:</strong> 2019 by Cameron LiButti (consulting since 2017; 13 years in marketing, 10 years in SEO)</li>
            <li><strong>Engineering roots:</strong> B.S. Mechanical Engineering (2008); ~5 years auditing and retrofitting complex commercial building systems in Chicago before entering search</li>
            <li><strong>Track record:</strong> 200+ businesses worked with across 170+ managed locations</li>
            <li><strong>Focus:</strong> Attorney-led video, search architecture, AI visibility, and consultation tracking for high-trust professional firms</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="origin-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Why Engineering Discipline Matters in Legal Marketing</div>
          <h2 id="origin-heading">Measure the load before prescribing equipment.</h2>
        </div>
        <div>
          <p>
            Before founding Bidview, Cameron spent roughly five years as an MEP consulting engineer in Chicago retrofitting heating and mechanical systems for 1920s and 1930s high-rises and universities. When a building owner asks for new boilers, an engineer does not hand over a brochure. The engineer audits the existing distribution system, measures the actual load, and identifies where heat is escaping before anyone buys hardware.
          </p>
        </div>
      </div>

      <div class="grid-2">
        <div class="sheet-card">
          <h3>Why Tax Attorneys Burn Through Traditional Agencies</h3>
          <p style="font-size:0.92rem;">
            Tax controversy partners examine transcripts, statute dates, and assessment records before taking a position with the IRS. Yet when those same partners hire a marketing vendor, they are routinely handed generic blog articles written by generalists, unverified ranking claims, and monthly reports counting wrong-number phone calls as &ldquo;leads.&rdquo;
          </p>
        </div>
        <div class="sheet-card">
          <h3>How Our Internal Tooling Supports Human Judgment</h3>
          <p style="font-size:0.92rem;">
            Bidview runs technical crawls, transcription prep, multi-run AI visibility checks, and intake reconciliation on internal software Cameron architected (the Bidview Harness). That tooling eliminates repetitive administrative lag so senior people spend their time on editorial direction, search strategy, and accuracy review rather than spreadsheet busywork.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="accountability-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Who Runs Your Account &amp; Reviews Claims</div>
        <h2 id="accountability-heading">Clear human ownership from recording prompt to published page.</h2>
        <p>
          Law firm partners should never wonder who is interviewing their attorneys, who checks technical search changes, or how legal accuracy is protected. Every engagement has explicit senior ownership and a hard client approval gate.
        </p>
      </div>

      <div class="grid-2">
        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:6px;">STRATEGY &amp; MEASUREMENT ARCHITECTURE</div>
          <h3>Founder &amp; Search Engineering Leadership</h3>
          <p style="font-size:0.9rem;">
            Cameron LiButti leads initial fit conversations and program scope alongside senior search and engineering leadership responsible for site architecture, technical SEO, AI visibility benchmarking, and intake tracking accuracy.
          </p>
        </article>

        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:6px;">VOICE &amp; VIDEO DIRECTION</div>
          <h3>Editorial &amp; Video Production Lead</h3>
          <p style="font-size:0.9rem;">
            Our senior editorial and brand production lead prepares your monthly question prompts, directs the ~45-minute remote recording session so your attorneys sound calm and authoritative, and oversees editing, captions, and transcript fidelity.
          </p>
        </article>

        <article class="sheet-card">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:6px;">ACCOUNT LEADERSHIP &amp; CLAIM QA</div>
          <h3>Senior Account Management &amp; Editorial Review</h3>
          <p style="font-size:0.9rem;">
            A dedicated senior account manager owns communication, coordinates monthly consultation scorecard reviews, and verifies with our SEO quality lead that every draft excerpt traces directly to your recorded interview without unsubstantiated claims.
          </p>
        </article>

        <article class="sheet-card accent-top">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:6px;">FINAL PUBLICATION GATE</div>
          <h3>Mandatory Partner Approval</h3>
          <p style="font-size:0.9rem;">
            No video, clip, transcript, or practice-page update ever publishes without your designated attorney&rsquo;s explicit review and approval. Your firm retains final authority over every legal statement and bar disclaimer carrying its name.
          </p>
        </article>
      </div>
    </div>
  </section>

  ${renderClosingCta({
    eyebrow: 'Direct Partner Conversation',
    heading: 'Talk directly with Bidview about your firm’s priority matters.',
    body: 'Share your firm website and the controversy practice areas you want to grow. We will review your current search and video footprint ahead of a focused working conversation.',
  })}
  `;

  return renderLayout({
    pathname: '/about/',
    title: 'About the Bidview Team | Tax Attorney Marketing by Bidview',
    description:
      'Learn how Cameron LiButti and the senior team at Bidview Marketing combine engineering-grade measurement, attorney-led video production, and human editorial review for U.S. tax law firms.',
    bodyHtml,
  });
}
