"""Real estate CRM price in India (Jan 2027). Prices checked 2 January 2027."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
from write_posts import bars_svg

F = "Poppins, 'Segoe UI', Arial, sans-serif"
S = "real-estate-crm-price-india"


def _lead(y, name, status, col):
    return (f'<rect x="0" y="{y}" width="430" height="74" rx="12" fill="#1f2937" stroke="#3a3a3a" stroke-width="2"/>'
            f'<circle cx="38" cy="{y + 37}" r="17" fill="#374151"/>'
            f'<text x="70" y="{y + 44}" font-family="{F}" font-size="19" font-weight="600" fill="#ffffff">{name}</text>'
            f'<rect x="262" y="{y + 20}" width="150" height="34" rx="17" fill="{col}"/>'
            f'<text x="337" y="{y + 43}" text-anchor="middle" font-family="{F}" font-size="15" font-weight="700" fill="#111827">{status}</text>')


ART = (f'<text x="0" y="48" font-family="{F}" font-size="19" fill="#9ca3af">Today\'s leads</text>'
       + _lead(70, "2 BHK enquiry", "Called", "#25d366") + _lead(158, "Villa enquiry", "Visit booked", "#93c5fd")
       + _lead(246, "Plot enquiry", "Call at 4 PM", "#fbbf24") + _lead(334, "3 BHK enquiry", "Not called", "#f87171"))

POSTS = [dict(
    slug=S,
    date="2027-01-02",
    category="custom-software",
    label="REAL ESTATE",
    title_lines=["Real Estate CRM", "Price in India:", "What You Pay"],
    art=ART,
    seo_title="Real Estate CRM Price in India (2027): Real Costs by Team Size",
    meta_description="Real estate CRM price in India for 5, 10 and 20 users, with GST and hidden costs. Compare Sell.do, Zoho, HubSpot and a custom CRM before you buy.",
    h1="Real Estate CRM Price in India (2027): What You Will Really Pay",
    breadcrumb="Real estate CRM price",
    primary_keyword="real estate crm price",
    secondary_keywords=["real estate crm india", "real estate crm cost", "sell.do pricing", "zoho crm for real estate", "custom real estate crm", "real estate crm with whatsapp integration"],
    short_description="What a real estate CRM costs for 5, 10 and 20 users, the extra charges to ask about, and when building your own makes sense.",
    image_alt="Real estate CRM lead list showing which enquiries were called, booked for a visit or missed",
    intro="Most CRM websites ask you to book a demo before they tell you the price. This guide gives you real numbers for a small, medium and large sales team, the extra charges people miss, and a simple way to decide between buying a CRM and building one.",
    related=["custom-crm-vs-zoho-vs-hubspot", "whatsapp-business-api-pricing-india", "automate-lead-generation-small-business"],
    related_pages=[("../custom-software-development.html", "Custom Software Development")],
    related_service="../custom-software-development.html",
    diagrams={"threeyear": bars_svg("10 users for 3 years, before GST", [
        ("₹700 per user plan", 252, "₹2.52 lakh", "#25d366"),
        ("₹1,200 per user plan", 432, "₹4.32 lakh", "#387cf9"),
        ("₹3,000 per user plan", 1080, "₹10.8 lakh", "#f59e0b"),
        ("Custom CRM (example)", 380, "₹3.8 lakh", "#a78bfa"),
    ], note="Custom example: ₹2 lakh to build plus ₹5,000 a month for hosting and support.")},
    body=f'''
                <p><strong>In short:</strong> real estate CRMs in India usually cost about <strong>₹700 to ₹3,000 per user per month</strong>, according to Sell.do's 2026 pricing guide. For a 10-person team, that is roughly <strong>₹84,000 to ₹3.6 lakh a year</strong> before GST. Small teams should normally buy a ready-made CRM. A custom CRM starts to make sense at around 9 or 10 users, or when your sales process does not fit a ready-made one.</p>

                <h2 id="team-size">Real estate CRM cost by team size</h2>
                <p>Almost every CRM charges for each user, so your team size decides the price. This is the same monthly range worked out for a full year:</p>
                <table>
                    <thead><tr><th>Team</th><th>Low (₹700 per user)</th><th>Middle (₹1,200 per user)</th><th>High (₹3,000 per user)</th></tr></thead>
                    <tbody>
                        <tr><td><strong>5 users</strong></td><td>₹42,000 a year</td><td>₹72,000 a year</td><td>₹1,80,000 a year</td></tr>
                        <tr><td><strong>10 users</strong></td><td>₹84,000 a year</td><td>₹1,44,000 a year</td><td>₹3,60,000 a year</td></tr>
                        <tr><td><strong>20 users</strong></td><td>₹1,68,000 a year</td><td>₹2,88,000 a year</td><td>₹7,20,000 a year</td></tr>
                    </tbody>
                </table>
                <p>Add 18% GST to these amounts. Count everyone who needs a login: telecallers, site staff, managers and channel partners, not only your sales team.</p>

                <h2 id="compare">Sell.do, Zoho, HubSpot and LeadSquared prices</h2>
                <p>We checked these on 2 January 2027. Prices change, so confirm them with the company before you decide.</p>
                <table>
                    <thead><tr><th>CRM</th><th>What we found</th><th>Good for</th></tr></thead>
                    <tbody>
                        <tr><td style="white-space:nowrap"><strong>Sell.do</strong></td><td>No public price. Charged per user, with a minimum of 5 users. You ask for a written quote</td><td>Developers and large teams who want a system made for real estate</td></tr>
                        <tr><td style="white-space:nowrap"><strong>Zoho CRM</strong></td><td>Standard plan reported at about ₹800 per user per month, billed yearly, plus GST</td><td>Small teams with someone to set it up</td></tr>
                        <tr><td style="white-space:nowrap"><strong>HubSpot</strong></td><td>Free for up to 2 users and 1,000 contacts. Starter is normally $20 per user per month, with discounts for new customers</td><td>A single agent or a very small team</td></tr>
                        <tr><td style="white-space:nowrap"><strong>LeadSquared</strong></td><td>We could not find a sales CRM price on its website. Ask for a quote</td><td>Larger sales teams with many leads</td></tr>
                        <tr><td style="white-space:nowrap"><strong>Custom CRM</strong></td><td>Commonly from ₹1.5 to ₹3 lakh to build, plus hosting and support. No charge per user</td><td>Growing teams with their own way of working</td></tr>
                    </tbody>
                </table>
                <p>Zoho and HubSpot are general CRMs. They don't start with projects, units or site visits, so plan some time to set those up.</p>

                <h2 id="hidden">Hidden costs to ask about</h2>
                <p>The price per user is only the start. Ask for each of these in writing:</p>
                <ul>
                    <li><strong>WhatsApp:</strong> Meta charges for messages, and some CRMs add their own fee. See <a href="whatsapp-business-api-pricing-india.html">WhatsApp API prices in India</a>.</li>
                    <li><strong>Calling:</strong> call minutes, recording and virtual numbers are often extra.</li>
                    <li><strong>Lead sources:</strong> ask if connecting 99acres, MagicBricks, Housing.com and Facebook ads is included.</li>
                    <li><strong>Setup and training:</strong> moving old leads from Excel may be charged once.</li>
                    <li><strong>Extra modules:</strong> inventory, channel partner and AI features may need a higher plan.</li>
                    <li><strong>Leaving:</strong> ask if you can download all your leads, notes and history.</li>
                </ul>

                <h2 id="custom">Buy a CRM or build your own?</h2>
                <figure class="cs-figure"><img src="../assets/img/blog/{S}-threeyear.svg" alt="Three-year cost for 10 users: 2.52 lakh, 4.32 lakh and 10.8 lakh rupees for per-user plans, and 3.8 lakh for an example custom CRM" width="800" height="328" loading="lazy"><figcaption>An example, not a quote. Your numbers depend on your plan and features.</figcaption></figure>
                <p>In this example, a custom CRM costs ₹3.8 lakh over three years whether 10 or 30 people use it. Against a ₹1,200 plan, the two cost about the same at <strong>9 users</strong>. Against a ₹700 plan, you need about <strong>15 users</strong>.</p>
                <table>
                    <thead><tr><th>Buy a ready-made CRM if</th><th>Build your own if</th></tr></thead>
                    <tbody>
                        <tr><td>You have fewer than 9 users</td><td>You have 10 or more users, or many channel partners</td></tr>
                        <tr><td>You need it this week</td><td>You can wait a few weeks for the first version</td></tr>
                        <tr><td>Your sales steps are normal</td><td>Your process, language or reports are different</td></tr>
                        <tr><td>Nobody can explain your process clearly yet</td><td>You know exactly what your team needs</td></tr>
                    </tbody>
                </table>
                <p>A custom CRM has risks too. It has fewer features on day one, and you depend on the team that builds it. Make sure the code, data and hosting account are in your name.</p>

                <h2 id="features">The 6 features that matter most</h2>
                <p>Don't pay for 50 features your team will not open. Start with these:</p>
                <ol>
                    <li><strong>One lead list:</strong> website, portals, ads and walk-ins in one place.</li>
                    <li><strong>Fast first reply:</strong> a WhatsApp message goes out when a lead arrives.</li>
                    <li><strong>Fair lead sharing:</strong> each lead goes to one person, so nobody says "I thought you called".</li>
                    <li><strong>Follow-up reminders:</strong> the next call has a date and a name.</li>
                    <li><strong>Site visits:</strong> booking, reminder and result.</li>
                    <li><strong>Owner's report:</strong> who called, who forgot, and which source brings real buyers.</li>
                </ol>

                <h2 id="test">A free test before you spend anything</h2>
                <p>Take your last 50 leads. For each one, write down how long the first call took and how many times someone followed up.</p>
                <ul>
                    <li>If most were called quickly and followed up, you may not need a new CRM yet.</li>
                    <li>If many were called late or only once, a CRM can help, but only if someone checks it every day.</li>
                </ul>
                <p>Software will not fix a team that does not call. It only shows you the problem sooner.</p>

                <h2 id="sources">Sources</h2>
                <ul>
                    <li><a href="https://www.sell.do/blog/real-estate-crm-pricing-india-2026" target="_blank" rel="noopener">Sell.do: Real estate CRM pricing in India (2026)</a></li>
                    <li><a href="https://www.sell.do/pricing" target="_blank" rel="noopener">Sell.do: Pricing page</a></li>
                    <li><a href="https://www.hubspot.com/pricing/crm" target="_blank" rel="noopener">HubSpot: CRM pricing</a></li>
                    <li><a href="https://www.arthaleads.com/blog/real-estate-crm-pricing-india" target="_blank" rel="noopener">Arthaleads: Real estate CRM pricing in India</a> (used for the Zoho price; Arthaleads also sells a CRM)</li>
                </ul>
                <p>CodeServe builds custom software, so we have an interest in this topic too. That is why we show when buying is the better choice.</p>
''',
    faq=[
        ("How much does a real estate CRM cost in India?", "Usually about ₹700 to ₹3,000 per user per month, according to Sell.do's 2026 guide. A 10-person team would pay roughly ₹84,000 to ₹3.6 lakh a year, plus 18% GST and extras such as WhatsApp messages and calling."),
        ("What is the price of Sell.do?", "Sell.do does not publish a price. Its website says it charges per user per month with a minimum of 5 users, and gives a written quote based on the features you need."),
        ("Is there a free CRM for real estate agents?", "HubSpot has a free plan for up to 2 users and 1,000 contacts. It is a general CRM, so you set up property details and site visits yourself."),
        ("Can a real estate CRM connect to WhatsApp and 99acres?", "Many can, but it may cost extra or need a higher plan. Ask the company to show the connection working with a real test lead before you pay."),
        ("How much does a custom real estate CRM cost?", "A focused CRM commonly starts around ₹1.5 to ₹3 lakh to build, plus hosting and support. There is no charge per user. The final price depends on features such as calling, inventory and mobile apps."),
    ],
    closing='<strong>Not sure which one fits?</strong> Tell us your team size, where your leads come from and what goes wrong today. Message us on <a href="https://wa.me/918186841086?text=Hi%20CodeServe%2C%20I%20run%20a%20real%20estate%20business.%20My%20team%20size%20is%20">WhatsApp</a>. If a ready-made CRM is better for you, we will say so.',
    cta_title="Losing property leads?",
    cta_text="Tell us how your team handles leads today. We will suggest the simplest fix, whether you buy or build.",
    cta_wa="Hi%20CodeServe%2C%20I%20want%20to%20discuss%20a%20real%20estate%20CRM.",
    cta_link=("../custom-software-development.html", "See custom software"),
)]
