'use client';

import { useId, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { BOARDS, SANDWICH_CHOICES, SANDWICH_PICKS, WRAP_UPGRADE, WRAP_UPGRADE_EXTRA, hasWrapUpgrade, linePricePerHead, shortMoney } from '@/lib/boards';

// Guests stepper + "Add to order". With `withSandwiches`, also the old site's three
// "Sandwich selection" dropdowns, carried into the cart and the order email.
export default function AddToOrder({ boardId, withSandwiches = false }) {
  const board = BOARDS[boardId];
  const { addItem } = useCart();
  const uid = useId();
  const [heads, setHeads] = useState(10);
  const [sandwiches, setSandwiches] = useState(() => Array(SANDWICH_PICKS).fill(''));
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  function changeHeads(delta) {
    setHeads((h) => Math.max(1, h + delta));
  }

  function pick(index, value) {
    setSandwiches((list) => list.map((s, i) => (i === index ? value : s)));
  }

  // Submitting the form means every dropdown has a choice (they are `required`).
  function handleAdd(e) {
    e.preventDefault();
    addItem({ boardId, name: board.name, heads, sandwiches: withSandwiches ? sandwiches : [] });
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  }

  const wrap = withSandwiches && hasWrapUpgrade(sandwiches);
  const perHead = linePricePerHead(board, withSandwiches ? sandwiches : []);

  return (
    <form className="order-form" onSubmit={handleAdd}>
      {withSandwiches && (
        <>
          <div className="sandwich-picks">
            {sandwiches.map((value, i) => (
              <div key={i}>
                <label htmlFor={`${uid}-s${i}`}>Sandwich selection{i ? ` ${i + 1}` : ''}</label>
                <select id={`${uid}-s${i}`} required value={value} onChange={(e) => pick(i, e.target.value)}>
                  <option value="" disabled>Select item</option>
                  {SANDWICH_CHOICES.map((o) => (
                    <option key={o} value={o}>
                      {o === WRAP_UPGRADE ? `${o} (+${shortMoney(WRAP_UPGRADE_EXTRA)}/head)` : o}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <p className="sandwich-note">
            {wrap
              ? `Includes ${WRAP_UPGRADE.toLowerCase()} upgrade (+${shortMoney(WRAP_UPGRADE_EXTRA)}/head) — ${shortMoney(perHead)} per head.`
              : `Optional: swap a sandwich choice for ${WRAP_UPGRADE.toLowerCase()}s (+${shortMoney(WRAP_UPGRADE_EXTRA)}/head).`}
          </p>
        </>
      )}
      <div className="add-to-order">
        <div className="stepper" role="group" aria-label={`Number of guests for ${board.name}`}>
          <button type="button" onClick={() => changeHeads(-1)} aria-label="Decrease guests">
            &minus;
          </button>
          <span>{heads}</span>
          <button type="button" onClick={() => changeHeads(1)} aria-label="Increase guests">
            +
          </button>
        </div>
        <button type="submit" className={`btn${justAdded ? ' added' : ''}`}>
          {justAdded ? 'Added' : 'Add to order'}
        </button>
      </div>
    </form>
  );
}
