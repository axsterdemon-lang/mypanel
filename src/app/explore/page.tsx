import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import HowItWorksSection from '@/app/components/HowItWorksSection';
import FeaturedPanelsSection from '@/app/components/FeaturedPanelsSection';
import TrustStatsSection from '@/app/components/TrustStatsSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import CustomerFeedback from '@/app/components/CustomerFeedback';
import ResellerApplicationSection from '@/app/components/ResellerApplicationSection';

export const metadata: Metadata = { title: 'Explore | Axster Panels', description: 'Explore featured panels, how ordering works, reviews and the reseller programme.' };

export default function ExplorePage() {
  return (
    <main className="bg-background min-h-screen overflow-x-hidden pt-24">
      <Header />
      <div className="mx-auto max-w-7xl px-6 pt-10"><p className="text-xs font-bold uppercase tracking-widest text-primary">Axster Panels</p><h1 className="mt-3 text-4xl font-extrabold text-foreground">Explore the store</h1></div>
      <CustomerFeedback />
      <HowItWorksSection />
      <FeaturedPanelsSection />
      <TrustStatsSection />
      <TestimonialsSection />
      <ResellerApplicationSection />
      <Footer />
    </main>
  );
}
