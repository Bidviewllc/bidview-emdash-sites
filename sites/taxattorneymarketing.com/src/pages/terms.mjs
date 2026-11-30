import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderLayout,
} from '../components/layout.mjs';

export function renderTermsPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="terms-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Terms of Use' },
      ])}
      <div style="max-width:760px;">
        <div class="eyebrow">Commercial &amp; Website Terms</div>
        <h1 id="terms-h1">Terms of use.</h1>
        <p class="subhead">
          Effective date: November 30, 2026. Operated by <a href="${escapeHtml(SITE.operatorUrl)}">${escapeHtml(SITE.operatorName)}</a>.
        </p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap legal-prose">
      <h2>1. B2B Marketing Scope &amp; No Legal Advice</h2>
      <p>
        <code>${escapeHtml(SITE.canonicalHost)}</code> is operated by <strong>${escapeHtml(SITE.operatorName)}</strong> for informational and B2B commercial purposes directed to licensed U.S. law firms. Nothing on this website constitutes legal advice, tax advice, or ethics counsel, and submitting an inquiry through this website never creates an attorney-client relationship or a confidential legal representation.
      </p>

      <h2>2. Illustrative Specimens &amp; Commercial Proposals</h2>
      <p>
        Workflow storyboards, sample AI visibility tables, and sample consultation scorecards displayed on this website are labeled illustrations of Bidview&rsquo;s methodology and reporting format. Production cadence, deliverable counts, revision limits, distribution scope, account/content ownership, and monthly fees are governed exclusively by a mutually executed written services agreement between Bidview Marketing and the client firm.
      </p>

      <h2>3. No Guaranteed Rankings, Citations, or Case Volume</h2>
      <p>
        Search engine results, AI assistant outputs, paid search auctions, and prospective client decisions depend on external platforms, market competition, and each law firm&rsquo;s credentials and intake execution. Bidview Marketing makes no guarantee of specific search rankings, AI assistant citations, video view counts, lead volume, or retained legal matters.
      </p>

      <h2>4. Attorney Responsibility for Published Client Content</h2>
      <p>
        In any active client engagement, the client law firm reviews and approves all attorney video cuts, transcripts, practice-page statements, and jurisdiction-specific bar advertising disclaimers prior to publication.
      </p>

      <h2>5. Intellectual Property</h2>
      <p>
        All website copy, design architecture, diagrams, and methodology materials on <code>${escapeHtml(SITE.canonicalHost)}</code> are owned by ${escapeHtml(SITE.operatorName)} and may not be reproduced without written permission.
      </p>
    </div>
  </section>
  `;

  return renderLayout({
    pathname: '/terms/',
    title: 'Terms of Use | Tax Attorney Marketing by Bidview',
    description:
      'Terms of use for Tax Attorney Marketing by Bidview Marketing: B2B scope, illustrative reporting specimens, and commercial engagement terms.',
    bodyHtml,
  });
}
