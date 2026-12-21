/* GA4 lead events (2026-09-29; updated 2026-12-10). The site moved to emdash without the
   old Tag Manager container, so no lead events were being recorded.

   TRAP: Base.astro sets up GA with <script define:vars>, which Astro wraps in a function,
   so `gtag` is NOT global there and `typeof gtag === 'function'` is false in every other
   script. Send events through dataLayer directly (what gtag itself does) instead.

   window.bvGtag(...) is a global stand-in for gtag, shared with page scripts (contact,
   pricing calculator, and hearing wellness forms use it).
   Phone taps: one delegated listener covers every tel: link on every page, including
   links added later. Event names must stay exactly click_phone_number / form_submit:
   the weekly Lead Health pulse counts those names.

   The pulse also counts "Online Schedule" as a completed booking. Do not send it for a
   click on a booking link: the Suno booking widget is intentionally not tracked. */
(function () {
  window.bvGtag = function () {
    if (window["ga-disable-G-B5S53SMNR5"]) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  };

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!link) return;
    window.bvGtag('event', 'click_phone_number', {
      link_url: link.getAttribute('href'),
      page_location: window.location.href
    });
  });
})();
