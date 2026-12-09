// Pengu chatbot server: receives a lead (or a question Pengu could not answer) from assets/js/pengu.js,
// saves it to the "CodeServe Leads" Google Sheet through a Google Apps Script web app, and emails new
// leads to the CodeServe inbox through Zoho Mail SMTP.
//
// Netlify environment variables (Site configuration → Environment variables), never in code:
//   LEADS_SHEET_URL     the Apps Script web app URL (ends in /exec), see google-apps-script-leads.gs
//   LEADS_SHEET_SECRET  the same secret text you put in SECRET inside google-apps-script-leads.gs
//   ZOHO_SMTP_USER / ZOHO_SMTP_PASS / ENQUIRY_TO / ZOHO_SMTP_HOST  shared with enquiry.js

const nodemailer = require('nodemailer');

const ALLOWED_ORIGINS = ['https://codeservecommunity.in', 'https://www.codeservecommunity.in'];
const EMAIL_RX = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const LIMITS = { name: 100, phone: 20, email: 150, requirement: 600, budget: 60, timeline: 60, page: 200, question: 500 };

// Best-effort rate limit per warm function instance: enough to stop a script hammering the form.
const hits = new Map();
const MAX_PER_10_MIN = { lead: 5, unanswered: 20 };
function limited(ip, type) {
  const now = Date.now();
  const key = type + ':' + ip;
  const list = (hits.get(key) || []).filter(t => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_10_MIN[type];
}

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

const oneLine = (s, max) => String(s || '').replace(/[\r\n\t\0]+/g, ' ').trim().slice(0, max);
const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let lastSheetError = '';
async function saveToSheet(payload) {
  lastSheetError = '';
  const url = process.env.LEADS_SHEET_URL;
  if (!url) {
    console.error('Pengu: LEADS_SHEET_URL is not set in Netlify.');
    lastSheetError = 'LEADS_SHEET_URL not set';
    return false;
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, secret: process.env.LEADS_SHEET_SECRET || '' }),
      redirect: 'follow',
    });
    const text = await res.text();
    if (!res.ok || !/"ok"\s*:\s*true/.test(text)) {
      console.error('Pengu: sheet did not accept the row:', res.status, text.slice(0, 200));
      lastSheetError = res.status + ' ' + text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 120);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Pengu: sheet request failed:', err && err.message);
    lastSheetError = 'request failed: ' + (err && err.message);
    return false;
  }
}

async function emailLead(lead) {
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  if (!user || !pass) {
    console.error('Pengu: ZOHO_SMTP_USER / ZOHO_SMTP_PASS are not set in Netlify.');
    return false;
  }
  const rows = [
    ['Name', lead.name], ['WhatsApp', lead.phone], ['Email', lead.email || '-'],
    ['Needs', lead.requirement], ['Budget', lead.budget || '-'], ['Timeline', lead.timeline || '-'],
    ['Page', lead.page || '-'],
  ];
  const waNumber = lead.phone.replace(/\D/g, '');
  const text = 'New lead from Pengu (website chatbot)\n\n' + rows.map(r => r[0] + ': ' + r[1]).join('\n') +
    '\n\nReply on WhatsApp: https://wa.me/' + waNumber;
  const html =
    '<div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #E6E8EF;border-radius:12px;overflow:hidden">' +
    '<div style="background:#07080C;color:#fff;padding:18px 22px;font-size:18px;font-weight:700">New lead from Pengu <span style="color:#C8FF3E">●</span></div>' +
    '<table style="width:100%;border-collapse:collapse;font-size:14px;color:#1A1D27">' +
    rows.map(r => '<tr><td style="padding:10px 22px;border-bottom:1px solid #E6E8EF;color:#6B7280;width:110px">' + esc(r[0]) +
      '</td><td style="padding:10px 22px;border-bottom:1px solid #E6E8EF">' + esc(r[1]) + '</td></tr>').join('') +
    '</table><div style="padding:18px 22px"><a href="https://wa.me/' + esc(waNumber) +
    '" style="background:#387CF9;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Reply on WhatsApp</a></div></div>';

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.in', port: 465, secure: true, auth: { user, pass },
    });
    const mail = {
      from: `"Pengu · CodeServe Website" <${user}>`,
      to: process.env.ENQUIRY_TO || user,
      subject: `New chatbot lead: ${lead.name} (${lead.requirement.slice(0, 50)})`,
      text, html,
    };
    if (lead.email) mail.replyTo = `"${lead.name.replace(/"/g, '')}" <${lead.email}>`;
    await transporter.sendMail(mail);
    return true;
  } catch (err) {
    console.error('Pengu: email failed:', err && err.message);
    return false;
  }
}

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
  if (data.website) return reply(200, { ok: true }); // honeypot

  const type = data.type === 'unanswered' ? 'unanswered' : 'lead';
  const ip = event.headers['x-nf-client-connection-ip'] || event.headers['client-ip'] || 'unknown';
  if (limited(ip, type)) return reply(429, { ok: false, error: 'Too many requests. Please try again in a few minutes.' });

  const page = oneLine(data.page, LIMITS.page);

  if (type === 'unanswered') {
    const question = oneLine(data.question, LIMITS.question);
    if (!question) return reply(400, { ok: false, error: 'Empty question' });
    const sheet = await saveToSheet({ type, question, page });
    return reply(200, { ok: true, sheet, sheetError: sheet ? undefined : lastSheetError });
  }

  const lead = {
    name: oneLine(data.name, LIMITS.name),
    phone: oneLine(data.phone, LIMITS.phone),
    email: oneLine(data.email, LIMITS.email),
    requirement: oneLine(data.requirement, LIMITS.requirement),
    budget: oneLine(data.budget, LIMITS.budget),
    timeline: oneLine(data.timeline, LIMITS.timeline),
    page,
  };
  const digits = lead.phone.replace(/\D/g, '');
  if (!lead.name || !lead.requirement) return reply(400, { ok: false, error: 'Please share your name and what you need.' });
  if (digits.length < 10 || digits.length > 15) return reply(400, { ok: false, error: 'Please enter a valid WhatsApp number.' });
  if (lead.email && !EMAIL_RX.test(lead.email)) return reply(400, { ok: false, error: 'Please enter a valid email address.' });

  // Save and email in parallel; the lead is safe if either one works.
  const [saved, emailed] = await Promise.all([saveToSheet({ type, ...lead }), emailLead(lead)]);
  if (!saved && !emailed) return reply(502, { ok: false, error: 'Could not save' });
  return reply(200, { ok: true, sheet: saved, email: emailed });
};
