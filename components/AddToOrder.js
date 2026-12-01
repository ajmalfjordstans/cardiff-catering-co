'use client';

import { useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function AddToOrder({ boardId, name, pricePerHead }) {
  const { addItem } = useCart();
  const [heads, setHeads] = useState(10);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  function changeHeads(delta) {
    setHeads((h) => Math.max(1, h + delta));
  }

  function handleAdd() {
    addItem({ boardId, name, pricePerHead, heads });
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <div className="add-to-order">
      <div className="stepper" role="group" aria-label={`Number of heads for ${name}`}>
        <button type="button" onClick={() => changeHeads(-1)} aria-label="Decrease heads">
          &minus;
        </button>
        <span>{heads}</span>
        <button type="button" onClick={() => changeHeads(1)} aria-label="Increase heads">
          +
        </button>
      </div>
      <button type="button" className={`btn${justAdded ? ' added' : ''}`} onClick={handleAdd}>
        {justAdded ? 'Added' : 'Add to order'}
      </button>
    </div>
  );
}
