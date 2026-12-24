import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MoodRailSection } from './components/MoodRailSection';
import { AISearchSection } from './components/AISearchSection';
import { LiveTrackingSection } from './components/LiveTrackingSection';
import { RoadmapSection } from './components/RoadmapSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeMood, setActiveMood] = useState<'tired' | 'healthy' | 'celebratory'>('tired');

  // Setup Lenis smooth scrolling and GSAP ScrollTrigger reveals with prefers-reduced-motion fallback
  useEffect(() => {
    // Accessibility check: disable Lenis & GSAP transforms if reduced motion is preferred
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // GSAP ScrollTrigger section-by-section cinematic reveals
    const ctx = gsap.context(() => {
      const revealElements = gsap.utils.toArray<HTMLElement>('.reveal');
      revealElements.forEach((el, i) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0B0908] text-[#F3ECE2] selection:bg-[#E8432E] selection:text-[#0B0908]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#E3A63E] focus:text-[#0B0908] focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>
      <Navbar activeMood={activeMood} setActiveMood={setActiveMood} />

      <main id="main-content">
        <HeroSection activeMood={activeMood} setActiveMood={setActiveMood} />
        <MoodRailSection activeMood={activeMood} setActiveMood={setActiveMood} />
        <AISearchSection />
        <LiveTrackingSection />
        <RoadmapSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
