import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderLayout,
} from '../components/layout.mjs';

export function renderPrivacyPage() {
  const bodyHtml = `
  <section class="interior-hero" aria-labelledby="privacy-h1">
    <div class="wrap">
      <div class="legal-prose">
        <div class="kicker">Governance &amp; data handling</div>
        <h1 id="privacy-h1">Privacy notice.</h1>
        <p class="prose-note">
          Effective date: November 30, 2026. Operated by <a href="${escapeHtml(SITE.operatorUrl)}">${escapeHtml(SITE.operatorName)}</a>.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface">
    <div class="wrap">
      <div class="legal-prose">
        <h2>1. Who Operates This Website</h2>
        <p>
          Tax Attorney Marketing (<code>${escapeHtml(SITE.canonicalHost)}</code>) is a B2B marketing services property operated by <strong>${escapeHtml(SITE.operatorName)}</strong> (<a href="${escapeHtml(SITE.operatorUrl)}">${escapeHtml(SITE.operatorUrl)}</a>). Bidview Marketing is a marketing agency serving licensed law firms and professional businesses. We are not a law firm, do not practice law, and do not provide legal or tax advice.
        </p>

        <h2>2. B2B Inquiry Information We Collect</h2>
        <p>
          When a law firm partner, owner, or marketing representative submits our contact form on <a href="/contact/">/contact/</a>, we collect the business contact information you voluntarily provide:
        </p>
        <ul>
          <li>Your name, role, and business email address</li>
          <li>Your law firm&rsquo;s name and website URL</li>
          <li>Optional practice-area priorities and a brief summary of your firm&rsquo;s marketing goals</li>
          <li>First-party attribution context such as landing page path, UTM campaign parameters, and content identifier when present in the URL</li>
        </ul>

        <h2>3. Prohibition on Taxpayer &amp; Confidential Legal Records</h2>
        <p>
          Our forms are strictly for law firms evaluating marketing services. Do not submit Social Security numbers, Employer Identification Numbers (EINs), IRS or state tax notices, tax returns, or confidential client matter facts. Our intake endpoint automatically rejects submissions matching taxpayer identification number patterns prior to storage.
        </p>

        <h2>4. How We Use &amp; Store Business Inquiries</h2>
        <p>
          Legitimate B2B inquiries are validated on the server, stored in Bidview&rsquo;s Cloudflare database infrastructure for lead deduplication and response tracking, and routed to designated Bidview leadership to evaluate fit and respond to your inquiry. We do not sell, rent, or broker law firm contact information or inquiry data to third parties, directories, or lead resellers.
        </p>

        <h2>5. Analytics &amp; Security Controls</h2>
        <p>
          We use IP-scoped request rate limiting via Cloudflare and a hidden form field to prevent automated abuse. We do not send personally identifying information (names, email addresses, or form text) into web analytics platforms. The production site uses Google Analytics 4 to measure page views and aggregate traffic sources. Analytics remain disabled on staging and preview environments.
        </p>

        <h2>6. Data Requests &amp; Contact</h2>
        <p>
          To request access to, correction of, or deletion of a B2B inquiry submitted through this site, visit <a href="${escapeHtml(SITE.operatorUrl)}">${escapeHtml(SITE.operatorUrl)}</a> or use the inquiry form on <a href="/contact/">/contact/</a> referencing your business email domain.
        </p>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    pathname: '/privacy/',
    title: 'Privacy Notice | Tax Attorney Marketing by Bidview',
    description:
      'Privacy notice for Tax Attorney Marketing by Bidview Marketing, detailing B2B inquiry handling, data storage, and strict exclusion of confidential taxpayer records.',
    bodyHtml,
  });
}
