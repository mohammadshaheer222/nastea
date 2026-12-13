'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CmsReview } from '@/data/defaultCmsContent';
import { useCmsStore } from '@/store/useCmsStore';

const MASK_STYLE: React.CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
};

function QuoteCard({ review }: { review: CmsReview }) {
  return (
    <div className="rounded-2xl p-5 flex flex-col gap-2 bg-bg-card">
      <span
        className="text-5xl font-serif leading-none select-none text-primary/20"
        aria-hidden="true"
      >
        “
      </span>
      <p className="text-xs text-heading leading-relaxed -mt-2">{review.quote}</p>
      <div className="flex items-center gap-2.5 pt-1">
        <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold text-primary bg-primary/10 uppercase ring-2 ring-primary/15">
          {review.avatar || review.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-xs font-semibold text-primary leading-none">
            {review.name}
          </p>
          {review.role && (
            <p className="text-[10px] text-text-muted mt-1 leading-none">
              {review.role} · {review.company}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function FeaturedProductCard({ review }: { review: CmsReview }) {
  if (!review.featuredImage) return null;
  return (
    <div className="rounded-2xl overflow-hidden flex flex-col bg-[#02543F]">
      <div className="relative w-full h-44 shrink-0 flex items-center justify-center p-4">
        <Image
          src={review.featuredImage}
          alt={review.featuredTitle ?? 'Nastea Blend'}
          fill
          sizes="(max-width: 767px) 100vw, 300px"
          className="object-contain p-3"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#02543F]/90 via-[#02543F]/15 to-transparent" />
        {review.featuredTag && (
          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-bg-card/95 text-primary px-2.5 py-1 rounded-2xl">
            {review.featuredTag}
          </span>
        )}
        <p className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white leading-snug">
          {review.featuredTitle}
        </p>
      </div>
    </div>
  );
}

function ReviewColumn({
  cards,
  speed,
  direction,
  className = '',
}: {
  cards: CmsReview[];
  speed: string;
  direction: 'up' | 'down';
  className?: string;
}) {
  if (cards.length === 0) return null;
  const doubled = [...cards, ...cards];
  return (
    <div
      className={`reviews-column relative overflow-hidden flex-1 min-w-0 ${className}`}
      style={MASK_STYLE}
    >
      <div
        className="reviews-track flex flex-col gap-3"
        style={{
          animation: `reviews-scroll-${direction} ${speed} linear infinite`,
        }}
      >
        {doubled.map((review, i) =>
          review.featuredImage ? (
            <FeaturedProductCard key={`${review.id}-${i}`} review={review} />
          ) : (
            <QuoteCard key={`${review.id}-${i}`} review={review} />
          )
        )}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const { reviews, homeSections } = useCmsStore((s) => s.content);

  const col1 = reviews.filter((_, i) => i % 3 === 0);
  const col2 = reviews.filter((_, i) => i % 3 === 1);
  const col3 = reviews.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="reviews"
      aria-label="Testimonials"
      className="overflow-hidden flex flex-col gap-10 pt-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3"
      >
        <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
          {homeSections.reviewsTitle}
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="flex gap-5 h-170 ipad-land:h-150 mob-land:h-130"
        aria-label="Customer testimonials"
      >
        <ReviewColumn cards={col1.length ? col1 : reviews} speed="28s" direction="up" />
        <ReviewColumn
          cards={col2.length ? col2 : reviews}
          speed="36s"
          direction="up"
          className="mob-land:hidden"
        />
        <ReviewColumn
          cards={col3.length ? col3 : reviews}
          speed="32s"
          direction="down"
          className="ipad-land:hidden"
        />
      </motion.div>
    </section>
  );
}
