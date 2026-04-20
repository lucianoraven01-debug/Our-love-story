import React from 'react';
import ThemeProvider from '@/components/love/ThemeProvider';
import AuroraToggle from '@/components/love/AuroraToggle';
import PulseLine from '@/components/love/PulseLine';
import Hero from '@/components/love/Hero';
import HowWeMet from '@/components/love/HowWeMet';
import Timeline from '@/components/love/Timeline';
import Gallery from '@/components/love/Gallery';
import LoveLetter from '@/components/love/LoveLetter';
import Forever from '@/components/love/Forever';

export default function Home() {
  return (
    <ThemeProvider>
      <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
        <AuroraToggle />
        <PulseLine />
        <Hero />
        <HowWeMet />
        <Timeline />
        <Gallery />
        <LoveLetter />
        <Forever />
      </main>
    </ThemeProvider>
  );
}