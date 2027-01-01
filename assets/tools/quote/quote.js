/* CodeServe free quotation maker. Everything stays in this browser: nothing typed here is sent to a server or to analytics.
   WhatsApp chats are opened with window.open (never an <a href>) so customer numbers are not picked up by link tracking. */
(function () {
    'use strict';
    var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var BASE = 'assets/tools/quote/', KEY = 'cs-quotes-v1';
    var CUR = { INR: ['₹', 'en-IN', '91'], GBP: ['£', 'en-GB', '44'], USD: ['$', 'en-US', '1'], EUR: ['€', 'en-IE', ''], AED: ['AED ', 'en-GB', '971'], AUD: ['A$', 'en-AU', '61'], BDT: ['BDT ', 'en-IN', '880'], CAD: ['C$', 'en-CA', '1'], CHF: ['CHF ', 'en-GB', '41'], GHS: ['GHS ', 'en-GB', '233'], JPY: ['¥', 'en-US', '81'], KES: ['KES ', 'en-GB', '254'], KWD: ['KWD ', 'en-GB', '965'], LKR: ['LKR ', 'en-GB', '94'], MYR: ['RM ', 'en-GB', '60'], NGN: ['₦', 'en-GB', '234'], NPR: ['NPR ', 'en-IN', '977'], NZD: ['NZ$', 'en-NZ', '64'], OMR: ['OMR ', 'en-GB', '968'], PHP: ['₱', 'en-US', '63'], PKR: ['PKR ', 'en-IN', '92'], QAR: ['QAR ', 'en-GB', '974'], SAR: ['SAR ', 'en-GB', '966'], SGD: ['S$', 'en-SG', '65'], ZAR: ['R', 'en-GB', '27'] };
    var DEC = { JPY: 0, KWD: 3, OMR: 3 };
    var INKS = [['#17352e', 'Bottle green'], ['#1a1d1c', 'Black'], ['#7d1f2b', 'Oxblood'], ['#1f3a7a', 'Ink blue'], ['#a2430f', 'Rust']];
    var TITLES = { q: 'Quotation', i: 'Invoice', r: 'Receipt' };
    var TAXN = { gst: 'GST', gstx: 'GST', vat: 'VAT', sales: 'Sales tax' }, RATE = { gst: 18, gstx: 10, vat: 20, sales: 8 };
    var track = function (n) { if (typeof window.gtag === 'function') window.gtag('event', n, { tool: 'quotation_maker' }); };

    /* ---------- data ---------- */
    var store = { docs: [], cur: null, logo: '', seq: { q: 0, i: 0, r: 0 } }, saveOK = true;
    try { var raw = JSON.parse(localStorage.getItem(KEY)); if (raw && Array.isArray(raw.docs)) store = Object.assign(store, raw); } catch (e) { /* start fresh */ }
    function iso(add) { var d = new Date(); d.setDate(d.getDate() + (add || 0)); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
    function guess() {
        var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
        var m = { 'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Europe/London': 'GBP', 'Asia/Dubai': 'AED', 'Africa/Lagos': 'NGN', 'Asia/Singapore': 'SGD', 'Asia/Karachi': 'PKR', 'Asia/Dhaka': 'BDT', 'Africa/Nairobi': 'KES', 'Africa/Johannesburg': 'ZAR', 'Asia/Kuala_Lumpur': 'MYR', 'Asia/Manila': 'PHP', 'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD', 'Asia/Muscat': 'OMR', 'Asia/Colombo': 'LKR', 'Asia/Kathmandu': 'NPR', 'Asia/Tokyo': 'JPY', 'Africa/Accra': 'GHS', 'Europe/Zurich': 'CHF', 'Pacific/Auckland': 'NZD', 'America/Toronto': 'CAD', 'America/Vancouver': 'CAD' };
        return m[z] || (/^Australia\//.test(z) ? 'AUD' : /^Europe\//.test(z) ? 'EUR' : 'USD');
    }
    function nextNum(s) { store.seq[s]++; return { q: 'QT-', i: 'INV-', r: 'RC-' }[s] + String(store.seq[s]).padStart(3, '0'); }
    function fresh(from) {
        var p = from || {};
        return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), stage: 'q', face: p.face || 'workshop', ink: p.ink || INKS[0][0], cur: p.cur || guess(), tax: p.tax || 'none', rate: p.rate == null ? '' : p.rate, inter: false, disc: '', made: p.made !== false,
            from: p.from || '', fromInfo: p.fromInfo || '', fromTax: p.fromTax || '', pay: p.pay || '', notes: p.notes || '', sign: p.sign || '', to: '', toInfo: '', toPhone: '', toTax: '', method: '',
            s: { q: { num: nextNum('q'), date: iso(), date2: iso(14) } }, items: [{ d: '', h: '', q: '1', p: '' }], sent: 0 };
    }
    var doc = store.docs.find(function (d) { return d.id === store.cur; }) || store.docs[0];
    if (!doc) { doc = fresh(); store.docs.unshift(doc); }
    store.cur = doc.id;
    var used = function (d) { return !!(d.to || d.items.some(function (i) { return i.d || i.p; })); };
    var st; function save() { clearTimeout(st); st = setTimeout(flush, 250); }
    function flush() {
        clearTimeout(st);
        try { localStorage.setItem(KEY, JSON.stringify(store)); if (!saveOK) { saveOK = true; note(); } } catch (e) { saveOK = false; note(); }
    }
    function note() { $('#drawerNote').textContent = saveOK ? 'Your papers are saved here on this device. We never see them.' : 'This browser is not letting us save. Download your PDF before you close this page.'; }
    addEventListener('pagehide', flush);

    /* ---------- money, in whole minor units ---------- */
    function n(v) { var x = parseFloat(String(v == null ? '' : v).replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : 0; }
    function dec(d) { return DEC[d.cur] == null ? 2 : DEC[d.cur]; }
    function rnd(x) { return Math.sign(x) * Math.round(Math.abs(x) + 1e-7); }
    function calc(d) {
        var k = Math.pow(10, dec(d)), lines = d.items.map(function (i) { return rnd(n(i.q) * n(i.p) * k); });
        var sub = lines.reduce(function (a, b) { return a + b; }, 0), disc = rnd(sub * Math.min(100, Math.max(0, n(d.disc))) / 100), net = sub - disc, r = Math.max(0, n(d.rate)), tax = [], t = 0;
        if (d.tax === 'gst' && !d.inter) { t = rnd(net * r / 200); tax = [['CGST ' + trim(r / 2) + '%', t], ['SGST ' + trim(r / 2) + '%', t]]; t *= 2; }
        else if (d.tax !== 'none') { t = rnd(net * r / 100); tax = [[(d.tax === 'gst' ? 'IGST' : TAXN[d.tax]) + ' ' + trim(r) + '%', t]]; }
        return { lines: lines, sub: sub, disc: disc, tax: tax, total: net + t };
    }
    function trim(x) { return String(Math.round(x * 1000) / 1000); }
    function money(v, d) { var k = dec(d), c = CUR[d.cur]; return (v < 0 ? '-' : '') + c[0] + (Math.abs(v) / Math.pow(10, k)).toLocaleString(c[1], { minimumFractionDigits: k, maximumFractionDigits: k }); }
    function words(v) { // Indian system, used for rupee documents
        var A = 'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen'.split(' '), B = '. . Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety'.split(' ');
        function two(x) { return x < 20 ? A[x] : B[x / 10 | 0] + (x % 10 ? ' ' + A[x % 10] : ''); }
        function w(x) { var o = [], c = Math.floor(x / 1e7); if (c) o.push(w(c) + ' Crore'); x %= 1e7; var l = Math.floor(x / 1e5); if (l) o.push(two(l) + ' Lakh'); x %= 1e5; var t = Math.floor(x / 1e3); if (t) o.push(two(t) + ' Thousand'); x %= 1e3; var h = Math.floor(x / 100); if (h) o.push(A[h] + ' Hundred'); x %= 100; if (x) o.push(two(x)); return o.join(' ') || A[0]; }
        var r = Math.floor(v / 100), p = v % 100; return 'Rupees ' + w(r) + (p ? ' and ' + two(p) + ' Paise' : '') + ' Only';
    }
    function title(d) { return d.stage === 'i' && d.tax === 'gst' ? 'Tax invoice' : TITLES[d.stage]; }
    function niceDate(s) { if (!/^\d{4}-\d\d-\d\d$/.test(s || '')) return ''; var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
    function ref(d) { if (d.stage === 'i' && d.s.q) return ['Quotation', d.s.q.num]; if (d.stage === 'r' && d.s.i) return ['Invoice', d.s.i.num]; return null; }
    function taxLabel(d) { return d.tax === 'gst' ? 'GSTIN' : d.tax === 'vat' ? 'VAT number' : d.tax === 'gstx' ? 'GST number' : 'Tax number'; }

    /* ---------- screen ---------- */
    var paper = $('#paper'), stage3 = ['num', 'date', 'date2'];
    function grow(t) { if (window.CSS && CSS.supports && CSS.supports('field-sizing', 'content')) return; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
    function el(tag, attrs, kids) { var e = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }); (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
    function rows(focus) {
        var box = $('#rows'); box.textContent = ''; $('#items').classList.toggle('hsn', doc.tax === 'gst'); $('.hs').hidden = doc.tax !== 'gst';
        doc.items.forEach(function (it, i) {
            var num = i + 1, mk = function (k, lab, ph, cls) { var f = el('input', { 'data-i': k, 'aria-label': lab + ', line ' + num, placeholder: ph, maxlength: 16, autocomplete: 'off' }); if (cls) f.className = cls; if (k !== 'h') f.inputMode = 'decimal'; f.value = it[k]; return f; };
            var t = el('textarea', { 'data-i': 'd', rows: 1, maxlength: 400, 'aria-label': 'Description, line ' + num, placeholder: i ? 'Next item or service' : 'Item or service' }); t.value = it.d;
            var kids = [el('label', { 'class': 'desc' }, [t])];
            if (doc.tax === 'gst') kids.push(el('label', { 'class': 'h', 'data-l': 'HSN/SAC' }, [mk('h', 'HSN or SAC code', 'Code', 'r')]));
            kids.push(el('label', { 'data-l': 'Qty' }, [mk('q', 'Quantity', '1', 'r')]), el('label', { 'data-l': 'Price' }, [mk('p', 'Price', '0', 'r')]), el('div', { 'class': 'amt' }));
            if (doc.items.length > 1) kids.push(el('button', { type: 'button', 'class': 'del', 'aria-label': 'Remove line ' + num, text: '×' }));
            var r = el('div', { 'class': 'it' }, kids); r.dataset.n = i; box.appendChild(r); grow(t);
        });
        if (focus != null) { var f = $$('#rows textarea')[focus]; if (f) f.focus(); }
    }
    function sums() {
        var c = calc(doc); $$('#rows .amt').forEach(function (e, i) { e.textContent = money(c.lines[i], doc); });
        var s = $('#sum');
        if (!$('.grand', s)) {
            s.innerHTML = '<div class="l-sub"><span>Subtotal</span><output></output></div><div class="l-disc"><span>Discount <input class="pct" id="disc" inputmode="decimal" aria-label="Discount percent" placeholder="0" maxlength="6"> %</span><output></output></div><div class="l-rate"><span><span id="rateLab"></span> <input class="pct" id="rate" inputmode="decimal" aria-label="Tax rate percent" maxlength="6"> %</span><output></output></div><div class="l-t1"><span></span><output></output></div><div class="l-t2"><span></span><output></output></div><div class="grand"><span id="totLab"></span><output aria-live="polite"></output></div>';
        }
        $('.l-sub output').textContent = money(c.sub, doc); $('.l-disc output').textContent = c.disc ? money(-c.disc, doc) : ''; $('.l-disc').classList.toggle('printhide', !c.disc);
        var split = c.tax.length === 2; $('.l-rate').hidden = doc.tax === 'none'; $('#rateLab').textContent = doc.tax === 'gst' ? (doc.inter ? 'IGST' : 'GST') : TAXN[doc.tax] || ''; $('.l-rate output').textContent = !split && c.tax[0] ? money(c.tax[0][1], doc) : ''; $('.l-rate').classList.toggle('printhide', split);
        ['.l-t1', '.l-t2'].forEach(function (q, i) { $(q).hidden = !split; if (split) { $(q + ' span').textContent = c.tax[i][0]; $(q + ' output').textContent = money(c.tax[i][1], doc); } });
        $('#totLab').textContent = { q: 'Total price', i: 'Total to pay', r: 'Amount paid' }[doc.stage]; $('.grand output').textContent = money(c.total, doc);
        var w = $('#words'); w.hidden = !(doc.cur === 'INR' && c.total > 0); w.textContent = w.hidden ? '' : words(c.total);
    }
    function head() {
        var s = doc.s[doc.stage]; paper.dataset.face = doc.face; paper.style.setProperty('--ink', doc.ink); $('#title').textContent = title(doc);
        $$('.tabs button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.stage === doc.stage); });
        $$('[data-k]').forEach(function (f) { var k = f.dataset.k, v = stage3.indexOf(k) > -1 ? s[k] : doc[k]; if (f.value !== (v || '')) f.value = v || ''; if (f.tagName === 'TEXTAREA') grow(f); });
        $('#date2row').hidden = doc.stage === 'r'; $('#date2lab').textContent = doc.stage === 'q' ? 'Valid until' : 'Pay by'; $('#methodrow').hidden = doc.stage !== 'r';
        var r = ref(doc); $('#refrow').hidden = !r; if (r) { $('#reflab').textContent = r[0]; $('#ref').textContent = r[1]; }
        ['#fromTax', '#toTax'].forEach(function (q, i) { var f = $(q); f.hidden = doc.tax === 'none' || doc.tax === 'sales'; var l = (i ? 'Customer ' : 'Your ') + taxLabel(doc); f.placeholder = l; f.setAttribute('aria-label', l); });
        $('#cur').value = doc.cur; $('#tax').value = doc.tax; $('#inter').checked = doc.inter; $('#interRow').hidden = doc.tax !== 'gst'; $('#made').checked = doc.made; $('#madeLine').hidden = !doc.made;
        $$('[name=face]').forEach(function (x) { x.checked = x.value === doc.face; }); $$('[name=ink]').forEach(function (x) { x.checked = x.value === doc.ink; });
        $('[data-next]').textContent = { q: 'Customer said yes', i: 'Customer paid', r: 'Start a new quotation' }[doc.stage]; $('[data-next-short]').textContent = { q: 'Said yes', i: 'Paid', r: 'New' }[doc.stage];
        var b = $('#logoBtn'); b.textContent = ''; b.classList.toggle('has', !!store.logo); b.setAttribute('aria-label', store.logo ? 'Change or remove your logo' : 'Add your logo'); if (store.logo) b.appendChild(el('img', { src: store.logo, alt: 'Your logo' })); else b.textContent = 'Add your logo';
        var p = $('#stamp'); p.className = 'stampbox' + (doc.stage === 'r' ? ' on' : ''); p.textContent = 'Paid';
    }
    function ago(d) { var x = Math.floor((Date.now() - d.sent) / 864e5); return x < 1 ? 'Sent today' : x === 1 ? 'Sent yesterday' : 'Sent ' + x + ' days ago'; }
    function files() {
        var u = $('#files'); u.textContent = '';
        store.docs.filter(function (d) { return used(d); }).forEach(function (d) {
            var li = el('li', d.id === doc.id ? { 'class': 'cur' } : {}), o = el('button', { type: 'button', 'class': 'open' }, [el('b', { text: d.to || 'No name yet' }), el('small', { text: TITLES[d.stage] + ' ' + d.s[d.stage].num + ', ' + money(calc(d).total, d) }), el('small', { text: d.stage === 'r' ? 'Paid' : d.sent ? ago(d) : 'Not sent yet' })]);
            if (d.id === doc.id) o.setAttribute('aria-current', 'true');
            o.onclick = function () { open(d); }; var m = el('div', { 'class': 'mini' });
            if (d.sent && d.stage !== 'r') { var b = el('button', { type: 'button', text: 'Remind' }); b.onclick = function () { chat(d, remind(d)); track('tool_remind'); }; m.appendChild(b); }
            var x = el('button', { type: 'button', text: 'Delete', 'aria-label': 'Delete ' + d.s[d.stage].num }); x.onclick = function () { remove(d); }; m.appendChild(x); li.appendChild(o); li.appendChild(m); u.appendChild(li);
        });
    }
    function all(f) { rows(f); sums(); head(); files(); save(); }
    function open(d) { doc = d; store.cur = d.id; all(); paper.scrollIntoView({ block: 'nearest' }); }
    function newDoc() {
        if (!used(doc) && doc.stage === 'q') { $('[data-k=to]').focus(); return; }
        doc = fresh(doc); store.docs.unshift(doc); store.cur = doc.id; all(); paper.scrollIntoView({ block: 'start' }); $('[data-k=to]').focus({ preventScroll: true });
    }
    function remove(d) {
        var i = store.docs.indexOf(d), was = doc; store.docs.splice(i, 1);
        if (d === doc) { doc = store.docs[0] || fresh(d); if (!store.docs.length) store.docs.unshift(doc); store.cur = doc.id; }
        all(); toast(d.s[d.stage].num + ' deleted', 'Undo', function () { store.docs.splice(i, 0, d); doc = was; store.cur = doc.id; all(); });
    }
    var tt; function toast(msg, act, fn) { var t = $('#toast'); t.textContent = ''; t.appendChild(el('span', { text: msg })); if (act) { var b = el('button', { type: 'button', text: act }); b.onclick = function () { t.hidden = true; fn(); }; t.appendChild(b); } t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 7000); }
    function setStage(s, stamp) {
        if (!doc.s[s]) { doc.s[s] = { num: nextNum(s), date: iso(), date2: s === 'i' ? iso(14) : '' }; if (s !== 'q') doc.sent = 0; }
        doc.stage = s; sums(); head(); files(); save();
        if (stamp) { var p = $('#stamp'); p.textContent = stamp; p.className = 'stampbox'; void p.offsetWidth; p.classList.add(s === 'r' ? 'hit' : 'go'); if (s === 'r') p.classList.add('on'); paper.classList.remove('nudge'); void paper.offsetWidth; paper.classList.add('nudge'); paper.scrollIntoView({ block: 'start' }); }
    }

    /* ---------- typing ---------- */
    paper.addEventListener('input', function (e) {
        var f = e.target, k = f.dataset.k;
        if (k) { if (stage3.indexOf(k) > -1) doc.s[doc.stage][k] = f.value; else doc[k] = f.value; if (k === 'to' || k === 'num') files(); }
        else if (f.dataset.i) { doc.items[+f.closest('.it').dataset.n][f.dataset.i] = f.value; sums(); files(); }
        else if (f.id === 'disc' || f.id === 'rate') { doc[f.id] = f.value; sums(); files(); }
        if (f.tagName === 'TEXTAREA') grow(f); save(); libs();
    });
    paper.addEventListener('keydown', function (e) {
        var it = e.target.closest('.it'); if (e.key !== 'Enter' || !it || e.isComposing || (e.target.tagName === 'TEXTAREA' && e.shiftKey)) return;
        if (e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') return;
        e.preventDefault(); var i = +it.dataset.n;
        if (e.target.dataset.i !== 'p') { var fs = $$('input,textarea', it); fs[fs.indexOf(e.target) + 1].focus(); return; }
        if (i === doc.items.length - 1) { if (doc.items[i].d || doc.items[i].p) addRow(); } else $$('#rows textarea')[i + 1].focus();
    });
    function addRow() { doc.items.push({ d: '', h: '', q: '1', p: '' }); rows(doc.items.length - 1); sums(); save(); }
    $('#add').onclick = addRow;
    $('#rows').addEventListener('click', function (e) {
        var b = e.target.closest('.del'); if (!b) return; var i = +b.closest('.it').dataset.n, d = doc, old = d.items.splice(i, 1)[0]; rows(Math.max(0, i - 1)); sums(); files(); save();
        if (old.d || old.p) toast('Line removed', 'Undo', function () { d.items.splice(i, 0, old); if (d === doc) { rows(i); sums(); files(); } save(); });
    });
    $$('.tabs button').forEach(function (b) { b.onclick = function () { setStage(b.dataset.stage); }; });
    Object.keys(CUR).forEach(function (c) { $('#cur').appendChild(el('option', { value: c, text: c + (CUR[c][0].trim() !== c ? ' ' + CUR[c][0].trim() : '') })); });
    INKS.forEach(function (k) { var l = el('label', {}, [el('input', { type: 'radio', name: 'ink', value: k[0], 'aria-label': k[1] }), el('span', { style: '--c:' + k[0], title: k[1] })]); $('#inks').appendChild(l); });
    $('#options').addEventListener('change', function (e) {
        var f = e.target;
        if (f.name === 'face' || f.name === 'ink') doc[f.name] = f.value;
        else if (f.id === 'cur') doc.cur = f.value;
        else if (f.id === 'tax') { doc.tax = f.value; doc.rate = RATE[f.value] == null ? '' : String(RATE[f.value]); $('#rate').value = doc.rate; }
        else if (f.id === 'inter') doc.inter = f.checked; else if (f.id === 'made') doc.made = f.checked;
        all();
    });
    var pick = $('#logoFile');
    $('#logoBtn').onclick = function () { if (!store.logo) return pick.click(); ask('Your logo', 'It appears on all your papers.', [['Choose another', 'b2', function () { pick.click(); }], ['Remove it', 'b3', function () { store.logo = ''; head(); save(); }]]); };
    pick.onchange = function () {
        var f = pick.files[0]; pick.value = ''; if (!f) return; var r = new FileReader();
        r.onload = function () { var im = new Image(); im.onload = function () { var k = Math.min(1, 480 / Math.max(im.width, im.height)), c = el('canvas', { width: Math.max(1, Math.round(im.width * k)), height: Math.max(1, Math.round(im.height * k)) }); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); store.logo = c.toDataURL('image/png'); head(); save(); }; im.onerror = function () { toast('That picture could not be opened. Try a PNG or JPG.'); }; im.src = r.result; };
        r.readAsDataURL(f);
    };

    /* ---------- dialog ---------- */
    var dlg = $('#dlg');
    function ask(t, p, acts) { $('#dlgT').textContent = t; $('#dlgP').textContent = p; var a = $('#dlgA'); a.textContent = ''; acts.forEach(function (x) { var b = el('button', { type: 'button', 'class': 'btn ' + x[1], text: x[0] }); b.onclick = function () { dlg.close(); x[2](); }; a.appendChild(b); }); var c = el('button', { type: 'button', 'class': 'btn b3', text: 'Close' }); c.onclick = function () { dlg.close(); }; a.appendChild(c); if (!dlg.open) dlg.showModal(); }
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

    /* ---------- WhatsApp ---------- */
    function phone(d) { var p = d.toPhone.replace(/[^\d+]/g, ''), plus = p[0] === '+', cc = CUR[d.cur][2]; p = p.replace(/\D/g, ''); if (!p) return ''; if (plus) return p; if (/^00/.test(p)) return p.slice(2); if (!cc) return p[0] === '0' ? '' : p; if (p[0] === '0') return cc + p.slice(1); return p.length <= 10 && !(p.length > 9 && cc.length > 1 && p.indexOf(cc) === 0 && cc !== '91') ? cc + p : p; }
    function hello(d) { return 'Hello' + (d.to ? ' ' + d.to : '') + ','; }
    function message(d) { var s = d.s[d.stage], t = money(calc(d).total, d), x = d.stage === 'q' ? 'Here is our quotation ' + s.num + ' for ' + t + '.' + (s.date2 ? ' The price is valid until ' + niceDate(s.date2) + '.' : '') : d.stage === 'i' ? 'Here is invoice ' + s.num + ' for ' + t + '.' + (s.date2 ? ' Please pay by ' + niceDate(s.date2) + '.' : '') : 'Thank you. We received ' + t + '. Here is your receipt ' + s.num + '.'; return hello(d) + '\n\n' + x + (d.from ? '\n\n' + d.from : ''); }
    function remind(d) { var s = d.s[d.stage], t = money(calc(d).total, d); return hello(d) + '\n\n' + (d.stage === 'q' ? 'Did you get a chance to look at our quotation ' + s.num + ' for ' + t + '? I am happy to answer any questions or change anything.' : 'A friendly reminder about invoice ' + s.num + ' for ' + t + (s.date2 ? ', to be paid by ' + niceDate(s.date2) : '') + '. If you have already paid, please ignore this message.') + (d.from ? '\n\n' + d.from : ''); }
    function chat(d, text) { window.open('https://wa.me/' + phone(d) + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); }

    /* ---------- PDF ---------- */
    var lp; function script(u) { return new Promise(function (ok, no) { var s = el('script', { src: u }); s.onload = ok; s.onerror = function () { s.remove(); no(new Error('load')); }; document.head.appendChild(s); }); }
    function libs() { if (!lp) { lp = Promise.all([script(BASE + 'pdf-lib.min.js'), script(BASE + 'fontkit.umd.min.js')]); lp.catch(function () { lp = null; }); } return lp; }
    var fcache = {}; function font(name) { if (!fcache[name]) { fcache[name] = fetch(BASE + 'fonts/' + name + '.ttf').then(function (r) { if (!r.ok) throw new Error('font'); return r.arrayBuffer(); }); fcache[name].catch(function () { delete fcache[name]; }); } return fcache[name]; }
    async function makePDF(d) {
        await libs(); var L = window.PDFLib, pdf = await L.PDFDocument.create(); pdf.registerFontkit(window.fontkit);
        var head1 = { workshop: 'workshop-head', chambers: 'chambers-head', studio: 'studio-700', typewriter: 'typewriter-700' }[d.face];
        async function emb(nm) { var f = await pdf.embedFont(await font(nm), { subset: true, features: nm === 'sign' || nm.indexOf('studio') === 0 ? {} : { tnum: true } }); return { f: f, set: new Set(f.getCharacterSet()) }; }
        var R = await emb(d.face + '-400'), B = await emb(d.face + '-700'), H = await emb(head1), S = await emb('sign'), X = d.face === 'chambers' ? null : await emb('chambers-400'), XB = X ? await emb('chambers-700') : null, W = await emb('workshop-head');
        function runs(t, F) { var out = [], alt = F === R || F === S ? X : XB; for (var ch of t) { var cp = ch.codePointAt(0), f = F.set.has(cp) ? F : alt && alt.set.has(cp) ? alt : null; if (!f) { var er = new Error('glyph'); er.glyph = true; throw er; } var l = out[out.length - 1]; if (l && l[1] === f) l[0] += ch; else out.push([ch, f]); } return out; }
        function width(t, s, F) { return runs(t, F).reduce(function (a, r) { return a + r[1].f.widthOfTextAtSize(r[0], s); }, 0); }
        function wrap(t, s, F, w) { var o = []; String(t || '').replace(/\r/g, '').replace(/\t/g, ' ').split('\n').forEach(function (par) { var line = ''; par.split(' ').forEach(function (wd) { var c = line ? line + ' ' + wd : wd; if (width(c, s, F) <= w) { line = c; return; } if (line) o.push(line); line = ''; for (var ch of wd) { if (line && width(line + ch, s, F) > w) { o.push(line); line = ''; } line += ch; } }); o.push(line); }); while (o.length && !o[o.length - 1].trim()) o.pop(); return o; }
        var PW = d.cur === 'USD' || d.cur === 'CAD' ? 612 : 595.28, PH = PW === 612 ? 792 : 841.89, M = 48, CW = PW - 2 * M, pg, y;
        var hex = function (h) { return L.rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255); }, INK = hex(d.ink), BLK = hex('#1a1d1c'), GRY = hex('#56615c'), HAIR = hex('#d5dbd8');
        function T(t, x, yy, s, F, c, al) { var w = al === 'r' ? width(t, s, F) : 0, cx = x - w; runs(t, F).forEach(function (r) { pg.drawText(r[0], { x: cx, y: PH - yy, size: s, font: r[1].f, color: c || BLK }); cx += r[1].f.widthOfTextAtSize(r[0], s); }); }
        function line(x1, x2, yy, th, c, dash) { pg.drawLine({ start: { x: x1, y: PH - yy }, end: { x: x2, y: PH - yy }, thickness: th, color: c, dashArray: dash }); }
        function page() { pg = pdf.addPage([PW, PH]); y = M; }
        var s = d.s[d.stage], c = calc(d), ttl = title(d), LH = 13.5, FS = 9.5;
        page();
        // heading
        var hs = { workshop: 54, chambers: 44, studio: 40, typewriter: 34 }[d.face]; while (width(ttl, hs, H) > CW - 140) hs -= 2;
        T(ttl, M - 1, y + hs * .76, hs, H, INK); y += hs * .76 + 21; T('No. ', M, y, 11, R); T(s.num, M + width('No. ', 11, R), y, 11, B);
        if (store.logo) { var im = await pdf.embedPng(store.logo), k = Math.min(120 / im.width, 62 / im.height, 1); pg.drawImage(im, { x: PW - M - im.width * k, y: PH - M - im.height * k + 2, width: im.width * k, height: im.height * k }); y = Math.max(y, M + im.height * k); }
        y += 17; if (d.face === 'chambers') { line(M, PW - M, y, .7, INK); line(M, PW - M, y + 3.6, 2, INK); y += 4; } else if (d.face === 'typewriter') line(M, PW - M, y, 1.2, INK, [5, 3]); else line(M, PW - M, y, d.face === 'studio' ? .8 : 3.4, INK);
        y += 23;
        // parties
        var g = 20, w1 = (CW - 2 * g) * .36, xs = [M, M + w1 + g, M + 2 * (w1 + g)], w3 = PW - M - xs[2], top = y, low = y, hasTax = d.tax !== 'none' && d.tax !== 'sales';
        [['From', d.from, d.fromInfo, hasTax && d.fromTax], ['For', d.to, [d.toInfo, d.toPhone].filter(Boolean).join('\n'), hasTax && d.toTax]].forEach(function (p, i) { var yy = top; T(p[0], xs[i], yy, FS, B, INK); yy += 16; wrap(p[1], 11.5, B, w1).forEach(function (l) { T(l, xs[i], yy, 11.5, B); yy += 15; }); wrap(p[2], FS, R, w1).concat(p[3] ? wrap(taxLabel(d) + ' ' + p[3], FS, R, w1) : []).forEach(function (l) { T(l, xs[i], yy, FS, R); yy += LH; }); low = Math.max(low, yy); });
        var ds = [['Date', niceDate(s.date)]]; if (d.stage !== 'r') ds.push([d.stage === 'q' ? 'Valid until' : 'Pay by', niceDate(s.date2)]); else ds.push(['Paid by', d.method]); var rf = ref(d); if (rf) ds.push(rf);
        var dy = top; ds.forEach(function (q) { if (!q[1]) return; T(q[0], xs[2], dy, FS, R, GRY); dy += LH; wrap(q[1], FS, B, w3).forEach(function (l) { T(l, xs[2], dy, FS, B); dy += LH; }); dy += 4; }); low = Math.max(low, dy); y = low + 16;
        // items
        var gst = d.tax === 'gst', xa = PW - M, need = function (arr, mn, F) { return Math.max(mn, Math.max.apply(null, arr.map(function (t) { return width(t, FS, F); })) + 14); };
        var list = d.items.map(function (it, i) { return { it: it, v: c.lines[i] }; }).filter(function (o) { return o.it.d.trim() || n(o.it.p); });
        var unit = function (o) { return money(rnd(n(o.it.p) * Math.pow(10, dec(d))), d); };
        var wa = need(['Amount'].concat(list.map(function (o) { return money(o.v, d); })), 76, B), wp = need(['Price'].concat(list.map(unit)), 66, R), wq = need(['Qty'].concat(list.map(function (o) { return o.it.q || '0'; })), 40, R), wh = gst ? need(['HSN/SAC'].concat(list.map(function (o) { return o.it.h; })), 56, B) : 0, xp = xa - wa, xq = xp - wp, xh = xq - wq, wd = CW - wa - wp - wq - wh - 8;
        function th() { T('Description', M, y, FS, B, INK); if (gst) T('HSN/SAC', xh, y, FS, B, INK, 'r'); T('Qty', xq, y, FS, B, INK, 'r'); T('Price', xp, y, FS, B, INK, 'r'); T('Amount', xa, y, FS, B, INK, 'r'); y += 7; line(M, PW - M, y, 1.3, INK); y += 15; }
        th(); var BOT = PH - M - 24;
        list.forEach(function (o) { var ls = wrap(o.it.d, FS, R, wd); if (!ls.length) ls = ['']; if (y + Math.min(ls.length, 30) * LH > BOT) { page(); y += 8; th(); } T(o.it.q || '0', xq, y, FS, R, BLK, 'r'); if (gst && o.it.h) T(o.it.h, xh, y, FS, R, BLK, 'r'); T(unit(o), xp, y, FS, R, BLK, 'r'); T(money(o.v, d), xa, y, FS, B, BLK, 'r'); ls.forEach(function (l) { if (y > BOT) { page(); y += 8; th(); } T(l, M, y, FS, R); y += LH; }); line(M, PW - M, y - 5, .6, HAIR); y += 9.5; });
        // totals
        var sm = []; if (c.disc || c.tax.length) sm.push(['Subtotal', money(c.sub, d)]); if (c.disc) sm.push(['Discount ' + trim(Math.min(100, n(d.disc))) + '%', money(-c.disc, d)]); c.tax.forEach(function (q) { sm.push([q[0], money(q[1], d)]); });
        if (y + sm.length * 16 + 60 > BOT) { page(); y += 12; } y += 6; var sx = PW - M - 220; sm.forEach(function (q) { T(q[0], sx, y, FS + .5, R); T(q[1], xa, y, FS + .5, R, BLK, 'r'); y += 16; });
        line(sx, PW - M, y - 4, 1.3, INK); var tot = money(c.total, d), ts = { workshop: 30, chambers: 24, studio: 22, typewriter: 20 }[d.face], lab = { q: 'Total price', i: 'Total to pay', r: 'Amount paid' }[d.stage]; while (width(tot, ts, H) > 212 - width(lab, 10, B)) ts -= 1; y += 24; T(lab, sx, y, 10, B, INK); T(tot, xa, y, ts, H, INK, 'r'); y += 20;
        if (d.cur === 'INR' && c.total > 0) { wrap(words(c.total), FS, R, CW).forEach(function (l) { T(l, M, y, FS, R, GRY); y += LH; }); }
        // foot: pinned to the bottom when there is room
        var lw = CW * .56, blocks = []; if (d.pay.trim() && d.stage !== 'r') blocks.push(['How to pay', wrap(d.pay, FS, R, lw)]); if (d.notes.trim()) blocks.push(['Notes', wrap(d.notes, FS, R, lw)]);
        var fh = blocks.reduce(function (a, b) { return a + 14 + b[1].length * LH + 10; }, 0), sh = d.sign.trim() ? 52 : 0; fh = Math.max(fh, sh); y += 14;
        if (fh) { if (y + fh > BOT && fh < BOT - M) { page(); y += 12; } var fy = Math.max(y, BOT - fh), end = fy + fh; y = fy; var sp = pg; blocks.forEach(function (b) { if (y + 30 > BOT) { page(); y += 12; } T(b[0], M, y, FS, B, INK); y += 14; b[1].forEach(function (l) { if (y > BOT) { page(); y += 12; } T(l, M, y, FS, R); y += LH; }); y += 10; });
            if (sh) { var keep = pg; if (sp !== pg) end = Math.max(y, M + 60); pg = keep; var gx = PW - M - 170, q = d.sign.trim(), gs = 30; while (width(q, gs, S) > 166) gs -= 1; T(q, gx + 4, end - 22, gs, S, hex('#1b2f7a')); line(gx, PW - M, end - 14, .7, BLK); T('Signed', gx, end - 2, 8.5, R, GRY); } }
        var ps = pdf.getPages(); ps.forEach(function (p, i) { pg = p; if (d.made) T('Made with the free quotation maker at codeservecommunity.in', M, PH - 26, 7.5, R, GRY); if (ps.length > 1) T('Page ' + (i + 1) + ' of ' + ps.length, PW - M, PH - 26, 7.5, R, GRY, 'r'); });
        if (d.stage === 'r') { pg = ps[0]; var a = 11 * Math.PI / 180, bw = W.f.widthOfTextAtSize('PAID', 42) + 30, bx = PW - M - bw - (store.logo ? 136 : 8), by = PH - M - 62, co = Math.cos(a), si = Math.sin(a), ST = hex('#c4301c'), rt = function (x, yy) { return { x: bx + x * co - yy * si, y: by + x * si + yy * co }; }; [[0, 3.2], [-5, 1.2]].forEach(function (z) { var o = z[0], P = [[o, o], [bw - o, o], [bw - o, 50 - o], [o, 50 - o]].map(function (q) { return rt(q[0], q[1]); }); P.forEach(function (p, i) { pg.drawLine({ start: p, end: P[(i + 1) % 4], thickness: z[1], color: ST, opacity: .85, lineCap: L.LineCapStyle.Round }); }); }); var t0 = rt(15, 11); pg.drawText('PAID', { x: t0.x, y: t0.y, size: 42, font: W.f, color: ST, opacity: .85, rotate: L.radians(a) }); }
        pdf.setTitle(ttl + ' ' + s.num); if (d.from) pdf.setAuthor(d.from); pdf.setCreator('CodeServe free quotation maker');
        return new Blob([await pdf.save()], { type: 'application/pdf' });
    }
    function fname(d) { return (title(d) + ' ' + d.s[d.stage].num + (d.to ? ' ' + d.to : '')).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').slice(0, 90).trim() + '.pdf'; }
    function download(b, name) { var u = URL.createObjectURL(b), a = el('a', { href: u, download: name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 6e4); }
    function ready() {
        if (!doc.items.some(function (i) { return n(i.p); })) { toast('Add at least one item and its price first.'); var i = doc.items.findIndex(function (x) { return !x.d; }), t = $$('#rows textarea')[i < 0 ? 0 : i]; if (doc.items[i < 0 ? 0 : i].d) $('#rows [data-i=p]').focus(); else t.focus(); return false; }
        return true;
    }
    function sent(d) { d.sent = Date.now(); files(); save(); }
    async function out(kind) {
        if (!ready()) return; var d = doc, bs = $$('[data-do=' + kind + ']'); bs.forEach(function (b) { b.disabled = true; });
        try {
            var b = await makePDF(d), name = fname(d); track(kind === 'pdf' ? 'tool_pdf' : 'tool_send');
            if (kind === 'pdf') { download(b, name); toast('PDF downloaded'); return; }
            var f = new File([b], name, { type: 'application/pdf' }), pack = { files: [f], text: message(d) }, touch = matchMedia('(pointer:coarse)').matches;
            if (touch && navigator.canShare && navigator.canShare({ files: [f] })) {
                try { await navigator.share(pack); sent(d); }
                catch (e) { if (e.name === 'NotAllowedError') ask('Your PDF is ready', 'Tap below, then choose WhatsApp.', [['Share the PDF', 'b2', function () { navigator.share(pack).then(function () { sent(d); }, function () { }); }]]); else if (e.name !== 'AbortError') byHand(d, b, name); }
            } else byHand(d, b, name);
        } catch (e) {
            if (e && e.glyph) ask('One more step for this language', 'Your text uses letters our PDF fonts do not have. Your browser can make the PDF instead: choose "Save as PDF" on the next screen.', [['Open the print screen', 'b2', function () { window.print(); }]]);
            else { toast('The PDF could not be made. Check your internet and try again.'); if (window.console) console.error(e); }
        } finally { bs.forEach(function (b) { b.disabled = false; }); }
    }
    function byHand(d, b, name) { download(b, name); ask('Your PDF is downloaded', 'Open the chat, then attach "' + name + '". We have written the message for you.', [['Open WhatsApp chat', 'b2', function () { chat(d, message(d)); sent(d); }]]); }

    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-do]'); if (!b) return; var k = b.dataset.do;
        if (k === 'pdf' || k === 'send') out(k);
        else if (k === 'new') newDoc();
        else if (k === 'next') { if (doc.stage === 'r') newDoc(); else if (ready()) { track('tool_stage'); setStage(doc.stage === 'q' ? 'i' : 'r', doc.stage === 'q' ? 'Accepted' : 'Paid'); } }
    });
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { $('.dock').classList.toggle('off', !e[0].isIntersecting); }).observe($('.mat'));
    all(); $('#disc').value = doc.disc; $('#rate').value = doc.rate;
    var oldAll = all; all = function (f) { oldAll(f); $('#disc').value = doc.disc; $('#rate').value = doc.rate; };
    window.__quote = { calc: calc, words: words, makePDF: makePDF, phone: phone, get doc() { return doc; } };
})();
