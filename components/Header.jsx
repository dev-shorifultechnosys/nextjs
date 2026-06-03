'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href) => pathname === href;

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link href="/" aria-label="Quimigrate.AI home">
          <img className="brand-logo" src="/assets/img/logo.png" alt="Quimigrate.AI logo" />
        </Link>

        <nav className={`nav-menu ${open ? 'nav-open' : ''}`} aria-label="Primary navigation">
          <Link className={isActive('/') ? 'active' : ''} href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link className={isActive('/about') ? 'active' : ''} href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link className={isActive('/contact') ? 'active' : ''} href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>

        <div className="nav-actions">
          <Link className="btn btn-primary" href="/contact">Request access →</Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span></span><span></span>
          </button>
        </div>
      </div>
      <style jsx>{`.nav-open.nav-menu{display:flex}`}</style>
    </header>
  );
}
