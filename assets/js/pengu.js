/* Pengu: CodeServe's rule-based website assistant (no AI service, no API key).
 * Answers from the knowledge base below, guides visitors with buttons, and saves leads through
 * /.netlify/functions/lead (Google Sheet + email). Questions it can't answer are logged too.
 * To add an answer: add an entry to KB with keywords (k) and the answer (a). Optional: links (l), buttons (b).
 */
(function () {
  'use strict';
  if (window.__pengu) return;
  window.__pengu = true;

  var WA = '918186841086';
  var PHONE = '+91 81868 41086';
  var EMAIL = 'contact@codeservecommunity.in';
  var ENDPOINT = '/.netlify/functions/lead';
  var ROOT = location.protocol === 'file:' ? '' : '/';

  // ---------- knowledge base ----------
  var KB = [
    { id: 'services', k: 'services service offer offering provide company list', a: 'We build <b>websites</b>, <b>online stores</b>, <b>mobile apps</b> (Android &amp; iOS), <b>AI chatbots</b>, <b>WhatsApp automation</b>, custom software / web apps, billing software, plus <b>SEO</b> and digital marketing.', l: [['All services', 'services.html']], b: ['Prices', 'Get a free quote'] },
    { id: 'price', k: 'price prices cost costs charge charges rate rates fee fees budget pricing much package packages plan plans cheap affordable rupees rs inr', a: 'Starting prices:<ul><li>Website: from <b>₹9,999</b></li><li>E-commerce store: from <b>₹34,999</b></li><li>WhatsApp automation: from <b>₹7,999</b> setup</li><li>AI website chatbot: <b>₹15,000</b></li><li>Web app / custom software: from <b>₹49,999</b></li><li>Mobile app: from <b>₹74,999</b></li><li>SEO: from <b>₹4,999/month</b></li><li>Care plans: from <b>₹1,999/month</b></li></ul>The exact quote depends on pages and features.', l: [['See pricing', 'pricing.html']], b: ['Get a free quote', 'Payment terms'] },
    { id: 'website', k: 'price website site webpage web page landing portfolio business static wordpress develop development', a: 'A professional website starts at <b>₹9,999</b>: mobile-friendly, fast, SEO-ready, with WhatsApp and contact buttons. A Starter site takes about <b>7 days</b>, a Business site <b>10–14 days</b>, once we have your logo, text and photos.', l: [['Website development', 'website-development.html']], b: ['Get a free quote', 'Payment terms'] },
    { id: 'ecom', k: 'price ecommerce e-commerce online store shop sell selling products cart checkout shopify woocommerce payment gateway razorpay upi', a: 'A complete online store costs <b>₹34,999</b>: up to 50 products, Razorpay / UPI / card payments, cart &amp; checkout, shipping and coupons, WhatsApp order alerts and product SEO. Delivered in <b>15–21 days</b>.', l: [['E-commerce websites', 'ecommerce-website-development.html']], b: ['Get a free quote'] },
    { id: 'app', k: 'price app apps mobile android ios iphone flutter react native playstore play store appstore application', a: 'We build Android and iOS apps with <b>Flutter</b> or <b>React Native</b>, including design, admin panel, payments and Play Store / App Store publishing. Apps start from <b>₹74,999</b>; a simple MVP takes about <b>6–10 weeks</b>, with 30 days of free support.', l: [['Mobile app development', 'mobile-app-development.html']], b: ['Get a free quote'] },
    { id: 'chatbot', k: 'price chatbot chat bot ai artificial intelligence assistant gpt automation automate', a: 'An <b>AI website chatbot</b> trained on your business costs <b>₹15,000</b>. We also automate tasks with AI (lead follow-ups, reports, document processing). You are talking to a simple bot right now 🐧', l: [['AI chatbots', 'ai-chatbot-development.html'], ['AI automation', 'ai-automation-services.html']], b: ['Get a free quote'] },
    { id: 'whatsapp', k: 'price whatsapp automation broadcast bulk messages api auto reply business catalog', a: 'WhatsApp automation starts at <b>₹7,999</b> setup: auto-replies, order and booking alerts, broadcasts and catalog using the official WhatsApp Business API. Setup takes about <b>3–7 days</b> after Meta verification.', l: [['WhatsApp automation', 'whatsapp-automation.html']], b: ['Get a free quote'] },
    { id: 'webapp', k: 'price software custom web app application crm erp portal dashboard saas system management', a: 'Custom web apps, portals and CRMs start from <b>₹49,999</b>. A focused app usually takes <b>4–8 weeks</b>; bigger systems are delivered in stages.', l: [['Custom software', 'custom-software-development.html']], b: ['Get a free quote'] },
    { id: 'billing', k: 'price billing invoice invoicing gst pos inventory stock accounting', a: 'We build billing, GST invoicing, inventory and POS software for shops and businesses. A focused billing app takes about <b>4–6 weeks</b>; we quote after understanding your workflow.', l: [['Billing software', 'billing-software-development.html']], b: ['Get a free quote'] },
    { id: 'seo', k: 'price seo google ranking rank search engine optimization optimisation traffic marketing digital ads social media instagram facebook', a: 'Every website we build is SEO-ready. Dedicated <b>SEO</b> starts at <b>₹4,999/month</b> (keywords, on-page, technical SEO, Google Business Profile). We also run social media and ads.', l: [['SEO services', 'seo-services.html'], ['Digital marketing', 'digital-marketing.html']], b: ['Get a free quote'] },
    { id: 'time', k: 'time timeline long days weeks deliver delivery fast quick urgent deadline duration when ready', a: 'Typical timelines (after we receive your content):<ul><li>Starter website: ~7 days</li><li>Business website: 10–14 days</li><li>Online store: 15–21 days</li><li>Web app: 4–8 weeks</li><li>Mobile app MVP: 6–10 weeks</li></ul>Urgent? Tell us and we will try to fast-track it.', b: ['Get a free quote'] },
    { id: 'pay', k: 'payment payments pay advance terms emi installment upfront deposit', a: 'Launch offer (till 31 March 2027): websites up to ₹34,999 need <b>no advance</b>, you pay after you approve the preview. Other projects: <b>50% advance, 50% before go-live</b>. We accept UPI, bank transfer and cards.', b: ['Get a free quote'] },
    { id: 'support', k: 'support maintenance maintain update updates after delivery bug fix hosting domain care plan backup', a: 'Every website gets <b>15 days</b> of free bug-fix support (30 days for apps and chatbots). After that, care plans: <b>Care ₹1,999/month</b>, <b>Growth ₹4,999/month</b>, <b>Pro ₹9,999/month</b>. Pay yearly and save 15%. We can also set up your domain and hosting.', l: [['Pricing', 'pricing.html']] },
    { id: 'location', k: 'location located address where office hyderabad kukatpally kphb visit meet near', a: 'We are at <b>KPHB Phase 9, Kukatpally, Hyderabad 500085</b>. We work with clients across India and abroad, on-site or remotely.', l: [['Contact page', 'contact.html']], b: ['Working hours', 'Contact details'] },
    { id: 'hours', k: 'hours timing timings open opening close closed working sunday saturday available', a: 'Monday–Saturday: open <b>24 hours</b>.<br>Sunday: <b>9:00 AM – 6:30 PM</b>.', b: ['Contact details'] },
    { id: 'contact', k: 'contact mobile phone number call email mail reach talk speak human person whatsapp number', a: 'Call or WhatsApp <b>' + PHONE + '</b><br>Email <b>' + EMAIL + '</b><br>We speak English, Hindi and Telugu.', b: ['Chat on WhatsApp', 'Get a free quote'] },
    { id: 'tech', k: 'technology technologies tech stack react node nodejs next nextjs mongodb mysql php python aws language framework', a: 'We use React, Next.js, Node.js, Flutter, React Native, MongoDB, MySQL, WordPress, Shopify and cloud platforms like AWS and Google Cloud, picking what fits your project best.' },
    { id: 'portfolio', k: 'portfolio work samples examples projects clients previous past done', a: 'Some recent work: Garishtha Infra Developers, Sabari Studios, Sireeshna Solutions, Project Pusher and Project Structure Generator.', l: [['View portfolio', 'portfolio.html']] },
    { id: 'intl', k: 'international usa us uk uae dubai australia abroad dollar usd gbp eur aed aud foreign outside india country', a: 'Yes, we work with clients in the USA, UK, UAE, Australia and more, with quotes in USD, GBP, EUR, AED or AUD and calls in your time zone.', l: [['USA', 'web-development-services-usa.html'], ['UK', 'web-development-services-uk.html'], ['UAE', 'web-development-services-uae.html'], ['Australia', 'web-development-services-australia.html']], b: ['Get a free quote'] },
    { id: 'hire', k: 'hire developer developers freelancer freelance dedicated team resource white label agency outsource offshore', a: 'You can hire our developers by project, hourly or monthly. We also do white-label work for agencies and offshore development.', l: [['Hire developers', 'hire-developers.html'], ['White label', 'white-label-web-development.html']], b: ['Get a free quote'] },
    { id: 'events', k: 'event events workshop webinar hackathon training course class learn internship', a: 'We run workshops, webinars and hackathons. See upcoming events and register on our events page.', l: [['Events', 'events.html']] },
    { id: 'start', k: 'start started begin process steps how work consultation free consult call meeting', a: 'Simple: 1) tell us what you need, 2) we share a plan, timeline and quote (free consultation, no obligation), 3) we design and build with regular updates, 4) you approve the preview and we go live.', b: ['Get a free quote'] },
    { id: 'startup', k: 'startup startups small business smb shop local new', a: 'Yes! We love working with startups and small businesses, with affordable packages and no advance for websites up to ₹34,999 during our launch offer.', b: ['Prices', 'Get a free quote'] },
    { id: 'lang', k: 'telugu hindi language languages english speak', a: 'We speak <b>English, Hindi and Telugu</b>, so talk to us in whichever you prefer.' },
    { id: 'hi', k: 'hi hello hey hii helo namaste namaskaram good morning evening afternoon yo', a: 'Hello! 👋 I\'m Pengu. Ask me about our services, prices or timelines, or get a free quote.', b: ['Services', 'Prices', 'Get a free quote'] },
    { id: 'thanks', k: 'thanks thank thankyou thx ok okay great cool nice super awesome bye', a: 'Happy to help! 🐧 Anything else? You can also get a free quote in under a minute.', b: ['Get a free quote'] },
    { id: 'who', k: 'who are you pengu bot robot name', a: 'I\'m <b>Pengu</b> 🐧, CodeServe Community\'s helper. CodeServe is a web, app and AI development team in Kukatpally, Hyderabad.' },
  ];

  // Chip label → KB id, or a special action.
  var CHIPS = {
    'Services': 'services', 'Prices': 'price', 'Timelines': 'time', 'Payment terms': 'pay',
    'Working hours': 'hours', 'Contact details': 'contact', 'Location': 'location',
  };
  var MENU = ['Services', 'Prices', 'Timelines', 'Get a free quote', 'Chat on WhatsApp', 'Location'];

  var STOP = ' a an the is are am do does did i me my we you your our ur u to of for in on at it and or can could would will what whats how much many please tell about want need with have has be get any there this that some'.split(' ').reduce(function (o, w) { o[w] = 1; return o; }, {});
  var SYN = { charge: 'price', charges: 'price', cost: 'price', costs: 'price', rate: 'price', fees: 'price', webiste: 'website', websit: 'website', wesite: 'website', web: 'website', ecom: 'ecommerce', shopping: 'store', ph: 'phone', no: 'number', loc: 'location', addr: 'address', wher: 'where', were: 'where', hw: 'how', pric: 'price', prise: 'price', aap: 'app' };

  function words(s) {
    return String(s).toLowerCase().replace(/e-commerce/g, 'ecommerce').replace(/[^a-z0-9₹ ]+/g, ' ').split(/\s+/)
      .filter(function (w) { return w && !STOP[w]; }).map(function (w) { return SYN[w] || w; });
  }
  function close(a, b) { // edit distance ≤ 1 for longer words (typos)
    if (a === b) return true;
    if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, diff = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return diff + (a.length - i) + (b.length - j) <= 1;
  }
  KB.forEach(function (e) { e.kw = e.k.split(' '); });
  function match(text) {
    var q = words(text);
    if (!q.length) return find('hi');
    var best = null, bestScore = 0;
    KB.forEach(function (e) {
      var s = 0;
      q.forEach(function (w) {
        if (e.kw.indexOf(w) > -1) s += 2;
        else if (e.kw.some(function (k) { return close(w, k) || (w.length > 4 && k.indexOf(w) === 0); })) s += 1.5;
      });
      if (s > bestScore) { bestScore = s; best = e; }
    });
    return bestScore >= 1.5 ? best : null;
  }

  // ---------- UI ----------
  var PENGUIN = '<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="36" rx="21" ry="24" fill="#10131c"/><ellipse cx="32" cy="40" rx="14" ry="17" fill="#fff"/><circle cx="24.5" cy="25" r="5.2" fill="#fff"/><circle cx="39.5" cy="25" r="5.2" fill="#fff"/><circle class="pg-eye" cx="25.5" cy="25.5" r="2.6" fill="#10131c"/><circle class="pg-eye" cx="38.5" cy="25.5" r="2.6" fill="#10131c"/><path d="M27 31 L37 31 L32 37 Z" fill="#ff9f1c"/><ellipse cx="23" cy="59" rx="6" ry="2.6" fill="#ff9f1c"/><ellipse cx="41" cy="59" rx="6" ry="2.6" fill="#ff9f1c"/><path class="pg-wing" d="M11 34 Q4 44 12 50 Q14 42 15 36 Z" fill="#10131c"/><path d="M53 34 Q60 44 52 50 Q50 42 49 36 Z" fill="#10131c"/><path d="M14 18 Q32 2 50 18 Q41 13 32 13 Q23 13 14 18 Z" fill="#c8ff3e"/></svg>';

  var root, body, input, form, panel, launcher, busy = false, flow = null, opened = false;

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function escText(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scroll() { body.scrollTop = body.scrollHeight; }

  function build() {
    var old = document.getElementById('whatsapp-chat');
    if (old) old.remove();

    root = el('div', 'pengu');
    root.innerHTML =
      '<button class="pengu-launch" type="button" aria-label="Chat with Pengu, CodeServe assistant" aria-expanded="false">' + PENGUIN +
      '<span class="pengu-bubble">Hi! Need a website? Ask me 👋</span></button>' +
      '<section class="pengu-panel" role="dialog" aria-label="Pengu chat" aria-hidden="true">' +
      '<header class="pengu-head"><span class="pengu-ava">' + PENGUIN + '</span><span class="pengu-title"><b>Pengu</b><small><i></i>CodeServe assistant · replies instantly</small></span>' +
      '<button class="pengu-x" type="button" aria-label="Close chat">×</button></header>' +
      '<div class="pengu-body" aria-live="polite"></div>' +
      '<form class="pengu-input" autocomplete="off"><input type="text" name="q" maxlength="300" placeholder="Ask about prices, apps, timelines…" aria-label="Type your message">' +
      '<input type="text" name="website" class="pengu-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l12 2-12 2z" fill="currentColor"/></svg></button></form>' +
      '<div class="pengu-foot">Rule-based assistant · <a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">Talk to a human</a></div>' +
      '</section>';
    document.body.appendChild(root);

    launcher = root.querySelector('.pengu-launch');
    panel = root.querySelector('.pengu-panel');
    body = root.querySelector('.pengu-body');
    form = root.querySelector('.pengu-input');
    input = form.querySelector('input[name=q]');

    launcher.addEventListener('click', function () { toggle(); });
    root.querySelector('.pengu-x').addEventListener('click', function () { toggle(false); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = input.value.trim();
      if (!t || busy) return;
      input.value = '';
      user(t);
      handle(t);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) toggle(false); });

    // Greeting bubble once per session, after a short delay.
    try {
      if (!sessionStorage.getItem('pengu-hi')) {
        setTimeout(function () { if (!opened) root.classList.add('hint'); }, 6000);
        setTimeout(function () { root.classList.remove('hint'); }, 14000);
        sessionStorage.setItem('pengu-hi', '1');
      }
    } catch (e) {}
  }

  function toggle(force) {
    var open = typeof force === 'boolean' ? force : !root.classList.contains('open');
    root.classList.toggle('open', open);
    root.classList.remove('hint');
    launcher.setAttribute('aria-expanded', open);
    panel.setAttribute('aria-hidden', !open);
    if (open && !opened) {
      opened = true;
      bot('Hi! I\'m <b>Pengu</b> 🐧, CodeServe\'s assistant. I can tell you about our services, prices and timelines, or get you a <b>free quote</b>. What would you like?', null, MENU);
    }
    if (open && window.matchMedia('(min-width: 768px)').matches) setTimeout(function () { input.focus(); }, 250);
  }

  function user(t) { body.appendChild(el('div', 'pg-msg pg-user', escText(t))); clearChips(); scroll(); }

  function bot(html, links, chips, delay) {
    busy = true;
    var typing = el('div', 'pg-msg pg-bot pg-typing', '<span></span><span></span><span></span>');
    body.appendChild(typing); scroll();
    setTimeout(function () {
      typing.remove();
      var m = el('div', 'pg-msg pg-bot', html);
      if (links && links.length) {
        var lw = el('div', 'pg-links');
        links.forEach(function (l) { var a = el('a', '', escText(l[0]) + ' →'); a.href = ROOT + l[1]; lw.appendChild(a); });
        m.appendChild(lw);
      }
      body.appendChild(m);
      if (chips && chips.length) showChips(chips);
      busy = false;
      scroll();
    }, delay == null ? 450 : delay);
  }

  function clearChips() { var c = body.querySelectorAll('.pg-chips'); c.forEach(function (n) { n.remove(); }); }
  function showChips(list) {
    clearChips();
    var w = el('div', 'pg-chips');
    list.forEach(function (label) {
      var b = el('button', '', escText(label)); b.type = 'button';
      b.addEventListener('click', function () { if (busy) return; user(label); handle(label, true); });
      w.appendChild(b);
    });
    body.appendChild(w);
  }

  function openWhatsApp(text) {
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text || 'Hi CodeServe! I have a question.'), '_blank', 'noopener');
  }

  // ---------- conversation ----------
  function handle(t, fromChip) {
    if (flow) return flowStep(t);
    var low = t.toLowerCase();
    if (low === 'get a free quote' || /\b(quote|quotation|estimate|enquiry|inquiry|interested|callback|call back|contact me)\b/.test(low)) return startLead();
    if (low === 'chat on whatsapp') { openWhatsApp(); return bot('Opening WhatsApp… If it didn\'t open, message us at <b>' + PHONE + '</b>.', null, ['Get a free quote', 'Main menu']); }
    if (low === 'main menu' || low === 'menu') return bot('What would you like to know?', null, MENU);
    if (fromChip && CHIPS[t]) return answer(find(CHIPS[t]));
    var hit = match(t);
    if (hit) return answer(hit);
    log(t);
    bot('Hmm, I\'m not sure about that one 🤔 I\'ve noted your question for our team. Want a quick answer from a person?', null, ['Get a free quote', 'Chat on WhatsApp', 'Main menu']);
  }
  function find(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; }
  function answer(e) { bot(e.a, e.l, (e.b || []).concat(['Main menu']).filter(uniq)); }
  function uniq(v, i, a) { return a.indexOf(v) === i; }

  // Lead capture, step by step.
  var NEEDS = ['Website', 'Online store', 'Mobile app', 'AI chatbot', 'WhatsApp automation', 'Custom software', 'SEO / marketing', 'Something else'];
  var BUDGETS = ['Under ₹15,000', '₹15,000–₹35,000', '₹35,000–₹75,000', '₹75,000+', 'Not sure yet'];
  var TIMES = ['This week', 'Within 2 weeks', 'Within a month', 'Just exploring'];
  var STEPS = [
    { key: 'name', ask: 'Great! Let\'s get you a free quote. First, what\'s your <b>name</b>?' },
    { key: 'phone', ask: function (d) { return 'Nice to meet you, ' + escText(d.name.split(' ')[0]) + '! Your <b>WhatsApp number</b>? We\'ll send the quote there.'; } },
    { key: 'email', ask: 'Your <b>email</b>? (optional)', chips: ['Skip'] },
    { key: 'requirement', ask: 'What do you need? Pick one or type a few words about your project.', chips: NEEDS },
    { key: 'budget', ask: 'Roughly what <b>budget</b> do you have in mind?', chips: BUDGETS },
    { key: 'timeline', ask: 'And <b>when</b> do you need it?', chips: TIMES },
  ];

  function startLead() {
    try { if (localStorage.getItem('pengu-lead')) {
      return bot('We already have your details and will reach out soon. Want to add something or speed it up?', null, ['Chat on WhatsApp', 'Send another request', 'Main menu']);
    } } catch (e) {}
    flow = { i: 0, d: {} };
    askStep();
  }
  function askStep() {
    var s = STEPS[flow.i];
    bot(typeof s.ask === 'function' ? s.ask(flow.d) : s.ask, null, (s.chips || []).concat(['Cancel']));
    input.placeholder = 'Type here…';
  }
  function flowStep(t) {
    var s = STEPS[flow.i], v = t.trim();
    if (/^cancel$/i.test(v)) { flow = null; input.placeholder = 'Ask about prices, apps, timelines…'; return bot('No problem, cancelled. Anything else?', null, MENU); }
    if (s.key === 'name') {
      if (v.length < 2 || /\d{4,}/.test(v)) return bot('Please type your name 🙂', null, ['Cancel']);
      v = v.replace(/^(my name is|i am|i'm|this is)\s+/i, '').slice(0, 100);
    }
    if (s.key === 'phone') {
      var dg = v.replace(/\D/g, '');
      if (dg.length === 10 && /^[6-9]/.test(dg)) v = '+91 ' + dg;
      else if (dg.length === 12 && dg.indexOf('91') === 0) v = '+' + dg;
      else if (dg.length >= 8 && dg.length <= 15 && /^\+/.test(v.trim())) v = '+' + dg;
      else return bot('That doesn\'t look like a valid number. Please enter a 10-digit mobile number (or with country code, like +971…).', null, ['Cancel']);
    }
    if (s.key === 'email') {
      if (/^(skip|no|none|na|n\/a|-)$/i.test(v)) v = '';
      else if (!/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(v)) return bot('Hmm, that email doesn\'t look right. Type it again, or tap Skip.', null, ['Skip', 'Cancel']);
    }
    if (s.key === 'requirement' && v.length < 2) return bot('Tell me a little about what you need 🙂', null, NEEDS);
    flow.d[s.key] = v;
    flow.i++;
    if (flow.i < STEPS.length) return askStep();
    submitLead(flow.d);
  }

  function submitLead(d) {
    flow = null;
    input.placeholder = 'Ask about prices, apps, timelines…';
    busy = true;
    var typing = el('div', 'pg-msg pg-bot pg-typing', '<span></span><span></span><span></span>');
    body.appendChild(typing); scroll();
    var payload = { type: 'lead', name: d.name, phone: d.phone, email: d.email, requirement: d.requirement, budget: d.budget, timeline: d.timeline, page: location.pathname, website: form.website.value };
    var waText = 'Hi CodeServe! I\'m ' + d.name + '. I need: ' + d.requirement + '. Budget: ' + d.budget + '. Timeline: ' + d.timeline + '.';
    send(payload).then(function (ok) {
      typing.remove(); busy = false;
      if (ok) {
        try { localStorage.setItem('pengu-lead', String(Date.now())); } catch (e) {}
        if (window.gtag) try { window.gtag('event', 'generate_lead', { method: 'pengu_chatbot' }); } catch (e) {}
        bot('Thank you, ' + escText(d.name.split(' ')[0]) + '! 🎉 Our team will WhatsApp you at <b>' + escText(d.phone) + '</b> shortly (usually within a few hours). Want to chat right away?', null, ['Chat on WhatsApp', 'Main menu'], 200);
      } else {
        bot('Sorry, I couldn\'t send that just now 😕 Tap below to send the same details to us on WhatsApp instead.', null, ['Send on WhatsApp', 'Main menu'], 200);
        pendingWa = waText;
      }
    });
  }
  var pendingWa = '';
  var baseHandle = handle;
  handle = function (t, chip) {
    if (t === 'Send on WhatsApp') { openWhatsApp(pendingWa); return bot('Opening WhatsApp…', null, ['Main menu']); }
    if (t === 'Send another request') { try { localStorage.removeItem('pengu-lead'); } catch (e) {} return startLead(); }
    return baseHandle(t, chip);
  };

  function send(payload) {
    if (location.protocol === 'file:') return Promise.resolve(true); // local preview
    return fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  var logged = 0;
  function log(q) {
    if (logged++ >= 5 || location.protocol === 'file:') return;
    send({ type: 'unanswered', question: q.slice(0, 500), page: location.pathname, website: form.website.value });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
