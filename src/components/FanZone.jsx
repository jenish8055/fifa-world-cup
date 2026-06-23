import React from 'react';
import { motion } from 'framer-motion';
import soundManager from '../utils/SoundManager';

const MARQUEE_ITEMS_1 = [
  { name: 'Brazil', flag: '🇧🇷' },
  { name: 'Argentina', flag: '🇦🇷' },
  { name: 'France', flag: '🇫🇷' },
  { name: 'Spain', flag: '🇪🇸' },
  { name: 'Germany', flag: '🇩🇪' },
  { name: 'Canada', flag: '🇨🇦' },
  { name: 'United States', flag: '🇺🇸' },
  { name: 'Mexico', flag: '🇲🇽' },
  { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { name: 'Italy', flag: '🇮🇹' }
];

const MARQUEE_ITEMS_2 = [
  { name: 'Portugal', flag: '🇵🇹' },
  { name: 'Netherlands', flag: '🇳🇱' },
  { name: 'Uruguay', flag: '🇺🇾' },
  { name: 'Croatia', flag: '🇭🇷' },
  { name: 'Morocco', flag: '🇲🇦' },
  { name: 'Japan', flag: '🇯🇵' },
  { name: 'South Korea', flag: '🇰🇷' },
  { name: 'Colombia', flag: '🇨🇴' },
  { name: 'Belgium', flag: '🇧🇪' },
  { name: 'Switzerland', flag: '🇨🇭' }
];

const REACTIONS = [
  { id: 1, user: '@SoccerFanatic', comment: 'Brazil is bringing the Joga Bonito to USA. 6th star loading! 🇧🇷⭐️', delay: 0 },
  { id: 2, user: '@LesBleus2026', comment: 'France looks absolutely unstoppable with this squad depth! 🇫🇷💪', delay: 1.5 },
  { id: 3, user: '@MessiGOAT', comment: 'Argentina defending their crown in North America. Believe in Scaloni! 🇦🇷👑', delay: 0.8 },
  { id: 4, user: '@ThreeLionsPride', comment: 'Kane and Bellingham are bringing it home this time, mark my words! 🏴󠁧󠁢󠁥󠁮󠁧󠁿🏆', delay: 2.2 },
  { id: 5, user: '@LaRojaFutbol', comment: 'Spain’s midfield control is second to none. Tick-tock tiki-taka! 🇪🇸⚽️', delay: 1.2 }
];

export default function FanZone() {
  
  const handleCardHover = () => {
    soundManager.triggerClick();
  };

  return (
    <section 
      id="fans" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      {/* Dynamic atmospheric light flare */}
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[#002b5b]/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-16 z-10 relative">
        
        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            GLOBAL VOICES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
            Fan Zone Pulse
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Connect with millions of fans across the globe. Real-time predictions, excitement, and football passion.
          </p>
        </div>

        {/* Double Infinite Marquee */}
        <div className="flex flex-col gap-6 w-full overflow-hidden py-4 border-y border-white/5 bg-white/2 select-none pointer-events-none">
          
          {/* Marquee Row 1 (Scrolls Left) */}
          <div className="flex w-max relative">
            <div className="animate-marquee flex items-center gap-12 text-sm sm:text-lg font-display font-black text-white/40 tracking-wider">
              {/* Duplicate array to create loop */}
              {[...MARQUEE_ITEMS_1, ...MARQUEE_ITEMS_1].map((item, idx) => (
                <span key={idx} className="flex items-center gap-2 hover:text-[#FFD700] transition-colors">
                  <span>{item.flag}</span>
                  <span className="uppercase">{item.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Marquee Row 2 (Scrolls Right) */}
          <div className="flex w-max relative">
            {/* Custom marquee scroll right */}
            <div 
              className="flex items-center gap-12 text-sm sm:text-lg font-display font-black text-white/40 tracking-wider animate-marquee"
              style={{ animationDirection: 'reverse', animationDuration: '40s' }}
            >
              {[...MARQUEE_ITEMS_2, ...MARQUEE_ITEMS_2].map((item, idx) => (
                <span key={idx} className="flex items-center gap-2 hover:text-[#FFD700] transition-colors">
                  <span>{item.flag}</span>
                  <span className="uppercase">{item.name}</span>
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Fan Reaction Cards floating grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4">
          {REACTIONS.map((react) => (
            <motion.div
              key={react.id}
              onMouseEnter={handleCardHover}
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 1.5, -1.5, 0] 
              }}
              transition={{
                repeat: Infinity,
                duration: 4.5 + react.delay,
                ease: 'easeInOut',
                delay: react.delay
              }}
              className="glass-card rounded-2xl p-5 border border-white/10 hover:border-[#FFD700]/30 flex flex-col justify-between min-h-[160px]"
            >
              {/* Card header */}
              <div className="flex items-center justify-between text-[10px] text-white/40 font-bold mb-4">
                <span>{react.user}</span>
                <span className="text-[#FFD700]">★ FAN VOTE</span>
              </div>

              {/* Comment text */}
              <p className="text-white/90 text-xs sm:text-sm font-light leading-relaxed mb-6">
                "{react.comment}"
              </p>

              {/* Action row */}
              <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[9px] text-white/30 tracking-wider uppercase">
                <span>12m ago</span>
                <span className="text-[#FFD700] hover:text-white transition-colors cursor-pointer clickable">♥ LIKE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
