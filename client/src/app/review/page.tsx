import React from 'react';
import type { Metadata } from 'next';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import { getServerCmsContent, resolveSeoMedia } from '@/lib/serverCms';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getServerCmsContent();
  const { seoImagePath } = resolveSeoMedia(cms);
  const title = `Customer Reviews & FAQ | ${cms.brand.name}`;
  const description = `${cms.homeSections.reviewsTitle} — ${cms.seo.metaDescription}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: seoImagePath, alt: `${cms.brand.name} — ${cms.brand.tagline}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoImagePath],
    },
  };
}

export default function ReviewPage() {
  return (
    <div className="w-full min-h-screen bg-[#F3F6F4] pt-24 pb-16">
      <div className="w-full max-w-360 mx-auto px-3 flex flex-col gap-16 sm-lap:max-w-full">
        <TestimonialsSection />
        <FaqSection />
      </div>
    </div>
  );
}
