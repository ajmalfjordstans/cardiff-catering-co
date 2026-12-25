import { BOARDS, SANDWICH_CHOICES, SANDWICH_PICKS, WRAP_UPGRADE, WRAP_UPGRADE_EXTRA, hasWrapUpgrade, linePricePerHead, money } from '@/lib/boards';
import { mailConfig, EMAIL_RE, esc, clean, layout } from '@/lib/mail';
import { UK_PHONE_HINT, UK_PHONE_RE, trimUkPhone } from '@/lib/phone';

export const runtime = 'nodejs';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function prettyDate(iso) {
  const d = new Date(`${iso}T12:00:00Z`);
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export async function POST(request) {
  const mail = mailConfig();
  if (!mail) {
    console.error('Order email env vars missing (SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO)');
    return Response.json({ ok: false, error: 'Ordering is not configured.' }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  if (clean(body.website, 200)) return Response.json({ ok: true }); // honeypot

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = trimUkPhone(clean(body.phone, 30));
  const date = clean(body.date, 10);
  const venue = clean(body.venue, 300);
  const notes = clean(body.notes, 3000);

  // Re-price every line from the server's own price list.
  const lines = (Array.isArray(body.items) ? body.items : [])
    .map((i) => {
      const board = BOARDS[i?.boardId];
      const heads = Math.floor(Number(i?.heads));
      if (!board || !Number.isFinite(heads) || heads < 1 || heads > 2000) return null;
      // Sandwich choices must be from the list (incl. the paid wrap upgrade); anything else is dropped.
      const sandwiches = (Array.isArray(i.sandwiches) ? i.sandwiches : [])
        .slice(0, SANDWICH_PICKS)
        .filter((s) => SANDWICH_CHOICES.includes(s));
      const wrap = hasWrapUpgrade(sandwiches);
      const pricePerHead = linePricePerHead(board, sandwiches);
      return { name: board.name, pricePerHead, heads, total: pricePerHead * heads, sandwiches, wrap };
    })
    .filter(Boolean);

  const today = new Date().toISOString().slice(0, 10);
  if (!name || !EMAIL_RE.test(email) || !phone || !DATE_RE.test(date) || !venue) {
    return Response.json({ ok: false, error: 'Please fill in every required field.' }, { status: 400 });
  }
  if (!UK_PHONE_RE.test(phone)) {
    return Response.json({ ok: false, error: UK_PHONE_HINT }, { status: 400 });
  }
  if (date < today) {
    return Response.json({ ok: false, error: 'Please choose an event date in the future.' }, { status: 400 });
  }
  if (lines.length === 0) {
    return Response.json({ ok: false, error: 'Your order is empty.' }, { status: 400 });
  }

  const heads = lines.reduce((s, l) => s + l.heads, 0);
  const total = lines.reduce((s, l) => s + l.total, 0);
  const when = prettyDate(date);
  const firstName = name.split(/\s+/)[0];

  const sandwichHtml = (l) => {
    const sandwiches = l.sandwiches.filter((s) => s !== WRAP_UPGRADE);
    const parts = [];
    if (sandwiches.length) parts.push(`Sandwiches: ${esc(sandwiches.join(', '))}`);
    if (l.wrap) parts.push(`Upgrade: ${esc(WRAP_UPGRADE)} (+${money(WRAP_UPGRADE_EXTRA)}/head)`);
    return parts.length ? `<br><span style="color:#9a927f;font-size:13px">${parts.join(' · ')}</span>` : '';
  };
  const sandwichText = (l) => {
    const sandwiches = l.sandwiches.filter((s) => s !== WRAP_UPGRADE);
    const parts = [];
    if (sandwiches.length) parts.push(`Sandwiches: ${sandwiches.join(', ')}`);
    if (l.wrap) parts.push(`Upgrade: ${WRAP_UPGRADE} (+${money(WRAP_UPGRADE_EXTRA)}/head)`);
    return parts.length ? `\n  ${parts.join('\n  ')}` : '';
  };

  const rowsHtml = lines
    .map(
      (l) => `<tr>
      <td style="padding:8px 0;border-bottom:1px solid #2a251e">${esc(l.name)}<br><span style="color:#9a927f;font-size:13px">${l.heads} × ${money(l.pricePerHead)} per head</span>${sandwichHtml(l)}</td>
      <td style="padding:8px 0;border-bottom:1px solid #2a251e;text-align:right;white-space:nowrap">${money(l.total)}</td>
    </tr>`
    )
    .join('');
  const tableHtml = `<table style="width:100%;font-family:Arial,sans-serif;font-size:15px;color:#d9d1bf;border-collapse:collapse">
    ${rowsHtml}
    <tr><td style="padding:10px 0 0;color:#9a927f">Heads, total</td><td style="padding:10px 0 0;text-align:right">${heads}</td></tr>
    <tr><td style="padding:4px 0 0;color:#F1EBDD"><strong>Estimated total</strong></td><td style="padding:4px 0 0;text-align:right;color:#C6A46A"><strong>${money(total)}</strong></td></tr>
  </table>`;
  const linesText = lines.map((l) => `- ${l.name}: ${l.heads} × ${money(l.pricePerHead)} = ${money(l.total)}${sandwichText(l)}`).join('\n');

  const { transporter, from, to } = mail;
  try {
    // 1. The order to the business inbox; Reply goes to the customer.
    await transporter.sendMail({
      from,
      to,
      replyTo: { name, address: email },
      subject: `New order: ${heads} guests for ${when} — ${name}`,
      text:
        `New finger buffet order from the website\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n` +
        `Event date: ${when}\nVenue / delivery address: ${venue}\n\n${linesText}\n\nHeads, total: ${heads}\n` +
        `Estimated total: ${money(total)}\n\nNotes:\n${notes || '(none)'}\n`,
      html: layout(`
  <h2 style="margin:0 0 16px;font-weight:normal;font-size:24px;color:#F1EBDD">New order for ${esc(when)}</h2>
  <table style="font-family:Arial,sans-serif;font-size:15px;color:#d9d1bf;border-collapse:collapse;margin-bottom:18px">
    <tr><td style="padding:3px 16px 3px 0;color:#9a927f">Name</td><td>${esc(name)}</td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#9a927f">Email</td><td><a style="color:#C6A46A" href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#9a927f">Phone</td><td><a style="color:#C6A46A" href="tel:${esc(phone.replace(/\s/g, ''))}">${esc(phone)}</a></td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#9a927f">Event date</td><td>${esc(when)}</td></tr>
    <tr><td style="padding:3px 16px 3px 0;color:#9a927f;vertical-align:top">Venue</td><td>${esc(venue).replace(/\n/g, '<br>')}</td></tr>
  </table>
  ${tableHtml}
  <p style="margin:18px 0 6px;font-family:Arial,sans-serif;font-size:13px;color:#9a927f">Notes</p>
  <p style="margin:0;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">${notes ? esc(notes).replace(/\n/g, '<br>') : '(none)'}</p>`),
    });

    // 2. Confirmation to the customer.
    await transporter.sendMail({
      from,
      to: { name, address: email },
      replyTo: to,
      subject: 'We’ve received your order — Cardiff Catering Company',
      text:
        `Hi ${firstName},\n\nThank you for your order for ${when}. We've received it and will get back to you ` +
        `as soon as possible to confirm availability and the final price. Nothing has been charged.\n\n` +
        `${linesText}\n\nHeads, total: ${heads}\nEstimated total: ${money(total)}\n\n` +
        `If anything is urgent, call us on 07340 345288.\n\nCardiff Catering Company\n`,
      html: layout(`
  <h2 style="margin:0 0 16px;font-weight:normal;font-size:24px;color:#F1EBDD">Thank you, ${esc(firstName)}</h2>
  <p style="margin:0 0 18px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">
    We’ve received your order for <strong style="color:#F1EBDD">${esc(when)}</strong> and will get back to you as soon as possible to confirm availability and the final price. Nothing has been charged.
  </p>
  ${tableHtml}
  <p style="margin:18px 0 0;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#d9d1bf">
    If anything is urgent, call us on <a style="color:#C6A46A" href="tel:+447340345288">07340 345288</a>.
  </p>`),
    });
  } catch (err) {
    console.error('Order email failed:', err);
    return Response.json(
      { ok: false, error: 'Sorry, we couldn’t send your order. Please call 07340 345288 or use the contact form.' },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
