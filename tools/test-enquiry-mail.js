// One-time local test: sends a sample enquiry through the real form server code using Zoho SMTP.
// Run from the codeserevecommunity folder:   node tools/test-enquiry-mail.js
// The password is typed hidden and used only for this one test. It is not saved anywhere.

const readline = require('readline');
const { handler } = require('../netlify/functions/enquiry.js');

function askHidden(question) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => { if (!rl.muted) rl.output.write(s); };
    rl.question(question, answer => { rl.close(); process.stdout.write('\n'); resolve(answer); });
    rl.muted = true;
  });
}

(async () => {
  process.env.ZOHO_SMTP_USER = 'contact@codeservecommunity.in';
  process.env.ZOHO_SMTP_PASS = await askHidden('Zoho password (or app password) for contact@codeservecommunity.in: ');
  console.log('Sending a test enquiry through Zoho...');
  const res = await handler({
    httpMethod: 'POST',
    headers: { origin: 'https://codeservecommunity.in' },
    body: JSON.stringify({ name: 'Test Enquiry', email: 'contact@codeservecommunity.in', service: 'Website', message: 'This is a one-time test of the new contact form server.' }),
  });
  const body = JSON.parse(res.body);
  if (body.ok) {
    console.log('\nSUCCESS: Zoho accepted the email. Check the contact@codeservecommunity.in inbox for "New enquiry: Test Enquiry".');
  } else {
    console.log(`\nFAILED (${res.statusCode}): ${body.error}. See the error line above.`);
    console.log('"Authentication Failed" = wrong password, or two-step login is on (use a Zoho App Password),');
    console.log('or your Zoho plan does not allow SMTP (free plan) - then Mail Lite is needed.');
  }
})();
