"""
AEO pass, December 2026: adds a question + direct-answer box at the top of the blog posts
that opened with background instead of an answer. AI search tools and Google quote these
40-80 word answers. Every fact and price comes from the post itself.

Also sets date_modified in content/blog-posts.json for the changed posts, so build_blog.py
shows "Updated <date>" and writes dateModified into the BlogPosting JSON-LD.

Safe to run repeatedly (uses <!--cs:quick-answer--> markers).

Usage:  python tools/add_quick_answers_dec2026.py && python tools/build_blog.py
"""
import html, json, os, re, sys
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
sys.stdout.reconfigure(encoding='utf-8')
TODAY = date.today().isoformat()

QA = {
    'ai-automation-small-business-india': (
        'Which AI automations should a small business in India start with?',
        'Start with the tasks your team repeats every day: instant WhatsApp replies to common questions, lead capture with instant follow-up, booking reminders, and order and payment updates. They are rule-based, save hours every week and need no technical skills to run. Add an AI website chatbot, invoice reading and daily reports once the first automation is working and measured.'),
    'ai-chatbot-business-data-rag': (
        'How do you build an AI chatbot trained on your business data?',
        "You usually don't train a new model. You use RAG (retrieval-augmented generation): your FAQs, catalogue, policies and website pages are split into short passages and stored in a vector database. For every question, the chatbot retrieves the most relevant passages and an AI model answers only from them, with guardrails against made-up answers and a handover to a person when it is unsure."),
    'digital-marketing-budget-small-business': (
        'Where should a small business spend its first ₹20,000 on digital marketing?',
        'Fix the free foundations first: a complete Google Business Profile, a fast website with a clear enquiry button, and WhatsApp. Then put most of the money into one or two paid channels: Google Search ads if customers already search for your service, or Meta and Instagram ads if your product is visual. Keep a small share for good photos and videos, and track the enquiries each channel brings.'),
    'gst-billing-software-guide': (
        'Should you choose ready-made or custom GST billing software?',
        'Choose a ready-made GST billing app if your business works the way the app expects: one branch, standard invoices and basic stock. Choose custom billing software when you have several branches, special pricing or workflows, or need integrations such as e-invoicing, WhatsApp invoices or your online store. Compare the total cost over three years, not the first-year subscription, and have your CA check sample invoices.'),
    'hire-offshore-developers-india-guide': (
        'How do you hire an offshore development team in India safely?',
        'Decide whether you need a freelancer, an agency or a dedicated team, then check live projects and references and start with a small paid piece of work. Sign an NDA and a contract that assigns the intellectual property to you, pay against milestones, keep the code in a repository you own and register every account in your name. Agree a daily overlap window with India Standard Time (UTC+5:30).'),
    'local-seo-checklist-hyderabad': (
        "How do Hyderabad businesses rank in Google's local map results?",
        'Complete and verify your Google Business Profile with the right category, hours and photos. Keep your name, address and phone number identical everywhere, list the business in trusted local directories, ask every happy customer for a review and reply to each one. Add pages for your services and the areas you serve, such as Kukatpally or Madhapur, with LocalBusiness schema, and track calls and direction requests every month.'),
    'n8n-vs-zapier-vs-make': (
        'n8n, Zapier or Make: which automation tool should you choose?',
        'Choose Zapier for the simplest setup and the most ready-made app connections when you run a few simple automations. Choose Make for a visual builder with branching and loops at a lower cost per operation. Choose n8n for maximum flexibility and the option to self-host on your own server for data control, if you have someone technical. Estimate your monthly runs before you decide.'),
    'outsourcing-web-development-india-cost': (
        'How much does it cost to outsource web development to India?',
        'It depends mainly on scope, the experience of the team and how much design and testing you need. A 5–10 page business website is the lowest-cost project and usually takes 1–3 weeks; an e-commerce store takes 3–6 weeks; custom web applications and mobile apps cost the most and take 2–5 months. Compare written scopes rather than headline prices, and budget for hosting, maintenance and changes.'),
    'website-maintenance-guide': (
        'What does website maintenance include?',
        "Website maintenance covers software, plugin and theme updates, security patches, regular backups, uptime and speed monitoring, content changes, SEO health checks and on-time renewal of the domain, hosting and SSL. Without it, a site slowly becomes slower, less secure and less visible on Google, even when it is new. CodeServe's Care plan starts at ₹1,999 per month."),
    'whatsapp-api-for-restaurants': (
        'How can a restaurant use the WhatsApp Business API?',
        'A WhatsApp bot can show the menu, take the order and address, collect a UPI payment, send the ticket to the kitchen and update the customer automatically. It can also handle table bookings and send offers to regular customers. In India, Meta charges about ₹0.115 per order update and about ₹0.86 per offer message, plus GST. Keep Swiggy and Zomato for new customers and move repeat orders to WhatsApp to avoid commission.'),
    'whatsapp-business-api-uae': (
        'How can UAE businesses use the WhatsApp Business API?',
        'Businesses in Dubai, Abu Dhabi and Sharjah use the official WhatsApp Business Platform to reply to leads in minutes, confirm bookings and send order updates, with templates in Arabic, English or both. Setup needs a Meta business account and a dedicated phone number, plus business verification for higher limits. Meta charges per template message at UAE rates; replies inside a conversation the customer started are generally free.'),
    'whatsapp-business-api-use-cases': (
        'What is the WhatsApp Business API used for?',
        'Businesses use it to send automatic order, booking and payment messages, answer common questions with a bot or AI assistant, capture leads into a CRM and let several staff reply from one shared inbox. The best first use case is usually the one that removes the most phone calls: booking reminders for clinics, order and COD confirmation for online stores, and instant FAQ answers for most other businesses.'),
    'white-label-web-development-guide': (
        'What is white label web development?',
        'A development partner builds websites, online stores or apps for your clients, and your agency delivers them under its own brand. The client never deals with the partner, so you keep the relationship and the margin, and you can take on more projects without hiring developers. Choose a partner that signs an NDA, leaves no branding in the code, works to written milestones and hands over full ownership after payment.'),
    'woocommerce-whatsapp-order-notifications': (
        'How do you send WooCommerce order notifications on WhatsApp?',
        'Use the official WhatsApp Cloud API. Set up a Meta business account and a dedicated number, create Utility templates for order confirmed, shipped and delivered, and get them approved. Map each WooCommerce order status to a template and send the message from a small PHP hook or an approved plugin or provider, then test with real orders. Meta charges per template message, and utility messages cost less than marketing ones.'),
    'wordpress-vs-custom-website': (
        'Should your business website be WordPress or custom-built?',
        'For most small and medium business websites, WordPress is the cost-effective choice: quick to build, easy to edit and SEO-friendly when it uses a quality theme and few plugins. Choose a custom-coded website or web app when you need unique features, complex integrations, very high performance or a product of your own. Either option needs regular maintenance to stay fast and secure.'),
    'custom-software-development-startups-hyderabad': (
        'How much does custom software cost for a startup in Hyderabad?',
        'With a small Indian team, a simple web app MVP typically costs ₹50,000–₹2 lakh and a mobile app MVP ₹75,000–₹3 lakh. Marketplaces and SaaS products with several user types usually start around ₹2 lakh. After 1–2 weeks of discovery and design, a focused MVP takes about 6–12 weeks to build and launch. Most startups should begin with a responsive web app and add native apps later.'),
}

e = lambda s: html.escape(s, quote=True)
changed = []
for slug, (q, a) in QA.items():
    f = f'blog/{slug}.html'
    s = open(f, encoding='utf-8').read()
    block = (f'<!--cs:quick-answer-->\n                <div class="cs-callout">\n'
             f'                    <h2 style="margin-top:0;">{e(q)}</h2>\n'
             f'                    <p>{e(a)}</p>\n                </div>\n                <!--/cs:quick-answer-->')
    pat = re.compile(r'<!--cs:quick-answer-->.*?<!--/cs:quick-answer-->', re.S)
    if pat.search(s):
        new = pat.sub(lambda m: block, s, count=1)
    else:
        body = s.index('<div class="cs-article-body">')
        m = re.compile(r'<figure class="cs-figure cs-featured">.*?</figure>', re.S).search(s, body)
        at = m.end() if m and m.start() - body < 400 else body + len('<div class="cs-article-body">')
        new = s[:at] + '\n                ' + block + s[at:]
    if new != s:
        open(f, 'w', encoding='utf-8').write(new); changed.append(slug)

# Mark changed posts as updated (build_blog.py turns this into the visible "Updated" line + dateModified)
db_path = 'content/blog-posts.json'
db = json.load(open(db_path, encoding='utf-8'))
for p in db['posts']:
    if p['slug'] in changed:
        p['date_modified'] = TODAY
json.dump(db, open(db_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
open(db_path, 'a', encoding='utf-8').write('\n')

# Sitemap lastmod for changed posts
sm = open('sitemap.xml', encoding='utf-8').read()
for slug in changed:
    sm = re.sub(rf'(<loc>https://codeservecommunity\.in/blog/{re.escape(slug)}\.html</loc>\s*<lastmod>)[^<]*', rf'\g<1>{TODAY}', sm)
open('sitemap.xml', 'w', encoding='utf-8').write(sm)

print(f'{len(changed)} posts changed:', ', '.join(changed) or '-')
