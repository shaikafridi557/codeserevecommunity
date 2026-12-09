/* Home hero: plays a video frame by frame as the visitor scrolls (Apple-style image sequence).
   Frames: assets/img/hero-seq/d (desktop, 1280x720) and /m (phones, 540x720), 104 WebP each.
   Progress is smoothed with a small lerp on top of the site's smooth scroll, so the film glides. */
(function () {
  'use strict';
  var root = document.getElementById('hero');
  var html = document.documentElement;
  if (!root || !html.classList.contains('hs-js')) return;

  var COUNT = 104;
  var mobile = window.matchMedia('(max-width: 767px)').matches;
  var src = (document.currentScript && document.currentScript.src) || 'assets/js/hero-seq.js';
  var base = src.replace(/js\/hero-seq\.js.*$/, 'img/hero-seq/' + (mobile ? 'm' : 'd') + '/');
  var canvas = root.querySelector('.hs-canvas');
  var ctx = canvas.getContext('2d');
  var beats = [root.querySelector('.hs-b1'), root.querySelector('.hs-b2'), root.querySelector('.hs-b3')];
  var countEl = root.querySelector('.hs-count b');
  var frames = new Array(COUNT), loaded = new Array(COUNT);
  var target = 0, current = 0, drawn = -1, running = false, w = 0, h = 0;

  root.classList.add('hs-on');

  function name(i) { return base + ('00' + (i + 1)).slice(-3) + '.webp'; }
  function load(i) {
    if (frames[i]) return;
    var img = new Image();
    img.decoding = 'async';
    img.onload = function () {
      loaded[i] = true;
      if (i === 0) { root.classList.add('is-ready'); drawn = -1; tick(); }
      else if (!running) { drawn = -1; render(); }
    };
    img.src = name(i);
    frames[i] = img;
  }
  // First frame now, then a coarse pass so scrubbing works early, then fill in the gaps.
  load(0);
  function queue() {
    var order = [], seen = {};
    [16, 8, 4, 2, 1].forEach(function (step) {
      for (var i = 0; i < COUNT; i += step) if (!seen[i]) { seen[i] = 1; order.push(i); }
    });
    var k = 0;
    (function next() {
      for (var n = 0; n < 6 && k < order.length; n++) load(order[k++]);
      if (k < order.length) setTimeout(next, 60);
    })();
  }
  if (document.readyState === 'complete') queue(); else window.addEventListener('load', queue);

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingQuality = 'high';
    drawn = -1;
  }
  function nearest(i) {
    for (var d = 0; d < COUNT; d++) {
      if (i - d >= 0 && loaded[i - d]) return i - d;
      if (i + d < COUNT && loaded[i + d]) return i + d;
    }
    return -1;
  }
  function draw(p) {
    var i = nearest(Math.min(COUNT - 1, Math.round(p * (COUNT - 1))));
    if (i < 0) return;
    var zoom = 1.08 - p * 0.08; // slow push-out while scrolling
    var key = i + ':' + zoom.toFixed(3);
    if (key === drawn) return;
    drawn = key;
    var img = frames[i], iw = img.naturalWidth, ih = img.naturalHeight;
    var s = Math.max(w / iw, h / ih) * zoom, dw = iw * s, dh = ih * s;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function range(p, a, b) { return ease(clamp((p - a) / (b - a))); }

  function render() {
    var p = current;
    draw(p);
    var b1 = 1 - range(p, 0.1, 0.27);
    var b2 = range(p, 0.3, 0.5) * (1 - range(p, 0.6, 0.68));
    var b3 = range(p, 0.7, 0.86);
    root.style.setProperty('--p', p.toFixed(4));
    root.style.setProperty('--b1', b1.toFixed(3));
    root.style.setProperty('--b2', b2.toFixed(3));
    root.style.setProperty('--b3', b3.toFixed(3));
    [b1, b2, b3].forEach(function (v, k) { beats[k].classList.toggle('is-off', v < 0.04); });
    var n = Math.round(p * 100); countEl.textContent = n < 10 ? '0' + n : String(n);
  }

  function measure() {
    var r = root.getBoundingClientRect();
    var span = r.height - window.innerHeight;
    target = span > 0 ? clamp(-r.top / span) : 0;
  }
  function tick() {
    measure();
    current += (target - current) * 0.16;
    if (Math.abs(target - current) < 0.0004) current = target;
    render();
    if (current !== target) { running = true; requestAnimationFrame(tick); } else running = false;
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }

  size();
  measure(); current = target; render();
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', function () { size(); wake(); });
  // The theme's smooth scroll can move the page without a scroll event on some setups; keep in sync while visible.
  if ('IntersectionObserver' in window) {
    var visible = false;
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) wake(); }).observe(root);
    (function poll() { if (visible) { measure(); if (Math.abs(target - current) > 0.0004) wake(); } setTimeout(poll, 120); })();
  }
})();
