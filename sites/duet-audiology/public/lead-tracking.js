/* ConsentHead sets the GA disable flag before this script runs.
   Phone taps: one delegated listener covers every tel: link on every page, including
   links added later. Event names must stay exactly click_phone_number / form_submit:
   the weekly Lead Health pulse counts those names. */
(function () {
  window.bvGtag = function () {
    if (window['ga-disable-G-DDEH9GX4KY'] !== false) return;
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
