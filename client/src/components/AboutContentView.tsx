'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useCmsStore } from '@/store/useCmsStore';
import { buildWhatsappUrl } from '@/data/defaultCmsContent';
import BenefitsSection from './BenefitsSection';
import WhatsappIcon from './WhatsappIcon';

export default function AboutContentView() {
  const { brand, about, contact, products } = useCmsStore((s) => s.content);
  const whatsappUrl = buildWhatsappUrl(
    contact.whatsappNumber,
    `${contact.whatsappMessagePrefix} Nastea Tea Blends.`
  );

  return (
    <div className="w-full min-h-screen bg-[#F3F6F4]">
      {/* Redesigned Clean Floating-Leaf White & Herbal Bento Hero */}
      <section className="relative w-full bg-white overflow-hidden pt-28 sm:pt-32 pb-16 px-4 sm:px-8">
        {/* Subtle floating tea leaf accents */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [20, 26, 20] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-14 -left-8 w-28 h-40 opacity-75 blur-[2px]"
        >
          <Image src="/images/leaves/leaf-4.png" alt="" fill sizes="120px" className="object-contain" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [-28, -22, -28] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 -right-6 w-28 h-40 opacity-75 blur-[2px]"
        >
          <Image src="/images/leaves/leaf-1.png" alt="" fill sizes="120px" className="object-contain" />
        </motion.div>

        <div className="relative z-10 max-w-360 mx-auto grid grid-cols-12 ipad-land:grid-cols-1 gap-8 items-center">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="col-span-6 ipad-land:col-span-12 flex flex-col items-start gap-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-2xl bg-bg-herbal px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#02543F]">
              <Sparkles className="w-3.5 h-3.5" />
              {about.badge}
            </span>

            <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-6xl mob-land:text-3xl uppercase tracking-wide text-[#02543F] leading-[0.95]">
              {about.title}
            </h1>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl">
              {about.subtitle}
            </p>

            {/* Quick Stat Pills */}
            <div className="grid grid-cols-3 gap-3 w-full pt-1">
              {[
                { val: about.stat1Value, label: about.stat1Label },
                { val: about.stat2Value, label: about.stat2Label },
                { val: about.stat3Value, label: about.stat3Label },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#F3F6F4] p-3.5 sm:p-4 flex flex-col gap-0.5"
                >
                  <span className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl text-[#02543F] leading-none">
                    {stat.val}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 mob-land:w-full">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#02543F] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFE033] hover:bg-[#175B3A] transition-colors shadow-sm mob-land:flex-1"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>{about.ctaLabel}</span>
              </a>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#02543F]/25 px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#02543F] hover:bg-bg-herbal transition-colors mob-land:flex-1"
              >
                <span>View Blends</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Botanical Visual Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-6 ipad-land:col-span-12 rounded-2xl bg-[#DDE9DE] p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="rounded-2xl bg-white p-5 flex items-center justify-between gap-4 shadow-sm">
              <Image
                src={brand.logoUrl || '/images/nastea-logo.png'}
                alt={`${brand.name} — ${brand.tagline}`}
                width={180}
                height={100}
                priority
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <div className="text-right">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#02543F]">
                  {about.storyHeading}
                </p>
                <p className="text-[11px] text-text-muted mt-0.5 max-w-[220px]">
                  {about.storyBody}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 mob-land:grid-cols-2 gap-3">
              {products.slice(0, 4).map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  className="group rounded-2xl bg-white p-3 flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="relative w-16 h-20">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="80px"
                      className="object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary text-center line-clamp-1">
                    {p.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="w-full max-w-360 mx-auto px-3 py-14 flex flex-col gap-16 sm-lap:max-w-full">
        <BenefitsSection />

        <section className="flex flex-col gap-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase tracking-wide text-primary leading-none">
              {about.ritualsHeading}
            </h2>
          </div>
          <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-5">
            {products.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-bg-card p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary/70">
                      NET WEIGHT: {p.netWeight}
                    </span>
                    <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-primary leading-none mt-1">
                      {p.name}
                    </h3>
                  </div>
                  <Link
                    href={`/product/${p.id}`}
                    className="px-4 py-2 rounded-2xl bg-bg-herbal text-primary text-[11px] font-bold uppercase tracking-wider shrink-0 hover:bg-primary hover:text-text-on-primary transition-colors"
                  >
                    View {p.price}
                  </Link>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  {p.description}
                </p>
                <div className="rounded-2xl bg-[#F3F6F4] p-4 flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {p.preparationTitle}
                  </span>
                  {p.preparationSteps.map((step) => (
                    <p key={step} className="text-xs text-heading">
                      {step}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
