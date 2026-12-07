import nodemailer from 'nodemailer';

// Shared Gmail SMTP sending for the enquiry form and checkout. Settings come from env vars:
// SMTP_USER, SMTP_PASS (Gmail app password), MAIL_FROM (sender), MAIL_TO (business inbox).
export function mailConfig() {
  const { SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !MAIL_FROM || !MAIL_TO) return null;
  return {
    from: MAIL_FROM,
    to: MAIL_TO,
    transporter: nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    }),
  };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function clean(v, max) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function layout(inner) {
  return `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:28px;background:#101010;color:#F1EBDD">
  <p style="margin:0 0 18px;font-family:Arial,sans-serif;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#C6A46A">Cardiff Catering Company</p>
  ${inner}
  <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #3a3226;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">
    07340 345288 · Cardiff, Wales
  </p>
</div>`;
}
