import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/app/components/HeroSection';

export default function HomePage() {
  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
    </main>
  );
}
