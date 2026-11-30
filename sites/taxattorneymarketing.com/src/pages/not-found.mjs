import { SITE, getServiceNavItems } from '../config/site.mjs';
import { escapeHtml, renderLayout } from '../components/layout.mjs';

export function renderNotFoundPage() {
  const services = getServiceNavItems();

  const bodyHtml = `
  <section class="section" aria-labelledby="not-found-h1">
    <div class="wrap" style="max-width:860px;">
      <div class="eyebrow">HTTP 404 &middot; Route Not Found</div>
      <h1 id="not-found-h1">That page does not exist on ${escapeHtml(SITE.shortBrand)}.</h1>
      <p class="lead">
        If you followed an old link or mistyped a URL, use the program directory below to reach the right page.
      </p>
      <div class="cta-row" style="margin-bottom:44px;">
        <a class="btn btn-primary" href="/">Return to Homepage</a>
        <a class="btn btn-secondary" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)}</a>
      </div>

      <div class="grid-2">
        ${services
          .map(
            (s) => `
          <a class="sheet-card" href="${escapeHtml(s.href)}" style="text-decoration:none;">
            <span class="mono-tag" style="margin-bottom:8px;">${escapeHtml(s.badge || 'Service Page')}</span>
            <h2 style="font-size:1.3rem;margin-bottom:6px;">${escapeHtml(s.label)}</h2>
            <p style="font-size:0.88rem;">${escapeHtml(s.summary)}</p>
          </a>`
          )
          .join('')}
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    pathname: '/404.html',
    title: 'Page Not Found | Tax Attorney Marketing by Bidview',
    description: 'Helpful 404 directory for Tax Attorney Marketing by Bidview.',
    bodyHtml,
    noindex: true,
  });
}
