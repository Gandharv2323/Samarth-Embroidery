import React from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { CategoryQuickAccess } from '@/components/landing/CategoryQuickAccess';
import { FeaturedShowcase } from '@/components/landing/FeaturedShowcase';
import { CategoryFilter } from '@/components/landing/CategoryFilter';
import { BespokeServices } from '@/components/landing/BespokeServices';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { PremiumHeader } from '@/components/landing/PremiumHeader';
import { PremiumFooter } from '@/components/landing/PremiumFooter';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <PremiumHeader />

      <main>
        <HeroSection />
        <CategoryQuickAccess />
        <FeaturedShowcase />
        <CategoryFilter />
        {/* PromotionalBanner removed as requested */}
        <BespokeServices />
        <TestimonialsSection />
      </main>

      <PremiumFooter />
    </div>
  );
};

export default LandingPage;
