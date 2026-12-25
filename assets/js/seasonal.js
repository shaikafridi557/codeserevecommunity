/* Festival & seasonal effects for codeservecommunity.in
   One canvas layer (pointer-events: none) + a small greeting pill, chosen from today's date.
   - Indian and international festivals; first match in CAL wins.
   - Moving festivals (lunar / Islamic) are dated per year in CAL: add next year's dates each December.
     Easter and Thanksgiving are calculated, so they never need updating.
   - Christmas adds Santa hats on the logo, settling snow, a sleigh that drops gifts and a "Build a snowman" button.
   - Reduced-motion visitors get only the greeting and hats (no animation). Animation pauses when the tab is hidden.
   - Preview: ?season=christmas | newyear | sankranti | republic | valentine | lunarny | shivaratri | eid | holi |
     stpatrick | easter | ugadi | eidadha | independence | rakhi | janmashtami | ganesh | onam | navratri | dussehra |
     diwali | halloween | gurpurab | thanksgiving | snow | off */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- calendar ---------- */
  function easter(y) { // anonymous Gregorian algorithm
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31),
      da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  function thanksgiving(y) { var d = new Date(y, 10, 1); var off = (4 - d.getDay() + 7) % 7; return new Date(y, 10, 1 + off + 21); }
  function key(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }

  // [theme, from, to]  'MM-DD' repeats yearly, 'YYYY-MM-DD' is a one-off. Checked top to bottom.
  var CAL = [
    // moving festivals 2027 (lunar / Islamic dates can shift by a day: confirm close to the date)
    ['lunarny', '2027-02-05', '2027-02-08'],
    ['shivaratri', '2027-03-06', '2027-03-06'],
    ['eid', '2027-03-09', '2027-03-11'],
    ['holi', '2027-03-21', '2027-03-23'],
    ['ugadi', '2027-04-07', '2027-04-07'],
    ['eidadha', '2027-05-16', '2027-05-17'],
    ['rakhi', '2027-08-17', '2027-08-17'],
    ['janmashtami', '2027-08-24', '2027-08-25'],
    ['ganesh', '2027-09-04', '2027-09-05'],
    ['onam', '2027-09-12', '2027-09-12'],
    ['navratri', '2027-09-30', '2027-10-08'],
    ['dussehra', '2027-10-09', '2027-10-09'],
    ['diwali', '2027-10-28', '2027-10-30'],
    ['gurpurab', '2027-11-14', '2027-11-14'],
    // fixed every year
    ['newyear', '12-31', '01-01'],
    ['sankranti', '01-13', '01-16'],
    ['republic', '01-25', '01-26'],
    ['valentine', '02-13', '02-14'],
    ['stpatrick', '03-17', '03-17'],
    ['independence', '08-14', '08-15'],
    ['halloween', '10-30', '10-31'],
    ['christmas', '12-20', '12-26'],
    ['snow', '12-01', '12-30'],
    ['snow', '01-02', '01-31']
  ];
  function pick() {
    var q = (location.search.match(/[?&]season=([a-z]+)/) || [])[1];
    if (q) return q === 'off' ? null : q;
    var d = new Date(), y = d.getFullYear(), ymd = key(d), md = ymd.slice(5);
    var e = easter(y); if (ymd >= key(addDays(e, -2)) && ymd <= key(e)) return 'easter';
    if (ymd === key(thanksgiving(y))) return 'thanksgiving';
    for (var i = 0; i < CAL.length; i++) {
      var a = CAL[i][1], b = CAL[i][2];
      if (a.length === 10) { if (ymd >= a && ymd <= b) return CAL[i][0]; continue; }
      if (a <= b ? (md >= a && md <= b) : (md >= a || md <= b)) return CAL[i][0];
    }
    return null;
  }
  var mode = pick();
  if (!mode) return;

  var mobile = window.innerWidth < 768;
  var R = Math.random;
  var cv, ctx, W, H, DPR = Math.min(window.devicePixelRatio || 1, 1.5);

  /* ---------- particle layers ---------- */
  function snow(n) {
    return { n: n || (mobile ? 34 : 80),
      make: function (p, first) { p.x = R() * W; p.y = first ? R() * H : -10; p.r = 1.2 + R() * 3.2; p.vy = .35 + p.r * .18; p.sway = R() * 6.28; p.a = .55 + R() * .4; },
      step: function (p, t) { p.y += p.vy; p.x += Math.sin(t / 1400 + p.sway) * .45; if (pile && p.y > H - pileAt(p.x)) { pileAdd(p.x, p.r); return false; } return p.y < H + 10; },
      draw: function (p) { var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, 'rgba(255,255,255,' + p.a + ')'); g.addColorStop(1, 'rgba(190,210,245,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); } };
  }
  function confetti(colors) {
    return { n: mobile ? 26 : 55,
      make: function (p, first) { p.x = R() * W; p.y = first ? R() * H * -1 : -20; p.w = 6 + R() * 6; p.h = 3 + R() * 4; p.vy = .8 + R() * 1.1; p.vx = (R() - .5) * .6; p.rot = R() * 6.28; p.vr = (R() - .5) * .08; p.c = colors[(R() * colors.length) | 0]; p.f = R() * 6.28; },
      step: function (p, t) { p.y += p.vy; p.x += p.vx + Math.sin(t / 900 + p.f) * .4; p.rot += p.vr; return p.y < H + 20; },
      draw: function (p) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.rot * 2)); ctx.fillStyle = p.c; ctx.globalAlpha = .85; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); } };
  }
  function petals(colors, n) { // falling petals or leaves
    return { n: n || (mobile ? 18 : 36),
      make: function (p, first) { p.x = R() * W; p.y = first ? R() * H : -20; p.s = 6 + R() * 7; p.vy = .5 + R() * .7; p.rot = R() * 6.28; p.vr = (R() - .5) * .04; p.f = R() * 6.28; p.c = colors[(R() * colors.length) | 0]; },
      step: function (p, t) { p.y += p.vy; p.x += Math.sin(t / 1100 + p.f) * .8; p.rot += p.vr; return p.y < H + 20; },
      draw: function (p) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.globalAlpha = .85; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .45, 0, 0, 6.283); ctx.fill(); ctx.globalAlpha = .35; ctx.strokeStyle = '#fff'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.lineTo(p.s, 0); ctx.stroke(); ctx.restore(); } };
  }
  function rising(kind, colors, n) { // lanterns, hearts, sparks, diyas float upwards
    return { n: n || (mobile ? 10 : 20),
      make: function (p, first) { p.x = R() * W; p.y = first ? H * (.2 + R() * .9) : H + 40; p.s = (kind === 'spark' ? 2 : 9) + R() * (kind === 'spark' ? 2 : 10); p.vy = .3 + R() * .45; p.f = R() * 6.28; p.c = colors[(R() * colors.length) | 0]; },
      step: function (p, t) { p.y -= p.vy; p.x += Math.sin(t / 1500 + p.f) * .35; p.fl = .75 + Math.sin(t / 180 + p.f) * .25; return p.y > -40; },
      draw: function (p) {
        var s = p.s, x = p.x, y = p.y;
        var g = ctx.createRadialGradient(x, y, 0, x, y, s * 3); g.addColorStop(0, 'rgba(' + p.c + ',' + .35 * p.fl + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 3, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(' + p.c + ',.92)';
        if (kind === 'lantern') { ctx.beginPath(); ctx.ellipse(x, y, s * .7, s, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = 'rgba(255,230,160,.55)'; ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * .22); ctx.fillRect(x - s * .35, y + s * .9, s * .7, s * .22); }
        else if (kind === 'heart') { ctx.beginPath(); ctx.moveTo(x, y + s * .6); ctx.bezierCurveTo(x - s * 1.2, y - s * .2, x - s * .5, y - s * 1.1, x, y - s * .35); ctx.bezierCurveTo(x + s * .5, y - s * 1.1, x + s * 1.2, y - s * .2, x, y + s * .6); ctx.fill(); }
        else if (kind === 'diya') { ctx.beginPath(); ctx.moveTo(x - s * .55, y - s * .7); ctx.lineTo(x + s * .55, y - s * .7); ctx.lineTo(x + s * .4, y + s * .7); ctx.lineTo(x - s * .4, y + s * .7); ctx.closePath(); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(x, y, s * .6, 0, 6.283); ctx.fill(); }
      } };
  }
  function holi() {
    return { n: mobile ? 16 : 32,
      make: function (p, first) { var c = ['255,77,141', '255,190,11', '58,134,255', '6,214,160', '131,56,236', '251,86,7']; p.c = c[(R() * c.length) | 0]; p.r = 18 + R() * 46; p.x = R() * W; p.y = first ? R() * H : H + p.r; p.vy = .25 + R() * .5; p.f = R() * 6.28; p.a = .1 + R() * .14; },
      step: function (p, t) { p.y -= p.vy; p.x += Math.sin(t / 1600 + p.f) * .5; return p.y > -p.r; },
      draw: function (p) { var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, 'rgba(' + p.c + ',' + p.a * 2 + ')'); g.addColorStop(1, 'rgba(' + p.c + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); } };
  }
  function kites() {
    return { n: mobile ? 4 : 7,
      make: function (p, first) { var cols = [['#ff4d6d', '#ffd166'], ['#3a86ff', '#ffbe0b'], ['#06d6a0', '#ef476f'], ['#8338ec', '#ffbe0b'], ['#fb5607', '#3a86ff']]; p.c = cols[(R() * cols.length) | 0]; p.s = 18 + R() * 22; p.x = R() * W; p.y = first ? H * (.3 + R() * .8) : H + 60; p.vy = .35 + R() * .45; p.vx = .15 + R() * .35; p.f = R() * 6.28; p.tail = []; },
      step: function (p, t) { p.y -= p.vy; p.x += p.vx + Math.sin(t / 1300 + p.f) * .6; p.tilt = Math.sin(t / 900 + p.f) * .25; p.tail.unshift([p.x, p.y + p.s * 1.1]); if (p.tail.length > 26) p.tail.pop(); return p.y > -80 && p.x < W + 80; },
      draw: function (p) {
        ctx.strokeStyle = 'rgba(120,120,140,.45)'; ctx.lineWidth = 1; ctx.beginPath();
        p.tail.forEach(function (q, i) { var w = Math.sin(i * .5) * 4; i ? ctx.lineTo(q[0] + w, q[1] + i * 1.8) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.tilt); var s = p.s;
        ctx.fillStyle = p.c[0]; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .75, 0); ctx.lineTo(0, s * 1.1); ctx.lineTo(-s * .75, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = p.c[1]; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .75, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
      } };
  }
  function stars() { // twinkling stars for Eid nights
    return { n: mobile ? 22 : 45,
      make: function (p) { p.x = R() * W; p.y = R() * H * .6; p.s = .8 + R() * 1.8; p.f = R() * 6.28; },
      step: function () { return true; },
      draw: function (p) { var a = .35 + .45 * Math.abs(Math.sin(now / 900 + p.f)); ctx.fillStyle = 'rgba(255,236,170,' + a + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill(); } };
  }
  function bats() {
    return { n: mobile ? 4 : 8,
      make: function (p, first) { p.x = first ? R() * W : -40; p.y = H * (.08 + R() * .45); p.s = 8 + R() * 8; p.vx = .8 + R() * 1.2; p.f = R() * 6.28; },
      step: function (p, t) { p.x += p.vx; p.y += Math.sin(t / 500 + p.f) * .5; p.w = Math.sin(t / 90 + p.f); return p.x < W + 40; },
      draw: function (p) { var s = p.s, w = p.w * s * .6; ctx.fillStyle = 'rgba(20,16,30,.85)'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x - s, p.y - w - s * .3, p.x - s * 1.8, p.y - w); ctx.quadraticCurveTo(p.x - s, p.y + s * .1, p.x, p.y + s * .3); ctx.quadraticCurveTo(p.x + s, p.y + s * .1, p.x + s * 1.8, p.y - w); ctx.quadraticCurveTo(p.x + s, p.y - w - s * .3, p.x, p.y); ctx.fill(); } };
  }

  /* ---------- themes ---------- */
  var GOLD = '255,196,90', SAFF = '#ff9933', TRI = ['#ff9933', '#ffffff', '#138808', '#ff9933', '#138808', '#000080'];
  var MARIGOLD = ['#ff9f1c', '#ffbf00', '#ff7b00', '#ffd166'];
  var T = {
    christmas: { greet: 'Merry Christmas', dot: '#e63946', layers: [snow(mobile ? 40 : 90)], xmas: true },
    snow: { layers: [snow()] },
    newyear: { greet: 'Happy New Year', dot: '#ffd60a', layers: [confetti(['#ffd60a', '#ff4d6d', '#3a86ff', '#06d6a0', '#ffffff', '#c77dff'])], bursts: true },
    sankranti: { greet: 'Happy Sankranti & Pongal', dot: '#ffbe0b', layers: [kites()] },
    republic: { greet: 'Happy Republic Day', dot: SAFF, layers: [confetti(TRI)] },
    independence: { greet: 'Happy Independence Day', dot: SAFF, layers: [confetti(TRI)] },
    valentine: { greet: "Happy Valentine's Day", dot: '#ff4d6d', layers: [rising('heart', ['255,77,109', '255,133,161', '255,182,193'])] },
    lunarny: { greet: 'Happy Lunar New Year', dot: '#e63946', layers: [rising('lantern', ['230,57,70', '255,80,60']), confetti(['#e63946', '#ffd166'])], bursts: true },
    shivaratri: { greet: 'Happy Maha Shivaratri', dot: '#8ecae6', layers: [rising('spark', ['142,202,230', '255,255,255'], mobile ? 24 : 50)] },
    eid: { greet: 'Eid Mubarak', dot: '#2a9d8f', layers: [stars(), rising('lantern', [GOLD, '255,170,60'], mobile ? 6 : 12)], moon: true },
    eidadha: { greet: 'Eid al-Adha Mubarak', dot: '#2a9d8f', layers: [stars(), rising('lantern', [GOLD, '255,170,60'], mobile ? 6 : 12)], moon: true },
    holi: { greet: 'Happy Holi', dot: '#ff4d8d', layers: [holi()] },
    stpatrick: { greet: "Happy St Patrick's Day", dot: '#2fbf71', layers: [confetti(['#2fbf71', '#169b62', '#ffffff', '#ffd166'])] },
    easter: { greet: 'Happy Easter', dot: '#c77dff', layers: [petals(['#ffd6e0', '#c7f9cc', '#fff3b0', '#cdb4db', '#a2d2ff'])] },
    ugadi: { greet: 'Happy Ugadi', dot: '#ffbf00', layers: [petals(MARIGOLD.concat(['#7cb518']))] },
    rakhi: { greet: 'Happy Raksha Bandhan', dot: '#ff6b9d', layers: [confetti(['#ff6b9d', '#ffd166', '#ff9f1c', '#ffffff'])] },
    janmashtami: { greet: 'Happy Janmashtami', dot: '#3a86ff', layers: [petals(['#3a86ff', '#06d6a0', '#ffd166', '#2ec4b6'])] },
    ganesh: { greet: 'Happy Ganesh Chaturthi', dot: '#ff7b00', layers: [petals(MARIGOLD.concat(['#e63946']))] },
    onam: { greet: 'Happy Onam', dot: '#ffbf00', layers: [petals(['#ffbf00', '#ff7b00', '#e63946', '#ffffff', '#7cb518', '#c77dff'])] },
    navratri: { greet: 'Happy Navratri', dot: '#ff006e', layers: [confetti(['#ff006e', '#ffbe0b', '#8338ec', '#3a86ff', '#06d6a0', '#fb5607'])] },
    dussehra: { greet: 'Happy Dussehra', dot: '#ff7b00', layers: [petals(MARIGOLD), rising('spark', [GOLD], mobile ? 14 : 30)] },
    diwali: { greet: 'Happy Diwali', dot: '#ffb703', layers: [rising('diya', ['255,170,70', '255,150,50'])], bursts: true },
    gurpurab: { greet: 'Happy Gurpurab', dot: '#ffb703', layers: [rising('diya', ['255,170,70'], mobile ? 8 : 14), rising('spark', [GOLD], mobile ? 12 : 24)] },
    halloween: { greet: 'Happy Halloween', dot: '#ff7b00', layers: [bats(), rising('spark', ['255,123,0'], mobile ? 10 : 20)] },
    thanksgiving: { greet: 'Happy Thanksgiving', dot: '#d9822b', layers: [petals(['#d9822b', '#bc4b51', '#f4a259', '#8c5e3c', '#e9c46a'])] }
  };
  var th = T[mode];
  if (!th) return;

  /* ---------- styles for greeting, hats, snowman button ---------- */
  var css = '' +
    '.cs-fest{position:fixed;left:18px;bottom:18px;z-index:9001;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:999px;background:rgba(12,14,18,.82);border:1px solid rgba(255,255,255,.12);color:#eef1f4;font:600 14px/1.2 Inter,"Segoe UI",system-ui,sans-serif;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 12px 30px rgba(0,0,0,.35);opacity:0;transform:translateY(10px);transition:opacity .6s,transform .6s}' +
    '.cs-fest.on{opacity:1;transform:none}.cs-fest i{width:8px;height:8px;border-radius:50%;flex:none}' +
    '.cs-fest small{font:500 11px/1 Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#8a939c;margin-left:2px}' +
    '.cs-fest button{all:unset;cursor:pointer;font:600 12px/1 Inter,"Segoe UI",system-ui,sans-serif;padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;transition:background .2s}' +
    '.cs-fest button:hover{background:rgba(255,255,255,.2)}.cs-fest .x{padding:6px 9px;background:none;color:#8a939c}' +
    '.cs-hat{position:relative;display:inline-block}' +
    '.cs-hat:before{content:"";position:absolute;left:-.2em;top:-.66em;width:1.1em;height:.86em;transform:rotate(-14deg);pointer-events:none;background:no-repeat center/contain url("data:image/svg+xml,' +
    encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 44"><path d="M6 34 C8 16 22 4 40 6 C50 7 56 14 54 24 C48 20 40 19 34 22 C28 25 26 30 26 34 Z" fill="#e63946"/><rect x="4" y="31" width="34" height="9" rx="4.5" fill="#fff"/><circle cx="52" cy="26" r="5.5" fill="#fff"/></svg>') + '")}' +
    '@media (max-width:767px){.cs-fest{left:50%;right:auto;bottom:auto;top:74px;transform:translate(-50%,-8px);padding:7px 8px 7px 14px;font-size:13px;white-space:nowrap}.cs-fest.on{transform:translate(-50%,0)}.cs-fest small{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function hats() {
    ['.logo-text-code', '.logo-text-serve'].forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        var n = el.firstChild; if (!n || n.nodeType !== 3 || !n.nodeValue.trim() || el.querySelector('.cs-hat')) return;
        var s = n.nodeValue, i = s.search(/\S/), sp = document.createElement('span'); sp.className = 'cs-hat'; sp.textContent = s.charAt(i);
        el.insertBefore(document.createTextNode(s.slice(0, i)), n); el.insertBefore(sp, n); n.nodeValue = s.slice(i + 1);
      });
    });
  }

  function greeting() {
    if (!th.greet) return;
    try { if (sessionStorage.getItem('cs-fest-x') === mode) return; } catch (e) {}
    var g = document.createElement('div'); g.className = 'cs-fest'; g.setAttribute('role', 'status');
    g.innerHTML = '<i style="background:' + th.dot + ';box-shadow:0 0 10px ' + th.dot + '"></i><span>' + th.greet + ' <small>from CodeServe</small></span>' +
      (th.xmas && !reduced ? '<button type="button" class="sm">Build a snowman</button>' : '') + '<button type="button" class="x" aria-label="Close">&#10005;</button>';
    document.body.appendChild(g); setTimeout(function () { g.classList.add('on'); }, 60);
    g.querySelector('.x').onclick = function () { g.classList.remove('on'); setTimeout(function () { g.remove(); }, 600); try { sessionStorage.setItem('cs-fest-x', mode); } catch (e) {} };
    var b = g.querySelector('.sm'); if (b) b.onclick = function () { addSnowmanPart(); b.textContent = snowmen.length && snowmen[snowmen.length - 1].parts < 4 ? 'Keep building' : 'Build another'; };
  }

  /* ---------- Christmas: snow pile, sleigh, gifts, snowmen ---------- */
  var pile = null, BIN = 6, PMAX = 0, gifts = [], sleigh = null, nextSleigh = 6000, snowmen = [], built = 0;
  function pileAt(x) { var i = Math.max(0, Math.min(pile.length - 1, (x / BIN) | 0)); return pile[i]; }
  function pileAdd(x, r) { var i = (x / BIN) | 0; for (var k = -2; k <= 2; k++) { var j = i + k; if (j >= 0 && j < pile.length) pile[j] = Math.min(PMAX, pile[j] + r * .5 * (1 - Math.abs(k) * .3)); } }
  function drawPile() {
    ctx.fillStyle = 'rgba(240,246,255,.92)'; ctx.beginPath(); ctx.moveTo(0, H);
    for (var i = 0; i < pile.length; i++) { var a = pile[Math.max(0, i - 1)], b = pile[i], c = pile[Math.min(pile.length - 1, i + 1)]; ctx.lineTo(i * BIN, H - (a + b * 2 + c) / 4); }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }
  function launchSleigh() { sleigh = { x: -220, y: H * (.12 + R() * .16), v: mobile ? 2.2 : 2.8, drops: 2 + ((R() * 3) | 0), nextDrop: W * (.15 + R() * .2) }; }
  function drawSleigh(s, t) {
    var x = s.x, y = s.y + Math.sin(t / 600) * 8, gal = Math.sin(t / 110);
    ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255,255,255,.6)'; ctx.shadowBlur = 10;
    // reindeer (two, ahead of the sleigh)
    for (var r = 0; r < 2; r++) {
      var rx = 120 + r * 62, ry = -10 + r * -6 + Math.sin(t / 300 + r) * 3, L = gal * (r ? -1 : 1);
      ctx.fillStyle = '#c9a27a'; ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(rx, ry, 18, 8, -.08, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.moveTo(rx + 14, ry - 4); ctx.lineTo(rx + 24, ry - 16); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(rx + 28, ry - 19, 7, 5, .3, 0, 6.283); ctx.fill();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 26, ry - 23); ctx.lineTo(rx + 22, ry - 34); ctx.lineTo(rx + 16, ry - 38); ctx.moveTo(rx + 23, ry - 30); ctx.lineTo(rx + 29, ry - 37); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(rx - 12, ry + 5); ctx.lineTo(rx - 16 - L * 6, ry + 20); ctx.moveTo(rx + 12, ry + 5); ctx.lineTo(rx + 16 + L * 6, ry + 20); ctx.stroke();
      if (!r) { ctx.fillStyle = '#ff3b3b'; ctx.beginPath(); ctx.arc(rx + 35, ry - 18, 2.6, 0, 6.283); ctx.fill(); }
    }
    // reins
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,215,140,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(40, -18); ctx.quadraticCurveTo(90, -2, 132, -12); ctx.stroke();
    // sleigh
    ctx.shadowBlur = 12; ctx.fillStyle = '#d62839'; ctx.beginPath(); ctx.moveTo(-50, -26); ctx.lineTo(28, -26); ctx.quadraticCurveTo(48, -26, 44, -6); ctx.lineTo(36, 4); ctx.lineTo(-40, 4); ctx.quadraticCurveTo(-56, -6, -50, -26); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-54, 14); ctx.lineTo(40, 14); ctx.quadraticCurveTo(56, 14, 58, 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, 4); ctx.lineTo(-30, 14); ctx.moveTo(20, 4); ctx.lineTo(20, 14); ctx.stroke();
    // gift sack + Santa
    ctx.fillStyle = '#8d6e63'; ctx.beginPath(); ctx.arc(-34, -32, 14, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#d62839'; ctx.beginPath(); ctx.ellipse(4, -38, 13, 15, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffe0c2'; ctx.beginPath(); ctx.arc(8, -58, 7, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8, -52, 7, 0, 3.14); ctx.fill();
    ctx.fillStyle = '#d62839'; ctx.beginPath(); ctx.moveTo(0, -61); ctx.quadraticCurveTo(8, -78, 20, -70); ctx.lineTo(16, -60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(-1, -64, 18, 4); ctx.beginPath(); ctx.arc(21, -70, 3, 0, 6.283); ctx.fill();
    ctx.restore();
    // sparkle trail
    for (var k = 0; k < 6; k++) { ctx.fillStyle = 'rgba(255,230,160,' + (.5 - k * .08) + ')'; ctx.beginPath(); ctx.arc(x - 60 - k * 16 + Math.sin(t / 90 + k) * 3, y + 10 + Math.sin(t / 200 + k) * 6, 2.2 - k * .3, 0, 6.283); ctx.fill(); }
  }
  var GIFT_C = [['#e63946', '#ffd166'], ['#3a86ff', '#ffffff'], ['#2a9d8f', '#ffd166'], ['#ffd166', '#e63946'], ['#8338ec', '#ffffff']];
  function dropGift(x, y) { gifts.push({ x: x, y: y, vy: 0, s: 14 + R() * 8, c: GIFT_C[(R() * GIFT_C.length) | 0], rot: (R() - .5) * .6, landed: false, life: 1 }); if (gifts.length > 14) gifts[0].fade = true; }
  function drawGift(g) {
    ctx.save(); ctx.globalAlpha = g.life; ctx.translate(g.x, g.y); ctx.rotate(g.rot); var s = g.s;
    ctx.fillStyle = g.c[0]; ctx.fillRect(-s / 2, -s / 2, s, s); ctx.fillStyle = g.c[1]; ctx.fillRect(-s * .09, -s / 2, s * .18, s); ctx.fillRect(-s / 2, -s * .09, s, s * .18);
    ctx.strokeStyle = g.c[1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-s * .16, -s * .62, s * .17, s * .1, -.4, 0, 6.283); ctx.ellipse(s * .16, -s * .62, s * .17, s * .1, .4, 0, 6.283); ctx.stroke();
    ctx.restore();
  }
  function addSnowmanPart() {
    var sm = snowmen[snowmen.length - 1];
    if (!sm || sm.parts >= 4) { if (snowmen.length >= (mobile ? 2 : 4)) snowmen.shift(); var SL = mobile ? [.28, .66] : [.36, .5, .64, .43]; sm = { x: W * SL[built++ % SL.length], parts: 0, born: [] }; snowmen.push(sm); }
    sm.parts++; sm.born[sm.parts] = now;
  }
  function drawSnowman(sm) {
    var base = H - pileAt(sm.x) + 6, sc = mobile ? .8 : 1, x = sm.x;
    function pop(i) { var k = Math.min(1, (now - sm.born[i]) / 350); return k < 1 ? 1 + Math.sin(k * 3.14) * .15 : 1; }
    ctx.save(); ctx.translate(x, base); ctx.scale(sc, sc);
    var balls = [[0, -22, 24], [0, -60, 18], [0, -88, 13]];
    for (var i = 1; i <= Math.min(3, sm.parts); i++) {
      var b = balls[i - 1], p = pop(i); ctx.fillStyle = '#f5f9ff'; ctx.shadowColor = 'rgba(160,190,255,.5)'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(b[0], b[1], b[2] * p, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
      if (i === 2) { ctx.fillStyle = '#263238'; [-66, -56].forEach(function (yy) { ctx.beginPath(); ctx.arc(0, yy, 2.2, 0, 6.283); ctx.fill(); }); }
    }
    if (sm.parts >= 3) { ctx.fillStyle = '#263238'; ctx.beginPath(); ctx.arc(-4.5, -91, 1.8, 0, 6.283); ctx.arc(4.5, -91, 1.8, 0, 6.283); ctx.fill(); }
    if (sm.parts >= 4) {
      var p4 = pop(4);
      ctx.fillStyle = '#ff7b00'; ctx.beginPath(); ctx.moveTo(0, -87); ctx.lineTo(12 * p4, -85); ctx.lineTo(0, -83); ctx.fill();
      ctx.fillStyle = '#e63946'; ctx.fillRect(-15, -76, 30, 6); ctx.fillRect(6, -76, 7, 18);
      ctx.fillStyle = '#1d2228'; ctx.fillRect(-15, -103, 30, 4); ctx.fillRect(-10, -122 * p4 + 0, 20, 20 * p4);
      ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-17, -62); ctx.lineTo(-36, -76); ctx.moveTo(17, -62); ctx.lineTo(36, -76); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- fireworks ---------- */
  var extra = [];
  function burst() {
    var x = W * (.15 + R() * .7), y = H * (.12 + R() * .35), hue = (R() * 360) | 0, n = mobile ? 28 : 46;
    if (mode === 'diwali') hue = 30 + R() * 25 | 0;
    for (var i = 0; i < n; i++) { var a = 6.283 * i / n, v = 1.6 + R() * 2.2; extra.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c: 'hsl(' + (hue + R() * 40 | 0) + ',100%,65%)' }); }
  }

  /* ---------- loop ---------- */
  var layers = [], running = true, last = 0, nextBurst = 1200, endAt = mobile && !th.xmas ? 40000 : 0, t0 = 0, raf = 0, now = 0;
  function size() {
    W = window.innerWidth; H = window.innerHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (th.xmas) { var n = Math.ceil(W / BIN) + 1, old = pile || []; pile = []; for (var i = 0; i < n; i++) pile.push(old[i] || 0); PMAX = mobile ? 22 : 34; }
  }
  function moon() {
    var x = W - (mobile ? 60 : 120), y = mobile ? 90 : 120, r = mobile ? 22 : 34;
    var g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 3); g.addColorStop(0, 'rgba(255,230,160,.25)'); g.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(255,236,170,.95)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x + r * .45, y - r * .2, r * .9, 0, 6.283); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (!t0) t0 = t;
    if (t - last < 30) return; // ~33 fps saves battery
    last = t; now = t;
    ctx.clearRect(0, 0, W, H);
    var stopping = endAt && t - t0 > endAt, alive = 0;
    if (th.moon) moon();
    layers.forEach(function (L) {
      for (var i = L.parts.length - 1; i >= 0; i--) {
        var p = L.parts[i];
        if (!L.fx.step(p, t)) { if (stopping) { L.parts.splice(i, 1); continue; } L.fx.make(p, false); }
        L.fx.draw(p);
      }
      alive += L.parts.length;
    });
    if (th.bursts && !stopping && t - t0 > nextBurst) { burst(); nextBurst = t - t0 + 2200 + R() * 2600; }
    for (var k = extra.length - 1; k >= 0; k--) {
      var e = extra[k]; e.x += e.vx; e.y += e.vy; e.vy += .035; e.vx *= .985; e.life -= .016;
      if (e.life <= 0) { extra.splice(k, 1); continue; }
      ctx.globalAlpha = e.life; ctx.fillStyle = e.c; ctx.beginPath(); ctx.arc(e.x, e.y, 2, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (th.xmas) {
      if (!sleigh && t - t0 > nextSleigh) launchSleigh();
      if (sleigh) {
        sleigh.x += sleigh.v; drawSleigh(sleigh, t);
        if (sleigh.drops > 0 && sleigh.x > sleigh.nextDrop) { dropGift(sleigh.x - 34, sleigh.y - 20); sleigh.drops--; sleigh.nextDrop += W * (.15 + R() * .2); }
        if (sleigh.x > W + 260) { sleigh = null; nextSleigh = t - t0 + 22000 + R() * 14000; }
      }
      for (var g = gifts.length - 1; g >= 0; g--) {
        var G = gifts[g];
        if (!G.landed) { G.vy = Math.min(G.vy + .06, 3.2); G.y += G.vy; G.x += Math.sin(t / 300 + g) * .6; var gy = H - pileAt(G.x) - G.s * .4; if (G.y >= gy) { G.y = gy; G.landed = true; } }
        if (G.fade) { G.life -= .02; if (G.life <= 0) { gifts.splice(g, 1); continue; } }
        drawGift(G);
      }
      drawPile();
      snowmen.forEach(drawSnowman);
    }
    if (stopping && !alive && !extra.length) { cancelAnimationFrame(raf); cv.remove(); }
  }
  function start() {
    if (th.xmas) hats();
    greeting();
    if (reduced) return;
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9000;opacity:0;transition:opacity 1.5s ease';
    ctx = cv.getContext('2d');
    document.body.appendChild(cv); size();
    th.layers.forEach(function (fx) { var L = { fx: fx, parts: [] }; for (var i = 0; i < fx.n; i++) { var p = {}; fx.make(p, true); L.parts.push(p); } layers.push(L); });
    raf = requestAnimationFrame(frame);
    setTimeout(function () { cv.style.opacity = '1'; }, 50);
    window.addEventListener('resize', function () { if (cv.isConnected) size(); });
    document.addEventListener('visibilitychange', function () {
      if (!cv.isConnected) return;
      if (document.hidden) { cancelAnimationFrame(raf); running = false; }
      else if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); }
    });
  }
  // wait for the page (and the preloader) before starting
  if (document.readyState === 'complete') setTimeout(start, 1800);
  else window.addEventListener('load', function () { setTimeout(start, 1800); });
})();
