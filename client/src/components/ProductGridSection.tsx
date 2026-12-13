'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CmsProduct } from '@/data/defaultCmsContent';
import { useCmsStore } from '@/store/useCmsStore';

export function ProductTiltCard({
  product,
  index,
  layoutMode = 'grid',
}: {
  product: CmsProduct;
  index: number;
  layoutMode?: 'single' | 'grid';
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 240,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 240,
    damping: 20,
  });

  const isSingle = layoutMode === 'single';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        layout: { type: 'spring', stiffness: 300, damping: 28 },
        opacity: { duration: 0.45, delay: 0.06 * index },
        y: { duration: 0.45, delay: 0.06 * index },
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="[perspective:900px]"
    >
      <Link
        href={`/product/${product.id}`}
        aria-label={`View ${product.name}`}
        className={`group relative rounded-2xl bg-bg-card overflow-hidden [transform-style:preserve-3d] transition-shadow hover:shadow-sm ${
          isSingle
            ? 'p-5 sm:p-7 flex flex-row mob-land:flex-col items-center justify-between gap-6 min-h-[210px]'
            : 'p-5 sm:p-6 mob-land:p-3.5 min-h-[300px] sm:min-h-[340px] mob-land:min-h-[245px] flex flex-col items-center justify-between gap-3'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(37, 107, 58, 0.08) 0%, transparent 70%)',
          }}
        />

        {/* Product Jar Image */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 3.6 + 0.35 * index,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.3 * index,
          }}
          className={`relative transition-transform duration-300 group-hover:[transform:translateZ(38px)_scale(1.07)] shrink-0 ${
            isSingle
              ? 'w-32 sm:w-40 h-40 sm:h-48'
              : 'w-32 sm:w-36 mob-land:w-24 h-[180px] sm:h-[205px] mob-land:h-[130px] my-auto'
          }`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 767px) 140px, 200px"
            className="object-contain"
          />
        </motion.div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
        />

        {/* Sleek Editorial Name + Bold Price Split */}
        {isSingle ? (
          <div className="relative z-10 flex-1 flex items-center mob-land:flex-col justify-between gap-4 w-full">
            <div className="flex flex-col items-start mob-land:items-center text-left mob-land:text-center gap-1">
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#02543F] leading-tight">
                {product.name}
              </h3>
              <span className="text-[11px] font-medium text-text-muted">
                Net Weight: {product.netWeight}
              </span>
              <p className="text-xs text-text-muted leading-relaxed line-clamp-2 max-w-lg mt-1">
                {product.description}
              </p>
            </div>
            <div className="flex flex-col items-end mob-land:items-center shrink-0">
              <span className="text-xl sm:text-2xl font-extrabold text-[#02543F] tracking-tight leading-none">
                {product.price}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/65 mt-1.5 group-hover:text-primary transition-colors">
                View Blend →
              </span>
            </div>
          </div>
        ) : (
          <div className="relative z-10 w-full pt-3 border-t border-[#02543F]/10 flex items-end justify-between gap-2 text-left">
            <div className="min-w-0">
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] text-[#02543F] leading-tight truncate">
                {product.name}
              </h3>
              <span className="block text-[10px] font-medium text-text-muted mt-0.5">
                {product.netWeight} Pack
              </span>
            </div>
            <span className="text-sm sm:text-base font-extrabold text-[#02543F] tracking-tight leading-none shrink-0">
              {product.price}
            </span>
          </div>
        )}
      </Link>
    </motion.div>
  );
}

export default function ProductGridSection() {
  const { products, homeSections } = useCmsStore((s) => s.content);
  const featured = products.slice(0, 4);

  return (
    <section
      id="products"
      aria-label="Our Products"
      className="overflow-hidden flex flex-col gap-10 w-full max-w-7xl mx-auto px-3 pt-14 pb-4 sm-lap:max-w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          {homeSections.productsTitle}
        </h2>
      </motion.div>

      <div className="flex flex-col gap-4">
        <div
          className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-2 gap-5 mob-land:gap-3"
          aria-label="Product listing"
        >
          {featured.map((product, index) => (
            <ProductTiltCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mob-land:w-full"
          >
            <Link
              href="/products"
              className="inline-flex w-full items-center justify-center rounded-2xl border border-[#02543F] bg-[#02543F] px-7 py-4 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#FFE033] shadow-sm transition-colors duration-200 hover:bg-[#FFE033] hover:text-[#02543F]"
            >
              {homeSections.viewAllLabel}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
