import React from 'react';
import HeroSection from '@/components/HeroSection';
import ProductGridSection from '@/components/ProductGridSection';
import BenefitsSection from '@/components/BenefitsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="w-full bg-[#F3F6F4]">
        <ProductGridSection />
        <div className="w-full max-w-360 h-full m-auto flex flex-col gap-16 px-3 py-12 sm-lap:max-w-full">
          <BenefitsSection />
          <TestimonialsSection />
          <FaqSection />
        </div>
      </div>
    </>
  );
}
