import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderClosingCta,
  renderLayout,
  renderRelatedServices,
} from '../components/layout.mjs';
import { renderVideoStoryboardExhibit } from '../components/exhibits.mjs';

export function renderVideoContentPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="video-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Video Content' },
      ])}
      <div class="page-hero-grid">
        <div>
          <div class="eyebrow">Flagship Capability &middot; 01</div>
          <h1 id="video-h1">Video marketing for tax attorneys.</h1>
          <p class="lead">
            Put your partners&rsquo; real issue-spotting judgment on camera without turning content production into a second job.
          </p>
          <p class="subhead">
            Bidview researches the questions business owners, taxpayers, and referring CPAs actually ask, guides a ~45-minute remote interview, edits long-form and short-form cuts, prepares captions and reviewed transcripts, and places the finished work onto your priority practice pages.
          </p>
          <div class="cta-row">
            <a class="btn btn-primary" href="${SITE.contactPath}">Discuss video and marketing for your firm</a>
            <a class="btn btn-secondary" href="/#offer">See the integrated program</a>
          </div>
        </div>

        <aside class="sheet-card accent-top" aria-label="Bar-aware editorial guardrails">
          <span class="mono-tag specimen" style="margin-bottom:12px;">Editorial &amp; Bar Rule Guardrails</span>
          <h3>Authentic Partner Judgment Only</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li><strong>Mandatory partner sign-off:</strong> Nothing publishes to YouTube, social channels, or your website without written attorney approval.</li>
            <li><strong>Zero synthetic voice or likeness:</strong> We never clone an attorney&rsquo;s voice, generate AI avatars, or fabricate case stories.</li>
            <li><strong>Traceable claims:</strong> Every substantive statement on the companion page traces back to the approved interview or verified firm source.</li>
            <li><strong>Privilege &amp; Rule 7.1 discipline:</strong> Zero client-identifying matter facts, zero individual legal advice, and zero uncertified &ldquo;specialist&rdquo; claims.</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="video-process-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">End-to-End Production Workflow</div>
        <h2 id="video-process-heading">How a 45-minute guided interview becomes a full monthly asset batch.</h2>
        <p>
          Tax controversy partners rarely struggle to explain an audit or collection issue across a conference table. They stall when asked to write scripts or manage freelance editors. Our workflow extracts what you already explain to prospective clients every week.
        </p>
      </div>

      <ol class="step-list">
        <li class="step-item">
          <div class="step-num">01</div>
          <div>
            <h3>Select Questions High-Value Prospects Actually Ask</h3>
            <p>
              Before each recording session, Bidview maps real search queries, AI assistant prompts, and intake questions tied to the disputes you want, such as Form 4180 payroll interviews, 30-day Collection Due Process deadlines, Eggshell audit indicators, or state residency audits. You review short talking-point prompts rather than memorizing a teleprompter script.
            </p>
          </div>
        </li>
        <li class="step-item">
          <div class="step-num">02</div>
          <div>
            <h3>Record the Attorney&rsquo;s Answers in Their Own Words</h3>
            <p>
              A producer guides your attorney through a structured remote session targeting roughly 45 minutes per cycle. We check framing, audio clarity, and follow-up questions in real time so your attorney speaks naturally about how they evaluate a notice, what documents they request first, and when a common tactic backfires.
            </p>
          </div>
        </li>
        <li class="step-item">
          <div class="step-num">03</div>
          <div>
            <h3>Edit Long-Form YouTube Video, Short Clips, Captions, and Transcript</h3>
            <p>
              Bidview edits the approved conversation into a flagship horizontal YouTube video and short vertical excerpts, generates accurate legal terminology captions (IRC sections, notice numbers, Tax Court procedures), and prepares a clean, readable transcript stripped of filler words while preserving the attorney&rsquo;s exact legal meaning.
            </p>
          </div>
        </li>
        <li class="step-item">
          <div class="step-num">04</div>
          <div>
            <h3>Consolidated Attorney Approval Before Anything Publishes</h3>
            <p>
              Your firm receives one organized review batch containing the flagship cut, short clips, captions, titles, disclaimers, and practice-page excerpt. Nothing goes live until the designated partner approves accuracy and compliance. Revision limits and turnaround windows are defined clearly in your engagement scope.
            </p>
          </div>
        </li>
        <li class="step-item">
          <div class="step-num">05</div>
          <div>
            <h3>Publish to YouTube &amp; Embed Directly on Priority Practice Pages</h3>
            <p>
              Approved videos publish with lightweight, non-autoplay players, full captions, and accessible transcripts directly on your core <a href="/seo/">SEO practice pages</a>, strengthening conversion for visitors from traditional search, <a href="/ai-visibility/">AI visibility</a> citations, and CPA referrals, with inquiries reconciled through <a href="/intake-tracking/">Intake Tracking</a>.
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="section section-paper-warm" aria-labelledby="storyboard-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Published Asset Structure</div>
        <h2 id="storyboard-heading">Example: Turning one audit-defense question into multi-surface proof.</h2>
        <p>
          Below is a clearly labeled editorial storyboard illustrating how a single tax controversy prompt translates into long-form video, short clips, and practice-page copy without disclosing client facts or promising outcomes.
        </p>
      </div>

      ${renderVideoStoryboardExhibit()}
    </div>
  </section>

  <section class="section" aria-labelledby="roles-heading">
    <div class="wrap">
      <div class="section-header">
        <div class="eyebrow">Clear Accountability</div>
        <h2 id="roles-heading">Division of responsibility between your firm and Bidview.</h2>
      </div>

      <div class="grid-2">
        <div class="sheet-card">
          <h3>Your Firm&rsquo;s Role</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li>Designate which tax controversy matters take priority each quarter</li>
            <li>Bring real attorney perspective to one guided ~45-minute recording session</li>
            <li>Verify legal accuracy, state bar disclaimer compliance, and final batch sign-off</li>
            <li>Retain full ownership of your YouTube channel, website copy, and approved recordings per agreement terms</li>
          </ul>
        </div>
        <div class="sheet-card">
          <h3>Bidview&rsquo;s Role</h3>
          <ul class="check-list" style="margin-top:14px;">
            <li>Research search intent, AI prompts, and intake friction to draft session questions</li>
            <li>Direct remote recording setup, editing, motion titles, captions, and transcript cleanup</li>
            <li>Publish approved assets across YouTube, short-form channels, and target practice pages</li>
            <li>Separate diagnostic video engagement from actual <a href="/intake-tracking/">booked and held consultations</a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  ${renderRelatedServices('/video-content/')}

  ${renderClosingCta({
    eyebrow: 'Attorney-Led Video + Search',
    heading: 'Discuss video and marketing for your firm.',
    body: 'Tell us which IRS or state tax disputes your partners want to grow. On our fit call, we will map the first three recording prompts and show how they connect to your practice pages and intake tracking.',
    primaryLabel: 'Discuss video and marketing for your firm',
    primaryHref: SITE.contactPath,
  })}
  `;

  return renderLayout({
    pathname: '/video-content/',
    title: 'Video Marketing for Tax Attorneys | Tax Attorney Marketing by Bidview',
    description:
      'Turn roughly 45 minutes of guided partner recording into approved YouTube videos, short clips, reviewed transcripts, and higher-converting tax law practice pages.',
    bodyHtml,
  });
}
