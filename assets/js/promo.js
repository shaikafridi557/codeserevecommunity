/* Event promotions on the home page: banner countdown + slide-in card.
   To promote a new event, edit PROMO below (and the banner text in index.html).
   Everything hides itself automatically once the event has ended. */
(function () {
  var PROMO = {
    id: 'workshop-2026-12-27',
    title: 'Build a real software project',
    when: 'Sun, 27 Dec · 10–1 or 2–5 · ₹349',
    start: Date.UTC(2026, 11, 27, 4, 30),   // 27 Dec 2026, 10:00 AM IST (Batch 1)
    end: Date.UTC(2026, 11, 27, 11, 30),    // 27 Dec 2026, 5:00 PM IST (Batch 2 ends)
    register: 'https://docs.google.com/forms/d/e/1FAIpQLSeYNMWZ9u4uv9rtDabPrScMEr7WJy6o0IBYr8uc1m4DwrTz0g/viewform',
    details: 'events.html',
    image: 'assets/img/events/workshop-27-dec-540.jpg'
  };

  var now = Date.now();
  var banner = document.getElementById('event-promo');
  if (now > PROMO.end) { if (banner) banner.remove(); return; }

  function track(name) { try { if (window.gtag) window.gtag('event', name, { promo_id: PROMO.id }); } catch (e) {} }

  // banner countdown
  var box = banner && banner.querySelector('[data-count]');
  if (box) {
    var tick = function () {
      var d = PROMO.start - Date.now();
      if (d <= 0) { box.innerHTML = '<div><strong>Live</strong><small>happening now</small></div>'; return clearInterval(t); }
      var u = { d: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, m: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 };
      box.querySelectorAll('[data-u]').forEach(function (el) { el.textContent = String(u[el.getAttribute('data-u')]).padStart(2, '0'); });
    };
    var t = setInterval(tick, 1000); tick();
  }
  if (banner) banner.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { track('promo_banner_click'); }); });

  // slide-in card (once per day, after the visitor starts scrolling)
  var KEY = 'csPromoClosed:' + PROMO.id;
  try { if (Number(localStorage.getItem(KEY) || 0) > now - 864e5) return; } catch (e) {}
  var shown = false;
  function daysLeft() {
    var d = PROMO.start - Date.now();
    if (d <= 0) return 'Happening now';
    var days = Math.floor(d / 864e5), hrs = Math.floor(d / 36e5) % 24;
    return days > 0 ? days + 'd ' + hrs + 'h left to register' : hrs + 'h left to register';
  }
  function show() {
    if (shown) return; shown = true;
    var el = document.createElement('aside');
    el.className = 'cs-toast'; el.setAttribute('aria-label', 'Upcoming workshop');
    el.innerHTML = '<img src="' + PROMO.image + '" alt="" width="64" height="80">' +
      '<div><span class="tag">● Registrations open</span><b>' + PROMO.title + '</b><small>' + PROMO.when + ' · ' + daysLeft() + '</small>' +
      '<a class="go" href="' + PROMO.register + '" target="_blank" rel="noopener">Register now →</a></div>' +
      '<button class="x" type="button" aria-label="Close">×</button>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('show'); }); });
    el.querySelector('.go').addEventListener('click', function () { track('promo_toast_click'); });
    el.querySelector('.x').addEventListener('click', function () {
      el.classList.remove('show'); setTimeout(function () { el.remove(); }, 700);
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    });
    track('promo_toast_view');
  }
  // show once the visitor has scrolled past the banner (or after 40 s if the banner was never reached)
  var onScroll = function () {
    var past = banner ? banner.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight * 1.2;
    if (past) { window.removeEventListener('scroll', onScroll); setTimeout(show, 800); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  setTimeout(function () {
    var r = banner && banner.getBoundingClientRect();
    if (!r || r.top > window.innerHeight || r.bottom < 0) show();
  }, 40000);
})();
