/* Cookie consent (UK/EU PECR + GDPR): Google Analytics runs in Consent Mode with analytics_storage 'denied'
   (set inline in each page's <head>) until the visitor accepts here. The choice is remembered in localStorage.
   Any element with [data-cookie-settings] reopens the banner (e.g. on privacy.html). */
(function () {
  var KEY = 'cs-consent';
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(v) {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
  }

  var css = '' +
    '.cs-cookie{position:fixed;left:50%;bottom:22px;z-index:100000;width:min(560px,calc(100% - 28px));transform:translate(-50%,24px);opacity:0;' +
    'display:flex;align-items:center;gap:18px;padding:16px 16px 16px 22px;border-radius:18px;background:rgba(10,11,15,.92);color:#e9ebef;' +
    'border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 60px rgba(0,0,0,.45);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);' +
    'font:400 13.5px/1.55 Inter,"Segoe UI",system-ui,sans-serif;transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}' +
    '.cs-cookie.is-in{opacity:1;transform:translate(-50%,0)}' +
    '.cs-cookie p{margin:0;flex:1;color:rgba(233,235,239,.82)}' +
    '.cs-cookie a{color:#fff;text-decoration:underline;text-underline-offset:3px}' +
    '.cs-cookie-btns{display:flex;gap:8px;flex:none}' +
    '.cs-cookie button{height:40px;padding:0 18px;border-radius:999px;font:600 13px/1 inherit;font-family:inherit;cursor:pointer;' +
    'border:1px solid rgba(255,255,255,.22);background:transparent;color:#fff;transition:background .25s,border-color .25s}' +
    '.cs-cookie button:hover{border-color:rgba(255,255,255,.55)}' +
    '.cs-cookie button.cs-yes{background:#fff;border-color:#fff;color:#07080c}' +
    '.cs-cookie button.cs-yes:hover{background:#387cf9;border-color:#387cf9;color:#fff}' +
    '@media (min-width:901px){.cs-cookie{bottom:88px}}' +
    '@media (max-width:600px){.cs-cookie{flex-direction:column;align-items:stretch;gap:12px;padding:16px;bottom:14px}.cs-cookie-btns button{flex:1}}' +
    '@media (prefers-reduced-motion:reduce){.cs-cookie{transition:none}}';

  function privacyHref() {
    return /\/blog\//.test(location.pathname) ? '../privacy.html#cookies' : 'privacy.html#cookies';
  }

  function show() {
    if (document.querySelector('.cs-cookie')) return;
    if (!document.getElementById('cs-cookie-css')) {
      var s = document.createElement('style'); s.id = 'cs-cookie-css'; s.textContent = css; document.head.appendChild(s);
    }
    var box = document.createElement('div');
    box.className = 'cs-cookie'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML = '<p>We use analytics cookies to understand how visitors use our site, only if you agree. ' +
      '<a href="' + privacyHref() + '">Privacy &amp; cookies</a></p>' +
      '<div class="cs-cookie-btns"><button type="button" class="cs-no">Decline</button><button type="button" class="cs-yes">Accept</button></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });
    function choose(v) {
      store(v); apply(v);
      box.classList.remove('is-in');
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 500);
    }
    box.querySelector('.cs-yes').addEventListener('click', function () { choose('granted'); });
    box.querySelector('.cs-no').addEventListener('click', function () { choose('denied'); });
  }

  function init() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); show(); }
    });
    if (!read()) setTimeout(show, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
