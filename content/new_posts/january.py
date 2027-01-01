"""Canva website not showing on Google (Jan 2027)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
from write_posts import flow_svg

DATE = "2027-01-01"
F = "Poppins, 'Segoe UI', Arial, sans-serif"
S = "canva-website-not-showing-on-google"

ART = (
    '<rect x="0" y="40" width="430" height="64" rx="32" fill="#1f2937" stroke="#387cf9" stroke-width="3"/>'
    '<circle cx="38" cy="70" r="11" fill="none" stroke="#9ca3af" stroke-width="4"/><path d="M46 78 L55 87" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>'
    f'<text x="72" y="79" font-family="{F}" font-size="20" fill="#e5e7eb">site:yourbusiness.com</text>'
    '<rect x="0" y="140" width="430" height="230" rx="14" fill="#1f2937" stroke="#3a3a3a" stroke-width="2"/>'
    f'<text x="30" y="190" font-family="{F}" font-size="19" font-weight="600" fill="#ffffff">Search engine visibility</text>'
    '<rect x="330" y="166" width="70" height="36" rx="18" fill="#25d366"/><circle cx="382" cy="184" r="13" fill="#ffffff"/>'
    f'<text x="30" y="250" font-family="{F}" font-size="19" font-weight="600" fill="#ffffff">Password</text>'
    '<rect x="330" y="226" width="70" height="36" rx="18" fill="#4b5563"/><circle cx="348" cy="244" r="13" fill="#ffffff"/>'
    f'<text x="30" y="310" font-family="{F}" font-size="19" font-weight="600" fill="#ffffff">Your own domain</text>'
    '<rect x="330" y="286" width="70" height="36" rx="18" fill="#25d366"/><circle cx="382" cy="304" r="13" fill="#ffffff"/>'
)

POSTS = [dict(
    slug=S,
    date=DATE,
    category="seo-digital-marketing",
    label="SEO",
    title_lines=["Canva Website", "Not Showing", "on Google?"],
    art=ART,
    seo_title="Canva Website Not Showing on Google? 7 Causes and Fixes",
    meta_description="Canva website not showing on Google? Check search engine visibility, passwords, your domain and page titles, then ask Google to index it. Simple steps, no coding.",
    h1="Canva Website Not Showing on Google? Here Is How to Fix It",
    breadcrumb="Canva website not on Google",
    primary_keyword="canva website not showing on google",
    secondary_keywords=["canva website seo", "canva website google search console", "how to get canva website on google", "canva search engine visibility"],
    short_description="Find out in two minutes why Google can't see your Canva website, then fix it with the right setting. No coding needed.",
    image_alt="Canva website checks for Google: search engine visibility on, password off and your own domain connected",
    intro="You published your Canva website, searched for your business, and nothing came up. Usually the cause is one setting, a free web address, or simply time. Start with the two-minute check below, then go straight to the fix you need.",
    related=["google-search-console-pages-not-indexed", "rank-small-business-website-google", "google-business-profile-guide"],
    related_pages=[("../seo-services.html", "SEO Services")],
    related_service="../seo-services.html",
    diagrams={"steps": flow_svg("The order to check things in", [["Search", "site:"], ["Visibility", "on"], ["Password", "off"], ["Own", "domain"], ["Ask Google", "to index"]], highlight=(4,))},
    body=f'''
                <p><strong>In short:</strong> open your Canva website's publish settings, make sure <strong>Search engine visibility</strong> is on and there is <strong>no password</strong>, then publish again. If you own your domain, add the site to Google Search Console and request indexing. Google says crawling can take from a few days to a few weeks, so a new site may simply need time.</p>

                <h2 id="check">First, the two-minute check</h2>
                <p>Go to Google and search for <code>site:</code> followed by your web address, with no space. For example: <code>site:yourbusiness.com</code></p>
                <table>
                    <thead><tr><th>What you see</th><th>What it means</th><th>Where to go</th></tr></thead>
                    <tbody>
                        <tr><td><strong>No results</strong></td><td>Google has probably not added your site yet, or is being blocked</td><td>Fixes 1 to 5</td></tr>
                        <tr><td><strong>Your pages appear</strong></td><td>Google knows your site, but ranks it low for what people search</td><td>Fixes 6 and 7</td></tr>
                    </tbody>
                </table>
                <p>These are two different problems. Being <em>on</em> Google is the first step. Being <em>near the top</em> is the second.</p>
                <figure class="cs-figure"><img src="../assets/img/blog/{S}-steps.svg" alt="Five checks in order: site search, visibility on, password off, own domain, ask Google to index" width="800" height="300" loading="lazy"><figcaption>Check the quick settings first. Asking Google to index a hidden site does nothing.</figcaption></figure>

                <h2 id="visibility">1. Search engine visibility is switched off</h2>
                <p>Canva has a setting that hides your website from Google and other search engines. If it is off, nothing else on this page will help.</p>
                <ol>
                    <li>Open your website design in Canva and start publishing it.</li>
                    <li>Open the website settings. In some versions this is under <strong>Advanced settings</strong>.</li>
                    <li>Turn <strong>Search engine visibility</strong> on.</li>
                    <li>Publish the website again so the change goes live.</li>
                </ol>
                <p>Canva changes its menus from time to time, so the names on your screen may be slightly different. If Search Console says your page is <em>excluded by a noindex tag</em>, this setting is the first place to look.</p>

                <h2 id="password">2. Your website has a password</h2>
                <p>Google cannot type a password, so it cannot read a protected page. Remove the password in the website settings and publish again. To test it, open your site in a private browser window. You should see the full page without being asked for anything.</p>

                <h2 id="domain">3. You are using a free Canva address</h2>
                <p>A free address ending in <code>.canva.site</code> is fine for a party invitation or a quick test. For a business it has two problems, both stated in Canva's own help pages:</p>
                <ul>
                    <li>You <strong>cannot use Google Search Console</strong> with it, so you can't ask Google to index the page or see what is wrong.</li>
                    <li>It will <strong>likely take longer</strong> for search engines to add it than a custom domain.</li>
                </ul>
                <p>Your own domain also looks more trustworthy and stays yours if you leave Canva later. If you only change one thing on this page, and customers matter to you, make it this one.</p>

                <h2 id="new">4. The website is too new</h2>
                <p>Google has to find a site before it can show it. It says crawling can take <strong>anywhere from a few days to a few weeks</strong>, and that asking does not guarantee a page will be included. If you published this week and the settings above are right, waiting is normal.</p>
                <p>You can help Google find you by linking to the site from places it already knows, such as your Google Business Profile, LinkedIn and Instagram bio.</p>

                <h2 id="search-console">5. Nobody has told Google about it</h2>
                <p>If you have your own domain, <a href="https://search.google.com/search-console" target="_blank" rel="noopener">Google Search Console</a> is free and shows what Google sees.</p>
                <ol>
                    <li>Add your domain as a property in Search Console.</li>
                    <li>Copy the verification record Google gives you and add it where your domain's DNS is managed. It can take two or three days to start working. Add it; don't delete the records that connect your site to Canva.</li>
                    <li>Open <strong>Sitemaps</strong> and submit <code>https://yourbusiness.com/sitemap.xml</code>. Canva creates this file for you.</li>
                    <li>Paste your homepage address into the search bar at the top and choose <strong>Request indexing</strong>.</li>
                </ol>
                <p>Ask once. Google says repeating the request for the same page does not make it faster. If it shows an error instead, our guide to <a href="google-search-console-pages-not-indexed.html">why pages are not indexed</a> explains each message.</p>

                <h2 id="words">6. Google can't tell what you do</h2>
                <p>Many Canva sites look beautiful and say very little. A headline like "Dream. Create. Inspire." gives Google, and your customers, nothing to work with.</p>
                <table>
                    <thead><tr><th>Part</th><th>Weak</th><th>Better</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Page title</strong></td><td>Home</td><td>Wedding Cakes in Leeds | Rose Bakery</td></tr>
                        <tr><td><strong>Headline</strong></td><td>Made with love</td><td>Custom wedding cakes, made and delivered in Leeds</td></tr>
                        <tr><td><strong>Description</strong></td><td>Welcome to our website</td><td>Order a custom wedding cake in Leeds. See designs, prices and dates, and book a free tasting.</td></tr>
                    </tbody>
                </table>
                <p>Rose Bakery is a made-up example. For your own site:</p>
                <ul>
                    <li>Set a different title and description for each page in Canva's page settings.</li>
                    <li>Type your important words as real text. Don't upload them as part of a picture.</li>
                    <li>Say what you sell, who it is for and the area you serve, near the top.</li>
                    <li>Give each main service its own page if you can.</li>
                </ul>

                <h2 id="competition">7. Other websites are stronger</h2>
                <p>If people find you by your business name but not by your service, your site is on Google and is losing to competitors. A setting won't fix that. These will help, in this order:</p>
                <ol>
                    <li>Complete your <a href="google-business-profile-guide.html">Google Business Profile</a>. For local searches it often matters more than the website.</li>
                    <li>Ask real customers for honest reviews.</li>
                    <li>Answer the questions customers ask you, on your own pages.</li>
                    <li>Get links from real places, such as suppliers, local groups and clients.</li>
                </ol>
                <p>Our guide to <a href="rank-small-business-website-google.html">ranking a small business website</a> covers this step by step.</p>

                <h2 id="enough">Is Canva good enough, or should you move?</h2>
                <p>You don't need to leave Canva just to appear on Google. Stay or move based on what the website has to do.</p>
                <table>
                    <thead><tr><th>Stay with Canva if</th><th>Think about moving if</th></tr></thead>
                    <tbody>
                        <tr><td>You have a few simple pages</td><td>You need many service or location pages</td></tr>
                        <tr><td>Most customers come from Instagram or referrals</td><td>You want Google to be a main source of customers</td></tr>
                        <tr><td>You only need people to call or message</td><td>You need online orders, logins or links to other software</td></tr>
                    </tbody>
                </table>
                <p>If you do move, keep the same domain and redirect old page addresses to the new ones, so you don't lose what Google already knows about you.</p>

                <h2 id="sources">Sources</h2>
                <ul>
                    <li><a href="https://www.canva.com/help/optimize-canva-website/" target="_blank" rel="noopener">Canva Help: Optimize the searchability of your Canva website</a></li>
                    <li><a href="https://www.canva.com/help/website-settings/" target="_blank" rel="noopener">Canva Help: Website settings and page customization</a></li>
                    <li><a href="https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl" target="_blank" rel="noopener">Google Search Central: Ask Google to recrawl your URLs</a></li>
                    <li><a href="https://support.google.com/webmasters/answer/9008080" target="_blank" rel="noopener">Google Search Console Help: Verify your site ownership</a></li>
                </ul>
''',
    faq=[
        ("Can a Canva website show up on Google?", "Yes. Search engine visibility must be on and the site must not have a password. Google then decides when to add it, which can take from a few days to a few weeks."),
        ("Can a free Canva website appear on Google?", "It can, but Canva says it will likely take longer than a site on a custom domain, and you can't use Google Search Console with a free Canva domain. For a business, use your own domain."),
        ("How long does a Canva website take to appear on Google?", "Google says crawling can take from a few days to a few weeks, and it does not promise to include every page. Requesting indexing more than once does not speed it up."),
        ("Does a Canva website have a sitemap?", "Yes. Canva creates one automatically. Add /sitemap.xml to the end of your domain to see it, then submit that address in Google Search Console."),
        ("Why does my Canva website appear for my name but not my service?", "Google has found your site but does not see it as one of the best answers for that service. Use clear page titles and text, complete your Google Business Profile, and earn honest reviews and links."),
    ],
    closing='<strong>Still not showing?</strong> Send us your website address on <a href="https://wa.me/918186841086?text=Hi%20CodeServe%2C%20my%20Canva%20website%20is%20not%20showing%20on%20Google.%20My%20website%20is%3A%20">WhatsApp</a> and tell us what the <code>site:</code> search shows. We will tell you what looks wrong, even if the fix is one switch you can change yourself.',
    cta_title="Want customers to find you on Google?",
    cta_text="Tell us your website address and what you sell. We will tell you what to fix first.",
    cta_wa="Hi%20CodeServe%2C%20I%20want%20my%20website%20to%20show%20on%20Google.",
    cta_link=("../seo-services.html", "See SEO services"),
)]
