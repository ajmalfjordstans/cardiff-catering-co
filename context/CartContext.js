'use client';

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, useCallback } from 'react';
import { BOARDS, linePricePerHead } from '@/lib/boards';

const STORAGE_KEY = 'cardiff_catering_cart';

// One cart line per menu + sandwich choice, so the same menu with different sandwiches
// stays as separate lines.
export const lineKey = (boardId, sandwiches = []) => [boardId, ...sandwiches].join('|');
const withKey = (i) => ({ ...i, sandwiches: i.sandwiches || [], key: i.key || lineKey(i.boardId, i.sandwiches) });

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return Array.isArray(action.items) ? action.items.map(withKey) : [];

    case 'ADD': {
      const item = withKey(action.item);
      const existing = state.find((i) => i.key === item.key);
      if (existing) {
        return state.map((i) => (i.key === item.key ? { ...i, heads: i.heads + item.heads } : i));
      }
      return [...state, item];
    }

    case 'SET_HEADS':
      return state
        .map((i) => (i.key === action.key ? { ...i, heads: action.heads } : i))
        .filter((i) => i.heads > 0);

    case 'REMOVE':
      return state.filter((i) => i.key !== action.key);

    case 'CLEAR':
      return [];

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: 'LOAD', items: JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  const saveTimer = useRef(null);
  useEffect(() => {
    if (!hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* storage unavailable — cart just won't persist across reloads */
      }
    }, 150);
    return () => clearTimeout(saveTimer.current);
  }, [items, hydrated]);

  const addItem = useCallback((item) => dispatch({ type: 'ADD', item }), []);
  const setHeads = useCallback((key, heads) => dispatch({ type: 'SET_HEADS', key, heads }), []);
  const removeItem = useCallback((key) => dispatch({ type: 'REMOVE', key }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const itemCount = useMemo(() => items.reduce((s, i) => s + i.heads, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((s, i) => s + (linePricePerHead(BOARDS[i.boardId], i.sandwiches) || 0) * i.heads, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, addItem, setHeads, removeItem, clearCart, itemCount, subtotal, hydrated }),
    [items, addItem, setHeads, removeItem, clearCart, itemCount, subtotal, hydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}

/** Briefly true right after itemCount increases — for the cart badge "bump". */
export function useCartBump() {
  const { itemCount } = useCart();
  const prevCount = useRef(itemCount);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const increased = itemCount > prevCount.current;
    prevCount.current = itemCount;
    if (increased) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 320);
      return () => clearTimeout(t);
    }
  }, [itemCount]);

  return bump;
}
