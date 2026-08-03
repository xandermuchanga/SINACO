import React from 'react';
import { Hero } from '../components/home/Hero';
import { HighlightsBanner } from '../components/home/HighlightsBanner';
import { StatsSection } from '../components/home/StatsSection';
import { ServicesOverview } from '../components/home/ServicesOverview';
import { BenefitsSection } from '../components/home/BenefitsSection';
import { LatestNewsSection } from '../components/home/LatestNewsSection';
import { UpcomingEventsSection } from '../components/home/UpcomingEventsSection';
import { PartnersSection } from '../components/home/PartnersSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { FAQAccordion } from '../components/home/FAQAccordion';
import { CTABanner } from '../components/home/CTABanner';

export const HomePage: React.FC = () => {
  return (
    <main className="space-y-0">
      <HighlightsBanner />
      <Hero />
      <StatsSection />
      <ServicesOverview />
      <BenefitsSection />
      <LatestNewsSection />
      <UpcomingEventsSection />
      <PartnersSection />
      <TestimonialsSection />
      <FAQAccordion />
      <CTABanner />
    </main>
  );
};
