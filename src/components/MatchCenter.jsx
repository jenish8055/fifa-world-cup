import React, { useState, useEffect, useRef } from 'react';
import soundManager from '../utils/SoundManager';

const MATCHES = [
  {
    id: 1,
    team1: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rank: 4 },
    team2: { name: 'Brazil', flag: '🇧🇷', rank: 5 },
    stadium: 'MetLife Stadium, East Rutherford',
    group: 'Group F • Opening Week',
    featured: true,
  },
  {
    id: 2,
    team1: { name: 'United States', flag: '🇺🇸', rank: 16 },
    team2: { name: 'France', flag: '🇫🇷', rank: 2 },
    stadium: 'SoFi Stadium, Los Angeles',
    group: 'Group A • Matchday 2',
    featured: false,
  },
  {
    id: 3,
    team1: { name: 'Canada', flag: '🇨🇦', rank: 35 },
    team2: { name: 'Spain', flag: '🇪🇸', rank: 3 },
    stadium: 'BC Place, Vancouver',
    group: 'Group C • Matchday 3',
    featured: false,
  },
  {
    id: 4,
    team1: { name: 'Mexico', flag: '🇲🇽', rank: 15 },
    team2: { name: 'Argentina', flag: '🇦🇷', rank: 1 },
    stadium: 'Estadio Azteca, Mexico City',
    group: 'Group B • Matchday 2',
    featured: false,
  }
];

export default function MatchCenter() {
  const scrollContainerRef = useRef(null);

  // Countdown timer logic (starting at 2 hours, 15 minutes, 22 seconds)
  const [timeLeft, setTimeLeft] = useState(2 * 3600 + 15 * 60 + 22);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeLeft);

  // Netflix-style horizontal scroll buttons
  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    soundManager.triggerClick();
    const scrollAmount = 400;
    container.scrollTo({
      left: container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount),
      behavior: 'smooth'
    });
  };

  const handleCardHover = () => {
    soundManager.triggerWhistle();
  };

  return (
    <section 
      id="matches" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 z-10 relative">
        
        {/* Title row with controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
              UPCOMING SHOWDOWNS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
              Match Center Arena
            </h2>
          </div>

          {/* Slider actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="clickable w-12 h-12 rounded-full border border-white/10 hover:border-[#FFD700]/30 hover:bg-white/5 flex items-center justify-center text-white transition-all"
              aria-label="Previous Match"
            >
              ◀
            </button>
            <button
              onClick={() => scroll('right')}
              className="clickable w-12 h-12 rounded-full border border-white/10 hover:border-[#FFD700]/30 hover:bg-white/5 flex items-center justify-center text-white transition-all"
              aria-label="Next Match"
            >
              ▶
            </button>
          </div>
        </div>

        {/* Netflix-style horizontal sliding container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-4 px-2 no-scrollbar snap-x snap-mandatory scroll-smooth"
        >
          {MATCHES.map((match) => (
            <div 
              key={match.id}
              onMouseEnter={handleCardHover}
              className={`snap-center flex-shrink-0 w-[320px] sm:w-[420px] rounded-2xl glass-card relative overflow-hidden transition-all duration-300 ${
                match.featured ? 'border-[#FFD700]/40 shadow-[0_0_30px_rgba(255,215,0,0.1)]' : ''
              }`}
            >
              {/* Featured pulsing gold border tag */}
              {match.featured && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFD700] via-white to-[#FFD700] animate-pulse" />
              )}

              {/* Match Header */}
              <div className="p-5 border-b border-white/5 flex justify-between items-center text-xs tracking-wider font-semibold text-white/50 bg-white/2">
                <span>{match.group}</span>
                {match.featured && (
                  <span className="px-2 py-0.5 rounded bg-[#FFD700] text-black font-black text-[9px] uppercase animate-pulse">
                    MARQUEE
                  </span>
                )}
              </div>

              {/* Team Matchup Panels */}
              <div className="p-6 flex flex-col gap-6 items-center">
                <div className="flex items-center justify-between w-full px-4 select-none">
                  {/* Team 1 */}
                  <div className="flex flex-col items-center gap-2 w-1/3">
                    <span className="text-4xl sm:text-5xl drop-shadow-md">{match.team1.flag}</span>
                    <span className="text-sm font-bold text-white text-center truncate w-full">{match.team1.name}</span>
                    <span className="text-[9px] text-white/40">Rank #{match.team1.rank}</span>
                  </div>

                  {/* VS Emblem */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black text-[#FFD700] glow-gold">
                      VS
                    </div>
                  </div>

                  {/* Team 2 */}
                  <div className="flex flex-col items-center gap-2 w-1/3">
                    <span className="text-4xl sm:text-5xl drop-shadow-md">{match.team2.flag}</span>
                    <span className="text-sm font-bold text-white text-center truncate w-full">{match.team2.name}</span>
                    <span className="text-[9px] text-white/40">Rank #{match.team2.rank}</span>
                  </div>
                </div>

                {/* Stadium text */}
                <span className="text-[10px] text-white/40 uppercase tracking-widest text-center truncate w-full font-light px-2">
                  🏟 {match.stadium}
                </span>

                {/* Match Ticker/Countdown for Featured (England vs Brazil) */}
                {match.featured ? (
                  <div className="w-full flex flex-col items-center gap-2 mt-2 border-t border-white/5 pt-4">
                    <span className="text-[9px] text-red-500 font-bold tracking-[0.2em] uppercase animate-pulse">
                      LIVE COUNTDOWN TO KICKOFF
                    </span>
                    
                    {/* Time units boxes */}
                    <div className="flex items-center gap-4 select-none">
                      {/* Hours */}
                      <div className="flex flex-col items-center">
                        <div className="bg-white/5 border border-[#FFD700]/30 text-white font-bold text-xl sm:text-2xl w-12 sm:w-14 h-12 sm:h-14 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.05)]">
                          {hours}
                        </div>
                        <span className="text-[9px] text-white/40 mt-1 uppercase font-semibold">Hours</span>
                      </div>
                      
                      <span className="text-[#FFD700] text-xl font-bold -mt-4">:</span>

                      {/* Minutes */}
                      <div className="flex flex-col items-center">
                        <div className="bg-white/5 border border-[#FFD700]/30 text-white font-bold text-xl sm:text-2xl w-12 sm:w-14 h-12 sm:h-14 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.05)]">
                          {minutes}
                        </div>
                        <span className="text-[9px] text-white/40 mt-1 uppercase font-semibold">Minutes</span>
                      </div>

                      <span className="text-[#FFD700] text-xl font-bold -mt-4">:</span>

                      {/* Seconds */}
                      <div className="flex flex-col items-center">
                        <div className="bg-white/5 border border-red-500/30 text-red-500 font-bold text-xl sm:text-2xl w-12 sm:w-14 h-12 sm:h-14 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(178,34,34,0.05)]">
                          {seconds}
                        </div>
                        <span className="text-[9px] text-red-400 mt-1 uppercase font-semibold">Seconds</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard Match Ticket Action Button */
                  <button 
                    onClick={() => soundManager.triggerClick()}
                    className="clickable w-full mt-4 py-2.5 bg-white/5 hover:bg-[#FFD700] hover:text-black border border-white/10 hover:border-transparent text-white text-xs font-bold tracking-widest uppercase rounded-lg transition-all duration-300"
                  >
                    ACQUIRE TICKETS
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
