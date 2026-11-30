import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
} from '../components/layout.mjs';
import { renderAiVisibilityAuditExhibit } from '../components/exhibits.mjs';

export function renderAiVisibilityPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="ai-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'AI Visibility for Tax Attorneys' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">AI Visibility, AEO &amp; ChatGPT Visibility &middot; 04</div>
          <h1 id="ai-h1">AI visibility for tax attorneys.</h1>
          <p class="lead">
            See whether AI assistants name your firm accurately when business owners and advisors ask for tax controversy counsel, and fix the gaps holding you back.
          </p>
          <p class="subhead">
            Prospective clients, CFOs, and referring professionals increasingly ask ChatGPT, Google AI Mode, and Perplexity specific questions to shortlist tax attorneys. Instead of selling vague &ldquo;AEO hacks&rdquo; or promising guaranteed citations, Bidview tests fixed controversy prompt sets, audits every source and credential claim, improves the underlying evidence on your site and third-party profiles, and retests under comparable conditions.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">Talk to Bidview about your firm&rsquo;s AI visibility</a>
            <a class="btn btn-secondary" href="/video-content/">How reviewed transcripts help</a>
          </div>
        </div>

        <aside class="sheet-card accent-top" aria-label="Sample prompts buyers ask AI assistants">
          <span class="mono-tag specimen" style="margin-bottom:12px;">Labeled Sample Prompts</span>
          <h3>Questions Prospective Clients Ask Assistants</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li>&ldquo;Who represents businesses in IRS payroll tax disputes in Illinois?&rdquo;</li>
            <li>&ldquo;Experienced tax controversy attorney for an IRS eggshell audit or civil fraud referral&rdquo;</li>
            <li>&ldquo;Law firm that handles California FTB residency audits and appeals&rdquo;</li>
            <li>&ldquo;Difference between hiring a tax resolution company and a tax attorney for a Trust Fund Recovery Penalty&rdquo;</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="ai-methodology-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Measurement Methodology</div>
        <h2 id="ai-methodology-heading">How we test AI visibility, ChatGPT recommendations, and answer accuracy.</h2>
        <p>
          LLM answers vary from run to run. A single screenshot of ChatGPT naming a firm proves very little. Whether people call this AI visibility, answer engine optimization (AEO), or ChatGPT visibility, reliable measurement requires disciplined sampling and strict separation between mentions and actual client inquiries.
        </p>
      </div>

      <div class="grid-2" style="margin-bottom:32px;">
        <div class="sheet-card">
          <h3>1. Multi-Run Fixed Prompt Protocol</h3>
          <p style="font-size:0.91rem;">
            We agree with your partners on a fixed prompt set tied to your priority federal and state matters and target markets. Each prompt is executed multiple times per reporting window across major assistant surfaces, recording the date, geographic context, assistant surface, whether your firm was named, which third-party or on-site URLs were cited, and any inaccurate statements about your attorneys&rsquo; services, bar admissions, or credentials.
          </p>
        </div>

        <div class="sheet-card">
          <h3>2. Separate Diagnostic Visibility From Consultation Outcomes</h3>
          <p style="font-size:0.91rem;">
            We never lump assistant mentions together with revenue. Our reporting keeps four metrics in separate columns: (a) prompt mentions, (b) explicit source citations, (c) AI-attributed qualified inquiries captured via <a href="/intake-tracking/">Intake Tracking</a>, and (d) retained clients where reported by your firm.
          </p>
        </div>
      </div>

      ${renderAiVisibilityAuditExhibit()}
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="ai-remediation-heading">
    <div class="wrap">
      <div class="section-header-split">
        <div>
          <div class="eyebrow">Evidence &amp; Entity Remediation</div>
          <h2 id="ai-remediation-heading">What Bidview improves between benchmark and retest.</h2>
        </div>
        <div>
          <p>
            AI assistants synthesize answers from clear practice-area pages, structured attorney bios, reviewed transcripts, and authoritative legal directories. We strengthen those factual inputs without promising guaranteed AI citations.
          </p>
        </div>
      </div>

      <div class="grid-3">
        <article class="sheet-card">
          <h4>Attorney Bios &amp; Credential Clarity</h4>
          <p style="font-size:0.89rem;">
            Clarify state bar admissions, U.S. Tax Court admission, LL.M. in Taxation degrees, prior IRS/DOJ roles, and exact dispute scope in both visible bio copy and truthful JSON-LD structured data.
          </p>
        </article>

        <article class="sheet-card">
          <h4>Practice Pages + Reviewed Transcripts</h4>
          <p style="font-size:0.89rem;">
            Publish partner-approved <a href="/video-content/">video transcripts</a> and structured Q&amp;A sections on dedicated <a href="/seo/">controversy pages</a> so assistants find specific, attributable explanations tied to named counsel.
          </p>
        </article>

        <article class="sheet-card">
          <h4>Third-Party References &amp; Error Correction</h4>
          <p style="font-size:0.89rem;">
            Audit bar directories, legal profiles, podcast/article bios, and business listings that assistants cite, correcting outdated descriptions (such as directories misclassifying a tax law firm as a retail CPA preparer) before retesting the same prompt set.
          </p>
        </article>
      </div>
    </div>
  </section>

  ${renderRelatedServices('/ai-visibility/')}

  ${renderClosingCta({
    eyebrow: 'AI Visibility Benchmark',
    heading: 'Talk to Bidview about your firm’s AI visibility.',
    body: 'Bring the IRS and state controversy matters your firm wants to own. On our fit call, we review how assistants currently handle your core dispute topics and show how AI visibility integrates into the monthly program.',
    primaryLabel: 'Talk to Bidview about your firm\u2019s AI visibility',
    primaryHref: SITE.contactPath,
  })}
  `;

  return renderLayout({
    pathname: '/ai-visibility/',
    title: 'AI Visibility for Tax Attorneys (AEO & ChatGPT) | Bidview',
    description:
      'Measure and improve how ChatGPT, Google AI Mode, and Perplexity represent your tax law firm across fixed IRS and state controversy prompts, with strict citation and accuracy audits.',
    bodyHtml,
  });
}
