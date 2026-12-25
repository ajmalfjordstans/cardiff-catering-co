import { SERVICES } from '@/lib/services';
import { mailConfig, EMAIL_RE, esc, clean, layout } from '@/lib/mail';
import { UK_PHONE_HINT, UK_PHONE_RE, trimUkPhone } from '@/lib/phone';

export const runtime = 'nodejs';

export async function POST(request) {
  const mail = mailConfig();
  if (!mail) {
    console.error('Enquiry email env vars missing (SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO)');
    return Response.json({ ok: false, error: 'Email is not configured.' }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = trimUkPhone(clean(body.phone, 30));
  const message = clean(body.message, 5000);
  const serviceValue = clean(body.service, 60);
  const wantsCopy = body.copy === true;
  const service = SERVICES.find((s) => s.value === serviceValue)?.label;

  if (!name || !phone || !message || !service || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: 'Please fill in every field with a valid email address.' }, { status: 400 });
  }

  if (!UK_PHONE_RE.test(phone)) {
    return Response.json({ ok: false, error: UK_PHONE_HINT }, { status: 400 });
  }

  const { transporter, from: MAIL_FROM, to: MAIL_TO } = mail;

  const messageHtml = esc(message).replace(/\n/g, '<br>');
  const firstName = name.split(/\s+/)[0];

  try {
    // 1. The enquiry itself, to the business. Reply goes straight to the customer.
    await transporter.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: { name, address: email },
      subject: `New enquiry: ${service} from ${name}`,
      text: `New enquiry from the website\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}\n`,
      html: layout(`
  <h2 style="margin:0 0 16px;font-weight:normal;font-size:24px;color:#F1EBDD">New enquiry: ${esc(service)}</h2>
  <table style="font-family:Arial,sans-serif;font-size:15px;color:#d9d1bf;border-collapse:collapse">
    <tr><td style="padding:4px 16px 4px 0;color:#9a927f">Name</td><td>${esc(name)}</td></tr>
    <tr><td style="padding:4px 16px 4px 0;color:#9a927f">Email</td><td><a style="color:#C6A46A" href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
    <tr><td style="padding:4px 16px 4px 0;color:#9a927f">Phone</td><td><a style="color:#C6A46A" href="tel:${esc(phone)}">${esc(phone)}</a></td></tr>
    <tr><td style="padding:4px 16px 4px 0;color:#9a927f">Service</td><td>${esc(service)}</td></tr>
  </table>
  <p style="margin:18px 0 6px;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">Message</p>
  <p style="margin:0;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">${messageHtml}</p>
  <p style="margin:18px 0 0;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">Reply to this email to answer ${esc(firstName)} directly.</p>`),
    });

    // 2. Confirmation to the customer (with their message if they ticked "Send me a copy").
    const copyHtml = wantsCopy
      ? `<p style="margin:20px 0 6px;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">Your details</p>
  <p style="margin:0 0 4px;font-family:Arial,sans-serif;font-size:15px;color:#d9d1bf">Phone: <a style="color:#C6A46A" href="tel:${esc(phone)}">${esc(phone)}</a></p>
  <p style="margin:18px 0 6px;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">Your message</p>
  <p style="margin:0;padding:14px;background:#201d19;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">${messageHtml}</p>`
      : '';
    await transporter.sendMail({
      from: MAIL_FROM,
      to: { name, address: email },
      replyTo: MAIL_TO,
      subject: 'We’ve received your enquiry — Cardiff Catering Company',
      text:
        `Hi ${firstName},\n\nThank you for getting in touch about ${service.toLowerCase()}. ` +
        `We've received your enquiry and will get back to you as soon as possible.\n\n` +
        (wantsCopy ? `Your details:\nPhone: ${phone}\n\nYour message:\n${message}\n\n` : '') +
        `If anything is urgent, call us on 07340 345288.\n\nCardiff Catering Company\n`,
      html: layout(`
  <h2 style="margin:0 0 16px;font-weight:normal;font-size:24px;color:#F1EBDD">Thank you, ${esc(firstName)}</h2>
  <p style="margin:0 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">
    We’ve received your enquiry about <strong style="color:#F1EBDD">${esc(service.toLowerCase())}</strong> and will get back to you as soon as possible.
  </p>
  <p style="margin:0;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">
    If anything is urgent, call us on <a style="color:#C6A46A" href="tel:+447340345288">07340 345288</a>.
  </p>
  ${copyHtml}`),
    });
  } catch (err) {
    console.error('Enquiry email failed:', err);
    return Response.json(
      { ok: false, error: 'Sorry, we couldn’t send your enquiry. Please call 07340 345288 or email us directly.' },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
