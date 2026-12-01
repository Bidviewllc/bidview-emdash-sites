/*
 * Lead forms — stamps two hidden fields at submit for the forms Worker
 * (sites/bidviewmarketing-staging/forms-worker):
 *   bv_fs — milliseconds the visitor spent on the page. Bots that POST straight
 *           from scraped HTML never run this, so their leads are saved but
 *           flagged and not emailed. A real person with JS off is never lost.
 *   page  — the page the form was sent from, so each lead shows its source.
 * Applies to every <form class="lead-form">.
 */
(function () {
  var start = Date.now();
  function stamp(form) {
    var fs = form.querySelector('input[name="bv_fs"]');
    if (fs) fs.value = String(Date.now() - start);
    var page = form.querySelector('input[name="page"]');
    if (page) page.value = location.pathname;
    compose(form);
  }
  // Forms marked data-compose-message carry intake fields the Worker does not
  // store on their own (business, city, field, reason). Each field marked
  // data-msg-label is written into the hidden `message` field as "Label: value".
  function compose(form) {
    if (!form.hasAttribute('data-compose-message')) return;
    var message = form.querySelector('input[name="message"]');
    if (!message) return;
    var lines = ['Marketing audit request'];
    form.querySelectorAll('[data-msg-label]').forEach(function (el) {
      var value = (el.value || '').trim();
      if (value) lines.push(el.getAttribute('data-msg-label') + ': ' + value);
    });
    message.value = lines.join('\n');
  }
  document.addEventListener(
    'submit',
    function (e) {
      var form = e.target;
      if (form && form.classList && form.classList.contains('lead-form')) stamp(form);
    },
    true
  );
})();
