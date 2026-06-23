import React, { useState, useEffect } from 'react';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import soundManager from '../utils/SoundManager';

export default function Navbar() {
  const [isMuted, setIsMuted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'HERO', target: 'hero' },
    { name: 'GLOBE', target: 'globe' },
    { name: 'STADIUMS', target: 'stadiums' },
    { name: 'MATCHES', target: 'matches' },
    { name: 'GROUPS', target: 'groups' },
    { name: 'KNOCKOUT', target: 'knockout' },
    { name: 'TROPHY', target: 'trophy' },
    { name: 'FANS', target: 'fans' }
  ];

  // Sound toggle handler
  const handleToggleSound = () => {
    soundManager.init(); // ensure init
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    soundManager.setMute(newMuted);
    soundManager.triggerClick();
  };

  const handleLinkClick = (target) => {
    soundManager.triggerClick();
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const el = document.getElementById(link.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.target);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl glass-panel rounded-full px-6 py-4 flex items-center justify-between shadow-lg shadow-black/40">
      {/* Brand logo */}
      <div 
        className="flex items-center gap-2 cursor-pointer clickable select-none"
        onClick={() => handleLinkClick('hero')}
      >
        <span className="font-bold tracking-widest text-[#FFD700] font-display text-lg sm:text-xl flex items-center gap-1">
          🏆 FIFA <span className="text-white font-light text-sm sm:text-base border-l border-white/20 pl-2">2026</span>
        </span>
      </div>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <button
            key={link.target}
            onClick={() => handleLinkClick(link.target)}
            className={`clickable relative text-xs tracking-widest font-semibold transition-all duration-300 ${
              activeSection === link.target
                ? 'text-[#FFD700] scale-105 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            {link.name}
            {activeSection === link.target && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FFD700] rounded-full shadow-[0_0_8px_#FFD700]" />
            )}
          </button>
        ))}
      </div>

      {/* Live Badge and Sound Switcher */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-500/30 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-red-400 font-bold tracking-widest uppercase">LIVE COUNTDOWN</span>
        </div>

        <button
          onClick={handleToggleSound}
          className="clickable w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-[#FFD700]/40 transition-colors text-white/80 hover:text-[#FFD700] bg-white/5"
          aria-label="Toggle Sound"
        >
          {isMuted ? (
            <FaVolumeMute className="w-4 h-4 text-red-500" />
          ) : (
            <FaVolumeUp className="w-4 h-4" />
          )}
        </button>
      </div>
    </nav>
  );
}
