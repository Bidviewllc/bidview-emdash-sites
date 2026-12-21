import { SITE } from '../config/site.mjs';
import {
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
  renderServiceBreadcrumb,
  renderShortInquiryForm,
} from '../components/layout.mjs';
import { renderAiVisibilitySampleTable } from '../components/exhibits.mjs';

export function renderAiVisibilityPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="ai-h1">
    <div class="wrap split-7-5">
      <div>
        ${renderServiceBreadcrumb('/ai-visibility/')}
        <div class="kicker">AI visibility, AEO &amp; ChatGPT visibility</div>
        <h1 id="ai-h1">AI visibility for tax attorneys.</h1>
        <p class="hero-lead">
          Measure how AI assistants describe your firm when business owners and advisors ask for tax controversy counsel, then improve the evidence they rely on.
        </p>
        <p class="prose-note">
          Whether people call it AI visibility, answer engine optimization (AEO), or ChatGPT visibility, prospective clients and referring professionals increasingly ask assistants to shortlist attorneys for specific IRS and state disputes. We benchmark fixed prompt sets, audit cited sources and credential accuracy, upgrade on-site and third-party evidence, and retest under comparable conditions.
        </p>
        <div class="action-group">
          <a class="btn-primary" href="#hero-inquiry">Talk to Bidview about your firm&rsquo;s AI visibility</a>
          <a class="text-link" href="/video-content/">How reviewed transcripts help &rarr;</a>
        </div>
      </div>

      ${renderShortInquiryForm({ idPrefix: 'hero', source: 'ai_visibility_hero' })}
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <aside class="editorial-excerpt" aria-label="Labeled sample prompts">
        <div class="excerpt-label">Sample buyer prompts we test (illustrative)</div>
        <ul class="editorial-list" style="margin-top:0;">
          <li>&ldquo;Who represents businesses in IRS payroll tax disputes in Illinois?&rdquo;</li>
          <li>&ldquo;Experienced tax controversy attorney for an IRS eggshell audit or civil fraud referral&rdquo;</li>
          <li>&ldquo;Law firm that handles California FTB residency audits and appeals&rdquo;</li>
        </ul>
      </aside>
    </div>
  </section>

  <!-- BENCHMARK METHODOLOGY & SAMPLE REPORT FIRST -->
  <section class="band band-surface" aria-labelledby="ai-method-heading">
    <div class="wrap split-5-7">
      <div>
        <div class="kicker">Benchmark protocol</div>
        <h2 id="ai-method-heading">Run fixed prompts more than once, and separate mentions from clients.</h2>
        <p class="prose-note">
          Assistant answers vary between runs, so a single screenshot proves little. We run a fixed prompt set multiple times per window and record the date, market, assistant surface, whether your firm was named, which URLs were cited, and any inaccurate claims about your services or bar credentials.
        </p>
        <p class="prose-note">
          We never conflate assistant visibility with revenue: mentions, citations, AI-attributed qualified inquiries (via <a href="/intake-tracking/">Intake Tracking</a>), and retained clients stay in separate columns.
        </p>
      </div>

      ${renderAiVisibilitySampleTable()}
    </div>
  </section>

  <!-- WHAT BIDVIEW IMPROVES -->
  <section class="band" aria-labelledby="ai-fixes-heading">
    <div class="wrap">
      <h2 id="ai-fixes-heading">What Bidview improves between benchmark and retest.</h2>
      <p class="prose-note" style="margin-bottom:32px;">
        No ethical agency can promise guaranteed AI citations. What we control is the clarity, specificity, and consistency of the public record assistants read.
      </p>

      <ul class="ruled-list">
        <li class="ruled-row">
          <h3 class="row-title">Attorney bios &amp; credential clarity</h3>
          <p class="row-body">
            Make state bar admissions, U.S. Tax Court admission, LL.M. in Taxation credentials, prior IRS or DOJ experience, and exact dispute scope unambiguous in both visible bio prose and truthful structured data.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Service pages + reviewed transcripts</h3>
          <p class="row-body">
            Publish partner-approved <a href="/video-content/">video transcripts</a> and specific Q&amp;A sections on dedicated <a href="/seo/">controversy pages</a> so assistants can attribute nuanced procedural explanations directly to named counsel. The <a href="/resources/seo-for-tax-attorneys/">SEO guide</a> and <a href="/resources/irs-notice-pages-for-tax-resolution-firms/">IRS notice page guide</a> show what those pages should contain. See all guides on <a href="/resources/">resources</a>.
          </p>
        </li>
        <li class="ruled-row">
          <h3 class="row-title">Third-party references &amp; error correction</h3>
          <p class="row-body">
            Audit the legal directories, bar profiles, and industry articles assistants actually cite in your market, correcting outdated service descriptions before retesting the same prompt set under comparable conditions.
          </p>
        </li>
      </ul>
    </div>
  </section>

  ${renderRelatedServices('/ai-visibility/')}

  ${renderClosingCta({
    heading: 'Talk to Bidview about your firm’s AI visibility.',
    body: 'Share your firm website and primary IRS or state dispute areas. Ahead of our 25-minute call, we check how major assistants currently describe your firm and show what we would address in Month 1.',
    primaryLabel: 'Talk to Bidview about your firm’s AI visibility',
  })}
  `;

  return renderLayout({
    pathname: '/ai-visibility/',
    title: 'AI Visibility for Tax Attorneys (AEO & ChatGPT) | Bidview',
    description:
      'See how ChatGPT, Google AI Mode, and Perplexity describe your tax firm on fixed IRS and state controversy prompts, then correct source errors.',
    bodyHtml,
  });
}
