'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useCmsStore } from '@/store/useCmsStore';
import { buildWhatsappUrl } from '@/data/defaultCmsContent';
import WhatsappIcon from './WhatsappIcon';

export default function FloatingWhatsappButton() {
  const pathname = usePathname();
  const { contact } = useCmsStore((s) => s.content);

  if (pathname?.startsWith('/nastea-studio-9x4k')) {
    return null;
  }

  const whatsappUrl = buildWhatsappUrl(
    contact.whatsappNumber,
    `${contact.whatsappMessagePrefix} Nastea Pure Natural Tea Powder.`
  );

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp (${contact.whatsappNumber})`}
      initial={{ opacity: 0, scale: 0.9, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-2xl bg-[#02543F] px-4 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFE033] shadow-[0_12px_32px_rgba(2,84,63,0.35)] border border-[#FFE033]/30 hover:bg-[#175B3A] transition-colors"
    >
      <WhatsappIcon className="w-5 h-5 shrink-0" />
      <span className="mob-land:hidden">WhatsApp Order</span>
    </motion.a>
  );
}
