'use client';

import React, { useState } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { useCmsStore } from '@/store/useCmsStore';
import { ProductTiltCard } from '@/components/ProductGridSection';

function SingleGridIcon({ active }: { active: boolean }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      animate={{ scale: active ? 1.1 : 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="14"
        height="6"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <rect
        x="2"
        y="10"
        width="14"
        height="6"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
    </motion.svg>
  );
}

function TwoGridIcon({ active }: { active: boolean }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      animate={{ scale: active ? 1.1 : 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="6"
        height="6"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <rect
        x="10"
        y="2"
        width="6"
        height="6"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <rect
        x="2"
        y="10"
        width="6"
        height="6"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <rect
        x="10"
        y="10"
        width="6"
        height="6"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
    </motion.svg>
  );
}

export default function ProductsPage() {
  const [columns, setColumns] = useState<1 | 2>(2);
  const { products, brand } = useCmsStore((s) => s.content);

  return (
    <div className="w-full min-h-screen bg-[#F3F6F4] pt-28 pb-16 px-3">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
        >
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary/70">
            {brand.name.toUpperCase()} COLLECTION · 250G JARS
          </span>
          <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
            {brand.tagline}
          </h1>
          <p className="text-xs sm:text-sm text-text-muted max-w-lg leading-relaxed">
            Explore our complete range of carefully selected green tea, classic Indian CTC tea, chocolate tea, and royal badam milk blends. Order any blend instantly on WhatsApp.
          </p>
        </motion.div>

        {/* Animated 1-Grid / 2-Grid Icon Switcher */}
        <div className="flex items-center justify-between gap-4 px-1">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-primary/75">
            {products.length} Signature Blends
          </span>

          <div
            role="group"
            aria-label="Grid view toggle"
            className="inline-flex items-center gap-1 rounded-2xl bg-bg-card p-1.5 shadow-sm border border-[#02543F]/10"
          >
            <button
              type="button"
              onClick={() => setColumns(1)}
              aria-label="One column grid view"
              aria-pressed={columns === 1}
              className={`relative px-3.5 py-2 rounded-2xl flex items-center justify-center transition-colors cursor-pointer ${
                columns === 1 ? 'text-[#FFE033]' : 'text-[#02543F] hover:bg-[#F3F6F4]'
              }`}
            >
              {columns === 1 && (
                <motion.span
                  layoutId="productGridToggleBg"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-2xl bg-[#02543F]"
                />
              )}
              <span className="relative z-10">
                <SingleGridIcon active={columns === 1} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setColumns(2)}
              aria-label="Two column grid view"
              aria-pressed={columns === 2}
              className={`relative px-3.5 py-2 rounded-2xl flex items-center justify-center transition-colors cursor-pointer ${
                columns === 2 ? 'text-[#FFE033]' : 'text-[#02543F] hover:bg-[#F3F6F4]'
              }`}
            >
              {columns === 2 && (
                <motion.span
                  layoutId="productGridToggleBg"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-2xl bg-[#02543F]"
                />
              )}
              <span className="relative z-10">
                <TwoGridIcon active={columns === 2} />
              </span>
            </button>
          </div>
        </div>

        <LayoutGroup>
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className={`grid gap-5 mob-land:gap-3 ${
              columns === 1 ? 'grid-cols-1 max-w-4xl mx-auto w-full' : 'grid-cols-2'
            }`}
          >
            {products.map((product, idx) => (
              <ProductTiltCard
                key={product.id}
                product={product}
                index={idx}
                layoutMode={columns === 1 ? 'single' : 'grid'}
              />
            ))}
          </motion.div>
        </LayoutGroup>
      </div>
    </div>
  );
}
