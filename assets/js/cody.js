/* Cody: CodeServe's rule-based website assistant (no AI service, no API key).
 * Answers from the knowledge base below, guides visitors with buttons, and saves leads through
 * /.netlify/functions/lead (Google Sheet + email). Questions it can't answer are logged too.
 * How it thinks: finds the service (SERVICES) and what the visitor wants to know (INTENTS), answers that pair,
 * remembers the topic for follow-ups, and falls back to general TOPICS. To add knowledge, add a fact to a
 * service's f: {...} under an intent name, or a new entry in TOPICS.
 */
(function () {
  'use strict';
  if (window.__cody) return;
  window.__cody = true;

  var WA = '918186841086';
  var PHONE = '+91 81868 41086';
  var EMAIL = 'contact@codeservecommunity.in';
  var ENDPOINT = '/.netlify/functions/lead';
  var ROOT = location.protocol === 'file:' ? '' : '/';

  var MENU = ['What do you build?', 'Prices', 'How long does a project take?', 'Get a free quote', 'Chat on WhatsApp', 'Where are you based?'];

  // ---------- knowledge ----------
  // Every fact below comes from the site's own pages (llms-full.txt). Answers are HTML.
  function rows(list) { return '<ul>' + list.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>'; }).join('') + '</ul>'; }
  var CARE = rows([['Care: updates, weekly backups, uptime monitoring, small changes', '₹1,999/mo'], ['Growth: Care + monthly SEO and social posts', '₹4,999/mo'], ['Pro: Growth + ads management, priority support', '₹9,999/mo']]) + 'Pay yearly and save 15%. Plans can be cancelled with notice before the next billing date.';
  var DOMAIN = 'Domain (about ₹800–1,500 a year) and hosting (about ₹3,000–10,000 a year) are bought in <b>your name</b> and paid by you, so you always own them.';

  // Services: what they are called, how people say them, and one answer per intent.
  var SERVICES = [
    { id: 'website', name: 'website', page: ['Website development', 'website-development.html'],
      w: ['website', 'websites', 'site', 'webpage', 'landing', 'wordpress', 'portfolio site', 'business website', 'web design', 'web page', 'static', 'webdesign'],
      f: {
        overview: 'We design and build fast, mobile-friendly, SEO-ready business websites on WordPress or custom code, with WhatsApp and call buttons, enquiry forms and Google Search Console set up from day one.',
        price: rows([['Starter website', '₹9,999'], ['Business website with CMS', '₹19,999'], ['E-commerce store', '₹34,999']]) + DOMAIN,
        time: rows([['Starter website', '~7 days'], ['Business website', '10–14 days'], ['Online store', '15–21 days']]) + 'The clock starts once we have your logo, text and photos.',
        features: 'Every site is fully responsive and mobile-first, fast on mobile networks, SEO-ready and submitted to Google Search Console, with WhatsApp and click-to-call buttons and enquiry forms. Business and store plans add an easy editor and a short training video.',
        support: 'Every website includes <b>15 days of free bug-fix support</b>. After that you can pick a monthly plan:' + CARE,
        own: 'Yes. After full payment the website, design and content are yours, and the domain and hosting accounts are in your name.',
        edit: 'Yes. Business and e-commerce websites run on an easy editor and come with a short training video, so you can change text, photos and products without coding.',
        tech: 'We build on <b>WordPress</b> when you want to edit content easily, or custom code (HTML, CSS, JavaScript, React, Next.js) when speed and flexibility matter most.',
        seo: 'Every site we build is SEO-ready and submitted to Google Search Console so Google can index it. Ranking on page one for competitive searches takes ongoing SEO work, which is part of our Growth plan (₹4,999/month).',
        mobile: 'Yes, every website is fully responsive and mobile-first: it works on phones, tablets and desktops and is tuned for mobile networks, at no extra cost.',
        cost_extra: DOMAIN + ' We tell you every cost upfront before starting.'
      } },
    { id: 'ecommerce', name: 'online store', page: ['E-commerce websites', 'ecommerce-website-development.html'],
      w: ['ecommerce', 'store', 'shop', 'online store', 'online shop', 'sell', 'selling', 'products', 'cart', 'checkout', 'shopify', 'woocommerce', 'd2c'],
      f: {
        overview: 'We build online stores on <b>WooCommerce or Shopify</b>: product pages, cart and checkout, UPI / card payments, shipping and coupons, WhatsApp order alerts and product-page SEO.',
        price: 'A complete store costs <b>₹34,999 one-time</b> for up to 50 products, with payments, shipping, coupons, WhatsApp order alerts and product SEO. Larger or custom stores are quoted separately. Domain, hosting or the Shopify plan, and payment gateway fees, are extra.',
        time: 'A standard store takes <b>15 to 21 days</b> once we receive your product photos, descriptions and prices. Payment gateway approval runs in parallel and usually takes a few days.',
        features: rows([['Products', 'up to 50 included'], ['Payments', 'UPI, cards, net banking, wallets, COD'], ['Gateways', 'Razorpay, Cashfree, PayU, PhonePe, CCAvenue, Stripe'], ['Orders', 'WhatsApp alerts, shipping, coupons']]) + 'You manage products, prices, orders and offers yourself from a simple dashboard.',
        gateway: 'We integrate <b>Razorpay, Cashfree, PayU, PhonePe PG, CCAvenue</b> and <b>Stripe</b> for international payments, with UPI, cards, net banking, wallets and optional cash on delivery.',
        compare: '<b>WooCommerce</b> has lower monthly costs and more control, but needs good hosting and updates. <b>Shopify</b> is faster to launch and needs less maintenance, but has monthly and app fees. We recommend one based on your products, budget and team.',
        edit: 'Yes. You add products, change prices, manage orders and run offers from an easy dashboard, and we give your team a training video.',
        support: 'You get <b>15 days of free bug-fix support</b>, then optional monthly plans:' + CARE,
        own: 'Yes. After full payment the store, design and content are yours, with domain, hosting and payment accounts in your name.',
        integration: 'Yes. Your store can send order confirmations, shipping updates and payment reminders on WhatsApp automatically, from WooCommerce or Shopify.'
      } },
    { id: 'app', name: 'mobile app', page: ['Mobile app development', 'mobile-app-development.html'],
      w: ['app', 'apps', 'mobile app', 'android', 'ios', 'iphone', 'flutter', 'react native', 'application', 'play store', 'app store', 'mobile application'],
      f: {
        overview: 'We build Android and iOS apps from one codebase with <b>Flutter or React Native</b>, including UI/UX design, admin panel, payments and publishing on the Play Store and App Store.',
        price: 'Apps start from <b>₹74,999</b> for a focused MVP. Bookings, payments, live tracking or a complex admin panel add to the cost. We give a fixed quote after a free discussion of your features.',
        time: 'A simple MVP usually takes <b>6 to 10 weeks</b>. Larger apps are delivered in milestones, so you can test progress along the way.',
        features: 'UI/UX design, user login, payments, push notifications, admin panel, analytics and store publishing, picked to match what your app actually needs.',
        publish: 'Yes, we prepare the store listing and publish the app. Developer accounts are created in your name: Google charges a one-time fee and Apple a yearly fee.',
        compare: 'Both <b>Flutter</b> and <b>React Native</b> build Android and iOS apps from one codebase and work well for most business apps. We recommend one based on your features, design and future plans.',
        support: 'Every app includes <b>30 days of free bug-fix support</b>, and we offer monthly maintenance plans for updates and new features.',
        own: 'You do. After full payment you own the app and its source code, and the store accounts are in your name.',
        tech: 'Flutter or React Native for the app, Node.js or Python for the backend, and Firebase, MongoDB, MySQL or PostgreSQL for data.'
      } },
    { id: 'chatbot', name: 'AI chatbot', page: ['AI chatbots', 'ai-chatbot-development.html'],
      w: ['chatbot', 'chat bot', 'bot', 'chatgpt', 'gpt', 'ai assistant', 'ai chatbot', 'virtual assistant', 'rag'],
      f: {
        overview: 'We build AI chatbots trained on <b>your own</b> website pages, PDFs, price lists and FAQs, for your website or WhatsApp, with handover to a human and leads sent to Google Sheets or your CRM.',
        price: rows([['AI website chatbot', 'from ₹15,000'], ['WhatsApp AI assistant', 'from ₹24,999 setup']]) + 'Both are one-time. AI usage and WhatsApp message fees are paid separately at actual cost, and we estimate them for you before starting.',
        time: 'It depends on the channels and how much material the bot learns from. We confirm the timeline in your quote after a short call.',
        accuracy: 'We train it only on your approved information and set rules for what it should not answer. When it is unsure, it hands the chat to your team. We test with real questions before launch and keep improving it after.',
        docs: 'Yes. We train it on your website, PDFs, brochures, price lists and FAQs using retrieval, so it answers from your information and declines questions your data does not cover.',
        integration: 'Yes. Leads and conversations can go to Google Sheets, email, popular CRMs or your own software, through APIs or tools like n8n and Make.',
        whatsapp: 'Yes, through the official WhatsApp Business API. It can reply with AI, show buttons, send documents and hand the chat to your team when needed.',
        running: 'Usually just AI usage fees from the provider and any automation tool subscription. For most small businesses these are modest, and we estimate them upfront.',
        safety: 'We use reputable AI providers, limit what the AI can access and can keep automations on your own server. Accounts and API keys are created in your name.',
        support: 'Chatbots include <b>30 days of free bug-fix support</b>, and we review conversations after launch to improve weak answers.'
      } },
    { id: 'whatsapp', name: 'WhatsApp automation', page: ['WhatsApp automation', 'whatsapp-automation.html'],
      w: ['whatsapp', 'whats app', 'wa', 'broadcast', 'bulk message', 'auto reply', 'autoreply', 'business api', 'whatsapp api', 'template'],
      f: {
        overview: 'We set up the official <b>WhatsApp Business API</b> with instant auto-replies, order and booking notifications, reminders, broadcasts to opted-in customers and optional AI replies, connected to your website or store.',
        price: 'One-time setup starts at <b>₹7,999</b>. A WhatsApp AI assistant starts at ₹24,999. Message charges are billed by Meta directly to your account, based on usage.',
        time: rows([['Starter plan', '3–5 days'], ['Business plan', '~7 days']]) + 'Both start after Meta business verification and message template approval.',
        charges: 'Meta charges per template message, with different rates for marketing, utility and authentication messages. Replies inside a chat the customer started are generally free. Meta bills your account directly.',
        number: 'Usually yes. A number used on the WhatsApp app can move to the Business API, but it then works through the API instead of the phone app. Many businesses use a new number for automation to keep things simple. We guide you before any change.',
        need_api: 'For reliable automation, order notifications and AI chatbots, yes. The free WhatsApp Business app only supports basic greeting and away messages, so we set up the official Cloud API for you.',
        integration: 'Yes. It connects to your existing website or WooCommerce / Shopify store for order confirmations, shipping updates and payment reminders, without rebuilding the site.',
        features: 'Instant auto-replies, order and shipping updates, booking confirmations and reminders, payment reminders, broadcasts to opted-in customers, buttons and catalogues, and AI replies with human handover.'
      } },
    { id: 'software', name: 'custom software', page: ['Custom software', 'custom-software-development.html'],
      w: ['software', 'web app', 'webapp', 'crm', 'erp', 'portal', 'dashboard', 'saas', 'system', 'management system', 'booking system', 'admin panel', 'platform'],
      f: {
        overview: 'We build custom web applications for growing businesses: customer and vendor portals, admin dashboards, CRMs, booking and workflow systems, and integrations between the tools you already use.',
        price: 'Custom web applications start from <b>₹49,999</b>. Portals, CRMs and larger systems are quoted after a free discovery call, based on users, modules and integrations.',
        time: 'A focused web application often takes <b>4 to 8 weeks</b>. Larger portals and CRMs are built in stages, with working modules released every one to two weeks.',
        compare: 'Ready-made software is cheaper to start if it fits your process. Custom software makes sense when your workflow is unique, you pay for many tools that do not connect, or you need features no product offers.',
        integration: 'Yes. We integrate with payment gateways, WhatsApp, Google Workspace, accounting exports and any software that provides an API.',
        own: 'Yes. After full payment you receive the complete source code, and hosting and accounts are set up in your name.',
        tech: 'Typically React or Next.js on the front end, Node.js or Python on the back end, with MySQL, PostgreSQL or MongoDB, hosted on AWS, Google Cloud or similar.'
      } },
    { id: 'billing', name: 'billing software', page: ['Billing software', 'billing-software-development.html'],
      w: ['billing', 'invoice', 'invoicing', 'gst', 'pos', 'point of sale', 'inventory', 'stock', 'accounting', 'barcode', 'tally'],
      f: {
        overview: 'We build custom billing, GST invoicing, POS and inventory software as web and Android apps for retailers, restaurants, pharmacies, distributors and service businesses.',
        price: 'Custom billing apps start from <b>₹49,999</b> as a one-time development cost. You pay for hosting yourself, usually a small monthly amount, and can add a support plan if you like.',
        time: 'A focused billing and invoicing app usually takes <b>4–6 weeks</b>. Inventory, POS and multi-branch features add time, which we confirm in the quote.',
        gst: 'We build GST-ready invoices, tax breakups and GST summary reports. E-invoicing or e-way bills depend on your business and turnover, so we confirm them with you and your CA.',
        hardware: 'Yes. We support common USB barcode scanners, thermal receipt printers and A4 invoice printing.',
        offline: 'We can build an offline-capable version for counters that syncs to the cloud when the internet is back.',
        migrate: 'Yes. We import products, customers, suppliers and opening balances from Excel or exports of your current software.',
        monthly: 'No subscription to us. It is a one-time development cost; you only pay for your own cloud hosting, and a support plan is optional.'
      } },
    { id: 'seo', name: 'SEO', page: ['SEO services', 'seo-services.html'],
      w: ['seo', 'google ranking', 'rank', 'ranking', 'search engine', 'first page', 'organic', 'keywords', 'google search', 'traffic', 'backlinks', 'google maps', 'google business', 'gmb'],
      f: {
        overview: 'Technical SEO audits, local SEO and Google Business Profile optimisation, on-page and content SEO, structured data, and visibility in AI search tools like ChatGPT and Google AI answers.',
        price: rows([['Growth plan (SEO + social posts)', '₹4,999/mo'], ['Pro plan (adds Google & Meta ads)', '₹9,999/mo']]) + 'One-time SEO audits are quoted based on website size.',
        time: 'Local SEO on Google Maps can improve within a few weeks. Ranking for competitive keywords usually takes <b>3 to 6 months</b> of consistent work, depending on competition, website age and reviews.',
        guarantee: 'No honest SEO company can guarantee rankings, because Google decides them. We commit to the work that improves rankings and report progress transparently every month.',
        maps: 'Yes. We set up and optimise your Google Business Profile with the correct address, hours, photos and services, connect it to your website and help you collect genuine reviews.',
        ai: 'Yes. We make your business information consistent across the web, add structured data, improve reviews and citations, and write answer-first content, the signals AI search tools use to choose businesses.',
        areas: 'We work across India and internationally, and specialise in local SEO for Kukatpally, KPHB, Miyapur, Madhapur, Hitech City and the rest of Hyderabad.'
      } },
    { id: 'marketing', name: 'digital marketing', page: ['Digital marketing', 'digital-marketing.html'],
      w: ['marketing', 'digital marketing', 'ads', 'advertising', 'google ads', 'meta ads', 'facebook ads', 'instagram ads', 'social media', 'instagram', 'facebook', 'leads', 'promotion', 'campaign'],
      f: {
        overview: 'SEO, Google Business Profile, social media management, and Google and Meta ads for small businesses, with monthly reporting and no fake ranking guarantees.',
        price: rows([['Growth plan', '₹4,999/mo'], ['Pro plan (with ads management)', '₹9,999/mo']]) + 'Your ad budget is paid directly to Google or Meta and is separate from our fee.',
        budget: 'Many small businesses start testing with about <b>₹300 to ₹1,000 per day</b>, then put more into the ads that bring good enquiries. We help you choose based on your goals.',
        own: 'Yes. All ad accounts and your Google Business Profile are created in your name and we work as managers, so you keep full ownership.',
        cancel: 'Yes, monthly plans can be cancelled with notice before the next billing date.'
      } },
    { id: 'automation', name: 'AI automation', page: ['AI automation', 'ai-automation-services.html'],
      w: ['automation', 'automate', 'automating', 'workflow', 'n8n', 'zapier', 'make.com', 'ai agent', 'agents', 'agent', 'document processing', 'repetitive', 'ai'],
      f: {
        overview: 'AI automation handles repetitive work for you: answering common questions, pulling data out of documents, following up with leads and creating reports, so your team spends less time on manual tasks.',
        price: 'Automation is quoted after we understand your workflow, because every process is different. AI website chatbots start at ₹15,000 and WhatsApp AI assistants at ₹24,999.',
        tools: 'We use <b>n8n, Make, Zapier</b> or custom code, depending on budget, privacy needs and the apps involved. n8n can be self-hosted when you want data to stay on your own server.',
        running: 'Usually AI usage fees from the provider and any automation tool subscription. For most small businesses these are modest, and we estimate them before you start.',
        safety: 'We use reputable AI providers, limit what data the AI can access, and can keep automations on your own server. Accounts and API keys are created in your name.',
        integration: 'Yes. We can add chatbots, smart search, recommendations or document processing to your existing website, app or internal tools through APIs.'
      } },
    { id: 'care', name: 'maintenance plan', page: ['Pricing', 'pricing.html'],
      w: ['maintenance', 'maintain', 'care plan', 'amc', 'monthly plan', 'backup', 'backups', 'updates', 'uptime'],
      f: {
        overview: 'Our monthly plans keep your site healthy and growing:' + CARE,
        price: CARE,
        cancel: 'Yes, monthly plans can be cancelled with notice before the next billing date.'
      } },
    { id: 'redesign', name: 'website redesign', page: ['Website development', 'website-development.html'],
      w: ['redesign', 'revamp', 'old website', 'existing website', 'slow website', 'improve website', 'update my website', 'fix website', 'migrate', 'migration'],
      f: {
        overview: 'Yes, we redesign old or slow websites: a modern design, faster hosting and better SEO, while keeping your existing domain.',
        price: 'Redesigns follow our website packages (Starter ₹9,999, Business ₹19,999, store ₹34,999) and depend on how much content moves over. Share your current link and we quote within 24 hours.'
      } },
    { id: 'whitelabel', name: 'white label project', page: ['White label development', 'white-label-web-development.html'],
      w: ['white label', 'whitelabel', 'agency', 'agencies', 'reseller', 'outsource', 'outsourcing', 'partner'],
      f: {
        overview: 'Agencies in India, the USA, UK, UAE and Australia use us to build websites, stores, apps and automations under their own brand, with an NDA, no CodeServe branding and no contact with your clients unless you want it.',
        price: 'Each project gets a fixed quote. Terms are usually 50% advance and 50% before launch, and regular partners can switch to monthly invoicing.',
        own: 'After full payment, all code, design files and content belong to you and your client as per your agreement. We keep no rights and never reuse client work.'
      } },
    { id: 'hire', name: 'dedicated developer', page: ['Hire developers', 'hire-developers.html'],
      w: ['hire', 'hiring', 'developer', 'developers', 'freelancer', 'freelance', 'dedicated', 'hourly', 'resource'],
      f: {
        overview: 'You can hire our web, mobile and AI developers by fixed project, by the hour or as a monthly dedicated developer, covering WordPress, React, Node.js, Python, Flutter and AI integrations.',
        price: 'It depends on skills and the engagement model. We send a clear quote for a fixed project, an hourly rate or a monthly dedicated developer once we understand the work. Hourly is ideal for small fixes, with time reports.'
      } }
  ];

  // What people want to know. Words are matched after spelling fixes.
  var INTENTS = {
    price: ['price', 'prices', 'pricing', 'cost', 'costs', 'charge', 'charges', 'fee', 'fees', 'rate', 'rates', 'budget', 'expensive', 'cheap', 'affordable', 'rupees', 'rs', 'inr', 'package', 'packages', 'much', 'paisa', 'amount'],
    time: ['time', 'long', 'days', 'weeks', 'deliver', 'delivery', 'duration', 'timeline', 'fast', 'quick', 'quickly', 'urgent', 'soon', 'ready', 'take', 'takes', 'deadline'],
    features: ['include', 'includes', 'included', 'features', 'feature', 'contain', 'functionality', 'options', 'whats included', 'what included'],
    support: ['support', 'after', 'bug', 'bugs', 'warranty', 'guarantee period', 'problem', 'issues'],
    own: ['own', 'owner', 'ownership', 'source', 'code', 'rights', 'belong', 'belongs'],
    edit: ['edit', 'myself', 'cms', 'self', 'manage', 'change', 'update myself', 'admin'],
    tech: ['technology', 'technologies', 'tech', 'stack', 'framework', 'language', 'built with', 'using', 'platform'],
    compare: ['vs', 'versus', 'better', 'difference', 'compare', 'which is better', 'which one', 'or shopify', 'or woocommerce', 'or flutter', 'or react native', 'ready made', 'readymade'],
    integration: ['integrate', 'integration', 'connect', 'crm', 'sheets', 'api', 'existing', 'sync', 'link'],
    gateway: ['gateway', 'razorpay', 'stripe', 'paypal', 'upi', 'cod', 'cash on delivery', 'payment gateway', 'phonepe', 'paytm'],
    publish: ['publish', 'playstore', 'play store', 'appstore', 'app store', 'upload'],
    accuracy: ['wrong', 'mistake', 'mistakes', 'accurate', 'accuracy', 'hallucinate', 'reliable'],
    docs: ['documents', 'document', 'pdf', 'pdfs', 'data', 'train', 'trained', 'brochure'],
    charges: ['message charges', 'per message', 'meta charges', 'meta fees', 'conversation charges', 'message cost'],
    number: ['same number', 'my number', 'current number', 'existing number', 'keep number', 'keep', 'number', 'switch'],
    need_api: ['need api', 'business app', 'free app'],
    running: ['running', 'monthly cost', 'ongoing', 'recurring', 'usage'],
    safety: ['safe', 'secure', 'security', 'privacy', 'private', 'confidential'],
    gst: ['gst', 'e-invoice', 'einvoice', 'eway', 'e-way', 'tax'],
    hardware: ['barcode', 'scanner', 'printer', 'thermal', 'print'],
    offline: ['offline', 'without internet', 'no internet'],
    migrate: ['excel', 'import', 'move data', 'old data', 'existing data'],
    monthly: ['monthly fee', 'subscription', 'recurring fee'],
    guarantee: ['guarantee', 'guaranteed', 'promise', 'sure'],
    maps: ['maps', 'google maps', 'business profile', 'gmb', 'reviews'],
    ai: ['chatgpt', 'ai search', 'ai answers', 'perplexity', 'gemini'],
    areas: ['outside', 'other cities', 'areas', 'india'],
    budget: ['ad budget', 'ads budget', 'spend', 'per day', 'daily budget'],
    cancel: ['cancel', 'stop', 'cancellation', 'lock in', 'contract'],
    tools: ['tools', 'n8n', 'zapier', 'make'],
    seo: ['google', 'rank', 'seo', 'search'],
    mobile: ['responsive', 'mobile friendly', 'mobile-friendly', 'phone friendly'],
    cost_extra: ['extra', 'hidden', 'domain', 'hosting', 'additional']
  };

  // Things that are not about one service.
  var TOPICS = [
    { id: 'prices', w: ['price', 'prices', 'pricing', 'cost', 'costs', 'rate card', 'packages', 'charges', 'how much'], a: function () { return 'Here are our starting prices:' + rows([['Website', '₹9,999'], ['Business website (CMS)', '₹19,999'], ['E-commerce store', '₹34,999'], ['WhatsApp automation setup', '₹7,999'], ['AI website chatbot', '₹15,000'], ['Custom web app / billing', '₹49,999'], ['Mobile app', '₹74,999'], ['SEO / Growth plan', '₹4,999/mo']]) + 'The exact quote depends on pages and features. Which one are you considering?'; }, l: [['Full pricing', 'pricing.html']], b: ['Website price', 'App price', 'Get a free quote'] },
    { id: 'timelines', w: ['timeline', 'timelines', 'how long', 'delivery time', 'turnaround', 'how many days'], a: function () { return 'Typical timelines, once we have your content:' + rows([['Starter website', '~7 days'], ['Business website', '10–14 days'], ['Online store', '15–21 days'], ['WhatsApp automation', '3–7 days'], ['Web app / billing', '4–8 weeks'], ['Mobile app MVP', '6–10 weeks']]) + 'In a hurry? Tell us your date and we will see what we can do.'; }, b: ['Get a free quote'] },
    { id: 'services', w: ['services', 'service', 'offer', 'offering', 'provide', 'build', 'what do you do', 'what you do', 'capabilities', 'solutions', 'work do'], a: function () { return 'We are a web, app and AI team in Hyderabad. We build:' + rows([['Websites & online stores', 'from ₹9,999'], ['Mobile apps (Android & iOS)', 'from ₹74,999'], ['Custom software & billing', 'from ₹49,999'], ['AI chatbots & automation', 'from ₹15,000'], ['WhatsApp automation', 'from ₹7,999'], ['SEO & digital marketing', 'from ₹4,999/mo']]) + 'Which of these fits what you have in mind?'; }, l: [['All services', 'services.html']], b: ['Website', 'Mobile app', 'AI chatbot', 'WhatsApp automation'] },
    { id: 'location', w: ['location', 'located', 'address', 'where', 'office', 'kphb', 'kukatpally', 'hyderabad', 'based', 'visit', 'directions', 'map'], a: 'Our studio is at <b>KPHB Phase 9, Kukatpally Housing Board Colony, Hyderabad 500085</b>. You are welcome to visit: call or WhatsApp +91 81868 41086 to fix a time. We also work online with clients anywhere.', l: [['Contact page', 'contact.html']], b: ['Working hours', 'Which areas do you serve?'] },
    { id: 'hours', w: ['hours', 'timing', 'timings', 'open', 'opening', 'closed', 'sunday', 'saturday', 'available', 'working hours', 'holiday'], a: 'Monday to Saturday we are open <b>24 hours</b>. Sunday: <b>9:00 AM – 6:30 PM</b>. Messages on WhatsApp usually get a reply within a few hours.' },
    { id: 'contact', w: ['contact', 'phone', 'number', 'call', 'email', 'mail', 'reach', 'talk', 'speak', 'human', 'person', 'agent', 'representative', 'someone'], a: 'You can reach a person any time:<br>Call or WhatsApp <b>' + PHONE + '</b><br>Email <b>' + EMAIL + '</b><br>We speak English, Hindi and Telugu.', b: ['Chat on WhatsApp', 'Get a free quote'] },
    { id: 'areas', w: ['areas', 'area', 'near', 'nearby', 'miyapur', 'nizampet', 'bachupally', 'madhapur', 'kondapur', 'hitech', 'jntu', 'moosapet', 'balanagar', 'secunderabad'], a: 'We work with businesses in Kukatpally, KPHB, JNTU, Nizampet, Bachupally, Miyapur, Moosapet, Balanagar, Hitech City, Madhapur, Kondapur and across Hyderabad, plus clients all over India and abroad.' },
    { id: 'languages', w: ['telugu', 'hindi', 'english', 'language', 'languages', 'speak'], a: 'We talk in <b>English, Hindi and Telugu</b>. Use whichever you are most comfortable with.' },
    { id: 'payment', w: ['payment', 'payments', 'pay', 'advance', 'emi', 'installment', 'instalment', 'upfront', 'deposit', 'terms', 'milestone'], a: 'Launch offer (until 31 March 2027): websites up to ₹34,999 need <b>no advance</b>. We build first on a private preview link and you pay after you approve it, before it goes live. Other projects are <b>50% to start and 50% before go-live</b>. Monthly plans can be paid yearly with 15% off. We accept UPI, bank transfer and cards.' },
    { id: 'extra', w: ['extra', 'hidden', 'hidden costs', 'hidden charges', 'domain', 'hosting', 'additional', 'other costs'], a: DOMAIN + ' WhatsApp message charges are billed by Meta based on usage. We list every cost upfront before starting.' },
    { id: 'nda', w: ['nda', 'confidential', 'confidentiality', 'secret', 'idea safe', 'non disclosure'], a: 'Yes, we are happy to sign an NDA before you share details. We only use your information for your project and keep client work private unless you allow us to show it.' },
    { id: 'own', w: ['own', 'ownership', 'source code', 'rights', 'belong'], a: 'You do. After full payment, the code, design and content made for you are yours, and domain, hosting and store accounts are set up in your name.' },
    { id: 'revisions', w: ['revision', 'revisions', 'changes', 'modifications', 'redo', 'corrections'], a: 'Each quote states the revision rounds included, usually <b>two or three</b>. Changes outside the agreed scope are quoted separately, so there are no surprises.' },
    { id: 'consult', w: ['consultation', 'consult', 'free call', 'discuss', 'meeting', 'demo', 'advice', 'suggest'], a: 'Yes, the first consultation is <b>free with no obligation</b>. Tell us about your business, we suggest the right option and explain all costs, and you get a written quote, usually within 24 hours.', b: ['Get a free quote', 'Chat on WhatsApp'] },
    { id: 'process', w: ['process', 'steps', 'procedure', 'approach', 'methodology', 'how do you work', 'how you work', 'how it works'], a: 'Five clear steps:' + rows([['1. Discovery', 'goals and requirements'], ['2. Planning', 'wireframes, design, timeline'], ['3. Development', 'with regular updates'], ['4. Testing', 'quality checks and fixes'], ['5. Launch & support', 'go live, then support']]) + 'You talk directly with the team building it throughout.' },
    { id: 'figma', w: ['figma', 'adobe xd', 'xd', 'sketch', 'design file', 'mockup', 'my design'], a: 'Yes. We regularly build from Figma, Adobe XD and Sketch designs, or we design for you if you only have a brief.' },
    { id: 'content', w: ['content', 'logo', 'photos', 'images', 'text', 'copywriting', 'need from me', 'what do you need'], a: 'To start we need what your business does, what you want built, any examples you like and your timeline. For a website, your logo, text and photos. A rough budget helps us suggest the right option.' },
    { id: 'portfolio', w: ['portfolio', 'your work', 'previous work', 'done before', 'samples', 'sample', 'examples', 'projects', 'client list', 'previous', 'past', 'case study', 'reference'], a: 'Some of our recent work: <b>Garishtha Infra Developers</b>, <b>Sabari Studios</b>, <b>Sireeshna Solutions</b>, <b>Project Pusher</b> and <b>Project Structure Generator</b>.', l: [['View portfolio', 'portfolio.html']] },
    { id: 'intl', w: ['international', 'abroad', 'foreign', 'overseas', 'outside india', 'usa', 'america', 'united states', 'uk', 'london', 'england', 'uae', 'dubai', 'abu dhabi', 'australia', 'sydney', 'melbourne', 'canada', 'dollar', 'usd', 'gbp', 'pound', 'euro', 'eur', 'aed', 'dirham', 'aud', 'timezone', 'time zone'], a: function (t) {
        if (/\b(usa|us|america|american|usd|dollar)\b/.test(t)) return 'Yes, we work with US clients fully remotely. India is 9h30–10h30 ahead of US Eastern, so we schedule calls in our evening or early morning to fall in your morning. Quotes are fixed in <b>USD</b>, paid via Wise, PayPal, Payoneer or bank transfer.';
        if (/\b(uk|london|england|gbp|pound|british)\b/.test(t)) return 'Yes. India is 4h30 ahead of the UK in summer and 5h30 in winter, so a UK morning is our afternoon. We quote in <b>GBP</b>, build GDPR-aware sites and accept Wise, PayPal, Payoneer or bank transfer.';
        if (/\b(uae|dubai|abu|aed|dirham|gulf|arabic)\b/.test(t)) return 'Yes. The UAE is only 1h30 behind India, so our working days almost fully overlap. We quote in <b>AED</b>, build bilingual Arabic–English (RTL) websites and set up the WhatsApp Business API for UAE businesses.';
        if (/\b(australia|sydney|melbourne|perth|aud|aussie)\b/.test(t)) return 'Yes. Sydney is 4h30–5h30 ahead of India, so our morning meets your afternoon. We quote in <b>AUD</b> and build sites for tradies, clinics, stores and service businesses.';
        return 'Yes. We work remotely with businesses and agencies in the USA, UK, UAE, Australia, Canada and beyond, with fixed quotes in USD, GBP, EUR, AED or AUD, a daily call overlap, and a staging site where you can review progress.';
      }, l: [['USA', 'web-development-services-usa.html'], ['UK', 'web-development-services-uk.html'], ['UAE', 'web-development-services-uae.html'], ['Australia', 'web-development-services-australia.html']], b: ['Get a free quote'] },
    { id: 'mobile', w: ['on mobile', 'mobile friendly', 'responsive', 'phones', 'tablet', 'mobile view', 'work on phone'], a: 'Yes. Every website we build is fully responsive and mobile-first: it works on phones, tablets and desktops, loads fast on mobile networks and has touch-friendly buttons, at no extra cost.' },
    { id: 'arabic', w: ['arabic', 'rtl', 'bilingual', 'multilingual', 'multi language'], a: 'Yes. We build bilingual websites with a proper right-to-left Arabic layout, a language switcher and separate SEO for each language. You provide or approve the translation.' },
    { id: 'legal', w: ['gdpr', 'cookie', 'cookies', 'ada', 'wcag', 'accessibility', 'accessible', 'compliance'], a: 'We build with privacy and accessibility in mind: cookie consent that blocks non-essential cookies, privacy pages, secure forms, and WCAG 2.1 AA practices like proper headings, alt text, contrast and keyboard navigation. Legal obligations should be confirmed with your own adviser.' },
    { id: 'events', w: ['event', 'events', 'workshop', 'webinar', 'hackathon', 'training', 'course', 'class', 'learn', 'internship', 'students', 'register'], a: 'We run workshops, webinars and hackathons. Upcoming events and registration are on our events page.', l: [['Events', 'events.html']] },
    { id: 'startup', w: ['startup', 'startups', 'small business', 'new business', 'mvp', 'idea', 'smb', 'small budget', 'low budget'], a: 'Startups and small businesses are most of our clients. You can start small, with a ₹9,999 website or a focused MVP, and grow from there. During the launch offer, websites up to ₹34,999 need no advance.', b: ['Prices', 'Get a free quote'] },
    { id: 'industry', w: ['restaurant', 'restaurants', 'cafe', 'hotel', 'clinic', 'hospital', 'doctor', 'dental', 'real estate', 'builder', 'property', 'salon', 'spa', 'gym', 'fitness', 'school', 'college', 'institute', 'coaching', 'retail', 'pharmacy', 'boutique', 'jewellery', 'travel', 'ngo', 'manufacturing'], a: function (t) {
        var n = (t.match(/\b(restaurant|cafe|hotel|clinic|hospital|doctor|dental|real estate|builder|property|salon|spa|gym|fitness|school|college|institute|coaching|retail|pharmacy|boutique|jewellery|travel|ngo|manufacturing)\b/) || [])[1] || 'business';
        return 'Yes, we work with ' + n + ' businesses. A typical setup is a fast website with enquiry and WhatsApp buttons, a Google Business Profile so locals find you, and WhatsApp automation for bookings, orders or reminders. Shops and restaurants often add an online store or billing software.';
      }, b: ['Website price', 'WhatsApp automation', 'Get a free quote'] },
    { id: 'who', w: ['who are you', 'what are you', 'your name', 'cody', 'codey', 'about you', 'about codeserve', 'codeserve', 'company', 'team'], a: 'I am <b>Cody</b>, the assistant for CodeServe Community: a web, app and AI development team in KPHB, Kukatpally, Hyderabad, working with businesses across India and abroad.', l: [['About us', 'about.html']] }
  ];

  var STOP = ' a an the is are am was do does did i me my we you your our ur u to of for in on at it its and can could would will should what whats how many please tell about want need with have has be any there this that some also just like know give me kindly sir madam pls plz hi hello'.split(' ').reduce(function (o, w) { o[w] = 1; return o; }, {});
  var SPELL = { webiste: 'website', websit: 'website', wesite: 'website', websitee: 'website', wbsite: 'website', webste: 'website', ecom: 'ecommerce', 'e-commerce': 'ecommerce', aap: 'app', aplication: 'application', chatboat: 'chatbot', chatbt: 'chatbot', whatsup: 'whatsapp', whatsap: 'whatsapp', watsapp: 'whatsapp', wats: 'whatsapp', wp: 'wordpress', pric: 'price', prise: 'price', prize: 'price', cst: 'cost', hw: 'how', wht: 'what', wher: 'where', adress: 'address', addres: 'address', tym: 'time', tme: 'time', dayz: 'days', softwear: 'software', sofware: 'software', androd: 'android', seo: 'seo', mob: 'mobile', amt: 'amount', rs: 'rs', ph: 'phone', num: 'number', mail: 'email', thx: 'thanks', tq: 'thanks', ty: 'thanks', thanku: 'thanks', ok: 'okay', k: 'okay', kk: 'okay' };

  function norm(s) { return ' ' + String(s).toLowerCase().replace(/e-commerce/g, 'ecommerce').replace(/[^a-z0-9₹ ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }
  function toks(t) { return t.trim().split(' ').map(function (w) { return SPELL[w] || w; }); }
  function near(a, b) { // one-letter typo for longer words
    if (a === b) return true;
    if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  // Score how strongly a word list appears in the message (phrases count double).
  function score(words, text, tokens) {
    var s = 0, used = {};
    words.forEach(function (w) {
      if (w.indexOf(' ') > -1) { if (text.indexOf(' ' + w + ' ') > -1) s += 3; return; }
      var hit = tokens.indexOf(w) > -1 ? w : tokens.indexOf(w + 's') > -1 ? w + 's' : tokens.indexOf(w + 'es') > -1 ? w + 'es' : null;
      if (hit) { if (!used[hit]) { used[hit] = 1; s += 2; } return; }
      if (w.length > 4) tokens.forEach(function (t) {
        if (!used[t] && (near(t, w) || (t.length > 4 && w.indexOf(t) === 0))) { used[t] = 1; s += 1.2; }
      });
    });
    return s;
  }

  // ---------- memory of this conversation ----------
  var mem = { service: null, intent: null, name: '', offer: null, last: {} };
  function pick(list, key) { // a different phrasing from last time
    var opts = list.filter(function (x, i) { return i !== mem.last[key] || list.length === 1; });
    var choice = opts[Math.floor(Math.random() * opts.length)];
    mem.last[key] = list.indexOf(choice);
    return choice;
  }
  function hello() {
    var h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  }
  var LEAD_IN = {
    price: ['', 'Here is how pricing works.', 'Good question.', 'Sure.'],
    time: ['', 'Here is a realistic timeline.', 'Good question.'],
    overview: ['', 'Happy to explain.', 'Sure.'],
    other: ['', 'Good question.', 'Sure.', 'Happy to explain.']
  };
  var NEXT = { // follow-up questions offered as buttons, per intent just answered
    price: ['How long does it take?', 'What is included?', 'Get a free quote'],
    time: ['How much does it cost?', 'What do you need from me?', 'Get a free quote'],
    features: ['How much does it cost?', 'How long does it take?'],
    overview: ['How much does it cost?', 'How long does it take?', 'Get a free quote'],
    support: ['Payment terms', 'Get a free quote'],
    other: ['How much does it cost?', 'Get a free quote']
  };
  var OFFERS = [
    'Want me to prepare a free quote for your {s}? It takes under a minute.',
    'If you like, I can take a few details and our team will send a quote for your {s} on WhatsApp.',
    'Shall I start a free quote for your {s}?'
  ];

  function serviceById(id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i]; }

  // Understand one message: which services, which intents, which general topic.
  function understand(raw) {
    var text = norm(raw), tokens = toks(text);
    text = ' ' + tokens.join(' ') + ' ';
    var content = tokens.filter(function (w) { return !STOP[w]; });
    var svc = SERVICES.map(function (s) { return { s: s, v: score(s.w, text, tokens) }; })
      .filter(function (x) { return x.v >= 2; }).sort(function (a, b) { return b.v - a.v; });
    // "website chatbot" is a chatbot; "web app" is software; "whatsapp chatbot" is a chatbot
    if (svc.length > 1 && svc[0].v === svc[1].v) {
      var order = ['chatbot', 'software', 'billing', 'ecommerce', 'app', 'whatsapp', 'automation', 'seo', 'marketing', 'redesign', 'website'];
      svc.sort(function (a, b) { return b.v - a.v || order.indexOf(a.s.id) - order.indexOf(b.s.id); });
    }
    var intents = Object.keys(INTENTS).map(function (k) { return { k: k, v: score(INTENTS[k], text, tokens) }; })
      .filter(function (x) { return x.v >= 2; }).sort(function (a, b) { return b.v - a.v || (GENERIC.indexOf(a.k) > -1) - (GENERIC.indexOf(b.k) > -1); });
    if (/how much|what.{0,10}(cost|price)/.test(text)) intents.unshift({ k: 'price', v: 9 });
    if (/how long|how many (days|weeks)|when.{0,12}(ready|done|live)/.test(text)) intents.unshift({ k: 'time', v: 9 });
    var topics = TOPICS.map(function (t) { return { t: t, v: score(t.w, text, tokens) }; })
      .filter(function (x) { return x.v >= 2; }).sort(function (a, b) { return b.v - a.v; });
    return { text: text, tokens: tokens, content: content, svc: svc, intents: intents, topics: topics };
  }

  var GENERIC = ['price', 'time', 'features', 'support', 'tech', 'edit', 'own', 'compare', 'integration', 'seo', 'areas', 'guarantee', 'safety', 'docs', 'running'];
  function factFor(s, intent) {
    var f = s.f;
    if (f[intent]) return f[intent];
    var alias = { seo: 'seo', maps: 'maps', guarantee: 'guarantee', publish: 'publish', gateway: 'gateway', accuracy: 'accuracy', docs: 'docs' };
    return alias[intent] && f[alias[intent]];
  }

  // ---------- conversation ----------
  function handle(t, fromChip) {
    if (flow) return flowStep(t);
    var low = t.toLowerCase().trim();
    if (low === 'chat on whatsapp' || low === 'talk on whatsapp') { openWhatsApp(); mem.offer = null; return bot(pick(['Opening WhatsApp for you now.', 'Taking you to WhatsApp.'], 'wa') + ' If it did not open, message us at <b>' + PHONE + '</b>.', null, ['Get a free quote', 'Main menu']); }
    if (low === 'main menu' || low === 'menu' || low === 'start over') { mem.offer = null; return bot(pick(['What would you like to know?', 'Sure, here is where we can start.', 'Of course. Pick a topic or just type your question.'], 'menu'), null, MENU); }
    if (low === 'get a free quote' || /\b(get|send|need|want|give)( me)?( a)?( free)? (quote|quotation|estimate)\b|\bquotation\b|\b(call|contact) me\b|\bcall ?back\b|\b(i am|i'm|im) interested\b|\bstart (a|my|the) project\b/.test(low)) return startLead();

    // Yes / no after Cody offered something
    if (mem.offer && /^(yes|yeah|yep|ya|yup|sure|ok|okay|ok sure|please|go ahead|haa|ha|avunu|haan|yes please|do it|let'?s do it)\b/.test(low)) { var o = mem.offer; mem.offer = null; return o === 'lead' ? startLead() : null; }
    if (mem.offer && /^(no|nope|not now|later|no thanks|nah|maybe later|vaddu|nahi)\b/.test(low)) { mem.offer = null; return bot(pick(['No problem. Ask me anything else whenever you like.', 'Sure. I am here if you have more questions.', 'Okay. Feel free to keep exploring, I will be right here.'], 'no')); }

    mem.offer = null;
    var small = smallTalk(low);
    if (small) return small();

    var u = understand(t);
    var short = u.content.length <= 4;

    // Follow-ups: "how long?" after apps, or "and for SEO?" after a price question.
    var services = u.svc.slice(0, 2).map(function (x) { return x.s; });
    var intents = u.intents.map(function (x) { return x.k; }).filter(function (k, i, a) { return a.indexOf(k) === i; });
    var follow = /^\s*(and|what about|how about|for|also|same for|then)\b/.test(low);
    if (window.__codyDebug) console.log('cody ' + JSON.stringify({ svc: services.map(function (x) { return x.id; }), intents: intents, service: mem.service, intent: mem.intent, follow: follow, short: short }));
    if (!services.length && intents.length && mem.service && (short || /\b(it|that|this|same|them)\b/.test(u.text))) {
      var ctx = serviceById(mem.service);
      if (factFor(ctx, intents[0])) services = [ctx]; // only reuse context when it actually has the answer
    }
    if (services.length) {
      var hasFact = intents.some(function (k) { return factFor(services[0], k); });
      if (!hasFact && mem.intent && (follow || (short && !intents.length)) && factFor(services[0], mem.intent)) intents = [mem.intent];
      // a named service but a general question ("app payment terms"): the general topic answers better
      if (intents.length && !services.some(function (sv) { return intents.some(function (k) { return factFor(sv, k); }); }) && u.topics.length && !follow) services = [];
      if (!intents.length) services = services.slice(0, 1);
    }

    // A service question: answer each service × intent pair we have facts for.
    if (services.length) {
      var parts = [], used = [];
      services.forEach(function (s) {
        var asked = intents.filter(function (k) { return factFor(s, k); }).slice(0, 2);
        if (!asked.length) asked = ['overview'];
        asked.forEach(function (k) {
          var body = factFor(s, k) || s.f.overview;
          var head = services.length > 1 || asked.length > 1 ? '<b class="pg-sub">' + cap(s.name) + (k !== 'overview' ? ' · ' + LABEL[k] : '') + '</b>' : '';
          parts.push(head + body); used.push(k);
        });
      });
      var main = services[0], k0 = used[0];
      mem.service = main.id; mem.intent = k0 === 'overview' ? mem.intent : k0;
      var lead = pick(LEAD_IN[k0] || LEAD_IN.other, 'lead');
      if (/^(<|Yes|No|You do|Usually|Both)/.test(parts[0])) lead = '';
      var html = (lead ? lead + ' ' : '') + parts.join('<br><br>');
      var chips = (NEXT[k0] || NEXT.other).slice();
      if (Math.random() < 0.45 && k0 !== 'overview') { html += '<br><br>' + pick(OFFERS, 'offer').replace('{s}', main.name); mem.offer = 'lead'; chips = ['Yes, get a quote', 'Not now'].concat(chips.filter(function (c) { return c !== 'Get a free quote'; }).slice(0, 1)); }
      return bot(html, [main.page], chips.concat(['Main menu']).filter(uniq));
    }

    // A general topic: location, payment terms, NDA, countries...
    if (u.topics.length) {
      var top = u.topics[0].t;
      if (top.id !== 'prices' && top.id !== 'timelines') mem.intent = null;
      var answer = typeof top.a === 'function' ? top.a(u.text) : top.a;
      return bot(answer, top.l, (top.b || ['Get a free quote']).concat(['Main menu']).filter(uniq));
    }

    // An intent with no service and no context: "how much?", "how long?"
    if (intents[0] === 'price') return bot(TOPICS[0].a(), TOPICS[0].l, TOPICS[0].b);
    if (intents[0] === 'time') return bot(TOPICS[1].a(), null, TOPICS[1].b);

    // Not sure: suggest the closest things instead of a dead end.
    log(t);
    var guesses = [];
    SERVICES.forEach(function (s) { if (score(s.w, u.text, u.tokens) > 0) guesses.push(cap(s.name)); });
    if (guesses.length) return bot(pick(['I want to get this right. Are you asking about one of these?', 'I am not completely sure what you mean. Is it one of these?'], 'guess'), null, guesses.slice(0, 3).concat(['Chat on WhatsApp']));
    mem.offer = null;
    return bot(pick([
      'I do not have a good answer for that yet, so I have passed your question to our team. You can also ask a person on WhatsApp right away.',
      'That one is outside what I know. I have noted it for the team. Meanwhile, I can help with services, prices, timelines or a free quote.',
      'Good question, but I would rather not guess. A person from our team can answer it quickly on WhatsApp.'
    ], 'fallback'), null, ['Chat on WhatsApp', 'Get a free quote', 'Main menu']);
  }

  var LABEL = { price: 'Price', time: 'Timeline', features: 'What is included', support: 'Support', own: 'Ownership', edit: 'Editing', tech: 'Technology', compare: 'Which to choose', integration: 'Integrations', gateway: 'Payments', publish: 'Publishing', accuracy: 'Accuracy', docs: 'Your documents', charges: 'Message charges', number: 'Your number', need_api: 'Business API', running: 'Running costs', safety: 'Data safety', gst: 'GST', hardware: 'Hardware', offline: 'Offline use', migrate: 'Moving your data', monthly: 'Monthly fees', guarantee: 'Guarantees', maps: 'Google Maps', ai: 'AI search', areas: 'Areas', budget: 'Ad budget', cancel: 'Cancelling', tools: 'Tools', seo: 'Google', mobile: 'Mobile', cost_extra: 'Extra costs', whatsapp: 'WhatsApp' };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function uniq(v, i, a) { return a.indexOf(v) === i; }

  function smallTalk(low) {
    var bare = low.replace(/[^a-z ]/g, '').trim();
    var name = mem.name ? ', ' + escText(mem.name) : '';
    if (/^(hi|hii+|hello|helo|hey|heyy|hai|namaste|namaskaram|vanakkam|good (morning|afternoon|evening)|yo|hola|greetings)( there| cody| team)?$/.test(bare))
      return function () { bot(pick([hello() + name + '. I am Cody. What are you planning to build?', 'Hello' + name + '. Ask me about websites, apps, AI or prices, or get a free quote.', 'Hi' + name + ', good to see you. How can I help today?'], 'hi'), null, MENU); };
    if (/^(how are you|how r u|hows it going|how is it going|whats up|wassup|sup)$/.test(bare))
      return function () { bot(pick(['All good, thanks for asking. What can I help you with?', 'Doing well and ready to help. Are you planning a website, an app or something else?'], 'how')); };
    if (/\b(thanks|thank you|thankyou|thank u|tq|thx|appreciate it|helpful)\b/.test(bare) && bare.split(' ').length <= 6)
      return function () { bot(mem.leadDone ? pick(['You are welcome' + name + '. Our team will be in touch soon.', 'Anytime' + name + '. We will message you on WhatsApp shortly.'], 'thx') : pick(['You are welcome' + name + '. Anything else I can help with?', 'Glad I could help. If you want, I can start a free quote next.', 'Anytime. Feel free to ask more.'], 'thx'), null, mem.leadDone ? ['Main menu'] : ['Get a free quote', 'Main menu']); };
    if (/^(bye|goodbye|see you|see ya|good night|gn|tata|ok bye|okay bye)$/.test(bare))
      return function () { bot(pick(['Thanks for stopping by' + name + '. We are a WhatsApp message away whenever you need us.', 'Goodbye, and good luck with your project. You can reopen this chat any time.'], 'bye')); };
    if (/\b(are you (a )?(bot|robot|human|real|ai|person)|is this (a )?(bot|human|real person)|real person|talking to (a )?(bot|human))\b/.test(bare))
      return function () { bot('I am Cody, an automated assistant that answers from CodeServe\'s own information. For anything I cannot handle, a real person from the team is one tap away on WhatsApp.', null, ['Chat on WhatsApp', 'Main menu']); };
    if (/^(okay|ok|alright|fine|cool|nice|great|good|super|awesome|wow|perfect|hmm+|oh|i see|got it|understood)$/.test(bare))
      return function () { mem.offer = null; bot(pick(['Great. What else would you like to know?', 'Got it. Anything else on your mind?', 'Perfect. Shall I prepare a free quote, or do you have more questions?'], 'ok'), null, ['Get a free quote', 'Main menu']); };
    if (/\b(useless|not helpful|stupid|bad bot|wrong answer|not working|doesnt work|you dont understand|worst)\b/.test(bare))
      return function () { bot('Sorry about that. I would rather connect you with a person than keep guessing. Our team can help right away on WhatsApp.', null, ['Chat on WhatsApp', 'Get a free quote']); };
    if (/^(not now|later|maybe later|no thanks)$/.test(bare))
      return function () { bot(pick(['No problem. Ask me anything else whenever you like.', 'Sure, I am here if you need anything.'], 'no')); };
    if (/^(yes|no|yeah|nope|ya|yup|nah)$/.test(bare))
      return function () { bot('Happy to help. What would you like to know?', null, MENU); };
    return null;
  }

  // ---------- UI ----------
  var ORB = '<span class="cody-orb" aria-hidden="true"><i></i><i></i><i></i></span>';
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OUT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var root, body, input, form, panel, launcher, busy = false, flow = null, opened = false;

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function escText(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function scroll() { body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' }); }

  function build() {
    var old = document.getElementById('whatsapp-chat');
    if (old) old.remove();

    root = el('div', 'cody');
    root.innerHTML =
      '<button class="cody-launch" type="button" aria-label="Ask Cody, the CodeServe assistant" aria-expanded="false">' + ORB +
      '<span class="cody-launch-text"><b>Ask Cody</b><small>Prices, timelines, quotes</small></span>' +
      '<span class="cody-launch-x" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span></button>' +
      '<section class="cody-panel" role="dialog" aria-label="Chat with Cody" aria-hidden="true" data-lenis-prevent>' +
      '<header class="cody-head">' + ORB +
      '<span class="cody-title"><b>Cody</b><small><i></i>CodeServe Assistant</small></span>' +
      '<a class="cody-human" href="https://wa.me/' + WA + '" target="_blank" rel="noopener">Talk to a human ' + OUT + '</a>' +
      '<button class="cody-x" type="button" aria-label="Close chat"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></header>' +
      '<div class="cody-body" aria-live="polite">' +
      '<div class="cody-welcome">' + ORB +
      '<p class="cody-eyebrow">CodeServe Community &nbsp;/&nbsp; Hyderabad</p>' +
      '<h3>What are we<br>building together?</h3>' +
      '<p class="cody-lede">Ask about services, pricing or delivery times, or get a free quote in under a minute.</p></div>' +
      '</div>' +
      '<form class="cody-input" autocomplete="off"><input type="text" name="q" maxlength="300" placeholder="Ask anything" aria-label="Type your message">' +
      '<input type="text" name="website" class="cody-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button type="submit" aria-label="Send"><svg viewBox="0 0 16 16"><path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>' +
      '<div class="cody-foot"><span>Replies instantly, 24/7</span><span>English · Hindi · Telugu</span></div>' +
      '</section>';
    document.body.appendChild(root);

    launcher = root.querySelector('.cody-launch');
    panel = root.querySelector('.cody-panel');
    body = root.querySelector('.cody-body');
    form = root.querySelector('.cody-input');
    input = form.querySelector('input[name=q]');

    keepScrollInside();
    launcher.addEventListener('click', function () { toggle(); });
    root.querySelector('.cody-x').addEventListener('click', function () { toggle(false); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = input.value.trim();
      if (!t || busy) return;
      input.value = '';
      user(t);
      handle(t);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) toggle(false); });
  }

  // Scrolling inside the chat must never move the website behind it.
  function keepScrollInside() {
    function blocked(target, dy) {
      if (!body.contains(target)) return true; // header, input, footer: nothing to scroll
      var max = body.scrollHeight - body.clientHeight;
      if (max <= 0) return true;
      return (dy < 0 && body.scrollTop <= 0) || (dy > 0 && body.scrollTop >= max - 1);
    }
    panel.addEventListener('wheel', function (e) {
      e.stopPropagation();
      if (blocked(e.target, e.deltaY)) e.preventDefault();
    }, { passive: false });
    var startY = 0;
    panel.addEventListener('touchstart', function (e) { startY = e.touches[0].clientY; e.stopPropagation(); }, { passive: true });
    panel.addEventListener('touchmove', function (e) {
      e.stopPropagation();
      var dy = startY - e.touches[0].clientY;
      if (blocked(e.target, dy)) e.preventDefault();
    }, { passive: false });
  }

  // On phones the chat covers the screen, so pause the page while it is open.
  function lockPage(lock) {
    if (!window.matchMedia('(max-width: 600px)').matches) return;
    var lenis = window.csLenis;
    if (lenis) try { lock ? lenis.stop() : lenis.start(); } catch (e) {}
    document.documentElement.classList.toggle('cody-lock', lock);
  }

  function toggle(force) {
    var open = typeof force === 'boolean' ? force : !root.classList.contains('open');
    root.classList.toggle('open', open);
    launcher.setAttribute('aria-expanded', open);
    panel.setAttribute('aria-hidden', !open);
    lockPage(open);
    if (open && !opened) {
      opened = true;
      showChips(MENU, true);
    }
    if (open && window.matchMedia('(min-width: 768px)').matches) setTimeout(function () { input.focus({ preventScroll: true }); }, 300);
  }

  function user(t) { body.appendChild(el('div', 'pg-msg pg-user', escText(t))); clearChips(); scroll(); }

  function botFrame(cls) {
    var m = el('div', 'pg-msg pg-bot' + (cls ? ' ' + cls : ''));
    m.appendChild(el('div', 'pg-who', ORB + '<span>Cody</span>'));
    return m;
  }
  function typingNode() {
    var t = botFrame('pg-typing');
    t.appendChild(el('div', 'pg-think', 'Thinking'));
    return t;
  }

  function bot(html, links, chips, delay) {
    busy = true;
    var typing = typingNode();
    body.appendChild(typing); scroll();
    setTimeout(function () {
      typing.remove();
      var m = botFrame();
      m.appendChild(el('div', 'pg-text', html));
      if (links && links.length) {
        var lw = el('div', 'pg-links');
        links.forEach(function (l) { var a = el('a', '', '<span>' + escText(l[0]) + '</span>' + ARROW); a.href = ROOT + l[1]; lw.appendChild(a); });
        m.appendChild(lw);
      }
      body.appendChild(m);
      if (chips && chips.length) showChips(chips);
      busy = false;
      scroll();
    }, delay == null ? Math.min(1500, 380 + String(html).replace(/<[^>]+>/g, '').length * 2.5) : delay);
  }

  function clearChips() { var c = body.querySelectorAll('.pg-chips'); c.forEach(function (n) { n.remove(); }); }
  function showChips(list, rows) {
    clearChips();
    var w = el('div', 'pg-chips' + (rows ? ' pg-rows' : ''));
    list.forEach(function (label, i) {
      var b = el('button', '', rows
        ? '<em>' + (i < 9 ? '0' : '') + (i + 1) + '</em><span>' + escText(label) + '</span>' + ARROW
        : escText(label));
      b.type = 'button';
      b.addEventListener('click', function () { if (busy) return; user(label); handle(label, true); });
      w.appendChild(b);
    });
    body.appendChild(w);
  }

  function openWhatsApp(text) {
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text || 'Hi CodeServe, I have a question.'), '_blank', 'noopener');
  }

  // Lead capture, step by step.
  var NEEDS = ['Website', 'Online store', 'Mobile app', 'AI chatbot', 'WhatsApp automation', 'Custom software', 'SEO / marketing', 'Something else'];
  var BUDGETS = ['Under ₹15,000', '₹15,000–₹35,000', '₹35,000–₹75,000', '₹75,000+', 'Not sure yet'];
  var TIMES = ['This week', 'Within 2 weeks', 'Within a month', 'Just exploring'];
  var STEPS = [
    { key: 'name', ask: 'Let\'s prepare your free quote. First, what\'s your <b>name</b>?' },
    { key: 'phone', ask: function (d) { return 'Thanks, ' + escText(d.name.split(' ')[0]) + '. Your <b>WhatsApp number</b>? We\'ll send the quote there.'; } },
    { key: 'email', ask: 'Your <b>email</b>? (optional)', chips: ['Skip'] },
    { key: 'requirement', ask: 'What do you need? Pick one or type a few words about your project.', chips: NEEDS },
    { key: 'budget', ask: 'Roughly what <b>budget</b> do you have in mind?', chips: BUDGETS },
    { key: 'timeline', ask: 'And <b>when</b> do you need it?', chips: TIMES },
  ];

  function startLead() {
    try { if (localStorage.getItem('cody-lead')) {
      return bot('We already have your details and will reach out soon. Want to add something or speed it up?', null, ['Chat on WhatsApp', 'Send another request', 'Main menu']);
    } } catch (e) {}
    flow = { i: 0, d: {} };
    askStep();
  }
  function askStep() {
    var s = STEPS[flow.i];
    bot(typeof s.ask === 'function' ? s.ask(flow.d) : s.ask, null, (s.chips || []).concat(['Cancel']));
    input.placeholder = 'Type your answer';
  }
  function flowStep(t) {
    var s = STEPS[flow.i], v = t.trim();
    if (/^cancel$/i.test(v)) { flow = null; input.placeholder = 'Ask anything'; return bot('No problem, cancelled. Anything else?', null, MENU); }
    if (s.key === 'name') {
      if (v.length < 2 || /\d{4,}/.test(v)) return bot('Please type your name.', null, ['Cancel']);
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
      else if (!/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(v)) return bot('That email doesn\'t look right. Type it again, or tap Skip.', null, ['Skip', 'Cancel']);
    }
    if (s.key === 'requirement' && v.length < 2) return bot('Tell me a little about what you need.', null, NEEDS);
    flow.d[s.key] = v;
    if (s.key === 'name') mem.name = v.split(' ')[0];
    flow.i++;
    if (flow.i < STEPS.length) return askStep();
    submitLead(flow.d);
  }

  function submitLead(d) {
    flow = null;
    input.placeholder = 'Ask anything';
    busy = true;
    var typing = el('div', 'pg-msg pg-bot pg-typing', '<span></span><span></span><span></span>');
    body.appendChild(typing); scroll();
    var payload = { type: 'lead', name: d.name, phone: d.phone, email: d.email, requirement: d.requirement, budget: d.budget, timeline: d.timeline, page: location.pathname, website: form.website.value };
    var waText = 'Hi CodeServe, I\'m ' + d.name + '. I need: ' + d.requirement + '. Budget: ' + d.budget + '. Timeline: ' + d.timeline + '.';
    send(payload).then(function (ok) {
      typing.remove(); busy = false;
      if (ok) {
        try { localStorage.setItem('cody-lead', String(Date.now())); } catch (e) {}
        mem.leadDone = true;
        if (window.gtag) try { window.gtag('event', 'generate_lead', { method: 'cody_chatbot' }); } catch (e) {}
        bot('Thank you, ' + escText(d.name.split(' ')[0]) + '. Our team will WhatsApp you at <b>' + escText(d.phone) + '</b> shortly (usually within a few hours). Want to chat right away?', null, ['Chat on WhatsApp', 'Main menu'], 200);
      } else {
        bot('Sorry, I couldn\'t send that just now. Tap below to send the same details to us on WhatsApp instead.', null, ['Send on WhatsApp', 'Main menu'], 200);
        pendingWa = waText;
      }
    });
  }
  var pendingWa = '';
  var baseHandle = handle;
  handle = function (t, chip) {
    if (t === 'Send on WhatsApp') { openWhatsApp(pendingWa); return bot('Opening WhatsApp.', null, ['Main menu']); }
    if (t === 'Send another request') { try { localStorage.removeItem('cody-lead'); } catch (e) {} return startLead(); }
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
