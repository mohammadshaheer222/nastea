import React from 'react';
import type { Metadata } from 'next';
import AboutContentView from '@/components/AboutContentView';
import { getServerCmsContent, resolveSeoMedia } from '@/lib/serverCms';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getServerCmsContent();
  const { seoImagePath } = resolveSeoMedia(cms);
  const title = `About ${cms.brand.name} — ${cms.about.title}`;
  return {
    title,
    description: cms.about.subtitle,
    keywords: cms.seo.keywords,
    openGraph: {
      title,
      description: cms.about.subtitle,
      images: [{ url: seoImagePath, alt: `${cms.brand.name} — ${cms.brand.tagline}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: cms.about.subtitle,
      images: [seoImagePath],
    },
  };
}

export default function AboutPage() {
  return <AboutContentView />;
}
