import { SITE, getServiceNavItems } from '../config/site.mjs';
import { escapeHtml, renderLayout } from '../components/layout.mjs';

export function renderNotFoundPage() {
  const services = getServiceNavItems();

  const bodyHtml = `
  <section class="band" aria-labelledby="not-found-h1">
    <div class="wrap">
      <div class="kicker">404 &middot; Page not found</div>
      <h1 id="not-found-h1">That page does not exist on ${escapeHtml(SITE.shortBrand)}.</h1>
      <p class="hero-lead">
        Use the links below to reach the program overview or a specific service page.
      </p>
      <div class="action-group" style="margin-bottom:44px;">
        <a class="btn-primary" href="/">Return to homepage</a>
        <a class="text-link" href="${SITE.contactPath}">${escapeHtml(SITE.primaryCtaLabel)} &rarr;</a>
      </div>

      <ul class="ruled-list">
        ${services
          .map(
            (s) => `
          <li class="ruled-row">
            <h2 class="row-title"><a href="${escapeHtml(s.href)}">${escapeHtml(s.label)} &rarr;</a></h2>
            <p class="row-body">${escapeHtml(s.summary)}</p>
          </li>`
          )
          .join('')}
      </ul>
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
