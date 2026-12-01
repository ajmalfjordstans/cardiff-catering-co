'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useCart, useCartBump } from '@/context/CartContext';

const links = [
  { href: '/', label: 'Home' },
  { href: '/menus', label: 'Menus' },
  { href: '/finger-buffet-menus', label: 'Finger Buffet' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();
  const bump = useCartBump();

  return (
    <>
      <div className="topstrip">
        <div className="wrap">Croeso — welcome to Cardiff Catering Co.</div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" href="/">
            <Image src="/logo.svg" alt="Cardiff Catering Co." width={160} height={46} priority />
          </Link>
          <nav className={`primary${open ? ' open' : ''}`}>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={pathname === l.href ? 'active' : ''} onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/cart" className={`cart-link${bump ? ' bump' : ''}`} aria-label={`Your order, ${itemCount} ${itemCount === 1 ? 'head' : 'heads'}`}>
              <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" width="22" height="22">
                <path d="M6 11h22l-2 15H8L6 11z" />
                <path d="M11 11V8a6 6 0 0112 0v3" />
              </svg>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>
            <Link className="btn" href="/contact">
              Book now
            </Link>
            <button
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              &#9776;
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
