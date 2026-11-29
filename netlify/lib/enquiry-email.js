// Branded layout for the "new website enquiry" email sent to the CodeServe inbox.
// Email-safe HTML: tables, inline styles, no images, no emojis. A plain-text version goes with it.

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
  phone: '+91 81868 41086',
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

function buildEnquiryEmail({ name, email, phone, service, message, date = new Date() }) {
  const firstName = String(name).trim().split(/\s+/)[0] || name;
  const when = receivedAt(date);
  const wa = whatsappLink(phone);
  const replyHref = `mailto:${email}?subject=${encodeURIComponent('Re: Your enquiry to CodeServe')}`;

  const rows = [
    detailRow('Name', esc(name)),
    detailRow('Email', `<a href="mailto:${esc(email)}" style="color:${BRAND.blue};text-decoration:none;">${esc(email)}</a>`),
    phone ? detailRow('Phone', `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" style="color:${BRAND.blue};text-decoration:none;">${esc(phone)}</a>`) : '',
    service ? detailRow('Service', `<span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#EEF4FF;color:${BRAND.blue};font-size:13px;font-weight:700;">${esc(service)}</span>`) : '',
    detailRow('Received', esc(when)),
  ].join('');

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>New enquiry from ${esc(name)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.page};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(name)}${service ? ' about ' + esc(service) : ''}: ${esc(message.slice(0, 120))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND.page};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid ${BRAND.line};">

          <tr>
            <td style="background:${BRAND.dark};padding:26px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${FONT};font-size:24px;font-weight:800;letter-spacing:-.5px;color:#F5F6FA;">Code<span style="color:${BRAND.blue};">Serve</span></td>
                  <td align="right" style="font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${BRAND.lime};">New website enquiry</td>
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
              <h1 style="margin:0 0 6px;font-family:${FONT};font-size:22px;line-height:1.3;font-weight:800;color:${BRAND.dark};">New enquiry from ${esc(name)}</h1>
              <p style="margin:0;font-family:${FONT};font-size:14px;color:${BRAND.muted};">Sent through the contact form on ${BRAND.site}</p>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 32px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 32px 8px;">
              <p style="margin:0 0 10px;font-family:${FONT};font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:${BRAND.muted};">Message</p>
              <div style="background:#F7F8FA;border-left:4px solid ${BRAND.blue};border-radius:6px;padding:16px 18px;font-family:${FONT};font-size:15px;line-height:1.6;color:${BRAND.text};">${esc(message).replace(/\r?\n/g, '<br>')}</div>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px 22px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>${button(replyHref, `Reply to ${esc(firstName)}`, true)}${wa ? button(wa, 'Open WhatsApp chat', false) : ''}
                </tr>
              </table>
              <p style="margin:6px 0 0;font-family:${FONT};font-size:13px;color:${BRAND.muted};">You can also just press Reply. It goes straight to ${esc(email)}.</p>
            </td>
          </tr>

          <tr>
            <td style="background:${BRAND.dark};padding:22px 32px;">
              <p style="margin:0 0 4px;font-family:${FONT};font-size:14px;font-weight:800;color:#F5F6FA;">Code<span style="color:${BRAND.blue};">Serve</span> <span style="font-weight:600;font-size:12px;color:${BRAND.lime};">&nbsp;Websites &middot; Apps &middot; AI Agents</span></p>
              <p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.6;color:#9AA1B2;">${BRAND.address}<br><a href="https://${BRAND.site}" style="color:#9AA1B2;text-decoration:underline;">${BRAND.site}</a> &middot; ${BRAND.phone}</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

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
    '--',
    'CodeServe | Websites, Apps, AI Agents',
    `${BRAND.address}`,
    `${BRAND.site} | ${BRAND.phone}`,
  ].filter(l => l !== null).join('\n');

  const subject = `New enquiry: ${name}${service ? ` | ${service}` : ''}`;
  return { subject, html, text };
}

module.exports = { buildEnquiryEmail, esc, whatsappLink };
