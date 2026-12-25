'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useCart, useCartBump } from '@/context/CartContext';

const links = [
  { href: '/#services', label: 'Services', desktopOnly: true, dropdown: true },
  { href: '/#gallery', label: 'Chef’s Gallery' },
  { href: '/#contact', label: 'Contact' },
];

const services = [
  { slug: 'event-catering', label: 'Event catering' },
  { slug: 'corporate-catering', label: 'Corporate catering' },
  { slug: 'private-chef-hire', label: 'Private chef hire' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { itemCount } = useCart();
  const bump = useCartBump();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (open || y < 120) {
        setHidden(false);
      } else if (y > lastScrollY.current + 4) {
        setHidden(true);
      } else if (y < lastScrollY.current - 4) {
        setHidden(false);
      }
      lastScrollY.current = y;
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}${hidden ? ' hidden' : ''}`}>
        <div className="wrap">
          <Link className="brand" href="/">
            <Image src="/logo-crest.svg" alt="Cardiff Catering Company" width={120} height={120} priority />
            <span className="brand-text" aria-hidden="true">
              <span className="brand-name">Cardiff</span>
              <span className="brand-sub brand-sub-full">Catering Company</span>
              <span className="brand-sub brand-sub-short">Catering Co.</span>
            </span>
          </Link>
          <div className={`nav-backdrop${open ? ' open' : ''}`} onClick={close} />
          <nav className={`primary${open ? ' open' : ''}`}>
            <div className="primary-head">
              <span className="primary-brand">
                <Image src="/logo-crest.svg" alt="" width={36} height={36} aria-hidden="true" />
                <span className="primary-brand-full">Cardiff Catering Company</span>
                <span className="primary-brand-short">Cardiff Catering Co.</span>
              </span>
              <button type="button" className="primary-close" aria-label="Close menu" onClick={close}>
                &times;
              </button>
            </div>
            <div className="primary-cta">
              <Link className="btn on-dark" href="/#menu" onClick={close}>
                Menu
              </Link>
            </div>
            <div className="primary-services">
              <Link href="/#services" className="primary-services-head" onClick={close}>
                Services
                <span className="primary-grid-arrow">&rarr;</span>
              </Link>
              <ul>
                {services.map((sv) => (
                  <li key={sv.slug}>
                    <Link href={`/${sv.slug}`} onClick={close}>
                      {sv.label}
                      <span className="primary-grid-arrow">&rarr;</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="primary-grid">
              {links.map((l) => (
                <li
                  key={l.label}
                  className={[l.desktopOnly && 'desktop-only', l.dropdown && 'has-dropdown'].filter(Boolean).join(' ') || undefined}
                >
                  <Link href={l.href} onClick={close} aria-haspopup={l.dropdown ? 'true' : undefined}>
                    {l.label}
                    {l.dropdown && <span className="nav-caret" aria-hidden="true" />}
                  </Link>
                  {l.dropdown && (
                    <ul className="nav-dropdown">
                      {services.map((sv) => (
                        <li key={sv.slug}>
                          <Link href={`/${sv.slug}`} onClick={close}>{sv.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="primary-foot">
              <Link href="/cart" className="primary-cart-row" onClick={close}>
                <span>
                  <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" width="19" height="19">
                    <path d="M6 11h22l-2 15H8L6 11z" />
                    <path d="M11 11V8a6 6 0 0112 0v3" />
                  </svg>
                  Your order{itemCount > 0 ? ` · ${itemCount}` : ''}
                </span>
                <span className="primary-grid-arrow">&rarr;</span>
              </Link>
              <div className="primary-contact">
                <a href="tel:+447340345288">Call 07340 345288</a>
                <a href="mailto:info@cardiffcateringcompany.co.uk">info@cardiffcateringcompany.co.uk</a>
              </div>
            </div>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/cart" className={`cart-link${bump ? ' bump' : ''}`} aria-label={`Your order, ${itemCount} ${itemCount === 1 ? 'head' : 'heads'}`}>
              <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" width="22" height="22">
                <path d="M6 11h22l-2 15H8L6 11z" />
                <path d="M11 11V8a6 6 0 0112 0v3" />
              </svg>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>
            <Link className="btn" href="/#menu">
              Menu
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
