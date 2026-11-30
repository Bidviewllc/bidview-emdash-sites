// Gated Results page template.
// Kept off the live build and navigation until written client approval is confirmed (SITE.features.resultsApproved === false).

import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderClosingCta,
  renderLayout,
} from '../components/layout.mjs';

export function renderResultsPage(approvedCases = []) {
  if (!SITE.features.resultsApproved || approvedCases.length === 0) {
    throw new Error(
      'Refusing to build /results/ without approved, client-cleared case study records (PRD governance gate).'
    );
  }

  const casesHtml = approvedCases
    .map(
      (item) => `
      <article class="evidence-block">
        <div class="evidence-header">
          <h2 class="evidence-title">${escapeHtml(item.title)}</h2>
          <span class="sample-caption">${escapeHtml(item.period)} &middot; ${escapeHtml(item.source)}</span>
        </div>
        <p><strong>Business Problem:</strong> ${escapeHtml(item.problem)}</p>
        <p><strong>Baseline:</strong> ${escapeHtml(item.baseline)}</p>
        <p><strong>Intervention:</strong> ${escapeHtml(item.intervention)}</p>
        <p><strong>Metric Definition &amp; Outcome:</strong> ${escapeHtml(item.outcome)}</p>
        <p class="evidence-footnote"><strong>What This Data Does Not Prove:</strong> ${escapeHtml(item.limitations)}</p>
      </article>`
    )
    .join('');

  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="results-h1">
    <div class="wrap">
      <div class="kicker">Reviewed case evidence</div>
      <h1 id="results-h1">Tax law marketing results.</h1>
      <p class="prose-note">Reviewed engagements with verified baselines, reporting windows, metric definitions, and explicit scope limitations.</p>
    </div>
  </section>
  <section class="band band-surface">
    <div class="wrap" style="display:grid;gap:28px;">${casesHtml}</div>
  </section>
  ${renderClosingCta()}
  `;

  return renderLayout({
    pathname: '/results/',
    title: 'Tax Law Marketing Results | Tax Attorney Marketing by Bidview',
    description: 'Reviewed tax law firm marketing case studies with verified baselines, metric definitions, and limitations.',
    bodyHtml,
  });
}
