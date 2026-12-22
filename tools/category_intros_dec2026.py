"""AEO pass, December 2026: fuller descriptions for every blog category and intros for the
categories that had none. build_blog.py renders them. Usage: python tools/category_intros_dec2026.py && python tools/build_blog.py"""
import json, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DESC = {
 'website-development': 'Guides for business websites in India: what a website costs, WordPress vs custom, must-have features, speed, security and maintenance.',
 'ai-chatbots': 'How AI chatbots work, what they cost in India and how small businesses use them on websites and WhatsApp to answer questions and capture leads.',
 'ai-agents': 'Practical guides to AI agents that plan and take actions across business tools, with clear examples, risks, guardrails and costs for small businesses.',
 'business-automation': 'Automating leads, follow-ups, reports and everyday business workflows with AI and tools like n8n, Make and Zapier, with costs and examples.',
 'whatsapp-automation': 'WhatsApp Business API guides for businesses in India and the UAE: setup, pricing, use cases, order notifications, chatbots and automation.',
 'seo-digital-marketing': 'SEO, local SEO, Google Business Profile, AI search visibility and Google or Meta ads guides for small businesses in Hyderabad and across India.',
 'custom-software': 'Planning, costing and building custom software, MVPs and mobile apps for your business, with realistic timelines and advice on choosing a team.',
 'billing-software': 'Choosing GST billing, invoicing and inventory software for Indian businesses: ready-made apps vs custom software, features, costs and checklists.',
 'ecommerce': 'Starting and growing an online store in India: Shopify vs WooCommerce vs custom stores, payments, shipping, GST and marketing your shop.',
 'business-technology': 'Hiring developers, outsourcing to India, freelancer vs agency, offshore teams and making smart technology decisions for your business.',
}
INTRO = {
 'website-development': [
  'Your website is often the first place a customer checks before they call, visit or buy. A good one loads fast on a phone, explains clearly what you do and makes it easy to enquire on WhatsApp or by phone.',
  'The guides in this section cover what a business website costs in Hyderabad, whether to choose WordPress or a custom build, the features every site needs, how to pass Core Web Vitals, how to keep a site secure and what ongoing maintenance includes.',
  'Read them before you get quotes, so you can compare offers fairly and know what to expect after launch.'],
 'whatsapp-automation': [
  'Most customers in India and the Gulf already prefer to message a business on WhatsApp. The WhatsApp Business API lets you reply instantly, send order and booking updates automatically and handle many chats from one shared inbox.',
  'These guides explain the difference between the free WhatsApp Business app and the API, what Meta charges per message, real use cases by industry, how restaurants and online stores use it, and how to connect WooCommerce order notifications step by step.',
  'Start here to work out which WhatsApp automation will save your team the most time, and what it will cost to run.'],
 'seo-digital-marketing': [
  'Being found online now means ranking on Google, appearing in the local map results and being recommended by AI search tools such as Google AI Mode and ChatGPT.',
  'The articles in this section cover ranking a small business website, local SEO for Hyderabad, Google Business Profile, fixing pages that Google has not indexed, AI search visibility, and how to choose between Google Ads, Meta ads and SEO with a small budget.',
  'Each guide is written for business owners, with steps you can follow yourself and clear signs of when it is worth getting help.'],
 'billing-software': [
  'Billing and stock software sits at the centre of a shop, distributor or service business. The right system gives you GST-compliant invoices, accurate stock and clear reports; the wrong one creates manual workarounds every day.',
  'These guides compare ready-made billing and inventory apps with custom software, list the features that matter for different types of business, and explain what to check about GST and e-invoicing before you choose.',
  'Use them to shortlist options and prepare questions for a vendor or developer.'],
 'ecommerce': [
  'Selling online in India involves more than a website: you also need payments such as UPI and cards, shipping, GST invoices, and a way to bring customers back.',
  'The guides in this section walk through starting an online business step by step and compare Shopify, WooCommerce and custom stores on cost, flexibility and running effort for Indian businesses.',
  'Read them before you pick a platform, so your store can grow without an expensive rebuild later.'],
}
p = 'content/blog-posts.json'
db = json.load(open(p, encoding='utf-8'))
for c in db['categories']:
    c['description'] = DESC[c['slug']]
    if c['slug'] in INTRO: c['intro'] = INTRO[c['slug']]
    assert len(c['description']) <= 160, c['slug']
open(p, 'w', encoding='utf-8').write(json.dumps(db, ensure_ascii=False, indent=2) + '\n')
print('categories updated')
