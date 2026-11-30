import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
  renderBreadcrumb,
  renderLayout,
} from '../components/layout.mjs';

const MATTER_OPTIONS = [
  'IRS Payroll Tax & Trust Fund Defense (§ 6672)',
  'Business & High-Net-Worth IRS Audits / Appeals',
  'U.S. Tax Court & Collection Due Process (CDP)',
  'Eggshell Audits, Voluntary Disclosure & Criminal Tax',
  'State DOR Residency, Sales & Franchise Tax Disputes',
  'International / Cross-Border Tax Controversy',
];

const BOTTLENECK_OPTIONS = [
  { value: '', label: 'Select the closest match (optional)' },
  { value: 'low_quality_leads', label: 'Too many low-dollar personal tax debt callers; need higher-stakes disputes' },
  { value: 'referral_bound', label: 'Relying almost entirely on CPA/attorney referrals and want predictable search + video demand' },
  { value: 'partner_time', label: 'Partners have deep expertise but zero time to write articles or script videos' },
  { value: 'attribution_blindness', label: 'Spending on marketing today without clear visibility into held consultations' },
  { value: 'ai_search_gap', label: 'Competitors appear in Google and AI assistant answers where our firm is absent' },
];

export function renderContactPage() {
  const bodyHtml = `
  <section class="page-hero" aria-labelledby="contact-h1">
    <div class="wrap">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Contact' },
      ])}
      <div style="max-width:780px;">
        <div class="eyebrow">Start a Working Conversation</div>
        <h1 id="contact-h1">Talk to Bidview about your firm.</h1>
        <p class="lead">
          Tell us where your firm practices and which tax controversy matters you want more of.
        </p>
        <p class="subhead">
          We review your current practice pages, search footprint, and video presence before our call so we can agree on one priority matter type and walk through a concrete Month 1 plan. No generic free audit gate and no multi-step sales script.
        </p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="intake-form-heading">
    <div class="wrap contact-layout">
      <div class="sheet-card slate-top">
        <div class="b2b-warning-banner" role="note" aria-label="Law firm marketing notice">
          <strong>For Law Firms Seeking Marketing Services Only</strong>
          <p>
            Tax Attorney Marketing is operated by Bidview Marketing, a B2B marketing agency. We are not a law firm and cannot help individuals with IRS or state tax problems. Do not submit tax notices, Social Security numbers, EINs, case narratives, or confidential client records.
          </p>
        </div>

        <h2 id="intake-form-heading" style="font-size:1.65rem;margin-bottom:20px;">Firm Inquiry Details</h2>

        <form id="firm-contact-form" class="intake-form" method="post" action="/api/contact" novalidate>
          <!-- Honeypot field for automated spam traps -->
          <div class="hp-trap" aria-hidden="true">
            <label for="fax_number">Leave this field blank</label>
            <input type="text" id="fax_number" name="fax_number" tabindex="-1" autocomplete="off" />
          </div>

          <input type="hidden" name="submissionId" id="submissionId" value="" />
          <input type="hidden" name="landingPage" id="landingPage" value="/" />
          <input type="hidden" name="utmSource" id="utmSource" value="" />
          <input type="hidden" name="utmMedium" id="utmMedium" value="" />
          <input type="hidden" name="utmCampaign" id="utmCampaign" value="" />
          <input type="hidden" name="utmTerm" id="utmTerm" value="" />
          <input type="hidden" name="utmContent" id="utmContent" value="" />
          <input type="hidden" name="contentId" id="contentId" value="" />

          <div class="field-row">
            <div class="field-group">
              <label class="field-label" for="contactName">Your Name &amp; Role <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="text" id="contactName" name="contactName" required maxlength="120" autocomplete="name" placeholder="e.g., Jordan Ellis, Managing Partner" />
            </div>

            <div class="field-group">
              <label class="field-label" for="workEmail">Work Email <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="email" id="workEmail" name="workEmail" required maxlength="254" autocomplete="email" placeholder="partner@yourtaxlawfirm.com" />
            </div>
          </div>

          <div class="field-row">
            <div class="field-group">
              <label class="field-label" for="firmName">Law Firm Name <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="text" id="firmName" name="firmName" required maxlength="160" autocomplete="organization" placeholder="e.g., Ellis &amp; Vance Tax Law PLLC" />
            </div>

            <div class="field-group">
              <label class="field-label" for="firmWebsite">Firm Website <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="url" id="firmWebsite" name="firmWebsite" required maxlength="240" autocomplete="url" placeholder="https://yourtaxlawfirm.com" />
            </div>
          </div>

          <fieldset style="border:0;padding:0;margin:0;" class="field-group">
            <legend class="field-label" style="margin-bottom:6px;">Priority Matter Types Your Firm Wants More Of <span style="font-weight:400;color:var(--muted);">(optional)</span></legend>
            <div class="matter-chips">
              ${MATTER_OPTIONS.map(
                (matter, idx) => `
                <label class="chip-option" for="matter_${idx}">
                  <input type="checkbox" id="matter_${idx}" name="matterTypes" value="${escapeHtml(matter)}" />
                  <span>${escapeHtml(matter)}</span>
                </label>`
              ).join('')}
            </div>
          </fieldset>

          <div class="field-group">
            <label class="field-label" for="bottleneck">Primary Marketing Problem <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
            <select class="select-input" id="bottleneck" name="bottleneck">
              ${BOTTLENECK_OPTIONS.map(
                (opt) => `<option value="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</option>`
              ).join('')}
            </select>
          </div>

          <div class="field-group">
            <label class="field-label" for="problemNote">Short Context for Our Call <span style="font-weight:400;color:var(--muted);">(optional, max 600 chars)</span></label>
            <span class="field-hint">Share active jurisdictions, approximate partner count, or what you want to fix first. Do not include taxpayer names, SSNs, EINs, or confidential matter facts.</span>
            <textarea class="textarea-input" id="problemNote" name="problemNote" maxlength="600" placeholder="e.g., Two-partner controversy firm in Chicago &amp; Milwaukee. Strong CPA referrals, looking to grow § 6672 payroll defense and state audit inquiries."></textarea>
          </div>

          <div id="form-status" class="form-status" role="status" aria-live="polite" hidden></div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
            <button type="submit" class="btn btn-primary" id="contact-submit-btn">
              <span>Submit Firm Inquiry</span>
            </button>
            <span style="font-size:0.79rem;color:var(--muted);">
              Reviewed directly by Bidview leadership. See our <a href="/privacy/">Privacy Notice</a>.
            </span>
          </div>
        </form>
      </div>

      <aside style="display:grid;gap:22px;">
        <div class="sheet-card accent-top">
          <span class="mono-tag specimen" style="margin-bottom:10px;">What Happens Next</span>
          <h3>How the 25-Minute Fit Call Works</h3>
          <ol class="check-list" style="margin-top:14px;">
            <li><strong>Pre-call review:</strong> We inspect your current practice pages, YouTube/video footprint, and AI assistant responses for your primary dispute types.</li>
            <li><strong>Pick one priority matter:</strong> Together we agree on the single highest-value controversy area to build around first.</li>
            <li><strong>Inspect a Month 1 plan:</strong> You see example partner interview prompts, target page updates, and how consultation tracking connects to your intake flow.</li>
            <li><strong>Written commercial scope:</strong> If both sides see a strong fit, we confirm production cadence, revision limits, ownership terms, and monthly fee in writing.</li>
          </ol>
        </div>

        <div class="sheet-card">
          <h4>Operator Disclosure</h4>
          <p style="font-size:0.88rem;">
            Tax Attorney Marketing is operated by <a href="${escapeHtml(SITE.operatorUrl)}">Bidview Marketing</a>. We work exclusively with business owners, managing partners, and marketing leaders at professional firms.
          </p>
        </div>
      </aside>
    </div>
  </section>
  `;

  return renderLayout({
    pathname: '/contact/',
    title: 'Contact Bidview | Tax Attorney Marketing by Bidview',
    description:
      'Start a B2B conversation with Bidview Marketing about attorney-led video, SEO, AI visibility, and consultation tracking for your tax law firm.',
    bodyHtml,
  });
}
