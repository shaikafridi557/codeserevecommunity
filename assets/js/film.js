/* Scroll films for the home page chapters.
   Every <section data-film="assets/img/film/NAME/" data-frames="60"> gets a canvas that plays its frame
   sequence as the visitor scrolls, plus these hooks for the CSS:
     --p            progress through the section, 0 → 1 (smoothed)
     [data-step]    children: the active one gets .is-on, earlier ones .is-past (needs data-steps on the section)
     [data-count]   shows the active step as 01, 02 …
     [data-track]   horizontal track: --shift is set to how far it must travel
   Frames load only when a section comes near the screen. Without JS or with reduced motion,
   the sections show as normal static content (see film.css). */
(function () {
  'use strict';
  var html = document.documentElement;
  if (!html.classList.contains('fm-js')) return;
  var mobile = window.matchMedia('(max-width: 767px)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var films = [].map.call(document.querySelectorAll('[data-film]'), setup);
  if (!films.length) return;

  function setup(sec) {
    var f = {
      sec: sec,
      base: sec.getAttribute('data-film') + (mobile ? 'm/' : 'd/'),
      n: +sec.getAttribute('data-frames') || 60,
      steps: +sec.getAttribute('data-steps') || 0,
      canvas: sec.querySelector('.fm-canvas'),
      items: [].slice.call(sec.querySelectorAll('[data-step]')),
      count: sec.querySelector('[data-count]'),
      track: sec.querySelector('[data-track]'),
      hud: sec.querySelector('[data-frame]'),
      zoom: mobile ? 1 : +sec.getAttribute('data-zoom') || 1,
      focus: ((mobile ? sec.getAttribute('data-focus-m') : sec.getAttribute('data-focus')) || '0.5 0.5').split(' ').map(Number),
      frames: [], ok: [], loading: false, near: false,
      target: 0, cur: 0, drawn: '', step: -1, w: 0, h: 0
    };
    f.ctx = f.canvas && f.canvas.getContext('2d');
    sec.classList.add('fm-on');
    return f;
  }

  function frameUrl(f, i) { return f.base + ('00' + (i + 1)).slice(-3) + '.webp'; }
  function loadAll(f) {
    if (f.loading) return;
    f.loading = true;
    var order = [], seen = {};
    [12, 6, 3, 1].forEach(function (s) { for (var i = 0; i < f.n; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var k = 0;
    (function next() {
      for (var c = 0; c < 6 && k < order.length; c++) (function (i) {
        var img = new Image();
        img.decoding = 'async';
        img.onload = function () { f.ok[i] = true; if (i === 0) f.sec.classList.add('is-ready'); f.drawn = ''; wake(); };
        img.src = frameUrl(f, i);
        f.frames[i] = img;
      })(order[k++]);
      if (k < order.length) setTimeout(next, 70);
    })();
  }

  function size(f) {
    if (!f.canvas) return;
    f.w = f.canvas.clientWidth; f.h = f.canvas.clientHeight;
    f.canvas.width = Math.round(f.w * dpr); f.canvas.height = Math.round(f.h * dpr);
    f.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    f.ctx.imageSmoothingQuality = 'high';
    f.drawn = '';
    if (f.track) f.sec.style.setProperty('--shift', Math.max(0, f.track.scrollWidth - window.innerWidth + (mobile ? 24 : 96)) + 'px');
  }
  function nearest(f, i) {
    for (var d = 0; d < f.n; d++) {
      if (i - d >= 0 && f.ok[i - d]) return i - d;
      if (i + d < f.n && f.ok[i + d]) return i + d;
    }
    return -1;
  }
  function draw(f) {
    if (!f.ctx) return;
    var i = nearest(f, Math.min(f.n - 1, Math.round(f.cur * (f.n - 1))));
    if (i < 0) return;
    var zoom = f.zoom * (1.1 - f.cur * 0.1), key = i + ':' + zoom.toFixed(3);
    if (key === f.drawn) return;
    f.drawn = key;
    var img = f.frames[i], iw = img.naturalWidth, ih = img.naturalHeight;
    var s = Math.max(f.w / iw, f.h / ih) * zoom, dw = iw * s, dh = ih * s;
    f.ctx.drawImage(img, (f.w - dw) * f.focus[0], (f.h - dh) * f.focus[1], dw, dh);
    if (f.hud) f.hud.textContent = ('00' + (i + 1)).slice(-3);
  }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function measure(f) {
    var r = f.sec.getBoundingClientRect(), span = r.height - window.innerHeight;
    f.target = span > 0 ? clamp(-r.top / span) : 0;
  }
  function apply(f) {
    f.sec.style.setProperty('--p', f.cur.toFixed(4));
    if (f.steps) {
      var s = Math.min(f.steps - 1, Math.floor(f.cur * f.steps * 0.999));
      if (s !== f.step) {
        f.step = s;
        f.items.forEach(function (el) {
          var k = +el.getAttribute('data-step');
          el.classList.toggle('is-on', k === s);
          el.classList.toggle('is-past', k < s);
        });
        if (f.count) f.count.textContent = (s < 9 ? '0' : '') + (s + 1);
      }
    }
    draw(f);
  }

  var running = false;
  function tick() {
    var moving = false;
    films.forEach(function (f) {
      if (!f.near) return;
      measure(f);
      f.cur += (f.target - f.cur) * 0.14;
      if (Math.abs(f.target - f.cur) < 0.0004) f.cur = f.target; else moving = true;
      apply(f);
    });
    if (moving) requestAnimationFrame(tick); else running = false;
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }

  // Load frames a screen and a half before a section arrives; animate only while it is near.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var f = films.filter(function (x) { return x.sec === e.target; })[0];
      f.near = e.isIntersecting;
      if (f.near) { loadAll(f); size(f); measure(f); f.cur = f.target; apply(f); wake(); }
    });
  }, { rootMargin: '150% 0px 150% 0px' });
  films.forEach(function (f) { io.observe(f.sec); });

  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', function () { films.forEach(size); wake(); });
  // The theme's smooth scroll can move the page between scroll events; stay in sync while a film is near.
  (function poll() { if (films.some(function (f) { return f.near; })) wake(); setTimeout(poll, 150); })();
})();
