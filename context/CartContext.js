'use client';

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, useCallback } from 'react';

const STORAGE_KEY = 'cardiff_catering_cart';

function itemTotal(item) {
  return item.pricePerHead * item.heads;
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.items;

    case 'ADD': {
      const existing = state.find((i) => i.boardId === action.item.boardId);
      if (existing) {
        return state.map((i) =>
          i.boardId === action.item.boardId ? { ...i, heads: i.heads + action.item.heads } : i
        );
      }
      return [...state, action.item];
    }

    case 'SET_HEADS':
      return state
        .map((i) => (i.boardId === action.boardId ? { ...i, heads: action.heads } : i))
        .filter((i) => i.heads > 0);

    case 'REMOVE':
      return state.filter((i) => i.boardId !== action.boardId);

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
  const setHeads = useCallback((boardId, heads) => dispatch({ type: 'SET_HEADS', boardId, heads }), []);
  const removeItem = useCallback((boardId) => dispatch({ type: 'REMOVE', boardId }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const { itemCount, subtotal } = useMemo(() => {
    return {
      itemCount: items.reduce((s, i) => s + i.heads, 0),
      subtotal: items.reduce((s, i) => s + itemTotal(i), 0),
    };
  }, [items]);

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
