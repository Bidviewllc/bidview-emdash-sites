(function () {
  'use strict';

  // 1. Capture first-touch attribution in sessionStorage (no PII stored)
  var ATTR_KEY = 'tam_attribution_v1';
  try {
    var existing = sessionStorage.getItem(ATTR_KEY);
    var params = new URLSearchParams(window.location.search);
    var incoming = {
      landingPage: window.location.pathname || '/',
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmTerm: params.get('utm_term') || '',
      utmContent: params.get('utm_content') || '',
      contentId: params.get('content_id') || params.get('vid') || '',
    };
    if (!existing) {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify(incoming));
    } else if (incoming.utmSource || incoming.contentId) {
      var parsed = JSON.parse(existing);
      sessionStorage.setItem(
        ATTR_KEY,
        JSON.stringify({
          landingPage: parsed.landingPage || incoming.landingPage,
          utmSource: incoming.utmSource || parsed.utmSource || '',
          utmMedium: incoming.utmMedium || parsed.utmMedium || '',
          utmCampaign: incoming.utmCampaign || parsed.utmCampaign || '',
          utmTerm: incoming.utmTerm || parsed.utmTerm || '',
          utmContent: incoming.utmContent || parsed.utmContent || '',
          contentId: incoming.contentId || parsed.contentId || '',
        })
      );
    }
  } catch (_err) {
    // Ignore storage restrictions
  }

  // 2. Accessible Desktop Dropdown Navigation
  var dropdowns = document.querySelectorAll('[data-dropdown]');
  function closeAllDropdowns() {
    dropdowns.forEach(function (dd) {
      dd.setAttribute('data-open', 'false');
      var btn = dd.querySelector('.nav-dropdown-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach(function (dd) {
    var trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = dd.getAttribute('data-open') === 'true';
      closeAllDropdowns();
      if (!isOpen) {
        dd.setAttribute('data-open', 'true');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    dd.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        trigger.focus();
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dropdown]')) {
      closeAllDropdowns();
    }
  });

  // 3. Accessible Mobile Navigation Drawer
  var mobileToggle = document.querySelector('[data-mobile-toggle]');
  var mobileDrawer = document.querySelector('[data-mobile-drawer]');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var open = mobileDrawer.getAttribute('data-open') === 'true';
      mobileDrawer.setAttribute('data-open', open ? 'false' : 'true');
      mobileToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileDrawer.getAttribute('data-open') === 'true') {
        mobileDrawer.setAttribute('data-open', 'false');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus();
      }
    });
  }

  // 4. Interactive Hero Exhibit Tabs (Click + Arrow Keys)
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-exhibit-tab]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('[data-exhibit-panel]'));

  function activateTab(targetKey, focusTab) {
    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-exhibit-tab') === targetKey;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && focusTab) btn.focus();
    });
    tabPanels.forEach(function (panel) {
      var match = panel.getAttribute('data-exhibit-panel') === targetKey;
      if (match) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-exhibit-tab'), false);
    });
    btn.addEventListener('keydown', function (e) {
      var nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabButtons.length - 1;
      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabButtons[nextIndex].getAttribute('data-exhibit-tab'), true);
      }
    });
  });

  // 5. Contact Form Progressive Enhancement + Idempotent Retry
  // Binds every inquiry form on the page (contact page form and the short hero forms) independently.
  var forms = document.querySelectorAll('form.js-firm-inquiry');
  Array.prototype.forEach.call(forms, function (form) {
    // Ids are unique per form (contact form uses bare ids, hero forms use a prefix such as
    // "hero-submissionId"), so match the exact id first, then a prefixed id inside this form.
    var q = function (id) {
      return form.querySelector('#' + id) || form.querySelector('[id$="-' + id + '"]');
    };
    var formStarted = false;
    function trackFormStart() {
      if (formStarted) return;
      formStarted = true;
      try {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'form_start', {
            form_id: form.getAttribute('data-form-source') || 'contact_form',
          });
        }
      } catch (_gaStartErr) {
        // Analytics must never block the inquiry flow.
      }
    }
    form.addEventListener('focusin', trackFormStart);

    function makeUuid() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = (Math.random() * 16) | 0;
        var v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }

    var submissionIdField = q('submissionId');
    if (submissionIdField && !submissionIdField.value) {
      submissionIdField.value = makeUuid();
    }

    // Hydrate attribution fields
    try {
      var storedAttr = JSON.parse(sessionStorage.getItem(ATTR_KEY) || '{}');
      var map = {
        landingPage: storedAttr.landingPage || '/',
        utmSource: storedAttr.utmSource || '',
        utmMedium: storedAttr.utmMedium || '',
        utmCampaign: storedAttr.utmCampaign || '',
        utmTerm: storedAttr.utmTerm || '',
        utmContent: storedAttr.utmContent || '',
        contentId: storedAttr.contentId || '',
      };
      Object.keys(map).forEach(function (id) {
        var el = q(id);
        if (el) el.value = map[id];
      });
    } catch (_e) {
      // Ignore
    }

    var statusEl = q('form-status');
    var submitBtn = q('contact-submit-btn');
    var defaultSubmitLabel = submitBtn ? submitBtn.textContent : 'Submit Firm Inquiry';
    var submitInFlight = false;

    function showStatus(kind, message) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.className = 'form-status ' + (kind === 'success' ? 'is-success' : 'is-error');
      statusEl.textContent = message;
    }

    function containsTaxpayerId(text) {
      if (!text) return false;
      return /\b\d{3}-\d{2}-\d{4}\b/.test(text) || /\b\d{2}-\d{7}\b/.test(text);
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!submitBtn || submitInFlight) return;

      var contactName = (form.contactName.value || '').trim();
      var workEmail = (form.workEmail.value || '').trim();
      var firmName = (form.firmName.value || '').trim();
      var firmWebsite = (form.firmWebsite.value || '').trim();
      var bottleneck = ((form.bottleneck && form.bottleneck.value) || '').trim();
      var problemNote = ((form.problemNote && form.problemNote.value) || '').trim();
      var faxTrap = (form.fax_number.value || '').trim();

      if (!contactName || !workEmail || !firmName || !firmWebsite) {
        showStatus('error', 'Please complete your name, work email, firm name, and firm website.');
        return;
      }

      if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(workEmail)) {
        showStatus('error', 'Please enter a valid work email address.');
        return;
      }

      if (containsTaxpayerId(problemNote) || containsTaxpayerId(firmName)) {
        showStatus(
          'error',
          'Please remove any Social Security or EIN numbers. This form is strictly for law firms evaluating B2B marketing services.'
        );
        return;
      }

      var matterNodes = form.querySelectorAll('input[name="matterTypes"]:checked');
      var matterTypes = Array.prototype.map.call(matterNodes, function (n) {
        return n.value;
      });

      var payload = {
        submissionId: submissionIdField.value,
        contactName: contactName,
        workEmail: workEmail,
        firmName: firmName,
        firmWebsite: firmWebsite,
        matterTypes: matterTypes,
        bottleneck: bottleneck,
        problemNote: problemNote,
        fax_number: faxTrap,
        landingPage: form.landingPage.value || '/',
        submittedFromPage: window.location.pathname || '/contact/',
        utmSource: form.utmSource.value || '',
        utmMedium: form.utmMedium.value || '',
        utmCampaign: form.utmCampaign.value || '',
        utmTerm: form.utmTerm.value || '',
        utmContent: form.utmContent.value || '',
        contentId: form.contentId.value || '',
      };

      submitInFlight = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Recording Firm Inquiry...';
      if (statusEl) statusEl.hidden = true;

      try {
        var res = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        var body = {};
        try {
          body = await res.json();
        } catch (_parseErr) {
          body = {};
        }

        var isDeliveryConfirmed =
          res.ok &&
          body &&
          body.ok === true &&
          (body.delivered === true || body.flagged === true);

        if (!isDeliveryConfirmed) {
          showStatus(
            'error',
            (body && body.error) ||
              'We could not confirm delivery of your inquiry right now. Your entries are still here so you can retry.'
          );
          submitBtn.disabled = false;
          submitBtn.textContent = 'Retry Firm Inquiry';
          submitInFlight = false;
          return;
        }

        showStatus(
          'success',
          body.message ||
            'Received. Your firm inquiry has been recorded (' +
              (body.receiptId || payload.submissionId.slice(0, 8)) +
              '). Bidview will review your firm website and reply within one business day.'
        );
        // GA4 key event. Fires once per delivered inquiry, never for honeypot-flagged submissions.
        // Sends no names, emails, or form text.
        // generate_lead fires only for a confirmed, newly delivered inquiry: HTTP success, ok:true,
    // delivered:true, and not a duplicate retry. Honeypot-flagged submissions (flagged:true,
    // delivered:false), saved-but-undelivered retries, and network errors never fire it.
    if (
      res.ok &&
      body &&
      body.ok === true &&
      body.delivered === true &&
      body.duplicate !== true &&
      body.flagged !== true
    ) {
          try {
            if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
              window.gtag('event', 'generate_lead', { form_id: 'contact_form' });
            }
          } catch (_gaErr) {
            // Analytics must never block the inquiry flow.
          }
        }
        form.reset();
        // Issue a fresh submissionId for any distinct future inquiry
        submissionIdField.value = makeUuid();
        submitBtn.disabled = false;
        submitBtn.textContent = defaultSubmitLabel;
        submitInFlight = false;
      } catch (_netErr) {
        showStatus(
          'error',
          'Network connection interrupted. Your entries have been preserved; click Retry Firm Inquiry to send again without creating a duplicate.'
        );
        submitBtn.disabled = false;
        submitBtn.textContent = 'Retry Firm Inquiry';
        submitInFlight = false;
      }
    });
  });

  // Sticky mobile CTA: hide it while an inquiry form (or the footer) is on screen so it never covers a form.
  var stickyCta = document.querySelector('[data-sticky-cta]');
  if (stickyCta) {
    if ('IntersectionObserver' in window) {
      var watched = Array.prototype.slice.call(document.querySelectorAll('form.js-firm-inquiry, .site-footer'));
      var visible = new Set();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        stickyCta.classList.toggle('is-hidden', visible.size > 0);
      });
      watched.forEach(function (el) {
        io.observe(el);
      });
    }
  }
})();
