// Branded emails for the contact form, sharing one CodeServe layout:
//   buildEnquiryEmail  - "new website enquiry" sent to the CodeServe inbox
//   buildThankYouEmail - thank-you sent to the person who filled in the form
// Email-safe HTML: tables, inline styles, no images, no emojis. Each has a plain-text version.

const BRAND = {
  dark: '#07080C',
  blue: '#387CF9',
  lime: '#C8FF3E',
  pink: '#FF6BD6',
  text: '#1A1D27',
  muted: '#6B7280',
  line: '#E6E8EF',
  page: '#F2F3F7',
  site: 'codeservecommunity.in',
  email: 'contact@codeservecommunity.in',
  phone: '+91 81868 41086',
  whatsapp: 'https://wa.me/918186841086',
  address: 'KPHB Phase 9, Kukatpally, Hyderabad 500085',
};
const FONT = "'Montserrat','Segoe UI',Arial,Helvetica,sans-serif";

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const receivedAt = date => new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
  hour: 'numeric', minute: '2-digit', hour12: true,
}).format(date) + ' IST';

// wa.me needs digits with country code; a plain 10-digit number is treated as Indian.
function whatsappLink(phone) {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length === 10) d = '91' + d;
  return d.length >= 11 && d.length <= 15 ? `https://wa.me/${d}` : '';
}

// The thank-you goes to an address typed into a public form, so it must not carry text a stranger
// could use to advertise: the visitor's first name is used only when it looks like a plain name.
function safeFirstName(name) {
  const words = String(name || '').trim().split(/\s+/);
  const TITLES = /^(dr|mr|mrs|ms|miss|prof|sri|shri|smt|er|adv)\.?$/i;
  const first = (words.length > 1 && TITLES.test(words[0]) ? words.slice(0, 2).join(' ') : words[0]) || '';
  if (first.includes(' ')) {
    const [t, n] = first.split(' ');
    return /^\p{L}[\p{L}\p{M}'-]{0,29}$/u.test(n) ? `${t.replace(/\.?$/, '.')} ${n}` : '';
  }
  // Letters (any script, with their accent / vowel marks), apostrophe and hyphen; at most one trailing dot
  // ("Dr."). A dot inside, as in "buy-now.com", makes it look like a web address, so it is not used.
  return /^\p{L}[\p{L}\p{M}'-]{0,29}\.?$/u.test(first) ? first : '';
}

function detailRow(label, valueHtml) {
  return `
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid ${BRAND.line};width:120px;vertical-align:top;font-family:${FONT};font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${BRAND.muted};">${label}</td>
            <td style="padding:12px 0;border-bottom:1px solid ${BRAND.line};vertical-align:top;font-family:${FONT};font-size:15px;color:${BRAND.text};">${valueHtml}</td>
          </tr>`;
}

function button(href, label, primary) {
  const bg = primary ? BRAND.blue : '#FFFFFF';
  const fg = primary ? '#FFFFFF' : BRAND.dark;
  const border = primary ? BRAND.blue : BRAND.line;
  return `
              <td style="padding:0 10px 10px 0;">
                <a href="${esc(href)}" style="display:inline-block;padding:12px 22px;border-radius:8px;background:${bg};border:1px solid ${border};font-family:${FONT};font-size:14px;font-weight:700;color:${fg};text-decoration:none;white-space:nowrap;">${label}</a>
              </td>`;
}

const buttons = list => `
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>${list.join('')}
                </tr>
              </table>`;

const para = html => `<p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.65;color:${BRAND.text};">${html}</p>`;

const tag = text => `<span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#EEF4FF;color:${BRAND.blue};font-size:13px;font-weight:700;">${esc(text)}</span>`;

// Shared shell: dark header with wordmark and label, brand stripe, body sections, dark footer.
function layout({ title, preheader, label, heading, intro, sections }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.page};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND.page};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid ${BRAND.line};">

          <tr>
            <td style="background:${BRAND.dark};padding:26px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${FONT};font-size:24px;font-weight:800;letter-spacing:-.5px;color:#F5F6FA;">Code<span style="color:${BRAND.blue};">Serve</span></td>
                  <td align="right" style="font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${BRAND.lime};">${esc(label)}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0;line-height:0;font-size:0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="50%" height="4" style="background:${BRAND.blue};"></td>
                  <td width="30%" height="4" style="background:${BRAND.lime};"></td>
                  <td width="20%" height="4" style="background:${BRAND.pink};"></td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:32px 32px 8px;">
              <h1 style="margin:0 0 6px;font-family:${FONT};font-size:22px;line-height:1.3;font-weight:800;color:${BRAND.dark};">${heading}</h1>
              <p style="margin:0;font-family:${FONT};font-size:14px;color:${BRAND.muted};">${intro}</p>
            </td>
          </tr>
${sections.map(s => `
          <tr>
            <td style="padding:${s.pad || '18px 32px 8px'};">${s.html}
            </td>
          </tr>`).join('')}

          <tr>
            <td style="background:${BRAND.dark};padding:22px 32px;">
              <p style="margin:0 0 4px;font-family:${FONT};font-size:14px;font-weight:800;color:#F5F6FA;">Code<span style="color:${BRAND.blue};">Serve</span> <span style="font-weight:600;font-size:12px;color:${BRAND.lime};">&nbsp;Websites &middot; Apps &middot; AI Agents</span></p>
              <p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.6;color:#9AA1B2;">${BRAND.address}<br><a href="https://${BRAND.site}" style="color:#9AA1B2;text-decoration:underline;">${BRAND.site}</a> &middot; ${BRAND.phone} &middot; <a href="mailto:${BRAND.email}" style="color:#9AA1B2;text-decoration:underline;">${BRAND.email}</a></p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

const textFooter = [
  '--',
  'CodeServe | Websites, Apps, AI Agents',
  BRAND.address,
  `${BRAND.site} | ${BRAND.phone} | ${BRAND.email}`,
];

function buildEnquiryEmail({ name, email, phone, service, message, date = new Date() }) {
  const firstName = String(name).trim().split(/\s+/)[0] || name;
  const when = receivedAt(date);
  const wa = whatsappLink(phone);
  const replyHref = `mailto:${email}?subject=${encodeURIComponent('Re: Your enquiry to CodeServe')}`;

  const rows = [
    detailRow('Name', esc(name)),
    detailRow('Email', `<a href="mailto:${esc(email)}" style="color:${BRAND.blue};text-decoration:none;">${esc(email)}</a>`),
    phone ? detailRow('Phone', `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" style="color:${BRAND.blue};text-decoration:none;">${esc(phone)}</a>`) : '',
    service ? detailRow('Service', tag(service)) : '',
    detailRow('Received', esc(when)),
  ].join('');

  const html = layout({
    title: `New enquiry from ${name}`,
    preheader: `${name}${service ? ' about ' + service : ''}: ${message.slice(0, 120)}`,
    label: 'New website enquiry',
    heading: `New enquiry from ${esc(name)}`,
    intro: `Sent through the contact form on ${BRAND.site}`,
    sections: [
      { pad: '16px 32px 8px', html: `
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
              </table>` },
      { pad: '20px 32px 8px', html: `
              <p style="margin:0 0 10px;font-family:${FONT};font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${BRAND.muted};">Message</p>
              <div style="background:#F7F8FA;border-left:4px solid ${BRAND.blue};border-radius:6px;padding:16px 18px;font-family:${FONT};font-size:15px;line-height:1.6;color:${BRAND.text};">${esc(message).replace(/\r?\n/g, '<br>')}</div>` },
      { pad: '24px 32px 22px', html: `${buttons([button(replyHref, `Reply to ${esc(firstName)}`, true), wa ? button(wa, 'Open WhatsApp chat', false) : ''])}
              <p style="margin:6px 0 0;font-family:${FONT};font-size:13px;color:${BRAND.muted};">You can also just press Reply. It goes straight to ${esc(email)}.</p>` },
    ],
  });

  const text = [
    'CODESERVE | NEW WEBSITE ENQUIRY',
    '',
    `New enquiry from ${name}`,
    '',
    `Name:     ${name}`,
    `Email:    ${email}`,
    phone ? `Phone:    ${phone}` : null,
    service ? `Service:  ${service}` : null,
    `Received: ${when}`,
    '',
    'Message:',
    message,
    '',
    `Reply to this email to answer ${firstName} directly.`,
    wa ? `WhatsApp: ${wa}` : null,
    '',
    ...textFooter,
  ].filter(l => l !== null).join('\n');

  return { subject: `New enquiry: ${name}${service ? ` | ${service}` : ''}`, html, text };
}

// Sent to the visitor. Holds only fixed CodeServe text, a plain first name and the service they
// picked from the form's own list, so the form cannot be used to send someone else's message.
function buildThankYouEmail({ name, service, allowedServices = [] }) {
  const first = safeFirstName(name);
  const svc = allowedServices.includes(service) ? service : '';
  const hello = first ? `Hi ${esc(first)},` : 'Hello,';

  const steps = [
    ['1', 'We review your enquiry', 'Our team reads your message and looks at what you need.'],
    ['2', 'We get in touch', 'We reply by email, or call / WhatsApp you if you shared a phone number.'],
    ['3', 'Free consultation', 'We talk through your goals and share a clear plan, timeline and quote.'],
  ].map(([n, title, body]) => `
                <tr>
                  <td style="width:44px;padding:10px 0;vertical-align:top;">
                    <div style="width:30px;height:30px;line-height:30px;border-radius:999px;background:${BRAND.dark};color:${BRAND.lime};text-align:center;font-family:${FONT};font-size:13px;font-weight:800;">${n}</div>
                  </td>
                  <td style="padding:10px 0;vertical-align:top;font-family:${FONT};">
                    <div style="font-size:15px;font-weight:700;color:${BRAND.dark};">${title}</div>
                    <div style="font-size:14px;line-height:1.55;color:${BRAND.muted};">${body}</div>
                  </td>
                </tr>`).join('');

  const html = layout({
    title: 'Thank you for contacting CodeServe',
    preheader: 'We have received your enquiry and will get back to you soon.',
    label: 'Enquiry received',
    heading: 'Thank you for contacting CodeServe',
    intro: 'We have received your enquiry.',
    sections: [
      { pad: '22px 32px 4px', html: `
              ${para(hello)}
              ${para(`Thanks for reaching out${svc ? ` about ${tag(svc)}` : ''}. Your message is with our team, and we will get back to you soon.`)}` },
      { pad: '8px 32px 8px', html: `
              <p style="margin:0 0 4px;font-family:${FONT};font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${BRAND.muted};">What happens next</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}
              </table>` },
      { pad: '18px 32px 8px', html: `
              <div style="background:#F7F8FA;border-left:4px solid ${BRAND.lime};border-radius:6px;padding:16px 18px;font-family:${FONT};font-size:14px;line-height:1.6;color:${BRAND.text};">Need a quicker answer? Message us on WhatsApp at <strong>${BRAND.phone}</strong>, or simply reply to this email.</div>` },
      { pad: '22px 32px 22px', html: `${buttons([button(BRAND.whatsapp, 'Chat on WhatsApp', true), button(`https://${BRAND.site}/portfolio.html`, 'See our work', false)])}
              ${para(`Warm regards,<br><strong>CodeServe Team</strong>`)}` },
    ],
  });

  const text = [
    'CODESERVE | ENQUIRY RECEIVED',
    '',
    first ? `Hi ${first},` : 'Hello,',
    '',
    `Thanks for reaching out${svc ? ` about ${svc}` : ''}. Your message is with our team, and we will get back to you soon.`,
    '',
    'What happens next:',
    '1. We review your enquiry - our team reads your message and looks at what you need.',
    '2. We get in touch - by email, or call / WhatsApp if you shared a phone number.',
    '3. Free consultation - we talk through your goals and share a clear plan, timeline and quote.',
    '',
    `Need a quicker answer? WhatsApp us at ${BRAND.phone} (${BRAND.whatsapp}) or reply to this email.`,
    `See our work: https://${BRAND.site}/portfolio.html`,
    '',
    'Warm regards,',
    'CodeServe Team',
    '',
    ...textFooter,
  ].join('\n');

  return { subject: 'Thank you for contacting CodeServe', html, text };
}

module.exports = { buildEnquiryEmail, buildThankYouEmail, esc, whatsappLink, safeFirstName, BRAND };
