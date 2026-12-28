import { SITE, buildCanonicalUrl } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';

export const SEO_PATH = '/seo/';

// FAQ copy lives in one place so the visible answers and the FAQPage schema always match.
// Each answer stays under 50 words.
export const SEO_FAQS = [
  {
    q: 'Why not put every tax problem on one page?',
    a: 'A single tax-resolution page has to answer every search at once and explains none of them well. Separate federal IRS matters from state revenue disputes, and give a notice its own page when the searcher’s question changes.',
  },
  {
    q: 'Does a tax controversy firm need local SEO?',
    a: 'Federal IRS practice can cross state lines. State revenue work and map visibility depend on state admission and a real staffed office. Bidview does not build fake suites or doorway city pages.',
  },
  {
    q: 'Can SEO guarantee a ranking?',
    a: 'No. Google says no one can guarantee a #1 ranking, and advertising with Google does not change organic results. Rankings and impressions stay diagnostics. Held consultations are the count.',
  },
  {
    q: 'How should a firm measure SEO?',
    a: 'Log each inquiry’s source, matter type, and outcome. Keep an inquiry with no reliable source in Unknown. Judge the pages by qualified controversy inquiries that become held consultations, not by traffic to a generic IRS article.',
  },
  {
    q: 'Where do IRS notice pages fit in SEO?',
    a: 'A CP2000 mismatch and a CP504 intent to levy are different questions. When the firm takes that work, each notice can be its own service page. The IRS notice page guide covers which notices get a page and what each page should say.',
  },
];

function renderFaqItems() {
  return SEO_FAQS.map(
    (item, i) => `
        <div class="faq-item">
          <h3 class="faq-question" id="seo-faq-${i + 1}">${escapeHtml(item.q)}</h3>
          <p class="faq-answer">${escapeHtml(item.a)}</p>
        </div>`
  ).join('');
}

function buildSeoGraphNodes() {
  const pageUrl = buildCanonicalUrl(SEO_PATH);
  return [
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      isPartOf: { '@id': `${pageUrl}#webpage` },
      mainEntity: SEO_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

export function renderSeoPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="seo-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/seo/')}
        <div class="kicker">Traditional &amp; local search</div>
        <h1 id="seo-h1">SEO for tax attorneys.</h1>
        <p class="hero-lead">
          Build commercial service pages around the federal IRS and state tax disputes your firm actually wants to represent.
        </p>
        <p class="prose-note">
          Tax controversy search does not work like neighborhood personal injury SEO. Federal IRS practice crosses state lines under Circular 230 and U.S. Tax Court admission, while state revenue disputes and local map visibility depend on state licensure and verified physical offices.
        </p>
        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">${escapeHtml(SITE.primaryCtaLabel)}</a>
          <a class="text-link" href="/video-content/">See how partner video supports SEO &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'seo_hero' })}

    </div>
  </section>

  <!-- Search measurement discipline (moved below the hero so the inquiry form sits above the fold) -->
  <section class="band band-surface">
    <div class="wrap">
      <aside class="editorial-excerpt" aria-label="Search measurement discipline">
        <div class="excerpt-label">How we measure search work</div>
        <p style="font-size:0.95rem;color:var(--ink);margin-bottom:12px;">
          <strong>Rankings and impressions are diagnostics. Qualified controversy inquiries are the metric.</strong>
        </p>
        <p class="excerpt-annotation">
          A generic article on IRS refund delays can bring thousands of visits and zero legal clients. We track commercial visibility on priority dispute pages and reconcile organic inquiries through <a href="/intake-tracking/">Intake Tracking</a>.
        </p>
      </aside>
    </div>
  </section>

  <!-- THREE-LAYER ARCHITECTURE -->
  <section class="band band-surface" aria-labelledby="seo-layers-heading">
    <div class="wrap">
      <h2 id="seo-layers-heading">Three-layer search architecture for tax law firms.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        Lumping every tax problem onto one &ldquo;Tax Resolution&rdquo; page fails to rank for specific dispute searches and pulls low-balance callers. We separate your site into distinct commercial layers. A notice such as a CP2000 or a CP504 is one of those layers when the firm takes that work. The <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">guide to IRS notice pages</a> covers which notices get a page. <a href="/resources/how-to-get-tax-resolution-clients/">How to get tax resolution clients</a> compares those pages with bought leads and CPA referrals. The <a href="/resources/">resources hub</a> lists every guide.
      </p>

      <ol class="ruled-list">
        <li class="ruled-row-numbered">
          <span class="row-num">01</span>
          <h3 class="row-title">Matter-specific federal IRS pages</h3>
          <p class="row-body">
            Dedicated pages for Trust Fund Recovery Penalty defense (&sect; 6672), business and high-net-worth civil examinations, Collection Due Process hearings, U.S. Tax Court petitions, and eggshell or criminal tax referrals.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">02</span>
          <h3 class="row-title">State Department of Revenue dispute pages</h3>
          <p class="row-body">
            Separate pages for the state tax agencies where your attorneys hold bar admission and handle audits, such as state residency exams, sales and use tax assessments, and responsible-officer penalties.
          </p>
        </li>
        <li class="ruled-row-numbered">
          <span class="row-num">03</span>
          <h3 class="row-title">Verified attorney credentials &amp; eligible local visibility</h3>
          <p class="row-body">
            Explicit bar admissions, U.S. Tax Court bar status, LL.M. degrees, and prior government service tied to page authorship, paired with clean Google Business Profile management only where your firm staffs a real physical office (never fake suites or doorway city pages).
          </p>
        </li>
      </ol>
    </div>
  </section>

  <!-- VIDEO PLACEMENT & AI BRIDGE -->
  <section class="band" aria-labelledby="seo-video-heading">
    <div class="wrap split-6-6">
      <div>
        <h2 id="seo-video-heading" style="font-size:clamp(1.65rem,2.6vw,2.25rem);">Where reviewed video and transcripts fit on service pages.</h2>
        <p class="prose-note">
          Ranking a commercial tax page gets the click; showing how your partner evaluates the dispute earns the consultation. Embedding approved <a href="/video-content/">Video Content</a> and structured Q&amp;A transcripts directly on priority service pages replaces generic freelance copy with your firm&rsquo;s actual issue-spotting reasoning.
        </p>
      </div>

      <div>
        <h2 style="font-size:clamp(1.65rem,2.6vw,2.25rem);">Traditional search versus AI visibility.</h2>
        <p class="prose-note">
          This page covers organic Google rankings and eligible local pack visibility. Clean page structure, verified attorney bios, and reviewed transcripts also give AI assistants attributable facts when prospective clients ask conversational hiring prompts. See our standalone <a href="/ai-visibility/">AI Visibility for Tax Attorneys</a> page for how we test and track assistant recommendations.
        </p>
      </div>
    </div>
  </section>

  <!-- Practical guide (resources) -->
  <section class="band band-surface" aria-labelledby="seo-guide-heading">
    <div class="wrap split-7-5">
      <div>
        <div class="kicker">Practical guide</div>
        <h2 id="seo-guide-heading">Doing the SEO work yourself? Start with the guide.</h2>
        <p class="prose-note">
          Our <a href="/resources/seo-for-tax-attorneys/">practical guide to SEO for tax attorneys</a> walks through the steps in order: choosing the matters to pursue, mapping one service page to each, showing verifiable credentials, deciding between local and national visibility, reviewing claims, and measuring qualified consultations. It includes a checklist and a page-type comparison you can use on your own site. If the firm is shopping for or redesigning the site itself, use <a href="/resources/tax-attorney-website-design/">tax attorney website design</a>. The other guides live on the <a href="/resources/">resources</a> page.
        </p>
      </div>
      <div>
        <div class="action-group" style="margin-top:6px;">
          <a class="text-link" href="/resources/seo-for-tax-attorneys/">Read the practical SEO guide &rarr;</a>
        </div>
      </div>
    </div>
  </section>

  <section class="band" id="seo-faq" aria-labelledby="seo-faq-heading">
    <div class="wrap split-5-7">
      <div>
        <h2 id="seo-faq-heading">Questions firms ask about SEO.</h2>
        <p class="prose-note">
          Short answers. The sections above have the page structure. Rankings stay a diagnostic. Held consultations are the count.
        </p>
      </div>
      <div class="faq-list">${renderFaqItems()}
      </div>
    </div>
  </section>

  ${renderRelatedServices('/seo/')}

  ${renderClosingCta({
    heading: 'See which service pages your firm should upgrade first.',
    body: 'Send over your firm website and priority IRS or state tax matters. On a 25-minute working call, we walk through gaps in your current page structure and show how Month 1 video and SEO fit together.',
  })}
  `;

  return renderLayout({
    pathname: SEO_PATH,
    title: 'SEO for Tax Attorneys & Tax Law Firms | Bidview',
    description:
      'Service pages, verified attorney credentials, eligible local office visibility, and consultation-level SEO measurement for U.S. tax law firms.',
    bodyHtml,
    graphNodes: buildSeoGraphNodes(),
  });
}
