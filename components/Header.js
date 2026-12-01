'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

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
