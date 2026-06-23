import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';

// Component imports
import CinematicLoader from './components/CinematicLoader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveFootball from './components/InteractiveFootball';
import CountriesSection from './components/CountriesSection';
import StadiumJourney from './components/StadiumJourney';
import MatchCenter from './components/MatchCenter';
import GroupsExperience from './components/GroupsExperience';
import KnockoutTree from './components/KnockoutTree';
import StatsExperience from './components/StatsExperience';
import TrophyExperience from './components/TrophyExperience';
import FanZone from './components/FanZone';
import MemoriesGallery from './components/MemoriesGallery';

import './App.css';

function Footer() {
  return (
    <footer className="w-full bg-[#030303] border-t border-white/5 py-12 px-6 text-center select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/40 font-semibold uppercase tracking-widest">
        <span className="text-[#FFD700] font-black glow-gold">
          🏆 FIFA World Cup 2026 Experience
        </span>
        <div className="flex items-center gap-6">
          <a href="#hero" className="hover:text-white transition-colors clickable">Back to top</a>
          <span>•</span>
          <span className="normal-case font-light">Canada • Mexico • United States</span>
        </div>
        <span>
          © {new Date().getFullYear()} FIFA. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (showLoader) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [showLoader]);

  return (
    <div className="relative bg-[#050505] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#FFD700] selection:text-black">
      {showLoader ? (
        <CinematicLoader onComplete={() => setShowLoader(false)} />
      ) : (
        <>
          {/* Custom cursor follow effects */}
          <CustomCursor />

          {/* Floating nav panel */}
          <Navbar />

          {/* Section panels */}
          <main className="w-full relative">
            <Hero />
            <InteractiveFootball />
            <CountriesSection />
            <StadiumJourney />
            <MatchCenter />
            <GroupsExperience />
            <KnockoutTree />
            <StatsExperience />
            <TrophyExperience />
            <FanZone />
            <MemoriesGallery />
          </main>

          {/* Page Footer */}
          <Footer />
        </>
      )}
    </div>
  );
}
