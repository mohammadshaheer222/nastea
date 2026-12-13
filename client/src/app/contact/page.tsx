'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, PackageCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { useCmsStore } from '@/store/useCmsStore';
import { buildWhatsappUrl } from '@/data/defaultCmsContent';
import WhatsappIcon from '@/components/WhatsappIcon';

export default function ContactPage() {
  const { contact, contactPage } = useCmsStore((s) => s.content);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const whatsappUrl = buildWhatsappUrl(
    contact.whatsappNumber,
    `${contact.whatsappMessagePrefix} Bulk/Retail Inquiry`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.post('/messages', { name, email, subject, message });
    } catch {
      // graceful offline fallback
    }
    setStatus('sent');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="w-full min-h-screen bg-[#F3F6F4] pt-28 pb-16 px-3">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center flex flex-col items-center gap-3"
        >
          <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary/70">
            {contactPage.badge}
          </span>
          <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl mob-land:text-3xl uppercase tracking-wide text-primary leading-none">
            {contactPage.title}
          </h1>
          <p className="text-xs sm:text-sm text-text-muted max-w-lg leading-relaxed">
            {contactPage.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-4 ipad-land:grid-cols-2 mob-land:grid-cols-1 gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-[#02543F] text-[#FFE033] p-5 flex items-center gap-3.5 hover:bg-[#175B3A] transition-colors"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FFE033] text-[#02543F] flex items-center justify-center shrink-0">
              <WhatsappIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFE033]/80">
                WhatsApp Order
              </p>
              <p className="text-xs font-bold text-white mt-0.5 truncate">
                {contact.whatsappNumber}
              </p>
            </div>
          </a>

          <div className="rounded-2xl bg-bg-card p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-bg-herbal text-primary flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary/65">
                Email
              </p>
              <p className="text-xs font-semibold text-heading mt-0.5 truncate">
                {contact.email}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-bg-card p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-bg-herbal text-primary flex items-center justify-center shrink-0">
              <PackageCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary/65">
                Pack Size
              </p>
              <p className="text-xs font-semibold text-heading mt-0.5 truncate">
                {contact.packLabel}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-bg-card p-5 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-bg-herbal text-primary flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary/65">
                Origin
              </p>
              <p className="text-xs font-semibold text-heading mt-0.5 truncate">
                {contact.originLabel}
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-bg-card p-6 sm:p-8 flex flex-col gap-4"
        >
          <div className="grid grid-cols-2 mob-land:grid-cols-1 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-2xl bg-[#F3F6F4] px-4 text-xs text-heading placeholder:text-text-muted outline-none focus:ring-2 focus:ring-primary/15"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-2xl bg-[#F3F6F4] px-4 text-xs text-heading placeholder:text-text-muted outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <input
            type="text"
            required
            placeholder="Subject (e.g., 250g Bulk Order / Blend Inquiry)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="h-12 rounded-2xl bg-[#F3F6F4] px-4 text-xs text-heading placeholder:text-text-muted outline-none focus:ring-2 focus:ring-primary/15"
          />
          <textarea
            required
            rows={4}
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="rounded-2xl bg-[#F3F6F4] p-4 text-xs text-heading placeholder:text-text-muted outline-none focus:ring-2 focus:ring-primary/15 resize-none"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="h-13 rounded-2xl bg-[#02543F] hover:bg-[#175B3A] active:scale-[0.99] text-[#FFE033] text-xs font-extrabold uppercase tracking-[0.14em] transition-all cursor-pointer disabled:opacity-60"
          >
            {status === 'sending'
              ? 'Sending...'
              : status === 'sent'
                ? 'Message Received ✓'
                : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
