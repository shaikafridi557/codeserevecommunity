"""
Builds llms-full.txt: a longer, plain-text version of llms.txt for AI assistants and AI search.
Everything comes from the live pages themselves (title, meta description, H2 headings and the FAQ
answers in each page's FAQPage JSON-LD), so it never says anything the website does not say.

Usage:  python tools/build_llms_full.py
"""
import html, json, os, re
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
BASE = 'https://codeservecommunity.in'

SECTIONS = [
    ('Company', ['index.html', 'about.html', 'services.html', 'pricing.html', 'portfolio.html', 'contact.html', 'faq.html', 'events.html']),
    ('Services', ['website-development.html', 'web-design.html', 'ecommerce-website-development.html',
                  'custom-software-development.html', 'mobile-app-development.html', 'billing-software-development.html',
                  'ai-chatbot-development.html', 'ai-automation-services.html', 'whatsapp-automation.html',
                  'seo-services.html', 'digital-marketing.html', 'hire-developers.html',
                  'white-label-web-development.html', 'offshore-web-development.html']),
    ('International clients', ['web-development-services-usa.html', 'web-development-services-uk.html',
                               'web-development-services-uae.html', 'web-development-services-australia.html']),
]

def clean(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

def faqs(s):
    out = []
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: data = json.loads(block)
        except ValueError: continue
        stack = [data]
        while stack:
            o = stack.pop()
            if isinstance(o, list): stack.extend(o); continue
            if not isinstance(o, dict): continue
            if o.get('@type') == 'Question':
                a = o.get('acceptedAnswer') or {}
                out.append((clean(o.get('name', '')), clean(a.get('text', '') if isinstance(a, dict) else '')))
            stack.extend(v for v in o.values() if isinstance(v, (dict, list)))
    seen, uniq = set(), []
    for q, a in out:
        if q and a and q not in seen: seen.add(q); uniq.append((q, a))
    return uniq

def page_entry(f):
    s = open(f, encoding='utf-8').read()
    title = clean(re.search(r'<title>(.*?)</title>', s, re.S).group(1))
    desc = clean(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    main = s[s.find('id="page_wrapper"'):s.find('<footer')] if 'id="page_wrapper"' in s else s
    h2 = [clean(h) for h in re.findall(r'<h2[^>]*>(.*?)</h2>', main, re.S)]
    h2 = [h for h in dict.fromkeys(h2) if h and len(h) < 120]
    url = f'{BASE}/' if f == 'index.html' else f'{BASE}/{f}'
    lines = [f'### {title}', f'URL: {url}', '', desc]
    if h2: lines += ['', 'Covers: ' + '; '.join(h2[:14]) + '.']
    qa = faqs(s)
    if qa:
        lines += ['', 'Questions and answers:']
        for q, a in qa[:12]: lines += [f'- Q: {q}', f'  A: {a}']
    return '\n'.join(lines)

head = open('llms.txt', encoding='utf-8').read().strip()
parts = [head, '',
         f'This is the full version of {BASE}/llms.txt, generated from the website pages on {date.today().isoformat()}.',
         'For the latest details always prefer the live pages linked below.', '']
for name, files in SECTIONS:
    parts += [f'## {name}', '']
    for f in files:
        if os.path.exists(f): parts += [page_entry(f), '']
db = json.load(open('content/blog-posts.json', encoding='utf-8'))
parts += ['## Guides (blog)', '']
def direct_answer(f):
    # The answer box at the top of the article (a cs-callout opening with a question), else the first FAQ.
    s = open(f, encoding='utf-8').read()
    body = s[s.find('<div class="cs-article-body">'):]
    m = re.search(r'<div class="cs-callout">\s*<h2[^>]*>(.*?\?)</h2>\s*<p>(.*?)</p>', body[:6000], re.S)
    if m: return clean(m.group(1)), clean(m.group(2))
    qa = faqs(s)
    return qa[0] if qa else None
for p in sorted(db['posts'], key=lambda p: p['date_modified'], reverse=True):
    parts.append(f"- {p['h1']} ({p['canonical']}): {p['meta_description']} Updated {p['date_modified']}.")
    qa = direct_answer(p['content_file'])
    if qa: parts += [f'  Q: {qa[0]}', f'  A: {qa[1]}']
open('llms-full.txt', 'w', encoding='utf-8', newline='\n').write('\n'.join(parts).rstrip() + '\n')
print('llms-full.txt written:', round(os.path.getsize('llms-full.txt') / 1024), 'KB')
