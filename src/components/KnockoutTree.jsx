import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import soundManager from '../utils/SoundManager';

gsap.registerPlugin(ScrollTrigger);

const BRACKET_DATA = {
  quarters: [
    { id: 'q1', teamA: { name: 'Argentina', flag: '🇦🇷', score: 2 }, teamB: { name: 'Germany', flag: '🇩🇪', score: 1 }, winner: 'Argentina' },
    { id: 'q2', teamA: { name: 'Brazil', flag: '🇧🇷', score: 3 }, teamB: { name: 'Spain', flag: '🇪🇸', score: 2 }, winner: 'Brazil' },
    { id: 'q3', teamA: { name: 'France', flag: '🇫🇷', score: 2 }, teamB: { name: 'Portugal', flag: '🇵🇹', score: 0 }, winner: 'France' },
    { id: 'q4', teamA: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', score: 1 }, teamB: { name: 'USA', flag: '🇺🇸', score: 0 }, winner: 'England' }
  ],
  semis: [
    { id: 's1', teamA: { name: 'Argentina', flag: '🇦🇷', score: 1 }, teamB: { name: 'Brazil', flag: '🇧🇷', score: 0 }, winner: 'Argentina' },
    { id: 's2', teamA: { name: 'France', flag: '🇫🇷', score: 2 }, teamB: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', score: 3 }, winner: 'England' }
  ],
  final: [
    { id: 'f1', teamA: { name: 'Argentina', flag: '🇦🇷', score: 0 }, teamB: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', score: 0 }, winner: null } // Awaiting kickoff
  ]
};

export default function KnockoutTree() {
  const sectionRef = useRef(null);
  
  // Refs for SVG paths to animate dash offsets
  const pathRef1 = useRef(null);
  const pathRef2 = useRef(null);
  const pathRef3 = useRef(null);
  const pathRef4 = useRef(null);

  useEffect(() => {
    const paths = [pathRef1.current, pathRef2.current, pathRef3.current, pathRef4.current];
    
    // Animate lines drawing themselves on scroll
    paths.forEach((path) => {
      if (!path) return;
      
      const length = path.getTotalLength();
      
      // Initialize dash array properties
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          end: 'bottom bottom',
          scrub: 1,
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === sectionRef.current) trigger.kill();
      });
    };
  }, []);

  const handleNodeHover = () => {
    soundManager.triggerWhistle();
  };

  return (
    <section 
      ref={sectionRef}
      id="knockout" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      {/* Space grid theme glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#002b5b]/10 blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16 z-10 relative">
        
        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            KNOCKOUT ROAD
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
            Tournament Finals Tree
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Witness the final road draw itself as you scroll down. Hover over matches to check game summaries.
          </p>
        </div>

        {/* Tree flow container */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-6 overflow-x-auto pb-6 pt-4 no-scrollbar">
          
          {/* Quarterfinals Column */}
          <div className="flex flex-col gap-8 w-full max-w-xs">
            <span className="text-[10px] text-[#FFD700] tracking-widest font-black uppercase text-center border-b border-white/5 pb-2">
              QUARTERFINALS
            </span>
            {BRACKET_DATA.quarters.map((match) => (
              <div 
                key={match.id}
                onMouseEnter={handleNodeHover}
                className="glass-card rounded-xl p-4 flex flex-col gap-2 relative border border-white/10 hover:border-[#FFD700]/30"
              >
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span>{match.teamA.flag}</span>
                    <span className={`font-semibold ${match.winner === match.teamA.name ? 'text-white' : 'text-white/50'}`}>
                      {match.teamA.name}
                    </span>
                  </div>
                  <span className="font-bold text-white/90">{match.teamA.score}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-white/5 pt-2">
                  <div className="flex items-center gap-2">
                    <span>{match.teamB.flag}</span>
                    <span className={`font-semibold ${match.winner === match.teamB.name ? 'text-white' : 'text-white/50'}`}>
                      {match.teamB.name}
                    </span>
                  </div>
                  <span className="font-bold text-white/90">{match.teamB.score}</span>
                </div>
              </div>
            ))}
          </div>

          {/* SVG Connector Column 1 */}
          <div className="hidden lg:block w-16 h-[400px] relative select-none pointer-events-none">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 400" fill="none">
              {/* Path 1: Match 1 & 2 to Semi 1 */}
              <path 
                ref={pathRef1}
                d="M0 60 H 32 V 160 H 64 M0 160 H 32 V 160" 
                stroke="#FFD700" 
                strokeWidth="2" 
                strokeOpacity="0.4"
              />
              <path 
                ref={pathRef2}
                d="M0 240 H 32 V 340 H 64 M0 340 H 32 V 340" 
                stroke="#FFD700" 
                strokeWidth="2" 
                strokeOpacity="0.4"
              />
            </svg>
          </div>

          {/* Semifinals Column */}
          <div className="flex flex-col gap-24 w-full max-w-xs justify-around py-12">
            <span className="text-[10px] text-[#FFD700] tracking-widest font-black uppercase text-center border-b border-white/5 pb-2">
              SEMIFINALS
            </span>
            {BRACKET_DATA.semis.map((match) => (
              <div 
                key={match.id}
                onMouseEnter={handleNodeHover}
                className="glass-card rounded-xl p-4 flex flex-col gap-2 relative border border-[#FFD700]/20 hover:border-[#FFD700]/50"
              >
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span>{match.teamA.flag}</span>
                    <span className={`font-semibold ${match.winner === match.teamA.name ? 'text-white' : 'text-white/50'}`}>
                      {match.teamA.name}
                    </span>
                  </div>
                  <span className="font-bold text-white/90">{match.teamA.score}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-white/5 pt-2">
                  <div className="flex items-center gap-2">
                    <span>{match.teamB.flag}</span>
                    <span className={`font-semibold ${match.winner === match.teamB.name ? 'text-white' : 'text-white/50'}`}>
                      {match.teamB.name}
                    </span>
                  </div>
                  <span className="font-bold text-white/90">{match.teamB.score}</span>
                </div>
              </div>
            ))}
          </div>

          {/* SVG Connector Column 2 */}
          <div className="hidden lg:block w-16 h-[400px] relative select-none pointer-events-none">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 400" fill="none">
              {/* Path 2: Semis to Finals */}
              <path 
                ref={pathRef3}
                d="M0 120 H 32 V 220 H 64" 
                stroke="#FFD700" 
                strokeWidth="2.5" 
                strokeOpacity="0.6"
              />
              <path 
                ref={pathRef4}
                d="M0 300 H 32 V 220 H 64" 
                stroke="#FFD700" 
                strokeWidth="2.5" 
                strokeOpacity="0.6"
              />
            </svg>
          </div>

          {/* Finals Column */}
          <div className="flex flex-col gap-8 w-full max-w-xs justify-center py-20">
            <span className="text-[10px] text-red-500 tracking-widest font-black uppercase text-center border-b border-white/5 pb-2 animate-pulse">
              WORLD CHAMPIONSHIP FINAL
            </span>
            {BRACKET_DATA.final.map((match) => (
              <div 
                key={match.id}
                onMouseEnter={handleNodeHover}
                className="glass-card rounded-xl p-6 flex flex-col gap-3 relative border-[2px] border-red-500/30 shadow-[0_0_25px_rgba(178,34,34,0.1)] hover:border-[#FFD700]/50"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-red-600 text-white text-[8px] font-black rounded-full uppercase tracking-widest">
                  AWAITING FINAL
                </div>
                
                <div className="flex justify-between items-center text-sm mt-2">
                  <div className="flex items-center gap-2.5">
                    <span>{match.teamA.flag}</span>
                    <span className="font-bold text-white">{match.teamA.name}</span>
                  </div>
                  <span className="font-black text-white/40">TBD</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-white/5 pt-3">
                  <div className="flex items-center gap-2.5">
                    <span>{match.teamB.flag}</span>
                    <span className="font-bold text-white">{match.teamB.name}</span>
                  </div>
                  <span className="font-black text-white/40">TBD</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
