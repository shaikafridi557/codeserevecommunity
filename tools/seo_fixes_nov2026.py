"""
SEO / AEO fixes from the 29 Nov 2026 audit. Safe to run again.

  1. Shorter <title> (<= 60 chars) and meta descriptions (<= 160 chars) where Google was cutting them off,
     kept in sync in og:/twitter: tags, JSON-LD and content/blog-posts.json.
  2. "Last updated" line + WebPage dateModified on main pages (date = the file's last real change in git,
     or today if it has unsaved changes).
  3. sitemap.xml <lastmod> for non-blog pages from the same dates (blog dates stay with build_blog.py).

Usage:  python tools/seo_fixes_nov2026.py
"""
import html, json, os, re, subprocess
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
BASE = 'https://codeservecommunity.in'
TODAY = date.today().isoformat()

def rd(f): return open(f, encoding='utf-8').read()
def wr(f, s): open(f, 'w', encoding='utf-8', newline='').write(s)

# ------------------------------------------------------------------ 1. titles & descriptions
TITLES = {
    'contact.html': 'Contact CodeServe | Web Developers in KPHB, Hyderabad',
    'web-design.html': 'Web Design Company in Kukatpally, Hyderabad | CodeServe',
    'seo-services.html': 'SEO Services in Hyderabad: Local & AI Search | CodeServe',
    'hire-developers.html': 'Hire Web & App Developers in Hyderabad | CodeServe',
    'web-development-services-usa.html': 'Web & AI Development for US Businesses | CodeServe',
    'blog/digital-marketing-budget-small-business.html': 'Digital Marketing Budget: Spending Your First ₹20,000',
    'blog/gst-billing-software-guide.html': 'GST Billing Software: Ready-Made vs Custom | CodeServe',
    'blog/local-seo-checklist-hyderabad.html': 'Local SEO Checklist for Hyderabad Businesses (2026)',
    'blog/mobile-app-cost-india-2026.html': 'Mobile App Development Cost in India (2026) | CodeServe',
    'blog/website-cost-hyderabad-2026.html': 'Website Cost in Hyderabad 2026: Price Guide | CodeServe',
    'blog/whatsapp-business-api-guide.html': 'WhatsApp Business API in India: Complete 2026 Guide',
    'blog/white-label-web-development-guide.html': 'White Label Web Development: Grow Without Hiring',
    'blog/wordpress-vs-custom-website.html': 'WordPress vs Custom Website: Which Is Right for You?',
    'blog/ai-chatbot-development-cost-india.html': 'Chatbot Development Cost in India (2026) | CodeServe',
    'blog/whatsapp-business-app-vs-api.html': 'WhatsApp Business App vs API: Which Do You Need?',
    'blog/whatsapp-business-api-pricing-india.html': 'WhatsApp Business API Pricing in India (2026 Rates)',
    'blog/whatsapp-api-for-restaurants.html': 'WhatsApp API for Restaurants: Orders, Bookings, Offers',
    'blog/fixed-price-ai-development.html': "Fixed-Price AI Development: What's Included | CodeServe",
    'blog/custom-software-development-startups-hyderabad.html': 'Custom Software for Hyderabad Startups: MVP Guide',
    'blog/build-offshore-team-india.html': 'How to Build an Offshore Team in India: Costs & Steps',
    'blog/ai-seo-tools-chatgpt-ai-overviews.html': 'AI SEO Tools to Get Mentioned in ChatGPT & AI Overviews',
}
DESCS = {
    'index.html': 'Website development company in Hyderabad. CodeServe builds business websites, web apps, AI chatbots and automation. Get a free consultation.',
    'ai-chatbot-development.html': 'AI chatbot development in India: website and WhatsApp chatbots trained on your documents for support and lead generation, with CRM integration. From ₹15,000.',
    'blog/whatsapp-business-api-guide.html': 'The official WhatsApp Business API for Indian businesses: how to get it, 2026 per-message pricing, features, use cases, rules and step-by-step setup.',
    'blog/rank-small-business-website-google.html': 'Step-by-step SEO for small business websites: keywords, page structure, on-page and technical fixes, content, Google Business Profile, links and tracking.',
    'blog/how-ai-chatbots-help-small-businesses.html': 'How AI chatbots help small businesses answer customers 24/7, capture leads and cut repetitive work, with practical examples, limits and how to start.',
    'blog/google-ads-vs-seo-small-business.html': 'Google Ads vs SEO for small businesses in India: speed, cost, lead quality and long-term value compared, plus when to use each and how to combine them.',
    'blog/business-website-must-have-features.html': 'The 10 features every business website needs in 2026: mobile design, speed, clear service pages, WhatsApp and forms, trust signals, SEO and security.',
    'blog/automate-lead-generation-small-business.html': 'A practical guide to automating lead capture, instant replies, follow-ups and reports with forms, WhatsApp, Google Sheets, CRMs, n8n, Make and Zapier.',
    'blog/generative-ai-vs-agentic-ai.html': 'Generative AI creates content; agentic AI plans and acts across your tools. The difference, real business examples, risks and how to choose in 2026.',
    'blog/website-security-checklist-small-business.html': 'A website security checklist for small businesses in India: HTTPS, updates, passwords and 2FA, backups, malware protection and what to do if hacked.',
    'blog/whatsapp-business-api-use-cases.html': '20 WhatsApp Business API use cases for Indian businesses: retail, restaurants, clinics, real estate, education and services, with sample messages.',
    'blog/whatsapp-business-api-pricing-india.html': 'WhatsApp Business API pricing in India for 2026: marketing, utility and authentication rates, the 1 October 2026 change, GST and monthly cost examples.',
    'blog/whatsapp-api-for-restaurants.html': 'How restaurants and cloud kitchens use the WhatsApp Business API for direct orders, table bookings, order updates and offers, with costs and setup steps.',
    'blog/fixed-price-ai-development.html': 'How fixed-price AI development works: what can be quoted fixed, typical AI chatbot and agent prices in India, running costs and how to avoid surprises.',
    'blog/custom-software-development-startups-hyderabad.html': 'Custom software for Hyderabad startups: how to scope an MVP, realistic costs in rupees, timelines, tech choices and how to pick a development partner.',
    'blog/build-offshore-team-india.html': 'How to build an offshore development team in India in 2026: dedicated team vs ODC vs EOR, real costs, hiring steps, legal basics and mistakes to avoid.',
    'blog/ai-seo-tools-chatgpt-ai-overviews.html': 'Which AI SEO tools help a brand get mentioned in ChatGPT, Google AI Overviews and AI Mode? Tracking tools, free options and what moves AI visibility.',
}
for t in TITLES.values(): assert len(t) <= 60, (len(t), t)
for d in DESCS.values(): assert 120 <= len(d) <= 160, (len(d), d)

def swap_title(s, new):
    """New <title>, and og:title / twitter:title when they carried the same old title. The visible H1 is not touched."""
    old = re.search(r'<title>(.*?)</title>', s, re.S).group(1)
    s = s.replace(f'<title>{old}</title>', f'<title>{html.escape(new, quote=False)}</title>', 1)
    for prop in ('og:title', 'twitter:title'):
        s = re.sub(rf'(<meta (?:property|name)="{prop}" content=")([^"]*)"',
                   lambda m: m.group(1) + (html.escape(new, quote=True) if html.unescape(m.group(2)) == html.unescape(old) else m.group(2)) + '"', s)
    return s

def swap_desc(s, old, new):
    """New meta description; og:/twitter: descriptions and JSON-LD "description" values that matched the old one."""
    for prop in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        s = re.sub(rf'(<meta {prop} content=")([^"]*)"',
                   lambda m: m.group(1) + (html.escape(new, quote=True) if html.unescape(m.group(2)) == old else m.group(2)) + '"', s)
    s = s.replace(f'"description": {json.dumps(old, ensure_ascii=False)}', f'"description": {json.dumps(new, ensure_ascii=False)}')
    return s

db = json.load(open('content/blog-posts.json', encoding='utf-8'))
by_file = {p['content_file']: p for p in db['posts']}
meta_changes = 0
for f, new in TITLES.items():
    s = rd(f)
    old = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1)).strip()
    if old != new:
        s = swap_title(s, new); wr(f, s); meta_changes += 1
    if f in by_file: by_file[f]['seo_title'] = new
for f, new in DESCS.items():
    s = rd(f)
    old = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    if old != new:
        s = swap_desc(s, old, new); wr(f, s); meta_changes += 1
    if f in by_file: by_file[f]['meta_description'] = new
open('content/blog-posts.json', 'w', encoding='utf-8', newline='').write(json.dumps(db, ensure_ascii=False, indent=2) + '\n')

# ------------------------------------------------------------------ 2. "Last updated" on main pages
DATED = ['index.html', 'services.html', 'about.html', 'pricing.html', 'portfolio.html', 'contact.html', 'faq.html',
         'website-development.html', 'web-design.html', 'ecommerce-website-development.html', 'seo-services.html',
         'custom-software-development.html', 'ai-chatbot-development.html', 'mobile-app-development.html',
         'whatsapp-automation.html', 'ai-automation-services.html', 'digital-marketing.html',
         'billing-software-development.html', 'white-label-web-development.html', 'hire-developers.html',
         'offshore-web-development.html', 'web-development-services-usa.html', 'web-development-services-uk.html',
         'web-development-services-uae.html', 'web-development-services-australia.html']

def changed_on(f):
    dirty = subprocess.run(['git', 'status', '--porcelain', '--', f], capture_output=True, text=True).stdout.strip()
    if dirty: return TODAY
    out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', f], capture_output=True, text=True).stdout.strip()
    return out or TODAY

def human(d):
    y, m, dd = map(int, d.split('-')); return f"{dd} {date(y, m, dd).strftime('%B')} {y}"

def url_of(f):
    return f'{BASE}/' if f == 'index.html' else f'{BASE}/{f}'

dates = {}
for f in DATED:
    dates[f] = changed_on(f)
for f in DATED:
    s = rd(f); d = dates[f]
    line = (f'\n        <div class="container cs-updated" style="padding:28px 15px 8px;font-size:13px;opacity:.65;">'
            f'Last updated: <time datetime="{d}">{human(d)}</time></div>\n        ')
    block = f'<!--cs:updated-->{line}<!--/cs:updated-->'
    if '<!--cs:updated-->' in s:
        s = re.sub(r'<!--cs:updated-->.*?<!--/cs:updated-->', lambda m: block, s, count=1, flags=re.S)
    else:
        i = s.index('<footer id="dsn_footer"'); i = s.rfind('\n', 0, i) + 1
        s = s[:i] + block + '\n' + s[i:]
    title = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1)).strip()
    page = {"@context": "https://schema.org", "@type": "WebPage", "@id": url_of(f) + '#webpage', "url": url_of(f),
            "name": title, "dateModified": d, "inLanguage": "en-IN",
            "isPartOf": {"@type": "WebSite", "name": "CodeServe", "url": f"{BASE}/"},
            "publisher": {"@type": "Organization", "name": "CodeServe", "url": f"{BASE}/"}}
    ld = f'<!--cs:webpage-ld--><script type="application/ld+json">\n{json.dumps(page, ensure_ascii=False, indent=2)}\n    </script><!--/cs:webpage-ld-->'
    if '<!--cs:webpage-ld-->' in s:
        s = re.sub(r'<!--cs:webpage-ld-->.*?<!--/cs:webpage-ld-->', lambda m: ld, s, count=1, flags=re.S)
    else:
        s = s.replace('</head>', f'    {ld}\n</head>', 1)
    wr(f, s)
    dates[f] = changed_on(f)  # after editing, the page counts as changed today

# ------------------------------------------------------------------ 3. sitemap lastmod (non-blog pages)
sm = rd('sitemap.xml'); sm_changes = 0
for f in sorted(set(DATED) | {p for p in os.listdir('.') if p.endswith('.html')}):
    if not os.path.exists(f) or f == '404.html': continue
    d = dates.get(f) or changed_on(f)
    loc = re.escape(url_of(f))
    sm, n = re.subn(rf'(<loc>{loc}</loc>\s*<lastmod>)[^<]*(</lastmod>)', rf'\g<1>{d}\2', sm)
    sm_changes += n
wr('sitemap.xml', sm)

print(f'titles/descriptions updated: {meta_changes} | dated pages: {len(DATED)} | sitemap entries updated: {sm_changes}')
