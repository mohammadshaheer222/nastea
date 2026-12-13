'use client';

import { useEffect } from 'react';
import { useCmsStore } from '@/store/useCmsStore';

export default function CmsHydrator() {
  const fetchCms = useCmsStore((s) => s.fetchCms);
  const seo = useCmsStore((s) => s.content.seo);

  useEffect(() => {
    fetchCms();
  }, [fetchCms]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (seo.metaTitle) {
      document.title = seo.metaTitle;
    }
    const updateMeta = (name: string, val: string, isProp = false) => {
      if (!val) return;
      const selector = isProp
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        if (isProp) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    updateMeta('description', seo.metaDescription);
    updateMeta('keywords', seo.keywords);
    updateMeta('og:title', seo.ogTitle || seo.metaTitle, true);
    updateMeta('og:description', seo.ogDescription || seo.metaDescription, true);
  }, [seo]);

  return null;
}
