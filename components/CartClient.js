'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import PhoneInput from '@/components/PhoneInput';
import { useCart } from '@/context/CartContext';
import { BOARDS, boardPath, money, linePricePerHead, WRAP_UPGRADE, WRAP_UPGRADE_EXTRA, hasWrapUpgrade } from '@/lib/boards';

function tomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function CartClient() {
  const { items, setHeads, removeItem, clearCart, itemCount, subtotal, hydrated } = useCart();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const sentRef = useRef(null);

  // The thank-you message is much shorter than the form it replaces, which would
  // otherwise leave the page down at the footer.
  useEffect(() => {
    if (status === 'sent') sentRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, [status]);

  async function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          date: data.get('date'),
          venue: data.get('venue'),
          notes: data.get('notes'),
          website: data.get('website'),
          items: items.map((i) => ({ boardId: i.boardId, heads: i.heads, sandwiches: i.sandwiches })),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      clearCart();
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <section ref={sentRef} style={{ scrollMarginTop: 90 }}>
        <div className="wrap cart-empty" role="status">
          <span className="kicker">Order sent</span>
          <h2>Thank you — we&apos;ve got your order</h2>
          <p>We&apos;ve emailed you a copy and will be in touch shortly to confirm availability and the final price. Nothing has been charged.</p>
          <Link className="btn" href="/">Back to home</Link>
        </div>
      </section>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <section>
        <div className="wrap cart-empty">
          <span className="kicker">Your order</span>
          <h2>Nothing added yet</h2>
          <p>Browse the finger buffet boards and add the ones you&apos;d like to order.</p>
          <Link className="btn" href="/#menu">View finger buffet menus</Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <div className="cart-list">
          {items.map((item) => {
            const board = BOARDS[item.boardId];
            if (!board) return null;
            const perHead = linePricePerHead(board, item.sandwiches);
            const wrap = hasWrapUpgrade(item.sandwiches);
            const sandwichList = item.sandwiches?.filter((s) => s !== WRAP_UPGRADE) || [];
            return (
            <div className="cart-row" key={item.key}>
              <div className="cart-row-info">
                <p className="cart-row-name"><Link href={boardPath(board)}>{board.name}</Link></p>
                <p className="cart-row-price">{money(perHead)} per head</p>
                {sandwichList.length > 0 && (
                  <p className="cart-row-extra">Sandwiches: {sandwichList.join(', ')}</p>
                )}
                {wrap && (
                  <p className="cart-row-extra">Upgrade: {WRAP_UPGRADE} (+{money(WRAP_UPGRADE_EXTRA)}/head)</p>
                )}
              </div>
              <div className="stepper" role="group" aria-label={`Heads for ${item.name}`}>
                <button type="button" onClick={() => setHeads(item.key, item.heads - 1)} aria-label="Decrease heads">&minus;</button>
                <span>{item.heads}</span>
                <button type="button" onClick={() => setHeads(item.key, item.heads + 1)} aria-label="Increase heads">+</button>
              </div>
              <p className="cart-row-total">{money(perHead * item.heads)}</p>
              <button type="button" className="cart-remove" onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`}>
                Remove
              </button>
            </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <div>
            <span>Guests, total</span>
            <span>{itemCount}</span>
          </div>
          <div className="cart-summary-total">
            <span>Estimated total</span>
            <span>{money(subtotal)}</span>
          </div>
        </div>

        <form className="enquiry checkout-form" onSubmit={onSubmit}>
          <h2 className="checkout-title">Your details</h2>
          <div className="checkout-pair">
            <div>
              <label htmlFor="co-name">Name *</label>
              <input id="co-name" name="name" type="text" autoComplete="name" maxLength={120} required />
            </div>
            <div>
              <label htmlFor="co-phone">Phone *</label>
              <PhoneInput id="co-phone" />
            </div>
          </div>
          <div className="checkout-pair">
            <div>
              <label htmlFor="co-email">Email address *</label>
              <input id="co-email" name="email" type="email" autoComplete="email" maxLength={200} required />
            </div>
            <div>
              <label htmlFor="co-date">Event date *</label>
              <input id="co-date" name="date" type="date" min={tomorrow()} required />
            </div>
          </div>
          <div>
            <label htmlFor="co-venue">Venue / delivery address *</label>
            <textarea id="co-venue" name="venue" rows={2} maxLength={300} autoComplete="street-address" required />
          </div>
          <div>
            <label htmlFor="co-notes">Notes (dietary needs, timings…)</label>
            <textarea id="co-notes" name="notes" rows={4} maxLength={3000} />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="co-website">Website</label>
            <input id="co-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {status === 'error' && (
            <p className="enquiry-error" role="alert">{error}</p>
          )}
          <button className="btn" type="submit" disabled={status === 'sending' || !hydrated}>
            {status === 'sending' ? 'Sending…' : `Send order · ${money(subtotal)}`}
          </button>
          <p className="checkout-notice">
            No payment is taken online. We&apos;ll confirm availability and the final price by email or phone before your event.
          </p>
        </form>
      </div>
    </section>
  );
}
