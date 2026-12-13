'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useCmsStore } from '@/store/useCmsStore';
import { buildWhatsappUrl } from '@/data/defaultCmsContent';
import WhatsappIcon from './WhatsappIcon';

export default function Footer() {
  const pathname = usePathname();
  const { brand, contact, footer, products, navLinks } = useCmsStore(
    (s) => s.content
  );

  if (pathname?.startsWith('/nastea-studio-9x4k')) {
    return null;
  }

  const exploreLinks = [
    { href: '/', label: navLinks?.home || 'Home' },
    { href: '/about', label: navLinks?.about || 'Our Story' },
    { href: '/products', label: navLinks?.products || 'Shop Teas' },
    { href: '/review', label: navLinks?.reviews || 'Reviews' },
    { href: '/contact', label: navLinks?.contact || 'Contact' },
  ];

  const whatsappHref = buildWhatsappUrl(
    contact.whatsappNumber,
    `${contact.whatsappMessagePrefix} Nastea Tea Powders.`
  );

  return (
    <div className="w-full bg-[#F3F6F4] px-3 pb-3 pt-4">
      <footer
        aria-label="Nastea Footer"
        className="relative w-full max-w-360 mx-auto overflow-hidden rounded-2xl bg-[#02543F] text-[#FDF7EE]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(18, 128, 94, 0.45) 0%, rgba(2, 84, 63, 0) 68%)',
          }}
        />

        <div className="relative z-10 px-6 sm:px-10 pt-12 pb-8 flex flex-col gap-10">
          <div className="grid grid-cols-12 ipad-land:grid-cols-6 mob-land:grid-cols-1 gap-8">
            {/* Brand Column */}
            <div className="col-span-5 ipad-land:col-span-6 mob-land:col-span-1 flex flex-col items-start gap-4">
              <Link
                href="/"
                aria-label={`${brand.name} — Home`}
                className="inline-flex items-center gap-3 rounded-2xl bg-bg-card px-4 py-2.5 shadow-sm"
              >
                <Image
                  src={brand.logoUrl || '/images/nastea-logo.png'}
                  alt={`${brand.name} — ${brand.tagline}`}
                  width={96}
                  height={54}
                  className="h-8 w-auto object-contain"
                />
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#02543F]">
                  {brand.name.toUpperCase()}
                </span>
              </Link>
              <p className="text-xs sm:text-sm text-[#FDF7EE]/85 max-w-sm leading-relaxed">
                {footer.description}
              </p>

              {/* Equal-width Footer Buttons */}
              <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-3 w-full max-w-md">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#FFE033] px-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#02543F] transition-all duration-200 hover:opacity-90 rounded-2xl whitespace-nowrap"
                >
                  <WhatsappIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{contact.whatsappNumber}</span>
                </a>
                <Link
                  href="/products"
                  className="w-full h-11 inline-flex items-center justify-center border border-[#FFE033]/45 px-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#FFE033] transition-all duration-200 hover:bg-[#FFE033] hover:text-[#02543F] hover:border-[#FFE033] rounded-2xl whitespace-nowrap"
                >
                  {footer.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Blends Links */}
            <div className="col-span-3 ipad-land:col-span-2 mob-land:col-span-1 flex flex-col gap-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFE033]">
                Our Blends
              </h3>
              <ul className="flex flex-col gap-2.5">
                {products.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.id}`}
                      className="text-xs font-medium text-[#FDF7EE]/80 hover:text-[#FFE033] transition-colors"
                    >
                      {product.name} · {product.netWeight}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Links */}
            <div className="col-span-2 ipad-land:col-span-2 mob-land:col-span-1 flex flex-col gap-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFE033]">
                Explore
              </h3>
              <ul className="flex flex-col gap-2.5">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs font-medium text-[#FDF7EE]/80 hover:text-[#FFE033] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pack & Contact Info */}
            <div className="col-span-2 ipad-land:col-span-2 mob-land:col-span-1 flex flex-col gap-3">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFE033]">
                {footer.detailsHeading}
              </h3>
              <ul className="flex flex-col gap-2.5 text-xs text-[#FDF7EE]/80">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#FFE033] hover:underline"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5" />
                    <span>{contact.whatsappNumber}</span>
                  </a>
                </li>
                <li>{contact.packLabel}</li>
                <li>{contact.originLabel}</li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[#FFE033] transition-colors"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pt-4 border-t border-[#FFE033]/15 flex flex-col gap-6"
          >
            <div className="w-full text-center select-none overflow-hidden py-1">
              <span className="font-[family-name:var(--font-anton)] block w-full text-center uppercase text-[#FFE033] leading-[0.84] tracking-[-0.02em] text-[clamp(3.6rem,15vw,11.5rem)]">
                {brand.name.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#FFE033]/15 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDF7EE]/70">
              <p>
                © {new Date().getFullYear()} {footer.copyrightText}
              </p>
              <div className="flex items-center gap-2 text-[#FFE033]">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path
                    d="M16 1.5L19.4 4.8L24.1 3.9L25.4 8.5L30 10.1L29.1 14.8L31.5 19L28 22.2L28.5 26.9L23.8 27.9L21.9 32L17.4 30.4L13.1 32L11.2 27.9L6.5 26.9L7 22.2L3.5 19L5.9 14.8L5 10.1L9.6 8.5L10.9 3.9L15.6 4.8L16 1.5Z"
                    fill="#FFE033"
                  />
                  <circle cx="16" cy="17" r="5" fill="#02543F" />
                  <circle cx="16" cy="17" r="2.2" fill="#FFE033" />
                </svg>
                <span>{footer.slogan}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
