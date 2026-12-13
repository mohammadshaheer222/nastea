'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useCmsStore } from '@/store/useCmsStore';

function LeafBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export default function BenefitsSection() {
  const { benefits, homeSections } = useCmsStore((s) => s.content);

  return (
    <section
      id="ingredients"
      aria-label="Why Choose Nastea"
      className="overflow-hidden flex flex-col gap-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          {homeSections.benefitsTitle}
        </h2>
      </motion.div>

      <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-1 gap-5 mob-land:gap-3">
        {benefits.map((item, idx) => (
          <motion.div
            key={item.id || item.name + idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: 0.08 * idx,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-bg-card p-6 flex flex-col gap-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-bg-herbal text-primary flex items-center justify-center shrink-0">
              <LeafBadgeIcon />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-primary leading-none">
                {item.name}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary/65 mt-1">
                {item.role}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {item.benefit}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
