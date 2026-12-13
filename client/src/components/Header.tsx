'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useCmsStore } from '@/store/useCmsStore';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand, navLinks } = useCmsStore((s) => s.content);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith('/nastea-studio-9x4k')) {
    return null;
  }

  const links = [
    { href: '/', label: navLinks?.home || 'Home' },
    { href: '/about', label: navLinks?.about || 'Our Story' },
    { href: '/products', label: navLinks?.products || 'Shop Teas' },
    { href: '/review', label: navLinks?.reviews || 'Reviews' },
    { href: '/contact', label: navLinks?.contact || 'Contact' },
  ];

  return (
    <header className="fixed top-4 mob-land:top-3 left-0 right-0 z-50 w-full max-w-360 mx-auto px-5 sm-lap:max-w-full mob-land:px-3">
      <div className="bg-bg-card rounded-2xl border border-[#02543F]/10 shadow-[0_8px_40px_rgba(0,0,0,0.06)]">
        <div className="relative flex items-center justify-between h-14 px-5">
          <Link
            href="/"
            aria-label={`${brand.name} — Home`}
            className="shrink-0 flex items-center"
          >
            <Image
              src={brand.logoUrl || '/images/nastea-logo.png'}
              alt={brand.name}
              width={84}
              height={46}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>

          <div className="desk-only absolute left-1/2 -translate-x-1/2">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-x-8 md-lap:gap-x-6 sm-lap:gap-x-4">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`relative text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-heading after:transition-[width] after:duration-200 hover:after:w-full ${
                          isActive
                            ? 'text-heading after:w-full'
                            : 'text-text-muted hover:text-heading after:w-0'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center ml-auto">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="mob-only items-center justify-center p-2 text-text hover:text-heading transition-colors duration-200 cursor-pointer"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-screen navigation dialog */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 backdrop-blur-sm transition-opacity duration-300 bg-bg-card ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-50 w-full h-screen bg-bg-card flex flex-col p-5 mob-land:p-3 shadow-2xl transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-360 m-auto sm-lap:max-w-full shrink-0">
          <div className="bg-bg-card rounded-2xl">
            <div className="relative flex items-center justify-between h-14 px-5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                aria-label={`${brand.name} — Home`}
                className="shrink-0 flex items-center"
              >
                <Image
                  src={brand.logoUrl || '/images/nastea-logo.png'}
                  alt={brand.name}
                  width={84}
                  height={46}
                  className="h-8 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-2 text-text hover:text-heading transition-colors duration-200 flex items-center justify-center cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-y-auto">
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col items-center gap-y-2">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-center px-8 py-3 text-sm font-semibold uppercase tracking-widest rounded-2xl transition-colors duration-150 ${
                        isActive
                          ? 'text-heading bg-bg'
                          : 'text-text-muted hover:text-heading hover:bg-bg'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white-light px-3 py-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/70">
            {brand.tagline}
          </p>
        </div>
      </div>
    </header>
  );
}
