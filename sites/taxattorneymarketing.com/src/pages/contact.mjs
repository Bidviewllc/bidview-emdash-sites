import { SITE } from '../config/site.mjs';
import {
  escapeHtml,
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
  <section class="interior-hero" aria-labelledby="contact-h1">
    <div class="wrap">
      <div style="max-width:740px;">
        <div class="kicker">Working conversation</div>
        <h1 id="contact-h1">Talk to Bidview about your firm.</h1>
        <p class="hero-lead">
          Share your firm website and the tax controversy matters your partners want more of.
        </p>
        <p class="prose-note">
          Ahead of a 25-minute fit call, we inspect your service pages, video presence, and AI assistant visibility so we can agree on one priority matter type and review an example Month 1 plan. No generic free audit gate.
        </p>
      </div>
    </div>
  </section>

  <section class="band band-surface" aria-labelledby="intake-form-heading">
    <div class="wrap split-7-5">
      <div>
        <div class="b2b-notice" role="note" aria-label="Law firm marketing notice">
          <strong>For law firms seeking marketing services only (not a law firm)</strong>
          <p>
            Tax Attorney Marketing is operated by Bidview Marketing, a B2B marketing agency. We cannot assist taxpayers with IRS or state tax disputes. Do not submit tax notices, Social Security numbers, EINs, case narratives, or confidential client records.
          </p>
        </div>

        <h2 id="intake-form-heading" style="font-size:1.6rem;margin-bottom:20px;">Firm inquiry</h2>

        <form id="firm-contact-form" class="intake-form js-firm-inquiry" method="post" action="/api/contact" novalidate>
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
              <label class="field-label" for="contactName">Your name &amp; role <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="text" id="contactName" name="contactName" required maxlength="120" autocomplete="name" placeholder="Jordan Ellis, Managing Partner" />
            </div>

            <div class="field-group">
              <label class="field-label" for="workEmail">Work email <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="email" id="workEmail" name="workEmail" required maxlength="254" autocomplete="email" placeholder="partner@yourtaxlawfirm.com" />
            </div>
          </div>

          <div class="field-row">
            <div class="field-group">
              <label class="field-label" for="firmName">Law firm name <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="text" id="firmName" name="firmName" required maxlength="160" autocomplete="organization" placeholder="Ellis &amp; Vance Tax Law PLLC" />
            </div>

            <div class="field-group">
              <label class="field-label" for="firmWebsite">Firm website <span class="req" aria-hidden="true">*</span></label>
              <input class="text-input" type="url" id="firmWebsite" name="firmWebsite" required maxlength="240" autocomplete="url" placeholder="https://yourtaxlawfirm.com" />
            </div>
          </div>

          <fieldset style="border:0;padding:0;margin:0;" class="field-group">
            <legend class="field-label" style="margin-bottom:6px;">Priority matter types <span style="font-weight:400;color:var(--muted);">(optional)</span></legend>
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
            <label class="field-label" for="bottleneck">Primary marketing problem <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
            <select class="select-input" id="bottleneck" name="bottleneck">
              ${BOTTLENECK_OPTIONS.map(
                (opt) => `<option value="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</option>`
              ).join('')}
            </select>
          </div>

          <div class="field-group">
            <label class="field-label" for="problemNote">Short context for our call <span style="font-weight:400;color:var(--muted);">(optional, max 600 chars)</span></label>
            <span class="field-hint">Share active jurisdictions, partner count, or what you want to solve first. Exclude taxpayer names, SSNs, EINs, or client facts.</span>
            <textarea class="textarea-input" id="problemNote" name="problemNote" maxlength="600" placeholder="Two-partner controversy firm in Houston and Austin looking to grow § 6672 payroll defense and audit consultations."></textarea>
          </div>

          <div id="form-status" class="form-status" role="status" aria-live="polite" hidden></div>

          <div class="action-group" style="margin-top:4px;">
            <button type="submit" class="btn-primary" id="contact-submit-btn">Submit Firm Inquiry</button>
            <span class="sample-caption">Reviewed directly by Bidview leadership. See our <a href="/privacy/">Privacy Notice</a>.</span>
          </div>
        </form>
      </div>

      <aside class="editorial-excerpt" aria-label="What happens on the fit call">
        <div class="excerpt-label">What happens after you submit</div>
        <ol class="editorial-list" style="margin-top:0;">
          <li><strong>Pre-call review:</strong> Cameron and the Bidview search team inspect your current dispute pages, video footprint, and assistant visibility.</li>
          <li><strong>Agree on one priority matter:</strong> On a 25-minute call, we pick the single highest-value controversy area to build around first.</li>
          <li><strong>Review an example Month 1 plan:</strong> Inspect proposed interview prompts, service-page updates, and consultation tracking setup.</li>
          <li><strong>Written scope before signature:</strong> Production cadence, revision limits, ownership terms, and monthly fee are confirmed in writing.</li>
        </ol>
        <p class="excerpt-annotation" style="margin-top:16px;">
          Operated by <a href="${escapeHtml(SITE.operatorUrl)}">Bidview Marketing</a>. B2B inquiries from licensed law firms only.
        </p>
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
