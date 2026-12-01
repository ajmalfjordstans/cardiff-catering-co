'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

function money(n) {
  return `£${n.toFixed(2)}`;
}

export default function CartClient() {
  const { items, setHeads, removeItem, itemCount, subtotal, hydrated } = useCart();

  if (hydrated && items.length === 0) {
    return (
      <section>
        <div className="wrap cart-empty">
          <span className="kicker">Your order</span>
          <h2>Nothing added yet</h2>
          <p>Browse the finger buffet boards and add the ones you&apos;d like a quote for.</p>
          <Link className="btn" href="/finger-buffet-menus">View finger buffet menus</Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-row" key={item.boardId}>
              <div className="cart-row-info">
                <p className="cart-row-name">{item.name}</p>
                <p className="cart-row-price">{money(item.pricePerHead)} per head</p>
              </div>
              <div className="stepper" role="group" aria-label={`Heads for ${item.name}`}>
                <button type="button" onClick={() => setHeads(item.boardId, item.heads - 1)} aria-label="Decrease heads">&minus;</button>
                <span>{item.heads}</span>
                <button type="button" onClick={() => setHeads(item.boardId, item.heads + 1)} aria-label="Increase heads">+</button>
              </div>
              <p className="cart-row-total">{money(item.pricePerHead * item.heads)}</p>
              <button type="button" className="cart-remove" onClick={() => removeItem(item.boardId)} aria-label={`Remove ${item.name}`}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div>
            <span>Heads, total</span>
            <span>{itemCount}</span>
          </div>
          <div className="cart-summary-total">
            <span>Estimated total</span>
            <span>{money(subtotal)}</span>
          </div>
        </div>

        <div className="checkout-block">
          <button type="button" className="btn" disabled>
            Checkout
          </button>
          <p className="checkout-notice">
            Online ordering isn&apos;t available yet — this is an estimate only. <Link className="link-arrow" href="/contact">Contact us</Link> with these details and we&apos;ll turn it into a proper quote.
          </p>
        </div>
      </div>
    </section>
  );
}
