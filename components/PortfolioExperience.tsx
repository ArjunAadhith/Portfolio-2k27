'use client';

import { useEffect, useState } from 'react';
import { initScrollStage, ScrollTrigger } from '@/lib/motion';
import { LightboxProvider } from './Lightbox';
import Navigation from './Navigation';
import PaperAtmosphere from './PaperAtmosphere';
import HeroShell from './HeroShell';
import AboutRunway from './AboutRunway';
import SelectedWorks from './SelectedWorks';
import DesignExplorations from './DesignExplorations';
import OffTheClock from './OffTheClock';
import ExploreMore from './ExploreMore';
import ExperienceTrust from './ExperienceTrust';
import ContactNight from './ContactNight';
import ViewCursor from './ViewCursor';

export default function PortfolioExperience() {
  const [heroActive, setHeroActive] = useState(false);

  useEffect(() => {
    const lenis = initScrollStage();
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        lenis?.resize();
        ScrollTrigger.refresh();
      }, 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      lenis?.resize();
    };
  }, []);

  return (
    <LightboxProvider>
      <div id="top" />
      <Navigation active={heroActive} />
      <main id="main-content">
        <PaperAtmosphere active={heroActive} />
        <HeroShell onActive={setHeroActive} />
        <AboutRunway />
        <SelectedWorks />
        <DesignExplorations />
        <OffTheClock />
        <ExploreMore />
        <ExperienceTrust />
        <ContactNight />
      </main>
      <ViewCursor />
    </LightboxProvider>
  );
}
