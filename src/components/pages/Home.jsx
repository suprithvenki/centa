import React from 'react';
import HeroSection from './../sections/HeroSections';
import FeaturesSection from './../sections/FeaturesSections';
import StatsSection from './../sections/StatsSection';
import TestimonialSection from './../sections/TestimonialSection';
import CTA from './../sections/CTA';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialSection />
      <CTA />
    </main>
  );
}
