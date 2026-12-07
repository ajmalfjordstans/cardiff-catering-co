'use client';

import { useId, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { BOARDS, SANDWICH_OPTIONS, SANDWICH_PICKS } from '@/lib/boards';

// Guests stepper + "Add to order". With `withSandwiches`, also the old site's three
// "Sandwich selection" dropdowns, carried into the cart and the order email.
export default function AddToOrder({ boardId, withSandwiches = false }) {
  const board = BOARDS[boardId];
  const { addItem } = useCart();
  const uid = useId();
  const [heads, setHeads] = useState(10);
  const [sandwiches, setSandwiches] = useState(() => Array(SANDWICH_PICKS).fill(SANDWICH_OPTIONS[0]));
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  function changeHeads(delta) {
    setHeads((h) => Math.max(1, h + delta));
  }

  function pick(index, value) {
    setSandwiches((list) => list.map((s, i) => (i === index ? value : s)));
  }

  function handleAdd() {
    addItem({ boardId, name: board.name, heads, sandwiches: withSandwiches ? sandwiches : [] });
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <>
      {withSandwiches && (
        <div className="sandwich-picks">
          {sandwiches.map((value, i) => (
            <div key={i}>
              <label htmlFor={`${uid}-s${i}`}>Sandwich selection{i ? ` ${i + 1}` : ''}</label>
              <select id={`${uid}-s${i}`} value={value} onChange={(e) => pick(i, e.target.value)}>
                {SANDWICH_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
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
        <button type="button" className={`btn${justAdded ? ' added' : ''}`} onClick={handleAdd}>
          {justAdded ? 'Added' : 'Add to order'}
        </button>
      </div>
    </>
  );
}
