import React, { useState } from 'react';
import { motion } from 'framer-motion';
import soundManager from '../utils/SoundManager';

const GROUPS_DATA = {
  'Group A': [
    { pos: 1, team: 'United States', flag: '🇺🇸', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 2, team: 'Colombia', flag: '🇨🇴', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 3, team: 'Switzerland', flag: '🇨🇭', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 4, team: 'Cameroon', flag: '🇨🇲', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 }
  ],
  'Group B': [
    { pos: 1, team: 'Argentina', flag: '🇦🇷', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 2, team: 'Netherlands', flag: '🇳🇱', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 3, team: 'Algeria', flag: '🇩🇿', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 4, team: 'Australia', flag: '🇦🇺', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 }
  ],
  'Group C': [
    { pos: 1, team: 'Mexico', flag: '🇲🇽', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 2, team: 'Italy', flag: '🇮🇹', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 3, team: 'Japan', flag: '🇯🇵', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 4, team: 'Nigeria', flag: '🇳🇬', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 }
  ],
  'Group D': [
    { pos: 1, team: 'Canada', flag: '🇨🇦', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 2, team: 'Portugal', flag: '🇵🇹', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 3, team: 'South Korea', flag: '🇰🇷', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 },
    { pos: 4, team: 'Morocco', flag: '🇲🇦', p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0 }
  ]
};

export default function GroupsExperience() {
  const [selectedGroup, setSelectedGroup] = useState(null);

  const groupKeys = Object.keys(GROUPS_DATA);

  // Framer Motion animation configs
  const cardVariants = {
    offscreen: { opacity: 0, y: 50 },
    onscreen: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        bounce: 0.2,
        duration: 0.8
      }
    }
  };

  const tableContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  const handleGroupClick = (groupKey) => {
    soundManager.triggerClick();
    setSelectedGroup(selectedGroup === groupKey ? null : groupKey);
  };

  return (
    <section 
      id="groups" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      {/* Background visual light leak */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[#B22222]/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 z-10 relative">
        
        {/* Title and stats summary */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            TOURNAMENT GROUPS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
            Group Stages Standings
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Click on any group card to expand the live standings and analyze match points stats.
          </p>
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groupKeys.map((groupKey) => {
            const teams = GROUPS_DATA[groupKey];
            const isExpanded = selectedGroup === groupKey;

            return (
              <motion.div
                key={groupKey}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, margin: '-100px' }}
                variants={cardVariants}
                onClick={() => handleGroupClick(groupKey)}
                className={`glass-card rounded-2xl p-5 cursor-pointer clickable select-none relative overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                  isExpanded ? 'lg:col-span-2 border-[#FFD700]/30 shadow-[0_0_20px_rgba(255,215,0,0.05)]' : ''
                }`}
              >
                {/* Visual Top Glow */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent" />

                {/* Group Title and Expansion Indicator */}
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                  <h3 className="font-display font-bold text-lg text-white">
                    {groupKey}
                  </h3>
                  <span className="text-[10px] text-[#FFD700] tracking-widest font-black uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                    {isExpanded ? 'COLLAPSE Standings' : 'EXPAND Stands'}
                  </span>
                </div>

                {/* Simplified preview mode */}
                {!isExpanded ? (
                  <div className="flex flex-col gap-3">
                    {teams.map((team, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2.5 truncate">
                          <span className="text-[#FFD700] font-black text-xs">{idx + 1}</span>
                          <span className="text-xl">{team.flag}</span>
                          <span className="text-white/80 font-medium truncate">{team.team}</span>
                        </div>
                        <span className="text-xs text-white/40 font-bold">0 PTS</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Expanded full table mode */
                  <motion.div
                    variants={tableContainerVariants}
                    initial="hidden"
                    animate="show"
                    className="w-full overflow-x-auto"
                  >
                    <table className="w-full text-left text-xs text-white/70 min-w-[340px]">
                      <thead>
                        <tr className="border-b border-white/10 text-white/40 font-bold uppercase text-[9px] tracking-wider">
                          <th className="py-2 pr-2">POS</th>
                          <th className="py-2 pr-6">TEAM</th>
                          <th className="py-2 text-center">P</th>
                          <th className="py-2 text-center">W</th>
                          <th className="py-2 text-center">D</th>
                          <th className="py-2 text-center">L</th>
                          <th className="py-2 text-center">GD</th>
                          <th className="py-2 text-center">PTS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teams.map((team, idx) => (
                          <motion.tr 
                            key={idx} 
                            variants={rowVariants}
                            className="border-b border-white/5 hover:bg-white/2"
                          >
                            {/* Position */}
                            <td className="py-3 font-black text-[#FFD700]">{idx + 1}</td>
                            {/* Flag & Team Name */}
                            <td className="py-3 flex items-center gap-2 pr-4">
                              <span className="text-lg">{team.flag}</span>
                              <span className="font-semibold text-white truncate max-w-[120px]">{team.team}</span>
                            </td>
                            {/* Matches Played */}
                            <td className="py-3 text-center">{team.p}</td>
                            {/* Won */}
                            <td className="py-3 text-center text-emerald-400">{team.w}</td>
                            {/* Draw */}
                            <td className="py-3 text-center">{team.d}</td>
                            {/* Lost */}
                            <td className="py-3 text-center text-red-400">{team.l}</td>
                            {/* Goal Difference */}
                            <td className="py-3 text-center font-mono">{team.gd >= 0 ? `+${team.gd}` : team.gd}</td>
                            {/* Points */}
                            <td className="py-3 text-center text-white font-bold">{team.pts}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}

                {/* Footnote */}
                <div className="mt-4 pt-2 border-t border-white/5 text-[9px] text-white/30 tracking-wider uppercase select-none">
                  Top 2 Advance + 8 Best 3rd Placers
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
