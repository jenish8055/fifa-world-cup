import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { id: 'teams', target: 48, label: 'QUALIFIED TEAMS', prefix: '', suffix: '', desc: 'Expanded from 32 teams for the biggest tournament ever.' },
  { id: 'matches', target: 104, label: 'TOTAL MATCHES', prefix: '', suffix: '', desc: 'More fixtures, drama, and action across three host nations.' },
  { id: 'fans', target: 3000000, label: 'LIVE SPECTATORS', prefix: '', suffix: '+', desc: 'Over three million tickets projected to be sold.' },
  { id: 'goals', target: 320, label: 'PROJECTED GOALS', prefix: '', suffix: '+', desc: 'Record goal tallies expected with the new group formats.' }
];

export default function StatsExperience() {
  const containerRef = useRef(null);

  return (
    <section 
      ref={containerRef}
      id="stats" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-radial from-[#B22222]/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16 z-10 relative">
        
        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            BY THE NUMBERS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
            Tournament Statistics
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            The largest sporting event in human history. Unified by three nations, scaling the boundaries of football.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

      </div>
    </section>
  );
}

// Sub-component for individual counting stat cards
function StatCard({ stat }) {
  const numberRef = useRef(null);

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return;

    const countObj = { value: 0 };
    
    // GSAP tween counting from 0 to target
    const anim = gsap.to(countObj, {
      value: stat.target,
      duration: 2.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom-=80px',
        toggleActions: 'play none none none'
      },
      onUpdate: () => {
        if (el) {
          // Format integers and large counts (e.g. 3,000,000)
          el.innerText = Math.round(countObj.value).toLocaleString();
        }
      }
    });

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
    };
  }, [stat]);

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 hover:border-[#FFD700]/30 text-center flex flex-col justify-between min-h-[220px]">
      <span className="text-[10px] text-white/50 tracking-[0.2em] font-bold uppercase select-none">
        {stat.label}
      </span>

      {/* Gigantic count display */}
      <div className="my-4 flex items-center justify-center font-display font-black text-5xl sm:text-6xl text-[#FFD700] glow-gold">
        <span>{stat.prefix}</span>
        <span ref={numberRef}>0</span>
        <span>{stat.suffix}</span>
      </div>

      <p className="text-white/60 text-xs leading-relaxed font-light">
        {stat.desc}
      </p>
    </div>
  );
}
