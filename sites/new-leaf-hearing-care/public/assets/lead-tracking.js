/* GA4 lead events (2026-09-29; updated 2026-12-09). The site moved to emdash without the
   old Tag Manager container, so no lead events were being recorded.

   TRAP: Base.astro sets up GA with <script define:vars>, which Astro wraps in a function,
   so `gtag` is NOT global there and `typeof gtag === 'function'` is false in every other
   script. Send events through dataLayer directly (what gtag itself does) instead.

   window.bvGtag(...) is a global stand-in for gtag, shared with page scripts (contact,
   pricing calculator, and hearing wellness forms use it).
   Event names must stay exactly click_phone_number / form_submit / Online Schedule:
   the weekly Lead Health pulse counts those names. */
(function () {
  window.bvGtag = function () {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  };

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';

    if (href.indexOf('tel:') === 0) {
      window.bvGtag('event', 'click_phone_number', {
        link_url: href,
        page_location: window.location.href
      });
      return;
    }

    if (/\/schedule-appointment\/?(?:[#?]|$)/i.test(href)) {
      window.bvGtag('event', 'Online Schedule', {
        link_url: href,
        link_text: (link.textContent || '').trim().slice(0, 80),
        page_location: window.location.href
      });
    }
  });

  // Listen for booking confirmation events emitted by the embedded Suno.care scheduler.
  var sunoBookingReported = false;
  window.addEventListener('message', function (e) {
    if (sunoBookingReported || e.origin !== 'https://scheduling.suno.care') return;
    var raw = typeof e.data === 'string' ? e.data : '';
    if (!raw && e.data && typeof e.data === 'object') {
      try { raw = JSON.stringify(e.data); } catch (_) { raw = ''; }
    }
    if (/(?:book(?:ed|ing)|confirm(?:ed|ation)|appointment_created|scheduled|submit(?:ted)?)/i.test(raw)) {
      sunoBookingReported = true;
      window.bvGtag('event', 'form_submit', {
        form_id: 'suno-scheduler',
        form_name: 'Online Schedule Booking',
        page_location: window.location.href
      });
    }
  });
})();
