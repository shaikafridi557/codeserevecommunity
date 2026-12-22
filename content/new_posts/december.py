"""E-commerce platforms, inventory software, Search Console indexing, AI support agents and CRM choice (Dec 2026)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
from write_posts import flow_svg, bars_svg, grid_svg

DATE = "2026-12-22"
F = "Poppins, 'Segoe UI', Arial, sans-serif"


def _cards(labels, colours):
    """Three tall cards side by side, used as featured-image art."""
    out = []
    for i, (lab, col) in enumerate(zip(labels, colours)):
        x = i * 150
        out.append(f'<rect x="{x}" y="{60 + i * 30}" width="130" height="{300 - i * 30}" rx="14" fill="#1f2937" stroke="{col}" stroke-width="3"/>'
                   f'<rect x="{x + 20}" y="{90 + i * 30}" width="90" height="10" rx="5" fill="{col}"/>'
                   f'<rect x="{x + 20}" y="{115 + i * 30}" width="60" height="8" rx="4" fill="#3a3a3a"/>'
                   f'<rect x="{x + 20}" y="{135 + i * 30}" width="75" height="8" rx="4" fill="#3a3a3a"/>'
                   f'<text x="{x + 65}" y="400" text-anchor="middle" font-family="{F}" font-size="18" font-weight="700" fill="#fff">{lab}</text>')
    return "".join(out)


POSTS = [
# =========================================================================================== ecommerce platforms
dict(
    slug="shopify-vs-woocommerce-vs-custom-store-india",
    category="ecommerce",
    label="E-COMMERCE",
    title_lines=["Shopify vs", "WooCommerce vs", "Custom Store"],
    art=_cards(["Shopify", "WooCommerce", "Custom"], ["#25d366", "#387cf9", "#f59e0b"]),
    seo_title="Shopify vs WooCommerce vs Custom Store for Indian Businesses (2026)",
    meta_description="Shopify, WooCommerce or a custom online store? Real costs in India, payment gateways, GST invoices, shipping, speed and which option fits your business size in 2026.",
    h1="Shopify vs WooCommerce vs Custom Store: Which Is Best for Indian Businesses (2026)",
    breadcrumb="Shopify vs WooCommerce vs Custom",
    primary_keyword="shopify vs woocommerce india",
    secondary_keywords=["best ecommerce platform india", "custom ecommerce website india", "woocommerce vs shopify cost"],
    short_description="Monthly costs, payment gateways, GST, shipping and control compared, with a simple way to choose the right platform for your store.",
    image_alt="Three online store options compared side by side: Shopify, WooCommerce and a custom-built store",
    intro="Every Indian business that wants to sell online hits the same question: Shopify, WooCommerce or a store built just for you? Each one is the right answer for someone. This guide compares the real costs and trade-offs so you can pick once and not rebuild in a year.",
    related=["start-online-business-india-2026", "woocommerce-whatsapp-order-notifications", "wordpress-vs-custom-website"],
    related_pages=[("../ecommerce-website-development.html", "E-commerce Website Development")],
    related_service="../ecommerce-website-development.html",
    diagrams={
        "costs": bars_svg("Typical first-year cost in India (store with ~200 products)", [
            ("Shopify (Basic plan)", 60, "₹40k – ₹80k", "#25d366"),
            ("WooCommerce", 70, "₹50k – ₹1.2 lakh", "#387cf9"),
            ("Custom store", 100, "₹1.5 lakh – ₹5 lakh+", "#f59e0b"),
        ], note="Includes setup, design, apps or plugins and hosting. Payment gateway fees are extra."),
        "fit": grid_svg("Which platform fits you", [
            ("Shopify", "fast launch, little tech work", "#25d366"),
            ("WooCommerce", "content + store, full ownership", "#387cf9"),
            ("Custom store", "unique flows, B2B, scale", "#f59e0b"),
            ("Marketplace only", "testing demand first", "#9ca3af"),
        ], cols=2),
    },
    body='''
                <p><strong>In short:</strong> choose <strong>Shopify</strong> if you want to launch quickly and never think about servers; choose <strong>WooCommerce</strong> if you want a store and a content-rich website you fully own, at a lower monthly cost; choose a <strong>custom store</strong> when your selling process does not fit a template — B2B pricing, complex catalogues, subscriptions, multiple warehouses or very high traffic.</p>

                <h2 id="compare">The three options at a glance</h2>
                <table>
                    <thead><tr><th></th><th>Shopify</th><th>WooCommerce</th><th>Custom store</th></tr></thead>
                    <tbody>
                        <tr><td><strong>What it is</strong></td><td>Hosted store builder, monthly subscription</td><td>Free plugin that turns WordPress into a store</td><td>A store built from code for your business</td></tr>
                        <tr><td><strong>Time to launch</strong></td><td>1–3 weeks</td><td>2–5 weeks</td><td>6–16 weeks</td></tr>
                        <tr><td><strong>Monthly running cost</strong></td><td>Plan + paid apps</td><td>Hosting + a few paid plugins</td><td>Hosting + maintenance</td></tr>
                        <tr><td><strong>Who hosts it</strong></td><td>Shopify</td><td>You (any hosting)</td><td>You (any cloud)</td></tr>
                        <tr><td><strong>Flexibility</strong></td><td>Medium — limited by themes and apps</td><td>High — thousands of plugins, editable code</td><td>Unlimited</td></tr>
                        <tr><td><strong>Ownership</strong></td><td>You rent the platform</td><td>You own the site and data</td><td>You own everything</td></tr>
                        <tr><td><strong>Best for</strong></td><td>D2C brands, quick starts</td><td>Small and growing stores, content + commerce</td><td>B2B, unusual flows, large catalogues</td></tr>
                    </tbody>
                </table>

                <h2 id="costs">What each option really costs in India</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/shopify-vs-woocommerce-vs-custom-store-india-costs.svg" alt="Bar chart of typical first-year cost for Shopify, WooCommerce and a custom store in India" width="800" height="276" loading="lazy"><figcaption>Rough market ranges for a store with about 200 products. Your numbers depend on design and features.</figcaption></figure>
                <h3>Shopify</h3>
                <p>Shopify charges a monthly plan. In India the Basic plan has been roughly ₹1,500–2,000 a month (cheaper when billed yearly) — check Shopify's India pricing page for current rates. On top of that:</p>
                <ul>
                    <li><strong>Paid apps</strong> for reviews, WhatsApp, COD verification, GST invoices or upsells — often ₹1,000–5,000 a month in total.</li>
                    <li><strong>A theme</strong> — free themes exist; premium themes are a one-time cost.</li>
                    <li><strong>Transaction fees:</strong> Shopify adds its own percentage fee on lower plans when you use a third-party payment gateway such as Razorpay, PayU or Cashfree — which is what most Indian stores use. That is on top of the gateway's own fee (commonly around 2% for cards and UPI on standard plans).</li>
                </ul>
                <h3>WooCommerce</h3>
                <p>The plugin itself is free. You pay for:</p>
                <ul>
                    <li><strong>Hosting:</strong> good WordPress hosting in India is usually ₹4,000–15,000 a year for a small store.</li>
                    <li><strong>A few premium plugins</strong> (shipping, invoices, filters) — often a one-time or yearly licence.</li>
                    <li><strong>Setup and design</strong> by a developer, and someone to keep WordPress, the theme and plugins updated. See our <a href="website-maintenance-guide.html">website maintenance guide</a>.</li>
                </ul>
                <p>There is no platform transaction fee — you only pay your payment gateway.</p>
                <h3>Custom store</h3>
                <p>A custom store is a one-time build — commonly from ₹1.5 lakh for a focused store to ₹5 lakh or more for complex B2B or multi-vendor systems — plus cloud hosting and a maintenance plan. You pay more upfront and nothing per sale to a platform.</p>

                <h2 id="india">India-specific things to check</h2>
                <ul>
                    <li><strong>Payment gateways and UPI:</strong> all three options work with Razorpay, PayU, Cashfree and PhonePe. Make sure UPI, cards, netbanking and wallets show clearly at checkout.</li>
                    <li><strong>Cash on delivery:</strong> COD is still common. You want COD limits, OTP or WhatsApp confirmation for COD orders, and the option to charge a COD fee.</li>
                    <li><strong>GST invoices:</strong> invoices need your GSTIN, HSN codes and the correct CGST + SGST or IGST split depending on the customer's state. Shopify and WooCommerce need an app or plugin for this; a custom store builds it in.</li>
                    <li><strong>Shipping:</strong> integration with an aggregator such as Shiprocket, Delhivery or similar for rates, labels and tracking.</li>
                    <li><strong>WhatsApp updates:</strong> order confirmations and delivery updates on WhatsApp cut "where is my order?" calls. See <a href="woocommerce-whatsapp-order-notifications.html">WooCommerce WhatsApp order notifications</a>.</li>
                    <li><strong>Speed on mobile data:</strong> most Indian shoppers browse on phones. Heavy themes and too many apps slow a store down — check <a href="website-speed-core-web-vitals.html">Core Web Vitals</a> before launch.</li>
                </ul>

                <h2 id="pros-cons">Pros and cons</h2>
                <h3>Shopify</h3>
                <ul>
                    <li><strong>Pros:</strong> fastest launch, hosting and security handled, reliable checkout, large app store.</li>
                    <li><strong>Cons:</strong> monthly costs grow with apps, extra fee with Indian gateways on lower plans, limited control over checkout and URLs, you cannot take the store with you.</li>
                </ul>
                <h3>WooCommerce</h3>
                <ul>
                    <li><strong>Pros:</strong> lowest running cost, full ownership, excellent for blogs and SEO content next to products, any feature possible with plugins or code.</li>
                    <li><strong>Cons:</strong> you are responsible for hosting, updates, backups and security; too many plugins make it slow.</li>
                </ul>
                <h3>Custom store</h3>
                <ul>
                    <li><strong>Pros:</strong> fits your exact process (dealer pricing, bulk orders, quotations, subscriptions), fastest possible pages, no per-sale platform fees, integrates directly with your billing and stock software.</li>
                    <li><strong>Cons:</strong> highest upfront cost, longer build, you need a reliable development partner.</li>
                </ul>

                <h2 id="choose">How to choose in five questions</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/shopify-vs-woocommerce-vs-custom-store-india-fit.svg" alt="Grid showing which store platform fits which kind of business" width="800" height="292" loading="lazy"><figcaption>Start simple; move up only when the simple option holds you back.</figcaption></figure>
                <ol>
                    <li><strong>Do you need to sell within two weeks?</strong> Shopify.</li>
                    <li><strong>Will content (blogs, guides, recipes, how-tos) drive your traffic?</strong> WooCommerce.</li>
                    <li><strong>Do different customers see different prices, or do you take bulk or quotation orders?</strong> Custom, or WooCommerce with B2B extensions for simple cases.</li>
                    <li><strong>Do you need the store to talk to your billing, inventory or ERP software in real time?</strong> Custom or WooCommerce with a proper integration.</li>
                    <li><strong>Are you still testing whether people will buy?</strong> Start on a marketplace or a simple Shopify store, then invest once you see demand. Our guide to <a href="start-online-business-india-2026.html">starting an online business in India</a> covers this first step.</li>
                </ol>

                <h2 id="migrate">Can you switch later?</h2>
                <p>Yes, but plan it. Products, customers and orders can be exported and imported between platforms. What usually breaks is <strong>SEO</strong>: product URLs change, so set up 301 redirects from every old URL to the new one, keep page titles and descriptions, and resubmit your sitemap in Google Search Console. If pages drop out of Google after a move, our guide on <a href="google-search-console-pages-not-indexed.html">why pages aren't indexed</a> shows how to find the cause.</p>

                <h2 id="mistakes">Mistakes to avoid</h2>
                <ul>
                    <li>Choosing on the monthly plan price alone and ignoring app costs and transaction fees.</li>
                    <li>Installing ten apps or plugins in the first week — each one slows the store.</li>
                    <li>No GST-compliant invoices from day one.</li>
                    <li>Building a custom store before you know what customers want.</li>
                    <li>Letting a developer register the domain or store account in their own name.</li>
                </ul>
''',
    faq=[
        ("Is Shopify or WooCommerce better in India?", "Shopify is better if you want the fastest launch with no technical work. WooCommerce is usually cheaper to run and gives you full ownership and better content and SEO flexibility. Both work with Indian payment gateways, UPI and shipping aggregators."),
        ("How much does an e-commerce website cost in India?", "As a rough market guide, a Shopify or WooCommerce store with setup and design usually costs ₹40,000 to ₹1.2 lakh in the first year including running costs. A custom store commonly starts around ₹1.5 lakh and can go above ₹5 lakh for complex B2B or multi-vendor features."),
        ("Does Shopify charge transaction fees in India?", "On lower plans Shopify adds its own transaction fee when you use a third-party payment gateway such as Razorpay or PayU, on top of the gateway's fee. Check Shopify's current India pricing page for the exact percentages on each plan."),
        ("When should I build a custom online store?", "When your selling process does not fit a template: dealer or customer-specific pricing, bulk and quotation orders, subscriptions, multiple warehouses, deep integration with billing or ERP software, or very high traffic where per-sale fees add up."),
        ("Can I move from Shopify to WooCommerce or a custom store later?", "Yes. Products, customers and orders can be migrated. Set up 301 redirects from every old URL to its new address and resubmit your sitemap so you keep your Google rankings."),
    ],
    closing='Not sure which platform fits? We build Shopify, WooCommerce and custom stores — see our <a href="../ecommerce-website-development.html">e-commerce website development</a> service and <a href="../pricing.html">pricing</a>.',
    cta_title="Get the right store the first time",
    cta_text="Tell us what you sell and how. We'll recommend Shopify, WooCommerce or custom, with an honest cost for each.",
    cta_wa="Hi%20CodeServe%2C%20I%20read%20your%20Shopify%20vs%20WooCommerce%20guide%20and%20want%20help%20choosing%20a%20platform.",
    cta_link=("../ecommerce-website-development.html", "E-commerce Development"),
    date=DATE,
),

# =========================================================================================== inventory software
dict(
    slug="inventory-management-software-small-business-india",
    category="billing-software",
    label="INVENTORY SOFTWARE",
    title_lines=["Inventory Software", "for Small", "Businesses (India)"],
    art=f'''<g font-family="{F}" font-weight="700"><rect x="0" y="40" width="420" height="300" rx="16" fill="#1f2937" stroke="#3a3a3a" stroke-width="2"/><text x="30" y="85" font-size="20" fill="#fff">Stock levels</text><g font-size="15" fill="#9ca3af" font-weight="600"><text x="30" y="135">Item A</text><text x="30" y="185">Item B</text><text x="30" y="235">Item C</text><text x="30" y="285">Item D</text></g><rect x="120" y="120" width="250" height="20" rx="6" fill="#25d366"/><rect x="120" y="170" width="180" height="20" rx="6" fill="#387cf9"/><rect x="120" y="220" width="60" height="20" rx="6" fill="#f59e0b"/><rect x="120" y="270" width="210" height="20" rx="6" fill="#387cf9"/><text x="190" y="236" font-size="14" fill="#f59e0b">reorder</text><path d="M210 360 V400" stroke="#25d366" stroke-width="3"/><path d="M202 396 L210 410 L218 396 Z" fill="#25d366"/><rect x="110" y="415" width="200" height="40" rx="10" fill="#387cf9"/><text x="210" y="442" text-anchor="middle" font-size="18" fill="#fff">GST bill</text></g>''',
    seo_title="Inventory Management Software for Small Businesses in India (2026)",
    meta_description="How inventory management software works for Indian small businesses: must-have features, GST and e-way bill needs, ready-made vs custom options, costs and setup steps.",
    h1="Inventory Management Software for Small Businesses in India (2026 Guide)",
    breadcrumb="Inventory Management Software",
    primary_keyword="inventory management software for small business india",
    secondary_keywords=["stock management software india", "inventory software with gst billing", "custom inventory software"],
    short_description="Features that matter, GST and e-way bill needs, ready-made vs custom software, costs and how to switch from Excel without chaos.",
    image_alt="Inventory dashboard with stock levels, a low-stock reorder alert and a GST bill",
    intro="If you still count stock in a notebook or an Excel sheet, you already know the problems: items run out without warning, money sits in slow stock, and the numbers never match the bills. Inventory software fixes this — if you choose one that fits how you actually work.",
    related=["gst-billing-software-guide", "custom-software-development-startups-hyderabad", "ai-automation-small-business-india"],
    related_pages=[("../billing-software-development.html", "Billing Software Development")],
    related_service="../billing-software-development.html",
    diagrams={
        "flow": flow_svg("How stock moves through inventory software", [
            ["Purchase", "order"], ["Goods", "received"], ["Stock", "updated"], ["Sale +", "GST bill"], ["Reorder", "alert"]], highlight=(2,)),
        "features": grid_svg("Must-have inventory features", [
            ("Live stock levels", "per item, per location", "#387cf9"),
            ("Low-stock alerts", "reorder before you run out", "#f59e0b"),
            ("Barcode scanning", "fast billing, fewer errors", "#25d366"),
            ("GST billing", "invoices, HSN, e-way bills", "#387cf9"),
            ("Batch & expiry", "pharma, food, FMCG", "#f59e0b"),
            ("Reports", "fast and slow movers, value", "#25d366"),
        ], cols=3),
    },
    body='''
                <p><strong>In short:</strong> most small shops and distributors in India do well with a <strong>ready-made inventory and billing app</strong> at first. Move to <strong>custom inventory software</strong> when you have several branches or warehouses, a process the apps cannot follow (manufacturing, job work, rentals, dealer pricing), or when you need inventory connected to your website, CRM or accounts in real time.</p>

                <h2 id="what">What inventory software actually does</h2>
                <p>Inventory software keeps one live record of every item: how many you have, where it is, what it cost and how fast it sells. Every purchase adds stock, every sale removes it, and the bill is created from the same record — so stock and billing always agree.</p>
                <figure class="cs-figure"><img src="../assets/img/blog/inventory-management-software-small-business-india-flow.svg" alt="Flow from purchase order to goods received, stock updated, sale with GST bill and reorder alert" width="800" height="300" loading="lazy"><figcaption>One record from purchase to sale means stock and bills always match.</figcaption></figure>

                <h2 id="signs">Signs you have outgrown Excel</h2>
                <ul>
                    <li>You discover an item is out of stock only when a customer asks for it.</li>
                    <li>Physical stock and your sheet do not match at month end.</li>
                    <li>Two people edit the same sheet and overwrite each other.</li>
                    <li>You cannot say which products make money and which just take shelf space.</li>
                    <li>Billing and stock are in different places and someone re-types everything.</li>
                    <li>You have a second shop, a godown or a website and cannot see stock across all of them.</li>
                </ul>

                <h2 id="features">Features that matter for Indian businesses</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/inventory-management-software-small-business-india-features.svg" alt="Grid of must-have inventory features: live stock, low-stock alerts, barcode, GST billing, batch and expiry, reports" width="800" height="292" loading="lazy"><figcaption>Check these six before you compare prices.</figcaption></figure>
                <ul>
                    <li><strong>Live stock per item and location</strong> — shop, godown, branch.</li>
                    <li><strong>Low-stock alerts and reorder levels</strong> — ideally on WhatsApp or email.</li>
                    <li><strong>Barcode or QR scanning</strong> for billing and stock counts.</li>
                    <li><strong>GST billing:</strong> HSN/SAC codes, CGST/SGST/IGST, credit and debit notes, GSTR-ready reports. More in our <a href="gst-billing-software-guide.html">GST billing software guide</a>.</li>
                    <li><strong>E-way bills and e-invoicing</strong> if you move goods above the e-way bill limit or your turnover crosses the e-invoicing threshold.</li>
                    <li><strong>Batch, expiry and serial numbers</strong> for pharma, food, electronics and spare parts.</li>
                    <li><strong>Units and conversions</strong> — buy in boxes, sell in pieces.</li>
                    <li><strong>Purchase orders and supplier records</strong>, with pending payments.</li>
                    <li><strong>User roles</strong> so staff can bill without seeing purchase prices.</li>
                    <li><strong>Reports:</strong> stock value, fast and slow movers, profit by item, dead stock.</li>
                    <li><strong>Cloud and mobile access</strong> so you can check stock from anywhere.</li>
                </ul>

                <h2 id="options">Ready-made apps vs custom software</h2>
                <table>
                    <thead><tr><th></th><th>Ready-made app</th><th>Custom inventory software</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Examples</strong></td><td>Tally, Zoho Inventory, Vyapar, myBillBook, Marg and similar</td><td>Built for your process by a development partner</td></tr>
                        <tr><td><strong>Cost</strong></td><td>Free tier to a few thousand rupees a month, or a yearly licence</td><td>One-time build plus hosting and support</td></tr>
                        <tr><td><strong>Setup time</strong></td><td>Days</td><td>4–12 weeks</td></tr>
                        <tr><td><strong>Fits</strong></td><td>Standard retail, wholesale and service businesses</td><td>Multi-branch, manufacturing, job work, rentals, dealer networks, special pricing</td></tr>
                        <tr><td><strong>Integrations</strong></td><td>What the vendor offers</td><td>Anything: website, WhatsApp, CRM, accounting, machines</td></tr>
                        <tr><td><strong>Ownership</strong></td><td>You rent it; data export varies</td><td>You own the software and data</td></tr>
                    </tbody>
                </table>
                <p>A sensible path is to start with a ready-made app, learn exactly what you need, then build custom only for the parts the app cannot do. Many businesses keep Tally for accounts and connect it to custom software for stock and orders.</p>

                <h2 id="custom">When custom inventory software is worth it</h2>
                <ul>
                    <li><strong>Several locations</strong> with stock transfers, and one owner who wants a single live view.</li>
                    <li><strong>Manufacturing or assembly:</strong> raw materials, bills of materials, work in progress and finished goods.</li>
                    <li><strong>Job work or rentals</strong> where items go out and come back.</li>
                    <li><strong>Dealer or distributor networks</strong> with different price lists, schemes and credit limits.</li>
                    <li><strong>Online and offline sales</strong> that must share one stock pool — your website, marketplaces and shop counter.</li>
                    <li><strong>Automation:</strong> automatic purchase orders, WhatsApp alerts to suppliers, daily stock reports to the owner. See <a href="ai-automation-small-business-india.html">AI automation for small businesses</a>.</li>
                </ul>
                <p>For startups and growing companies planning a bigger system, our guide to <a href="custom-software-development-startups-hyderabad.html">custom software development for startups</a> explains scope, cost and how to build in phases.</p>

                <h2 id="cost">What it costs</h2>
                <ul>
                    <li><strong>Ready-made apps:</strong> free basic tiers exist; paid plans commonly run from a few hundred to a few thousand rupees a month per business or per user. Desktop software such as Tally is sold as a licence.</li>
                    <li><strong>Custom software:</strong> a focused inventory and billing system for one business commonly starts around ₹1–2 lakh; multi-branch or manufacturing systems with integrations cost more. Add yearly hosting and support.</li>
                </ul>
                <p>The real saving is rarely the software price — it is fewer stock-outs, less dead stock and hours of manual entry saved every week.</p>

                <h2 id="switch">How to switch from Excel without chaos</h2>
                <ol>
                    <li><strong>Clean your item list:</strong> one name per item, with HSN code, unit, GST rate and selling price.</li>
                    <li><strong>Do a full physical stock count</strong> on a quiet day and enter it as opening stock.</li>
                    <li><strong>Start with billing and stock only.</strong> Add purchase orders, reports and integrations after two weeks.</li>
                    <li><strong>Train every person who bills</strong> — the system is only as accurate as the entries.</li>
                    <li><strong>Count again after a month</strong> and fix any process that caused differences.</li>
                </ol>

                <h2 id="mistakes">Mistakes to avoid</h2>
                <ul>
                    <li>Buying the software with the most features instead of the one your staff will actually use.</li>
                    <li>Skipping the opening stock count — wrong numbers from day one destroy trust in the system.</li>
                    <li>Letting staff bill outside the system "just this once".</li>
                    <li>No backup or export of your data.</li>
                    <li>Building custom software before you know your real process.</li>
                </ul>
''',
    faq=[
        ("What is the best inventory management software for small businesses in India?", "For standard retail and wholesale, a ready-made app with GST billing such as Tally, Zoho Inventory, Vyapar or myBillBook is usually enough. Businesses with several branches, manufacturing, job work, dealer pricing or online and offline sales sharing one stock pool are often better served by custom software."),
        ("Can inventory software create GST bills?", "Yes. Good inventory software creates GST invoices with HSN codes and the correct CGST, SGST or IGST, keeps stock and billing in the same record, and gives reports for GST returns. Some also generate e-way bills and e-invoices."),
        ("How much does custom inventory software cost in India?", "As a rough guide, a focused inventory and billing system for one business commonly starts around ₹1 to 2 lakh. Multi-branch, manufacturing or integration-heavy systems cost more, plus yearly hosting and support."),
        ("Can I connect inventory software to my website?", "Yes. Custom software and many ready-made apps can sync stock with your online store so the website never sells items you do not have, and online orders reduce stock automatically."),
        ("How do I move from Excel to inventory software?", "Clean your item list, do a full physical stock count and enter it as opening stock, start with billing and stock only, train everyone who bills, and do another count after a month to fix any gaps."),
    ],
    closing='Need inventory and billing that fits how you work? See our <a href="../billing-software-development.html">billing and inventory software development</a> service.',
    cta_title="Stop guessing your stock",
    cta_text="Tell us how you buy, store and sell. We'll tell you whether a ready-made app is enough or what custom software would cost.",
    cta_wa="Hi%20CodeServe%2C%20I%20read%20your%20inventory%20software%20guide%20and%20want%20help%20with%20stock%20management.",
    cta_link=("../billing-software-development.html", "Billing Software"),
    date=DATE,
),

# =========================================================================================== search console indexing
dict(
    slug="google-search-console-pages-not-indexed",
    category="seo-digital-marketing",
    label="TECHNICAL SEO",
    title_lines=["Why Pages Aren't", "Indexed (and", "How to Fix It)"],
    art=f'''<g font-family="{F}" font-weight="700"><rect x="0" y="40" width="430" height="360" rx="16" fill="#1f2937" stroke="#3a3a3a" stroke-width="2"/><text x="30" y="90" font-size="20" fill="#fff">Page indexing</text><rect x="30" y="120" width="170" height="70" rx="10" fill="#25d366" fill-opacity="0.15" stroke="#25d366" stroke-width="2"/><text x="50" y="150" font-size="15" fill="#25d366">Indexed</text><text x="50" y="178" font-size="24" fill="#fff">48</text><rect x="230" y="120" width="170" height="70" rx="10" fill="#9ca3af" fill-opacity="0.12" stroke="#9ca3af" stroke-width="2"/><text x="250" y="150" font-size="15" fill="#9ca3af">Not indexed</text><text x="250" y="178" font-size="24" fill="#fff">27</text><g transform="translate(30 220)"><rect width="370" height="150" fill="none"/><path d="M0 140 L60 120 L120 110 L180 85 L240 70 L300 40 L370 25" stroke="#25d366" stroke-width="4" fill="none"/><path d="M0 60 L60 70 L120 80 L180 95 L240 110 L300 120 L370 130" stroke="#9ca3af" stroke-width="4" fill="none" stroke-dasharray="8 6"/></g></g>''',
    seo_title="Why Pages Aren't Indexed in Google Search Console (and How to Fix Each)",
    meta_description="Every 'page not indexed' reason in Search Console explained: crawled or discovered not indexed, duplicate canonical, redirects, soft 404 and noindex, with fixes.",
    h1="Why Pages Aren't Indexed in Google Search Console, and How to Fix Each Reason",
    breadcrumb="Pages Not Indexed in Search Console",
    primary_keyword="pages not indexed google search console",
    secondary_keywords=["crawled currently not indexed", "discovered currently not indexed", "duplicate google chose different canonical than user"],
    short_description="Each 'why pages aren't indexed' reason explained, which ones to ignore, which to fix, and a five-step process to get important pages into Google.",
    image_alt="Search Console style page indexing report showing indexed and not indexed pages over time",
    intro="You published the pages, submitted the sitemap, and Google Search Console still says many of them are not indexed. Some of those reasons are harmless and some quietly cost you traffic. Here is what each reason means and exactly what to do about it.",
    related=["rank-small-business-website-google", "website-speed-core-web-vitals", "local-seo-checklist-hyderabad"],
    related_pages=[("../seo-services.html", "SEO Services")],
    related_service="../seo-services.html",
    diagrams={
        "reasons": grid_svg("Common reasons, sorted by what to do", [
            ("Fix now", "server error, redirect error, 404 on real pages", "#ef4444"),
            ("Fix now", "noindex or robots.txt by mistake", "#ef4444"),
            ("Improve", "crawled / discovered, not indexed", "#f59e0b"),
            ("Improve", "Google chose a different canonical", "#f59e0b"),
            ("Usually fine", "alternate page with proper canonical", "#25d366"),
            ("Usually fine", "page with redirect, intended 404s", "#25d366"),
        ], cols=2),
        "steps": flow_svg("Fixing indexing in five steps", [
            ["Open", "the report"], ["Sort by", "reason"], ["Inspect", "a URL"], ["Fix the", "cause"], ["Validate", "fix"]], highlight=(3,)),
    },
    body='''
                <p><strong>In short:</strong> open <strong>Indexing → Pages</strong> in Google Search Console and look at the table "Why pages aren't indexed". Fix real errors first (server errors, redirect errors, accidental noindex or robots.txt blocks). Then improve pages Google crawled but did not index — usually a quality, duplication or internal-linking problem. Many other entries, such as redirects and alternate pages, are normal and need no action.</p>

                <h2 id="report">Where to find the report</h2>
                <ol>
                    <li>Open <strong>Google Search Console</strong> and choose your property.</li>
                    <li>Go to <strong>Indexing → Pages</strong>.</li>
                    <li>Scroll to <strong>Why pages aren't indexed</strong>. Each row is a reason; click it to see example URLs.</li>
                    <li>Use <strong>URL Inspection</strong> (the search bar at the top) on any URL to see what Google last saw, which canonical it chose and whether the page can be indexed.</li>
                </ol>
                <figure class="cs-figure"><img src="../assets/img/blog/google-search-console-pages-not-indexed-reasons.svg" alt="Grid sorting Search Console not-indexed reasons into fix now, improve and usually fine" width="800" height="388" loading="lazy"><figcaption>Not every "not indexed" row is a problem. Start with the red ones.</figcaption></figure>

                <h2 id="crawled">Crawled – currently not indexed</h2>
                <p>Google visited the page and decided not to add it, at least for now. This is the most common reason on small business sites and usually means Google does not see enough value in the page compared with others.</p>
                <ul>
                    <li><strong>Make the page clearly useful:</strong> answer one question fully, add specifics (prices, steps, examples, photos) and remove filler.</li>
                    <li><strong>Avoid near-duplicates:</strong> ten "service in area" pages with the same text will not all be indexed. Merge them or make each genuinely different.</li>
                    <li><strong>Add internal links</strong> from strong pages — your home page, service pages and related articles. A page with one or two links looks unimportant.</li>
                    <li><strong>Wait a little:</strong> new pages on young sites are often indexed after a few weeks. Then request indexing in URL Inspection.</li>
                </ul>

                <h2 id="discovered">Discovered – currently not indexed</h2>
                <p>Google knows the URL exists but has not crawled it yet. On small sites this usually means weak internal linking or that Google is spending its visits elsewhere — for example on duplicate URLs.</p>
                <ul>
                    <li>Link the page from your navigation, a hub page or related posts.</li>
                    <li>Make sure it is in your XML sitemap with an accurate <code>lastmod</code> date.</li>
                    <li>Remove crawl waste: duplicate URL versions, endless filter or tag pages, and broken links.</li>
                    <li>Check server speed — a slow server makes Google crawl fewer pages.</li>
                </ul>

                <h2 id="canonical">Duplicate canonical reasons</h2>
                <p>Three related reasons appear when Google finds several URLs with the same content:</p>
                <ul>
                    <li><strong>Duplicate without user-selected canonical:</strong> you did not add a canonical tag, so Google picked one. Add <code>&lt;link rel="canonical"&gt;</code> pointing to the preferred URL on every page.</li>
                    <li><strong>Duplicate, Google chose different canonical than user:</strong> your canonical says one URL but your other signals point to another. Make internal links, the sitemap, redirects and the canonical all use exactly the same URL.</li>
                    <li><strong>Alternate page with proper canonical tag:</strong> usually fine — Google found a duplicate and correctly used your preferred URL.</li>
                </ul>
                <p><strong>A real example from our own site:</strong> our hosting had a setting that rewrote every menu link from <code>/about.html</code> to <code>/about</code>, while the canonical tags and sitemap used <code>/about.html</code>. Both addresses loaded the same page, so Google saw two URLs per page and the menu pointed to the "wrong" one. Turning the rewrite off made every signal agree. If you host on Netlify or similar platforms, check "pretty URL" or "clean URL" settings against your canonical tags.</p>

                <h2 id="redirect">Page with redirect and redirect error</h2>
                <ul>
                    <li><strong>Page with redirect:</strong> the URL redirects somewhere else, so the target is indexed instead. Normal for old URLs, http to https and www to non-www. Just make sure your sitemap lists only final URLs.</li>
                    <li><strong>Redirect error:</strong> a redirect chain is too long, loops, or ends at an error. Point every old URL straight to its final address in one step.</li>
                </ul>

                <h2 id="errors">Not found, soft 404 and server errors</h2>
                <ul>
                    <li><strong>Not found (404):</strong> fine for pages you deleted on purpose. If a real page is listed, fix the link or add a 301 redirect to the best replacement.</li>
                    <li><strong>Soft 404:</strong> the page loads but looks empty or like an error page — for example an out-of-stock product with no content or a search page with no results. Add real content or return a proper 404.</li>
                    <li><strong>Server error (5xx):</strong> your server failed when Google visited. Check hosting uptime, plugin errors and resource limits. Fix these first — they affect every page.</li>
                    <li><strong>Blocked due to access forbidden (403) or unauthorised (401):</strong> a login, firewall or security plugin blocked Googlebot. Allow it for public pages.</li>
                </ul>

                <h2 id="blocked">Excluded by noindex or blocked by robots.txt</h2>
                <ul>
                    <li><strong>Excluded by 'noindex' tag:</strong> the page tells Google not to index it. Correct for thank-you pages, admin pages and thin tag pages. If an important page appears here, remove the noindex — a common leftover from a staging site or an SEO plugin setting.</li>
                    <li><strong>Blocked by robots.txt:</strong> Google is not allowed to crawl the URL. Check your <code>robots.txt</code> for broad <code>Disallow</code> rules. Never block CSS, JavaScript or images that pages need.</li>
                </ul>

                <h2 id="fix">The five-step fix process</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/google-search-console-pages-not-indexed-steps.svg" alt="Five steps: open the report, sort by reason, inspect a URL, fix the cause, validate fix" width="800" height="300" loading="lazy"><figcaption>Fix the cause once and it applies to every URL with the same reason.</figcaption></figure>
                <ol>
                    <li><strong>Open the report</strong> and note the count for each reason.</li>
                    <li><strong>Sort by impact:</strong> errors first, then important pages that are crawled or discovered but not indexed.</li>
                    <li><strong>Inspect two or three example URLs</strong> per reason to find the shared cause.</li>
                    <li><strong>Fix the cause</strong> in the template, hosting setting or content — not page by page.</li>
                    <li><strong>Click "Validate fix"</strong> on that reason and resubmit your sitemap. Validation can take days to a few weeks.</li>
                </ol>
                <p>Once pages are indexed, ranking is the next step — see <a href="rank-small-business-website-google.html">how to rank a small business website on Google</a> and our <a href="local-seo-checklist-hyderabad.html">local SEO checklist</a>.</p>

                <h2 id="normal">What is normal and needs no action</h2>
                <ul>
                    <li>Old URLs that redirect to new ones.</li>
                    <li>Alternate versions that point to the correct canonical.</li>
                    <li>Pages you set to noindex on purpose.</li>
                    <li>404s for pages you deleted and nobody links to.</li>
                </ul>
                <p>The goal is not "zero not indexed". The goal is every page you want people to find being indexed.</p>
''',
    faq=[
        ("Why are my pages not indexed by Google?", "The most common reasons are that Google crawled the page but did not see enough unique value, the page has weak internal links, several URLs show the same content, or something blocks indexing such as a noindex tag, robots.txt rule, redirect or server error. Search Console's Pages report shows the exact reason for each URL."),
        ("What does 'Crawled – currently not indexed' mean?", "Google visited the page but chose not to index it for now. Improve the content so it fully answers a question, remove near-duplicates, add internal links from important pages, then request indexing with URL Inspection."),
        ("What does 'Discovered – currently not indexed' mean?", "Google knows the URL but has not crawled it yet. Add internal links to the page, keep it in your sitemap with an accurate lastmod date, and remove duplicate or low-value URLs that waste Google's crawl visits."),
        ("How do I fix 'Duplicate, Google chose different canonical than user'?", "Make every signal point to the same URL: the canonical tag, internal links, the XML sitemap and any redirects. Hosting settings that rewrite links, such as clean or pretty URL options, are a common cause."),
        ("How long does it take Google to index pages after a fix?", "Usually from a few days to a few weeks. Click Validate fix in Search Console, resubmit your sitemap and request indexing for your most important pages to speed it up."),
    ],
    closing='Want us to find out why your pages are not indexed? Our <a href="../seo-services.html">SEO services</a> start with a technical audit of exactly these issues.',
    cta_title="Get your pages into Google",
    cta_text="Send us your website address. We'll check your indexing problems and tell you what to fix first.",
    cta_wa="Hi%20CodeServe%2C%20I%20read%20your%20Search%20Console%20indexing%20guide.%20Some%20of%20my%20pages%20are%20not%20indexed.",
    cta_link=("../seo-services.html", "SEO Services"),
    date=DATE,
),

# =========================================================================================== ai support agents
dict(
    slug="ai-agents-customer-support-small-business",
    category="ai-agents",
    label="AI AGENTS",
    title_lines=["AI Agents for", "Customer Support"],
    art=f'''<g font-family="{F}" font-weight="700"><rect x="0" y="60" width="200" height="70" rx="14" fill="#1f2937" stroke="#3a3a3a" stroke-width="2"/><text x="100" y="102" text-anchor="middle" font-size="17" fill="#fff">"Where is my order?"</text><path d="M200 95 H250" stroke="#25d366" stroke-width="3"/><path d="M246 88 L256 95 L246 102 Z" fill="#25d366"/><circle cx="330" cy="95" r="70" fill="#387cf9"/><text x="330" y="102" text-anchor="middle" font-size="22" fill="#fff">AI agent</text><g font-size="15" fill="#fff" font-weight="600"><rect x="220" y="210" width="220" height="44" rx="10" fill="#1f2937" stroke="#25d366" stroke-width="2"/><text x="330" y="238" text-anchor="middle">Checks order system</text><rect x="220" y="270" width="220" height="44" rx="10" fill="#1f2937" stroke="#25d366" stroke-width="2"/><text x="330" y="298" text-anchor="middle">Replies with tracking</text><rect x="220" y="330" width="220" height="44" rx="10" fill="#1f2937" stroke="#f59e0b" stroke-width="2"/><text x="330" y="358" text-anchor="middle">Hands over to a human</text></g><path d="M330 165 V205" stroke="#25d366" stroke-width="3"/></g>''',
    seo_title="AI Agents for Customer Support: What They Can Do for a Small Business",
    meta_description="What AI customer support agents can do for a small business: tasks they handle, where humans stay in charge, WhatsApp setup, costs and safe first steps.",
    h1="AI Agents for Customer Support: What They Can Do for a Small Business",
    breadcrumb="AI Agents for Customer Support",
    primary_keyword="ai agent for customer support",
    secondary_keywords=["ai customer support for small business", "ai support agent whatsapp", "customer service automation"],
    short_description="What an AI support agent handles on its own, what stays with your team, how it connects to WhatsApp and your systems, and what it costs.",
    image_alt="An AI agent receiving a customer question, checking the order system, replying and handing over to a human",
    intro="A chatbot answers questions. An AI support agent goes a step further: it looks up the order, books the appointment or raises the ticket, and knows when to hand over to a person. For a small team, that can mean most routine messages are handled before anyone opens the inbox.",
    related=["generative-ai-vs-agentic-ai", "how-ai-chatbots-help-small-businesses", "ai-chatbot-business-data-rag", "fixed-price-ai-development"],
    related_pages=[("../ai-automation-services.html", "AI Automation Services"), ("../ai-chatbot-development.html", "AI Chatbot Development")],
    related_service="../ai-automation-services.html",
    diagrams={
        "loop": flow_svg("How an AI support agent handles a message", [
            ["Customer", "message"], ["Understand", "the request"], ["Look up /", "take action"], ["Reply", "clearly"], ["Hand over", "if needed"]], highlight=(2,)),
        "split": grid_svg("What to automate and what to keep human", [
            ("Automate", "order status, tracking, FAQs", "#25d366"),
            ("Automate", "bookings, reschedules, reminders", "#25d366"),
            ("Automate", "lead questions, quotes, documents", "#25d366"),
            ("Keep human", "complaints and angry customers", "#f59e0b"),
            ("Keep human", "refunds above a limit", "#f59e0b"),
            ("Keep human", "sensitive or unusual cases", "#f59e0b"),
        ], cols=3),
    },
    body='''
                <p><strong>In short:</strong> an AI support agent can handle the repetitive half of customer messages — order status, bookings, FAQs, documents and simple changes — around the clock, on WhatsApp and your website. It works best when it is connected to your real systems, limited to clear tasks, and set up to hand over to a person for anything sensitive.</p>

                <h2 id="difference">Chatbot vs AI support agent</h2>
                <table>
                    <thead><tr><th></th><th>FAQ chatbot</th><th>AI support agent</th></tr></thead>
                    <tbody>
                        <tr><td><strong>What it does</strong></td><td>Answers from a fixed list or your documents</td><td>Answers and also takes actions in your systems</td></tr>
                        <tr><td><strong>Example</strong></td><td>"Our delivery time is 3–5 days."</td><td>"Your order #1045 left our warehouse today. Here is the tracking link."</td></tr>
                        <tr><td><strong>Connected to</strong></td><td>A knowledge base</td><td>Knowledge base + order system, calendar, CRM, helpdesk</td></tr>
                        <tr><td><strong>Best for</strong></td><td>Simple information</td><td>Routine requests that need a lookup or an action</td></tr>
                    </tbody>
                </table>
                <p>The difference between generating answers and taking actions is explained in <a href="generative-ai-vs-agentic-ai.html">generative AI vs agentic AI</a>.</p>

                <h2 id="how">How an AI support agent works</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/ai-agents-customer-support-small-business-loop.svg" alt="Five steps: customer message, understand the request, look up or take action, reply, hand over if needed" width="800" height="300" loading="lazy"><figcaption>The agent only takes the actions you allow, and hands over when unsure.</figcaption></figure>
                <ol>
                    <li><strong>The customer writes</strong> on WhatsApp, your website chat, Instagram or email.</li>
                    <li><strong>The agent understands the request</strong> — in English, Hindi, Telugu or a mix — and identifies the customer, for example by phone number.</li>
                    <li><strong>It looks up or acts</strong> using tools you connect: order status, available slots, invoices, ticket creation.</li>
                    <li><strong>It replies</strong> with the specific answer, not a generic message.</li>
                    <li><strong>It hands over</strong> to a person with the full conversation when the request is outside its rules or the customer asks for a human.</li>
                </ol>
                <p>Answers about your products and policies come from your own documents, so the agent says what your business says. See <a href="ai-chatbot-business-data-rag.html">how to train an AI chatbot on your business data</a>.</p>

                <h2 id="tasks">Tasks it can handle for a small business</h2>
                <ul>
                    <li><strong>E-commerce:</strong> order status, tracking, delivery dates, return and exchange requests, COD confirmations.</li>
                    <li><strong>Clinics, salons and services:</strong> book, reschedule or cancel appointments, send reminders, share directions and prices.</li>
                    <li><strong>Education and coaching:</strong> course details, fees, batch timings, demo class bookings, document collection.</li>
                    <li><strong>Real estate and B2B:</strong> qualify enquiries, share brochures and price lists, book site visits or calls.</li>
                    <li><strong>Restaurants:</strong> menu questions, table bookings, order updates — more in <a href="whatsapp-api-for-restaurants.html">WhatsApp API for restaurants</a>.</li>
                    <li><strong>After-sales:</strong> warranty checks, service requests, invoice copies.</li>
                </ul>

                <h2 id="human">Where humans should stay in charge</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/ai-agents-customer-support-small-business-split.svg" alt="Grid of tasks to automate such as order status and bookings, and tasks to keep human such as complaints and refunds" width="800" height="292" loading="lazy"><figcaption>Automate the routine; keep judgement with your team.</figcaption></figure>
                <ul>
                    <li><strong>Complaints and upset customers</strong> — the agent should apologise, collect details and pass to a person quickly.</li>
                    <li><strong>Money decisions</strong> — refunds or discounts above a limit you set need human approval.</li>
                    <li><strong>Medical, legal or financial advice</strong> — the agent shares facts and books a consultation; it does not advise.</li>
                    <li><strong>Anything unusual</strong> — the agent should say it is not sure and hand over rather than guess.</li>
                </ul>

                <h2 id="channels">WhatsApp, website or both?</h2>
                <p>In India most customers prefer WhatsApp. An AI agent on the WhatsApp Business API can reply instantly, send order updates and use buttons and lists. A website chat catches visitors before they leave. Most small businesses start with WhatsApp and add the website later using the same agent. For the setup, read our <a href="whatsapp-business-api-guide.html">WhatsApp Business API guide</a>.</p>

                <h2 id="cost">What it costs</h2>
                <ul>
                    <li><strong>Setup:</strong> connecting the agent to your documents, order system or calendar and testing it on real conversations. A focused agent for one or two tasks is a fixed-scope project; see <a href="fixed-price-ai-development.html">fixed-price AI development</a>.</li>
                    <li><strong>AI usage:</strong> you pay the AI provider per message processed — usually small per conversation, and it grows with volume.</li>
                    <li><strong>WhatsApp charges</strong> if you use the WhatsApp Business API — see <a href="whatsapp-business-api-pricing-india.html">WhatsApp Business API pricing in India</a>.</li>
                    <li><strong>Upkeep:</strong> updating answers when prices or policies change, and reviewing conversations monthly.</li>
                </ul>
                <p>Compare that with the hours your team spends answering "what is the status of my order?" every day. For typical cost ranges see <a href="ai-chatbot-development-cost-india.html">AI chatbot development cost in India</a>.</p>

                <h2 id="start">How to start safely</h2>
                <ol>
                    <li><strong>Read 100 recent customer messages</strong> and group them. The top three groups are your first tasks.</li>
                    <li><strong>Write the rules</strong> for each task: what the agent may do, what it must never do, when it hands over.</li>
                    <li><strong>Connect only the systems it needs</strong> — read-only first where possible.</li>
                    <li><strong>Test on past conversations</strong> before going live.</li>
                    <li><strong>Go live with a human watching</strong> for the first two weeks, then review conversations weekly.</li>
                    <li><strong>Add tasks one at a time</strong> once the first ones work.</li>
                </ol>

                <h2 id="mistakes">Mistakes to avoid</h2>
                <ul>
                    <li>Letting the agent answer anything about anything — narrow agents are more accurate.</li>
                    <li>No easy way to reach a human.</li>
                    <li>Giving the agent write access to systems it only needs to read.</li>
                    <li>Never reviewing conversations after launch.</li>
                    <li>Hiding that customers are talking to an AI — be upfront about it.</li>
                </ul>
''',
    faq=[
        ("What is an AI agent for customer support?", "It is an AI assistant that answers customer messages and can also take actions in your systems, such as checking an order, booking an appointment or creating a support ticket. It hands over to a person when a request is outside its rules."),
        ("Can an AI agent replace my support team?", "Not fully, and it should not try. It can handle many routine requests such as order status, bookings and FAQs, so your team spends its time on complaints, sales and unusual cases that need judgement."),
        ("Does an AI support agent work on WhatsApp?", "Yes. Through the WhatsApp Business API an AI agent can reply instantly, look up orders, send updates and hand conversations to your team inside the same WhatsApp number."),
        ("How much does an AI customer support agent cost?", "There is a one-time setup to connect it to your documents and systems, plus ongoing AI usage charges per conversation and WhatsApp charges if you use the API. A narrow agent for one or two tasks can usually be built as a fixed-price project."),
        ("Is it safe to let AI talk to my customers?", "It is when the agent is limited to clear tasks, uses your own approved information, has read-only access where possible, hands over to a human for sensitive cases, and you review conversations regularly."),
    ],
    closing='Want an AI agent that handles your routine customer messages? See our <a href="../ai-automation-services.html">AI automation services</a> and <a href="../ai-chatbot-development.html">AI chatbot development</a>.',
    cta_title="Let AI handle the routine messages",
    cta_text="Share the questions your customers ask most. We'll show you which ones an AI agent can handle and what it would cost.",
    cta_wa="Hi%20CodeServe%2C%20I%20read%20your%20guide%20on%20AI%20agents%20for%20customer%20support.",
    cta_link=("../ai-automation-services.html", "AI Automation"),
    date=DATE,
),

# =========================================================================================== crm choice
dict(
    slug="custom-crm-vs-zoho-vs-hubspot",
    category="custom-software",
    label="CRM SOFTWARE",
    title_lines=["Custom CRM vs", "Zoho vs HubSpot"],
    art=_cards(["Zoho", "HubSpot", "Custom"], ["#387cf9", "#f59e0b", "#25d366"]),
    seo_title="Custom CRM vs Zoho vs HubSpot: Which Should Your Business Choose?",
    meta_description="Custom CRM, Zoho CRM or HubSpot? Costs for a small Indian team, features, WhatsApp and Tally integration, when to build your own CRM and how to decide in 2026.",
    h1="Custom CRM vs Zoho vs HubSpot: Which Should Your Business Choose?",
    breadcrumb="Custom CRM vs Zoho vs HubSpot",
    primary_keyword="custom crm vs zoho",
    secondary_keywords=["zoho vs hubspot india", "custom crm development india", "best crm for small business india"],
    short_description="Zoho, HubSpot or a CRM built for you? Costs for a five-person team, integrations that matter in India and a simple build-or-buy test.",
    image_alt="Three CRM options compared side by side: Zoho CRM, HubSpot and a custom-built CRM",
    intro="A CRM keeps every lead, customer and follow-up in one place so nothing slips through. Zoho and HubSpot are the two names most Indian businesses consider — and some end up building their own. Here is how to choose without overpaying or outgrowing it in a year.",
    related=["custom-software-development-startups-hyderabad", "automate-lead-generation-small-business", "mobile-app-cost-india-2026"],
    related_pages=[("../custom-software-development.html", "Custom Software Development")],
    related_service="../custom-software-development.html",
    diagrams={
        "decide": grid_svg("Build or buy: a quick test", [
            ("Buy Zoho", "budget-friendly, many apps", "#387cf9"),
            ("Buy HubSpot", "marketing-led, easy to use", "#f59e0b"),
            ("Build custom", "unique process, own data", "#25d366"),
            ("Mix", "off-the-shelf + custom add-ons", "#9ca3af"),
        ], cols=2),
    },
    body='''
                <p><strong>In short:</strong> <strong>Zoho CRM</strong> is usually the best value for Indian small businesses that want many features at a low per-user price. <strong>HubSpot</strong> is the easiest to use and strongest for marketing-led businesses, with a free CRM to start, but paid tiers get expensive. A <strong>custom CRM</strong> makes sense when your sales process is unusual, you have many users, or the CRM must be deeply tied to your own systems — WhatsApp, Tally, your app or your operations.</p>

                <h2 id="compare">Zoho vs HubSpot vs custom at a glance</h2>
                <table>
                    <thead><tr><th></th><th>Zoho CRM</th><th>HubSpot</th><th>Custom CRM</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Pricing model</strong></td><td>Per user per month; free tier for very small teams</td><td>Free CRM; paid hubs per seat, plus onboarding fees on higher tiers</td><td>One-time build + hosting and support</td></tr>
                        <tr><td><strong>Ease of use</strong></td><td>Good, many options to learn</td><td>Very easy</td><td>Built around your team, only what you need</td></tr>
                        <tr><td><strong>Customisation</strong></td><td>High within Zoho's framework</td><td>Medium on lower tiers, high on top tiers</td><td>Unlimited</td></tr>
                        <tr><td><strong>India fit</strong></td><td>Indian company, INR pricing, GST, many Indian integrations</td><td>Global product, USD-style pricing</td><td>Whatever you need: WhatsApp, Tally, local SMS, regional languages</td></tr>
                        <tr><td><strong>Data ownership</strong></td><td>Exportable</td><td>Exportable</td><td>Fully yours, on your own servers</td></tr>
                        <tr><td><strong>Best for</strong></td><td>Cost-conscious SMBs</td><td>Marketing and inbound-led teams</td><td>Unique processes, large teams, deep integrations</td></tr>
                    </tbody>
                </table>

                <h2 id="cost">What each costs for a five-person team</h2>
                <p>Prices change, so treat these as rough guides and check the vendors' current pricing pages:</p>
                <ul>
                    <li><strong>Zoho CRM:</strong> paid editions in India have been roughly ₹800–2,500 per user per month (billed yearly), depending on the edition. For five users that is about ₹50,000–1.5 lakh a year.</li>
                    <li><strong>HubSpot:</strong> the free CRM covers contacts, deals and basic email. Starter seats are inexpensive; Professional tiers cost much more per seat and often add a one-time onboarding fee. Five Professional seats can run to several lakh rupees a year.</li>
                    <li><strong>Custom CRM:</strong> a focused CRM with leads, pipeline, follow-ups, WhatsApp and reports commonly starts around ₹1.5–3 lakh to build, plus hosting and a support plan. No per-user fees, so the cost per user falls as the team grows.</li>
                </ul>
                <p>The break-even usually comes down to <strong>number of users × years</strong>. With five users, buying is often cheaper. With twenty-five users on a premium plan for three years, a custom CRM can cost less overall — and fit better.</p>

                <h2 id="zoho">When Zoho CRM is the right choice</h2>
                <ul>
                    <li>You want a full-featured CRM at a low price in rupees.</li>
                    <li>You may use other Zoho apps — Books, Inventory, Desk, Campaigns — that connect easily.</li>
                    <li>Your process is fairly standard: lead → contact → deal → won or lost.</li>
                    <li>Someone on your team can spend time configuring fields, workflows and reports.</li>
                </ul>

                <h2 id="hubspot">When HubSpot is the right choice</h2>
                <ul>
                    <li>Marketing drives your sales: website forms, email campaigns, content and landing pages.</li>
                    <li>You want the easiest tool for a non-technical team.</li>
                    <li>You can start on the free CRM and pay only when you need more.</li>
                    <li>You sell internationally and want a widely known global tool.</li>
                </ul>

                <h2 id="custom">When a custom CRM is worth building</h2>
                <ul>
                    <li><strong>Your process does not fit a pipeline:</strong> site visits, sample approvals, dealer onboarding, admissions, loan files, project stages.</li>
                    <li><strong>WhatsApp is your main channel</strong> and you want every chat, lead and follow-up in one screen.</li>
                    <li><strong>Deep integrations:</strong> your billing or Tally, inventory, mobile app, IVR or field-staff app.</li>
                    <li><strong>Many users or field staff</strong> where per-user pricing becomes expensive.</li>
                    <li><strong>Data rules</strong> that need customer data on your own servers.</li>
                    <li><strong>Regional language screens</strong> for your team.</li>
                </ul>
                <p>If you also need a mobile app for field staff, read <a href="mobile-app-cost-india-2026.html">mobile app development cost in India</a>. For planning a larger system in phases, see <a href="custom-software-development-startups-hyderabad.html">custom software development for startups</a>.</p>

                <h2 id="decide">A simple build-or-buy test</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/custom-crm-vs-zoho-vs-hubspot-decide.svg" alt="Grid showing when to buy Zoho, buy HubSpot, build a custom CRM, or mix off-the-shelf with custom add-ons" width="800" height="292" loading="lazy"><figcaption>Many businesses end up mixing: an off-the-shelf CRM plus a custom add-on.</figcaption></figure>
                <p>Answer these honestly:</p>
                <ol>
                    <li>Can you describe your sales process as a standard pipeline? <strong>Yes → buy.</strong></li>
                    <li>Do you need more than two integrations the vendor does not offer? <strong>Yes → lean custom.</strong></li>
                    <li>Will you have more than 15–20 users within two years? <strong>Yes → compare a custom build's three-year cost.</strong></li>
                    <li>Is your team non-technical and you need it running this month? <strong>Yes → buy.</strong></li>
                    <li>Does WhatsApp bring most of your leads? <strong>Yes → custom, or a CRM with a strong WhatsApp integration.</strong></li>
                </ol>
                <p>A practical middle path: start on Zoho or HubSpot, then build a small custom piece — a WhatsApp inbox, a dealer portal, a Tally sync — instead of replacing the whole CRM.</p>

                <h2 id="automation">Whatever you choose, automate follow-ups</h2>
                <p>A CRM only helps if leads get followed up. Automatic lead capture from forms and WhatsApp, instant replies, reminders to sales staff and drip messages to cold leads make a bigger difference than which brand you pick. See <a href="automate-lead-generation-small-business.html">how to automate lead generation</a>.</p>

                <h2 id="mistakes">Mistakes to avoid</h2>
                <ul>
                    <li>Buying the top tier "to be safe" and using a tenth of it.</li>
                    <li>Building custom before writing down your actual process.</li>
                    <li>Importing years of messy data without cleaning it first.</li>
                    <li>No owner inside the company responsible for CRM adoption.</li>
                    <li>Letting sales staff keep leads in personal WhatsApp and notebooks alongside the CRM.</li>
                </ul>
''',
    faq=[
        ("Is Zoho or HubSpot better for small businesses in India?", "Zoho CRM usually gives more features for less money in rupees and fits Indian businesses well. HubSpot is easier to use and stronger for marketing-led teams, with a free CRM to start, but its higher paid tiers are much more expensive."),
        ("When should I build a custom CRM?", "When your sales process does not fit a standard pipeline, WhatsApp is your main channel, you need deep integration with billing, Tally, inventory or your own app, or you will have many users and per-user pricing becomes expensive."),
        ("How much does a custom CRM cost in India?", "As a rough guide, a focused custom CRM with leads, pipeline, follow-ups, WhatsApp and reports commonly starts around ₹1.5 to 3 lakh to build, plus hosting and support. There are no per-user fees."),
        ("Can a CRM connect to WhatsApp?", "Yes. Zoho and HubSpot offer WhatsApp integrations, and a custom CRM can be built around the WhatsApp Business API so every chat, lead and follow-up sits in one screen."),
        ("Can I move from Zoho or HubSpot to a custom CRM later?", "Yes. Both let you export contacts, deals and activity. A custom CRM can import that data, so you can start with an off-the-shelf tool and build your own when you outgrow it."),
    ],
    closing='Need a CRM that fits how your team sells? See our <a href="../custom-software-development.html">custom software development</a> service.',
    cta_title="Get a CRM that fits how you sell",
    cta_text="Describe your sales process. We'll tell you honestly whether Zoho, HubSpot or a custom CRM fits, and what each would cost.",
    cta_wa="Hi%20CodeServe%2C%20I%20read%20your%20Custom%20CRM%20vs%20Zoho%20vs%20HubSpot%20guide.",
    cta_link=("../custom-software-development.html", "Custom Software"),
    date=DATE,
),
]
