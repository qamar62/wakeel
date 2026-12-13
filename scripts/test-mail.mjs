// Checks the SMTP settings in .env.local and sends one test email to the lead inbox.
// Run on the server:  node --env-file=.env.local scripts/test-mail.mjs
import nodemailer from "nodemailer";

const { SMTP_HOST, SMTP_PORT = "465", SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, LEAD_TO_EMAIL, SMTP_TLS_INSECURE } = process.env;
if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
  console.error("Set SMTP_HOST, SMTP_USER and SMTP_PASS in .env.local first.");
  process.exit(1);
}
const port = Number(SMTP_PORT);
const t = nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
  ...(SMTP_TLS_INSECURE === "true" ? { tls: { rejectUnauthorized: false } } : {}),
});
try {
  await t.verify();
  console.log(`SMTP login OK (${SMTP_HOST}:${port} as ${SMTP_USER})`);
  const to = LEAD_TO_EMAIL || SMTP_USER;
  const info = await t.sendMail({
    from: SMTP_FROM || `Wakeel <${SMTP_USER}>`,
    to,
    subject: "Wakeel website: SMTP test",
    text: "If you can read this, the website form can email leads.",
  });
  console.log(`Test email sent to ${to} (${info.messageId})`);
} catch (e) {
  console.error("SMTP failed:", e.message);
  if (/self[- ]signed|certificate/i.test(e.message)) {
    console.error("The mail server uses a self-signed certificate. Install a real one, or set SMTP_TLS_INSECURE=true in .env.local.");
  }
  process.exit(1);
}
