'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useCmsStore } from '@/store/useCmsStore';

export default function FaqSection() {
  const { faqs, homeSections } = useCmsStore((s) => s.content);
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  useEffect(() => {
    if (faqs.length > 0 && openId && !faqs.some((f) => f.id === openId)) {
      setOpenId(faqs[0].id);
    }
  }, [faqs, openId]);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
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
          {homeSections.faqTitle}
        </h2>
      </motion.div>

      <div className="max-w-full w-full m-auto flex flex-col gap-3">
        {faqs.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.06 * idx,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="rounded-2xl transition-all duration-300 overflow-hidden bg-bg-card">
                <button
                  type="button"
                  onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="w-full text-left pt-5 px-6 pb-3 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex flex-col gap-1.5 pr-2">
                    <h3
                      id={`faq-question-${item.id}`}
                      className={`text-base font-semibold sm-lap:text-sm leading-snug transition-colors duration-200 ${
                        isOpen ? 'text-primary' : 'text-heading'
                      }`}
                    >
                      {item.question}
                    </h3>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-primary text-text-on-primary rotate-180'
                        : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" strokeWidth={2} />
                  </div>
                </button>

                <div
                  role="region"
                  id={`faq-answer-${item.id}`}
                  aria-labelledby={`faq-question-${item.id}`}
                  className={`grid transition-all duration-300 ease-in-out px-6 sm-lap:px-5 ${
                    isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm-lap:text-xs text-text-muted leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
