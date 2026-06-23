import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import soundManager from '../utils/SoundManager';

gsap.registerPlugin(ScrollTrigger);

const STADIUMS = [
  {
    name: 'Estadio Azteca',
    country: 'Mexico',
    flag: '🇲🇽',
    city: 'Mexico City',
    capacity: '87,523',
    matches: 'Opening Match & Multi-round Stages',
    history: 'First stadium to host two FIFA World Cup Finals (1970 with Pelé, 1986 with Maradona). A historic cathedral of world football.',
    colorGrad: 'from-emerald-950 via-teal-900 to-emerald-900',
    primaryColor: '#004B23'
  },
  {
    name: 'BC Place',
    country: 'Canada',
    flag: '🇨🇦',
    city: 'Vancouver',
    capacity: '54,500',
    matches: 'Group Stage & Round of 32',
    history: 'A state-of-the-art facility featuring a retractable roof and a massive center-hung scoreboard. Celebrated for its energetic atmosphere.',
    colorGrad: 'from-rose-950 via-red-950 to-rose-900',
    primaryColor: '#B22222'
  },
  {
    name: 'MetLife Stadium',
    country: 'United States',
    flag: '🇺🇸',
    city: 'New York New Jersey',
    capacity: '82,500',
    matches: 'World Cup Final 2026 & Knockout Rounds',
    history: 'A grand multi-purpose coliseum at the gates of NYC. Chosen to host the ultimate showdown of the 2026 World Cup.',
    colorGrad: 'from-blue-950 via-indigo-950 to-blue-900',
    primaryColor: '#002B5B'
  }
];

export default function StadiumJourney() {
  const triggerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const scroll = scrollRef.current;
    if (!trigger || !scroll) return;

    // Pin section and translate container horizontally
    const pin = gsap.fromTo(scroll, 
      { x: 0 },
      {
        x: '-200vw', // 3 slides: 0vw, -100vw, -200vw
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          start: 'top top',
          end: '+=2000', // scroll scrollbar length
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Can sound check or trigger micro whistles/click sounds on slide transition points
            const currentSlide = Math.round(self.progress * 2);
            // Log active slide indices if needed
          }
        }
      }
    );

    return () => {
      if (pin.scrollTrigger) pin.scrollTrigger.kill();
    };
  }, []);

  const handleCardEnter = () => {
    soundManager.triggerClick();
  };

  return (
    <div ref={triggerRef} className="relative overflow-hidden w-full bg-[#050505] z-10">
      
      {/* Horizontal Slides track */}
      <div 
        ref={scrollRef} 
        className="flex w-[300vw] h-screen items-center"
      >
        {STADIUMS.map((stadium, idx) => (
          <div 
            key={idx} 
            className={`w-screen h-screen flex items-center justify-center relative bg-gradient-to-tr ${stadium.colorGrad} px-6 overflow-hidden`}
          >
            {/* Visual Vector Grid Backdrop mimicking volumetric beams */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] border-[2px] border-dashed border-white/20 rounded-full animate-spin-slow" />
            </div>

            {/* Stadium Abstract Schematic Art (CSS stylized layout) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vh] h-[70vh] pointer-events-none opacity-20 border border-white/10 rounded-full flex items-center justify-center">
              <div className="w-[85%] h-[85%] border border-white/5 rounded-full flex items-center justify-center">
                <div className="w-[70%] h-[70%] border border-white/5 rounded-full flex items-center justify-center">
                  {/* Field line in center */}
                  <div className="w-full h-[1px] bg-white/10" />
                </div>
              </div>
            </div>

            {/* Content Flexbox */}
            <div 
              onMouseEnter={handleCardEnter}
              className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10"
            >
              {/* Giant Country Text Background */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none text-[15vw] font-black text-white/5 font-display text-center leading-none tracking-widest uppercase">
                {stadium.country}
              </div>

              {/* Left Column: Visual card with stadium outline */}
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-sm aspect-square glass-card rounded-3xl p-6 flex flex-col justify-between items-center relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="text-5xl select-none">{stadium.flag}</span>
                  </div>

                  {/* Vector illustration representing the stadium shape */}
                  <div className="w-full h-48 flex items-center justify-center relative mt-6">
                    {/* Ring stadium outline */}
                    <div className="w-36 h-24 border-[3px] border-[#FFD700] rounded-full group-hover:scale-110 transition-transform duration-700 flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.2)]">
                      {/* Inner turf */}
                      <div className="w-24 h-14 bg-emerald-500/20 border border-dashed border-white/40 rounded-full flex items-center justify-center">
                        <span className="text-[10px] text-white/60 font-bold font-display">FIELD</span>
                      </div>
                    </div>
                    {/* Volumetric spot lights */}
                    <div className="absolute top-0 left-4 w-1 h-20 bg-gradient-to-b from-white/30 to-transparent rotate-[30deg] origin-top blur-[1px]" />
                    <div className="absolute top-0 right-4 w-1 h-20 bg-gradient-to-b from-white/30 to-transparent -rotate-[30deg] origin-top blur-[1px]" />
                  </div>

                  <div className="text-center w-full mt-4">
                    <span className="text-[10px] text-[#FFD700] tracking-[0.3em] font-black uppercase glow-gold">
                      CAPACITY
                    </span>
                    <h4 className="text-3xl font-display font-black text-white leading-none mt-1">
                      {stadium.capacity}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative details */}
              <div className="md:col-span-7 text-left flex flex-col gap-4">
                <span className="text-xs text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
                  JOURNEY STOP {idx + 1}/3
                </span>
                
                <h3 className="font-display font-black text-4xl sm:text-6xl text-white tracking-tight">
                  {stadium.name}
                </h3>
                
                <p className="text-white/40 text-xs sm:text-sm uppercase tracking-widest font-semibold flex items-center gap-2">
                  <span>📍 {stadium.city}</span>
                  <span>•</span>
                  <span>{stadium.country}</span>
                </p>

                <p className="text-white/80 text-sm sm:text-base font-light leading-relaxed border-l-2 border-[#FFD700] pl-4 py-1">
                  {stadium.history}
                </p>

                {/* Fixtures box */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-1 mt-2">
                  <span className="text-[10px] text-white/50 tracking-wider font-bold uppercase">
                    SCHEDULED FIXTURES
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {stadium.matches}
                  </span>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Quick dots panel indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-4 bg-black/40 border border-white/10 rounded-full px-4 py-2 select-none">
        <span className="text-[10px] text-[#FFD700] font-black mr-2 uppercase">SCROLL DOCK</span>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#004B23] border border-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#B22222] border border-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#002B5B] border border-white/20" />
        </div>
      </div>

    </div>
  );
}
