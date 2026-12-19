document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }
});

/* Referral links: jurisbooks.com/?ref=CODE (a customer's or a sales person's code).
   The code is kept on this device for 60 days; "Open App" then carries it into the app (which adds it to the
   account after sign-in) and the checkout sends it with the order. The cloud decides whether it counts. */
(function () {
  try {
    var got = (new URLSearchParams(location.search).get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (got.length >= 4) localStorage.setItem('jb_ref', JSON.stringify({ code: got, at: Date.now() }));
    var saved = JSON.parse(localStorage.getItem('jb_ref') || 'null');
    if (!saved || !saved.code || Date.now() - saved.at > 60 * 86400000) return;
    window.JB_REF = saved.code;
    var mark = function () {
      [].forEach.call(document.querySelectorAll('a[href^="https://app.jurisbooks.com"]'), function (a) { a.href = 'https://app.jurisbooks.com/?ref=' + encodeURIComponent(saved.code); });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
  } catch (e) { /* no storage (private window): the link simply does not carry over */ }
})();

/* Floating "Get Android app" button (19 Dec 2026): bottom-right on the shopping pages, above the cookie/terms bar.
   Goes to Google Play; the referrer tag lets us see in Play Console how many installs came from the website. */
(function () {
  try {
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var skip = ['checkout.html', 'account.html', 'sales.html', 'delete-account.html', 'privacy.html', 'terms.html', 'refund.html', 'packer.html', 'godown.html'];
    if (skip.indexOf(page) !== -1) return;
    var make = function () {
      if (document.getElementById('jbFloatAndroid')) return;
      var a = document.createElement('a');
      a.id = 'jbFloatAndroid';
      a.className = 'jb-float-android';
      a.href = 'https://play.google.com/store/apps/details?id=com.jurisbooks.app&referrer=utm_source%3Djurisbooks.com%26utm_medium%3Dfloat_button';
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Get the Jurisbooks Android app on Google Play');
      a.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 3.2v17.6c0 .5.5.8.9.6l9.9-8.8c.3-.3.3-.8 0-1.1L4.9 2.6C4.5 2.4 4 2.7 4 3.2zm11.4 7.3 2.6-2.6 2.6 1.5c.8.5.8 1.6 0 2.1l-2.6 1.5-2.6-2.5zm-.7 2.4 2.7 2.7-9.5 5.4 6.8-8.1zM7.9 3.5l9.5 5.4-2.7 2.7L7.9 3.5z"/></svg>' +
                    '<span><small>GET IT ON</small>Google Play</span>';
      document.body.appendChild(a);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', make); else make();
  } catch (e) { /* the button is a nicety: the page works without it */ }
})();
