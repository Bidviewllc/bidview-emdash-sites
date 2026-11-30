import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
} from '../components/layout.mjs';
import { renderMatterScreeningMatrix } from '../components/exhibits.mjs';

export function renderSeoPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="seo-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'SEO for Tax Attorneys' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">Traditional &amp; Local Search &middot; 02</div>
          <h1 id="seo-h1">SEO for tax attorneys.</h1>
          <p class="lead">
            Build practice pages structured around the IRS and state tax disputes your firm actually wants to take.
          </p>
          <p class="subhead">
            Tax law search differs from neighborhood personal injury SEO. Federal IRS representation reaches across state lines under Circular 230 and U.S. Tax Court admission, while state revenue disputes and local office searches depend on state licensure and verified physical offices. Bidview structures both cleanly and tracks what turns into qualified inquiries.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
            <a class="btn btn-secondary" href="/video-content/">See how video strengthens pages</a>
          </div>
        </div>

        <aside class="sheet-card slate-top" aria-label="Search architecture principles">
          <span class="mono-tag" style="margin-bottom:12px;">Search Engineering Standards</span>
          <h3>What We Build (And Refuse to Build)</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li><strong>Dedicated dispute pages:</strong> Distinct pages for payroll tax (&sect; 6672), civil/eggshell audits, IRS Appeals, Tax Court, and state DOR disputes.</li>
            <li><strong>Verified attorney credentials:</strong> Bar admissions, U.S. Tax Court bar status, LL.M. credentials, and prior government experience clearly tied to authorship.</li>
            <li><strong>Eligible local visibility only:</strong> Real office Google Business Profile optimization where your firm staffs a legitimate office. Zero fake suites or doorway city pages.</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="seo-architecture-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Service-Page Architecture</div>
        <h2 id="seo-architecture-heading">Separating federal IRS controversy authority from state and local tax intent.</h2>
        <p>
          Most law firm websites lump every tax problem onto a single &ldquo;Tax Resolution&rdquo; page, then publish dozens of thin blog posts defining IRS form numbers. That structure fails to rank for competitive commercial searches and attracts DIY callers. We rebuild site architecture around three layers.
        </p>
      </div>

      <div class="grid-3">
        <article class="sheet-card accent-top">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">LAYER 01 &middot; FEDERAL DISPUTES</div>
          <h3>Matter-Specific IRS Pages</h3>
          <p style="font-size:0.9rem;">
            Dedicated commercial pages for Trust Fund Recovery Penalty defense, corporate and partnership examinations, Collection Due Process hearings, Offers in Compromise where legally viable, and criminal/eggshell tax representation.
          </p>
        </article>

        <article class="sheet-card accent-top">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">LAYER 02 &middot; STATE CONTROVERSY</div>
          <h3>State Revenue Agency Pages</h3>
          <p style="font-size:0.9rem;">
            Focused pages for the exact state tax agencies where your attorneys hold licensure and handle audits, such as state residency investigations, sales and use tax assessments, and responsible-officer penalties.
          </p>
        </article>

        <article class="sheet-card accent-top">
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--vermilion);margin-bottom:8px;">LAYER 03 &middot; ELIGIBLE LOCAL PACK</div>
          <h3>Verified Office &amp; Attorney Entities</h3>
          <p style="font-size:0.9rem;">
            Clean Google Business Profile management, truthful JSON-LD attorney schema, and bar/directory consistency for firms with eligible physical offices, without fabricated virtual-office listings.
          </p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="video-seo-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Video + Practice Page Integration</div>
          <h2 id="video-seo-heading">Where reviewed partner videos and transcripts strengthen organic pages.</h2>
        </div>
        <div>
          <p>
            Ranking a tax attorney page is half the job; convincing a skeptical business owner or CFO to submit their information is the other half. Embedding approved <a href="/video-content/">Video Content</a> directly on commercial practice pages solves both problems at once.
          </p>
        </div>
      </div>

      <div class="grid-2">
        <div class="sheet-card">
          <h3>Substantive Firsthand Proof on the Page</h3>
          <p style="font-size:0.92rem;">
            Instead of generic copy written by a generalist freelancer, each priority practice page features a lightweight, non-autoplay video of your attorney walking through how the firm evaluates that specific dispute, paired with structured Q&amp;A sections derived from the partner-approved transcript.
          </p>
        </div>
        <div class="sheet-card">
          <h3>How Traditional Search Connects to AI Visibility</h3>
          <p style="font-size:0.92rem;">
            Clean HTML structure, explicit attorney credential markup, and reviewed Q&amp;A transcripts also help AI assistants cite your firm accurately when prospects ask conversational questions. We cover assistant prompt testing and citation tracking in detail on our standalone <a href="/ai-visibility/">AI Visibility for Tax Attorneys</a> page.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="seo-measurement-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Search Quality &amp; Measurement</div>
        <h2 id="seo-measurement-heading">Impressions and rankings are diagnostics. Qualified inquiries are the metric.</h2>
        <p>
          A blog post about IRS refund delays can generate 10,000 Search Console clicks and zero viable legal clients. We track non-branded commercial visibility on priority practice pages and connect organic landing sessions to <a href="/intake-tracking/">Intake Tracking</a> so your firm sees which pages produce qualified controversy consultations.
        </p>
      </div>

      ${renderMatterScreeningMatrix()}
    </div>
  </section>

  ${renderRelatedServices('/seo/')}

  ${renderClosingCta({
    eyebrow: 'Search Architecture + Partner Video',
    heading: 'See which practice pages your firm should build or upgrade first.',
    body: 'Share your firm website and priority IRS or state tax matters. On our fit call, we review gaps in your current practice-page structure and show how Month 1 video and search work fit together.',
  })}
  `;

  return renderLayout({
    pathname: '/seo/',
    title: 'SEO for Tax Attorneys & Tax Law Firms | Bidview',
    description:
      'Practice-page architecture, verified attorney credentials, local office visibility, and consultation-level SEO measurement for independent U.S. tax law firms.',
    bodyHtml,
  });
}
