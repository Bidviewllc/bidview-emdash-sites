// Gated Results page template.
// Per PRD: If proof is not approved by launch, publish no placeholder or invented case study
// and omit the Results page and nav link until proof clears (SITE.features.resultsApproved === false).

import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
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
      <article class="sheet-card accent-top">
        <span class="mono-tag verified">${escapeHtml(item.period)} &middot; ${escapeHtml(item.source)}</span>
        <h2 style="margin-top:12px;">${escapeHtml(item.title)}</h2>
        <p><strong>Business Problem:</strong> ${escapeHtml(item.problem)}</p>
        <p><strong>Baseline:</strong> ${escapeHtml(item.baseline)}</p>
        <p><strong>Intervention:</strong> ${escapeHtml(item.intervention)}</p>
        <p><strong>Metric Definition &amp; Outcome:</strong> ${escapeHtml(item.outcome)}</p>
        <p><strong>What This Data Does Not Prove:</strong> ${escapeHtml(item.limitations)}</p>
      </article>`
    )
    .join('');

  const bodyHtml = `
  <section class="page-hero" aria-labelledby="results-h1">
    <div class="wrap">
      ${renderBreadcrumb([{ label: 'Home', href: '/' }, { label: 'Results' }])}
      <h1 id="results-h1">Tax law marketing results.</h1>
      <p class="subhead">Reviewed case evidence with explicit baselines, reporting windows, metric definitions, and scope limitations.</p>
    </div>
  </section>
  <section class="section">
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
