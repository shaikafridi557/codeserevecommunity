"""
Tells Bing (and other IndexNow search engines: Yandex, Seznam, Naver) which pages changed, so they
are recrawled within hours instead of weeks. ChatGPT search relies heavily on Bing's index.

The key file <key>.txt sits in the site root and must be live before this is run.

Usage (after deploying):
    python tools/indexnow.py                 # pages whose sitemap lastmod is today
    python tools/indexnow.py --all           # every URL in the sitemap
    python tools/indexnow.py URL [URL ...]   # specific URLs
"""
import datetime, glob, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
HOST = 'codeservecommunity.in'
keys = [f[:-4] for f in glob.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}\.txt', f)]
if len(keys) != 1: sys.exit('Expected exactly one IndexNow key file (32 hex characters + .txt) in the site root.')
KEY = keys[0]

sm = open('sitemap.xml', encoding='utf-8').read()
entries = re.findall(r'<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>', sm)
args = sys.argv[1:]
if args == ['--all']: urls = [u for u, _ in entries]
elif args: urls = args
else:
    today = datetime.date.today().isoformat()
    urls = [u for u, d in entries if d.startswith(today)]
if not urls: sys.exit('No URLs to submit.')

body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': urls[:10000]}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r: print(f'IndexNow: HTTP {r.status} for {len(urls)} URLs')
except urllib.error.HTTPError as e:
    print(f'IndexNow: HTTP {e.code} {e.reason} (403 = key file not live yet; 422 = URL not on this host)')
