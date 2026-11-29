// Contact form server: receives an enquiry from contact.html and emails it to the CodeServe inbox
// through Zoho Mail SMTP. No third-party form service and no Gmail.
//
// Netlify environment variables (Site configuration → Environment variables), never in code:
//   ZOHO_SMTP_USER  contact@codeservecommunity.in
//   ZOHO_SMTP_PASS  the Zoho password, or a Zoho app-specific password when two-step login is on
// Optional:
//   ENQUIRY_TO      where enquiries go (default: ZOHO_SMTP_USER)
//   ZOHO_SMTP_HOST  default smtp.zoho.in (India data centre)

const nodemailer = require('nodemailer');
const { buildEnquiryEmail, buildThankYouEmail } = require('../lib/enquiry-email');

// The "What do you need?" options in contact.html. Only these are repeated back in the thank-you email.
const SERVICES = [
  'Website development', 'E-commerce website', 'Custom software / web app', 'Mobile app', 'AI chatbot',
  'AI automation', 'WhatsApp automation', 'SEO / digital marketing', 'Billing software', 'Website maintenance / fixes',
];

const ALLOWED_ORIGINS = ['https://codeservecommunity.in', 'https://www.codeservecommunity.in'];
const EMAIL_RX = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const LIMITS = { name: 100, email: 150, phone: 30, service: 80, message: 5000 };

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

// One line, no control characters: stops header injection through the name or subject.
const oneLine = (s, max) => String(s || '').replace(/[\r\n\t\0]+/g, ' ').trim().slice(0, max);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return reply(405, { ok: false, error: 'Method not allowed' });

  const origin = event.headers.origin || event.headers.Origin || '';
  const isPreview = /^https:\/\/[a-z0-9-]+--codeservecommunity\.netlify\.app$/.test(origin);
  if (origin && !ALLOWED_ORIGINS.includes(origin) && !isPreview) return reply(403, { ok: false, error: 'Forbidden' });

  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch {
    return reply(400, { ok: false, error: 'Invalid request' });
  }

  // Bots fill the hidden "website" field: answer as if it worked and send nothing.
  if (data.website) return reply(200, { ok: true });

  const name = oneLine(data.name, LIMITS.name);
  const email = oneLine(data.email, LIMITS.email);
  const phone = oneLine(data.phone, LIMITS.phone);
  const service = oneLine(data.service, LIMITS.service);
  const message = String(data.message || '').replace(/\0/g, '').trim().slice(0, LIMITS.message);

  if (!name || !email || !message) return reply(400, { ok: false, error: 'Please fill in your name, email and message.' });
  if (!EMAIL_RX.test(email)) return reply(400, { ok: false, error: 'Please enter a valid email address.' });

  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  if (!user || !pass) {
    console.error('Enquiry form: ZOHO_SMTP_USER / ZOHO_SMTP_PASS are not set in Netlify.');
    return reply(500, { ok: false, error: 'Mail is not configured' });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in',
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const mail = buildEnquiryEmail({ name, email, phone, service, message });

  try {
    await transporter.sendMail({
      from: `"CodeServe Website" <${user}>`,
      to: process.env.ENQUIRY_TO || user,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
  } catch (err) {
    console.error('Enquiry form: sending failed:', err && err.message);
    return reply(502, { ok: false, error: 'Could not send' });
  }

  // Thank-you to the visitor. The enquiry is already safe in the inbox, so a failure here is only logged.
  try {
    const thanks = buildThankYouEmail({ name, service, allowedServices: SERVICES });
    await transporter.sendMail({
      from: `"CodeServe" <${user}>`,
      to: email,
      replyTo: user,
      subject: thanks.subject,
      text: thanks.text,
      html: thanks.html,
      headers: { 'Auto-Submitted': 'auto-replied' },
    });
  } catch (err) {
    console.error('Enquiry form: thank-you email failed:', err && err.message);
  }
  return reply(200, { ok: true });
};
