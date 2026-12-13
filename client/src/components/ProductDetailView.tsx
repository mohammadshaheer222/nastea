'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';
import {
  CmsProduct,
  buildWhatsappUrl,
} from '@/data/defaultCmsContent';
import { useCmsStore } from '@/store/useCmsStore';
import WhatsappIcon from './WhatsappIcon';

type TabKey = 'prepare' | 'benefits' | 'pack' | 'returns';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'prepare', label: 'How to Prepare' },
  { key: 'benefits', label: 'Why Choose' },
  { key: 'pack', label: 'Pack Details' },
  { key: 'returns', label: 'Return Policy' },
];

function RatingStars({ rating }: { rating: number }) {
  const filledCount = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 1l1.39 2.82L10.5 4.24l-2.25 2.19.53 3.09L6 7.77l-2.78 1.75.53-3.09L1.5 4.24l3.11-.42z"
            fill={i < filledCount ? '#02543F' : 'none'}
            stroke={i < filledCount ? '#02543F' : '#6b7280'}
            strokeWidth="0.8"
          />
        </svg>
      ))}
    </div>
  );
}

function RelatedProducts({ currentId }: { currentId: string }) {
  const products = useCmsStore((s) => s.content.products);
  const related = products.filter((p) => p.id !== currentId);
  if (related.length === 0) return null;

  return (
    <section
      id="related-products"
      aria-label="You might also like"
      className="overflow-hidden flex flex-col gap-10"
    >
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3">
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          You Might Also Like
        </h2>
      </div>
      <div className="grid grid-cols-3 ipad-land:grid-cols-2 mob-land:grid-cols-2 gap-5 mob-land:gap-3">
        {related.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: 0.08 * idx,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={`/product/${item.id}`}
              aria-label={`View ${item.name}`}
              className="group relative rounded-2xl bg-bg-card p-6 mob-land:p-3.5 min-h-[270px] sm:min-h-[300px] mob-land:min-h-[210px] flex flex-col items-center justify-between gap-3 overflow-hidden"
            >
              <div className="relative w-32 sm:w-36 mob-land:w-24 h-[180px] sm:h-[205px] mob-land:h-[130px] my-auto transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 767px) 120px, 180px"
                  className="object-contain"
                />
              </div>
              <div className="relative z-10 w-full pt-3 border-t border-[#02543F]/10 flex items-end justify-between gap-2 text-left">
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] text-[#02543F] leading-tight truncate">
                    {item.name}
                  </span>
                  <span className="block text-[10px] font-medium text-text-muted mt-0.5">
                    {item.netWeight} Pack
                  </span>
                </div>
                <span className="text-sm sm:text-base font-extrabold text-[#02543F] tracking-tight leading-none shrink-0">
                  {item.price}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function ProductDetailView({
  initialProduct,
}: {
  initialProduct: CmsProduct;
}) {
  const { products, contact, brand } = useCmsStore((s) => s.content);
  const product =
    products.find(
      (p) => p.id === initialProduct.id || p.slug === initialProduct.slug
    ) || initialProduct;

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [desktopTab, setDesktopTab] = useState<TabKey>('prepare');
  const [mobileAccordion, setMobileAccordion] = useState<TabKey | null>('prepare');

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const variant = product.variants[selectedVariantIdx] ||
    product.variants[0] || {
      size: product.netWeight,
      price: product.price,
      numericPrice: product.numericPrice,
    };

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const whatsappMessage = `${contact.whatsappMessagePrefix}\n• Product: ${product.name}\n• Pack Size: ${variant.size}\n• Price: ${variant.price}\n• Quantity: ${qty}`;
  const whatsappHref = buildWhatsappUrl(contact.whatsappNumber, whatsappMessage);

  const tabContent: Record<TabKey, string> = {
    prepare: `${product.preparationTitle}${
      product.preparationSubtitle ? `\n${product.preparationSubtitle}` : ''
    }\n\n${product.preparationSteps.join('\n')}\n\n${product.closingLine}`,
    benefits: `${product.highlightsTitle}\n\n${product.highlights
      .map((h) => `• ${h}`)
      .join('\n')}`,
    pack: `${product.headline}\n\n${product.ingredientsNote}\n\nNet Weight: ${variant.size}`,
    returns: product.returnPolicy,
  };

  return (
    <div className="w-full min-h-screen bg-[#F3F6F4] pt-20 mob-land:pt-16">
      {/* MOBILE VIEW */}
      <div className="mob-only flex-col w-full">
        <div className="relative w-full min-h-screen bg-bg-herbal overflow-x-hidden">
          <div className="fixed top-0 left-0 right-0 z-0 w-full aspect-[4/4.8] max-h-[65vh] overflow-hidden flex items-center justify-center bg-bg-herbal pt-16">
            <div
              ref={sliderRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                if (el.clientWidth > 0) {
                  const idx = Math.round(el.scrollLeft / el.clientWidth);
                  if (idx !== activeSlide && idx >= 0 && idx < gallery.length) {
                    setActiveSlide(idx);
                  }
                }
              }}
              className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
            >
              {gallery.map((src, i) => (
                <div
                  key={src + i}
                  className="relative w-full h-full shrink-0 snap-center snap-always p-8"
                >
                  <Image
                    src={src}
                    alt={`${product.name} - view ${i + 1}`}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="object-contain p-6 pointer-events-none select-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full aspect-[4/4.8] max-h-[65vh] pointer-events-none" />

          <div className="relative z-10 -mt-10 min-h-screen bg-[#F3F6F4] rounded-t-2xl p-5 pb-16 flex flex-col gap-6">
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-primary/70">
                {brand.name.toUpperCase()} · {product.tagline}
              </span>
              <h1 className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide text-primary leading-none">
                {product.name}
              </h1>
              <p className="text-[13px] text-text-muted leading-relaxed">
                {product.description}
              </p>
              <div className="text-[17px] font-semibold text-primary pt-0.5">
                {variant.price} · Net Weight: {variant.size}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full">
              {product.variants.map((v, i) => {
                const active = selectedVariantIdx === i;
                return (
                  <button
                    key={v.size}
                    type="button"
                    onClick={() => setSelectedVariantIdx(i)}
                    className={`h-12 px-4 rounded-2xl flex items-center justify-between text-[13px] transition-all duration-200 cursor-pointer select-none ${
                      active
                        ? 'bg-bg-herbal text-heading font-semibold'
                        : 'bg-white-muted text-text font-medium hover:bg-white-light'
                    }`}
                  >
                    <span>{v.size}</span>
                    <span className={active ? 'text-heading' : 'text-text-muted'}>
                      {v.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center bg-bg-card rounded-2xl px-3 py-2 gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-2xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer font-bold"
                >
                  -
                </button>
                <span className="w-5 text-center text-sm font-bold text-primary">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  disabled={qty >= 20}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-2xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer font-bold"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => setWishlisted((w) => !w)}
                aria-label="Wishlist"
                className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                  wishlisted ? 'bg-primary/15 text-primary' : 'bg-bg-card text-heading'
                }`}
              >
                <Heart
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.8}
                  fill={wishlisted ? '#02543F' : 'none'}
                />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-13 rounded-2xl bg-[#02543F] hover:bg-[#175B3A] active:scale-[0.99] text-[#FFE033] text-xs font-extrabold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all duration-150 shadow-sm"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Order WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-col gap-3 w-full">
              {TABS.map(({ key, label }) => {
                const open = mobileAccordion === key;
                return (
                  <div
                    key={key}
                    className="rounded-2xl transition-all duration-300 overflow-hidden bg-bg-card"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion((prev) => (prev === key ? null : key))
                      }
                      aria-expanded={open}
                      className="w-full text-left pt-5 px-5 pb-3 flex items-center justify-between gap-4 cursor-pointer select-none"
                    >
                      <h3
                        className={`text-sm font-semibold leading-snug transition-colors duration-200 ${
                          open ? 'text-primary' : 'text-heading'
                        }`}
                      >
                        {label}
                      </h3>
                      <div
                        className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                          open
                            ? 'bg-primary text-text-on-primary rotate-180'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" strokeWidth={2} />
                      </div>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out px-5 ${
                        open
                          ? 'grid-rows-[1fr] pb-5 opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs text-text-muted leading-relaxed whitespace-pre-line">
                          {tabContent[key]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-6">
              <RelatedProducts currentId={product.id} />
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP VIEW */}
      <div className="desk-only flex-col w-full max-w-360 m-auto px-3 py-10 gap-16 md-lap:gap-12 sm-lap:max-w-full">
        <section
          id="product-overview"
          aria-label="Product Overview"
          className="overflow-hidden flex flex-col gap-10"
        >
          <div className="grid grid-cols-12 gap-6 lg:gap-8 ipad-land:grid-cols-1 items-start">
            <div className="col-span-6 ipad-land:col-span-12">
              <div className="flex flex-col gap-4 w-full">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-bg-card flex items-center justify-center p-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={gallery[activeSlide] || product.image}
                      alt={`${product.name} - View ${activeSlide + 1}`}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain transition-transform duration-500 hover:scale-105"
                    />
                  </motion.div>
                </div>

                {gallery.length > 1 && (
                  <div className="grid grid-cols-5 gap-3 w-full">
                    {gallery.map((src, i) => (
                      <button
                        key={src + i}
                        type="button"
                        onClick={() => setActiveSlide(i)}
                        aria-label={`View photo ${i + 1}`}
                        className={`relative aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 ${
                          i === activeSlide
                            ? 'bg-bg-herbal scale-[1.02]'
                            : 'bg-bg-card opacity-70 hover:opacity-100'
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`Thumbnail ${i + 1}`}
                          fill
                          sizes="120px"
                          className="object-contain p-2"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="col-span-6 ipad-land:col-span-12 rounded-2xl bg-bg-card p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-primary/70">
                    {brand.name.toUpperCase()} · {product.tagline}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <RatingStars rating={product.rating} />
                    <span className="text-xs font-bold text-primary">
                      {product.rating}
                    </span>
                    <span className="text-xs text-text-muted">
                      ({product.reviewCount})
                    </span>
                  </div>
                </div>

                <h1 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase tracking-wide text-primary leading-none">
                  {product.name}
                </h1>

                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-baseline justify-between pb-1">
                  <span className="text-2xl font-extrabold text-primary">
                    {variant.price}
                  </span>
                  <span className="text-xs text-text-muted font-medium">
                    Net Weight: {variant.size} | 100% Organic
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full">
                {product.variants.map((v, i) => {
                  const active = selectedVariantIdx === i;
                  return (
                    <button
                      key={v.size}
                      type="button"
                      onClick={() => setSelectedVariantIdx(i)}
                      className={`h-12 px-4 rounded-2xl flex items-center justify-between text-[13px] transition-all duration-200 cursor-pointer select-none ${
                        active
                          ? 'bg-bg-herbal text-heading font-semibold'
                          : 'bg-white-muted text-text font-medium hover:bg-white-light'
                      }`}
                    >
                      <span>Pack Size: {v.size}</span>
                      <span className={active ? 'text-heading' : 'text-text-muted'}>
                        {v.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quantity + Order on WhatsApp */}
              <div className="flex items-center gap-3 w-full pt-1">
                <div className="inline-flex items-center bg-[#F3F6F4] rounded-2xl px-3 py-2 gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-2xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer transition-colors text-base font-bold"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-primary">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    disabled={qty >= 20}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-2xl flex items-center justify-center text-primary hover:bg-bg-herbal disabled:opacity-30 cursor-pointer transition-colors text-base font-bold"
                  >
                    +
                  </button>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#02543F] hover:bg-[#175B3A] active:scale-[0.99] text-[#FFE033] text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] py-4 px-6 rounded-2xl transition-all duration-150 cursor-pointer text-center flex items-center justify-center gap-2.5 shadow-sm"
                >
                  <WhatsappIcon className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              {/* Desktop Info Tabs */}
              <div className="flex flex-col gap-4 w-full pt-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {TABS.map(({ key, label }) => {
                    const active = desktopTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setDesktopTab(key)}
                        className={`px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer select-none ${
                          active
                            ? 'bg-bg-herbal text-primary'
                            : 'bg-[#F3F6F4] text-text-muted hover:text-primary'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-2xl bg-[#F3F6F4] p-5 text-xs leading-relaxed text-text-muted whitespace-pre-line min-h-[140px]">
                  {tabContent[desktopTab]}
                </div>
              </div>
            </div>
          </div>
        </section>

        <RelatedProducts currentId={product.id} />
      </div>
    </div>
  );
}
