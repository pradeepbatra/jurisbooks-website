/* ==========================================================================
   Advertising measurement (Meta Pixel and Google Ads tag).

   SWITCHED OFF until the IDs below are filled in. With both blank this file does
   nothing: no bar, no cookies, nothing loaded.

   Once an ID is set, the tags load on every visit (owner's choice, 24 Dec 2026:
   no Allow prompt), and a slim note says that using the website means agreeing to
   cookies, after the terms bar has gone. Anyone who pressed "No thanks" on the old
   prompt is still left alone. A "lead" is counted when a visitor opens the app,
   downloads, calls, WhatsApps or sends an enquiry.

   Only on the public pages: not on checkout, My Account, the sales page or the
   packer page.
   ========================================================================== */
(function () {
  var META_PIXEL_ID = '';        // numbers only, from Meta Events Manager
  var GOOGLE_ADS_ID = 'AW-18557889902'; // like AW-123456789, from Google Ads > Goals > Conversions
  var GOOGLE_LEAD_LABEL = 'BLfLCO_ch88dEO7ai5FF'; // "Website lead" conversion in Google Ads (created 18 Dec 2026)

  if (!META_PIXEL_ID && !GOOGLE_ADS_ID) return;

  var KEY = 'jb_ads_choice';
  var live = false;

  function choice() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function remember(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  function addScript(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  function start() {
    if (live) return;
    live = true;
    if (GOOGLE_ADS_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GOOGLE_ADS_ID);
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GOOGLE_ADS_ID));
    }
    if (META_PIXEL_ID) {
      var fbq = window.fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments); else fbq.queue.push(arguments);
      };
      window._fbq = fbq; fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
      addScript('https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', META_PIXEL_ID);
      fbq('track', 'PageView');
    }
  }

  function countLead() {
    if (!live) return;
    if (window.fbq && META_PIXEL_ID) window.fbq('track', 'Lead');
    if (window.gtag && GOOGLE_ADS_ID && GOOGLE_LEAD_LABEL) window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_ID + '/' + GOOGLE_LEAD_LABEL });
  }

  function isLeadLink(a) {
    var href = a.getAttribute('href') || '';
    return /^https:\/\/app\.jurisbooks\.com/.test(href) || /^https:\/\/wa\.me\//.test(href) || /^tel:/.test(href) ||
      a.hasAttribute('data-direct-download') || a.hasAttribute('data-download');
  }

  function showBar() {
    if (document.getElementById('adsBar')) return;
    var bar = document.createElement('div');
    bar.id = 'adsBar'; bar.className = 'agree-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Cookies');
    bar.innerHTML = '<p>By using this website you agree to our use of cookies. <a href="privacy.html#p11">Details</a></p>' +
                    '<button type="button" class="agree-btn">OK</button>';
    document.body.appendChild(bar);
    function size() { document.documentElement.style.setProperty('--agree-h', bar.offsetHeight + 'px'); }
    document.body.classList.add('has-agree-bar'); size(); window.addEventListener('resize', size);
    bar.querySelector('button').addEventListener('click', function () {
      remember('yes'); window.removeEventListener('resize', size); bar.remove();
      document.body.classList.remove('has-agree-bar');
      document.documentElement.style.removeProperty('--agree-h');
    });
  }

  ready(function () {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (a && isLeadLink(a)) countLead();
    });
    document.addEventListener('jb-enquiry-sent', countLead);

    var said = choice();
    if (said === 'no') return;
    start();
    if (said === 'yes') return;
    if (!document.getElementById('agreeBar')) { showBar(); return; }
    // The terms bar is still up: show the note once it has been answered.
    document.addEventListener('click', function wait(e) {
      if (e.target.closest && e.target.closest('#agreeBar .agree-btn')) {
        document.removeEventListener('click', wait);
        setTimeout(showBar, 0);
      }
    });
  });
})();
