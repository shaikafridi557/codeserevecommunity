/* Seasonal & festival effects for codeservecommunity.in
   One light canvas layer (pointer-events: none) that picks an effect from today's date.
   - Off for visitors who ask for reduced motion; pauses when the tab is hidden.
   - Preview any effect with ?season=snow | newyear | sankranti | tricolour | holi | diwali | off
   - Festival dates that move each year (Holi, Diwali) are listed in FESTIVALS: add next year's dates there. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // [effect, from 'MM-DD', to 'MM-DD'] repeat every year; checked top to bottom, first match wins
  var YEARLY = [
    ['newyear',   '12-31', '01-01'],
    ['tricolour', '01-25', '01-26'],   // Republic Day
    ['sankranti', '01-13', '01-16'],   // Bhogi, Sankranti, Kanuma
    ['tricolour', '08-14', '08-15'],   // Independence Day
    ['snow',      '12-01', '12-30'],   // Christmas season
    ['snow',      '01-02', '01-31']    // winter
  ];
  // one-off dates (YYYY-MM-DD) for festivals that move: check and extend each year
  var FESTIVALS = [
    ['holi',   '2027-03-21', '2027-03-22'],
    ['diwali', '2027-10-28', '2027-10-30']
  ];

  function pick() {
    var q = (location.search.match(/[?&]season=([a-z]+)/) || [])[1];
    if (q) return q === 'off' ? null : q;
    var d = new Date(), y = d.getFullYear();
    var md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var ymd = y + '-' + md;
    for (var i = 0; i < FESTIVALS.length; i++) if (ymd >= FESTIVALS[i][1] && ymd <= FESTIVALS[i][2]) return FESTIVALS[i][0];
    for (var j = 0; j < YEARLY.length; j++) {
      var a = YEARLY[j][1], b = YEARLY[j][2];
      if (a <= b ? (md >= a && md <= b) : (md >= a || md <= b)) return YEARLY[j][0];
    }
    return null;
  }
  var mode = pick();
  if (!mode) return;

  var mobile = window.innerWidth < 768;
  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9000;opacity:0;transition:opacity 1.5s ease';
  var ctx = cv.getContext('2d');
  var W, H, DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  var R = Math.random;
  var parts = [], extra = [];

  /* ---------- effects ---------- */
  var FX = {
    snow: {
      n: mobile ? 34 : 75,
      make: function (p, first) { p.x = R() * W; p.y = first ? R() * H : -10; p.r = 1.2 + R() * 3.2; p.vy = .35 + p.r * .18; p.sway = R() * 6.28; p.a = .55 + R() * .4; },
      step: function (p, t) { p.y += p.vy; p.x += Math.sin(t / 1400 + p.sway) * .45; return p.y < H + 10; },
      draw: function (p) {
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, 'rgba(255,255,255,' + p.a + ')'); g.addColorStop(1, 'rgba(190,210,245,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    },
    confettiBase: function (colors) {
      return {
        n: mobile ? 26 : 55,
        make: function (p, first) { p.x = R() * W; p.y = first ? R() * H * -1 : -20; p.w = 6 + R() * 6; p.h = 3 + R() * 4; p.vy = .8 + R() * 1.1; p.vx = (R() - .5) * .6; p.rot = R() * 6.28; p.vr = (R() - .5) * .08; p.c = colors[(R() * colors.length) | 0]; p.f = R() * 6.28; },
        step: function (p, t) { p.y += p.vy; p.x += p.vx + Math.sin(t / 900 + p.f) * .4; p.rot += p.vr; return p.y < H + 20; },
        draw: function (p) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.rot * 2)); ctx.fillStyle = p.c; ctx.globalAlpha = .85; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
      };
    },
    sankranti: {
      n: mobile ? 4 : 7,
      make: function (p, first) {
        var cols = [['#ff4d6d', '#ffd166'], ['#3a86ff', '#ffbe0b'], ['#06d6a0', '#ef476f'], ['#8338ec', '#ffbe0b'], ['#fb5607', '#3a86ff']];
        p.c = cols[(R() * cols.length) | 0]; p.s = 18 + R() * 22; p.x = R() * W; p.y = first ? H * (.3 + R() * .8) : H + 60;
        p.vy = .35 + R() * .45; p.vx = .15 + R() * .35; p.f = R() * 6.28; p.tail = [];
      },
      step: function (p, t) {
        p.y -= p.vy; p.x += p.vx + Math.sin(t / 1300 + p.f) * .6; p.tilt = Math.sin(t / 900 + p.f) * .25;
        p.tail.unshift([p.x, p.y + p.s * 1.1]); if (p.tail.length > 26) p.tail.pop();
        return p.y > -80 && p.x < W + 80;
      },
      draw: function (p) {
        ctx.strokeStyle = 'rgba(120,120,140,.45)'; ctx.lineWidth = 1; ctx.beginPath();
        p.tail.forEach(function (q, i) { var w = Math.sin(i * .5) * 4; i ? ctx.lineTo(q[0] + w, q[1] + i * 1.8) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.tilt); var s = p.s;
        ctx.fillStyle = p.c[0]; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .75, 0); ctx.lineTo(0, s * 1.1); ctx.lineTo(-s * .75, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = p.c[1]; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .75, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s * 1.1); ctx.moveTo(-s * .75, 0); ctx.lineTo(s * .75, 0); ctx.stroke();
        ctx.restore();
      }
    },
    holi: {
      n: mobile ? 16 : 32,
      make: function (p, first) { var c = ['255,77,141', '255,190,11', '58,134,255', '6,214,160', '131,56,236', '251,86,7']; p.c = c[(R() * c.length) | 0]; p.r = 18 + R() * 46; p.x = R() * W; p.y = first ? R() * H : H + p.r; p.vy = .25 + R() * .5; p.f = R() * 6.28; p.a = .1 + R() * .14; },
      step: function (p, t) { p.y -= p.vy; p.x += Math.sin(t / 1600 + p.f) * .5; return p.y > -p.r; },
      draw: function (p) { var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, 'rgba(' + p.c + ',' + p.a * 2 + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
    },
    diwali: {
      n: mobile ? 10 : 20,
      make: function (p, first) { p.x = R() * W; p.y = first ? H * (.2 + R() * .9) : H + 40; p.s = 10 + R() * 10; p.vy = .3 + R() * .4; p.f = R() * 6.28; },
      step: function (p, t) { p.y -= p.vy; p.x += Math.sin(t / 1500 + p.f) * .35; p.fl = .75 + Math.sin(t / 180 + p.f) * .25; return p.y > -40; },
      draw: function (p) {
        var s = p.s, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s * 3);
        g.addColorStop(0, 'rgba(255,190,80,' + .35 * p.fl + ')'); g.addColorStop(1, 'rgba(255,140,40,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, s * 3, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(255,' + (150 + 40 * p.fl | 0) + ',70,.9)';
        ctx.beginPath(); ctx.moveTo(p.x - s * .55, p.y - s * .7); ctx.lineTo(p.x + s * .55, p.y - s * .7); ctx.lineTo(p.x + s * .4, p.y + s * .7); ctx.lineTo(p.x - s * .4, p.y + s * .7); ctx.closePath(); ctx.fill();
      }
    }
  };
  FX.tricolour = FX.confettiBase(['#ff9933', '#ffffff', '#138808', '#ff9933', '#138808', '#000080']);
  FX.newyear = FX.confettiBase(['#ffd60a', '#ff4d6d', '#3a86ff', '#06d6a0', '#ffffff', '#c77dff']);
  var fx = FX[mode];
  if (!fx) return;

  // New Year: occasional firework bursts on top of the confetti
  function burst() {
    var x = W * (.15 + R() * .7), y = H * (.12 + R() * .35), hue = (R() * 360) | 0, n = mobile ? 28 : 46;
    for (var i = 0; i < n; i++) { var a = 6.283 * i / n, v = 1.6 + R() * 2.2; extra.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: 'hsl(' + (hue + R() * 40 | 0) + ',100%,65%)' }); }
  }

  var running = true, last = 0, nextBurst = 1200, endAt = mobile ? 40000 : 0, t0 = 0, raf = 0;
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (!t0) t0 = t;
    if (t - last < 30) return; // ~33 fps is plenty and saves battery
    last = t;
    ctx.clearRect(0, 0, W, H);
    var stopping = endAt && t - t0 > endAt;
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      if (!fx.step(p, t)) { if (stopping) { parts.splice(i, 1); continue; } fx.make(p, false); }
      fx.draw(p);
    }
    if (mode === 'newyear' && !stopping && t - t0 > nextBurst) { burst(); nextBurst = t - t0 + 2200 + R() * 2600; }
    for (var k = extra.length - 1; k >= 0; k--) {
      var e = extra[k]; e.x += e.vx; e.y += e.vy; e.vy += .035; e.vx *= .985; e.life -= .016;
      if (e.life <= 0) { extra.splice(k, 1); continue; }
      ctx.globalAlpha = e.life; ctx.fillStyle = e.c; ctx.beginPath(); ctx.arc(e.x, e.y, 2, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (stopping && !parts.length && !extra.length) { cancelAnimationFrame(raf); cv.remove(); }
  }
  function start() {
    document.body.appendChild(cv); size();
    for (var i = 0; i < fx.n; i++) { var p = {}; fx.make(p, true); parts.push(p); }
    raf = requestAnimationFrame(frame);
    setTimeout(function () { cv.style.opacity = '1'; }, 50);
  }
  window.addEventListener('resize', function () { if (cv.isConnected) size(); });
  document.addEventListener('visibilitychange', function () {
    if (!cv.isConnected) return;
    if (document.hidden) { cancelAnimationFrame(raf); running = false; }
    else if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); }
  });
  // wait for the page (and the preloader) before starting
  if (document.readyState === 'complete') setTimeout(start, 1800);
  else window.addEventListener('load', function () { setTimeout(start, 1800); });
})();
