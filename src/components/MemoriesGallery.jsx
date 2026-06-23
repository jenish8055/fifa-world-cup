import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import soundManager from '../utils/SoundManager';

const MEMORIES = [
  {
    id: 1,
    title: 'Pelé’s Magic',
    year: '1970',
    host: 'Mexico',
    desc: 'The historic peak of Joga Bonito. Pelé leads Brazil to their third title, cementing their legacy in Mexico City’s Estadio Azteca.',
    grad: 'from-emerald-600 via-teal-900 to-emerald-950',
    icon: '🇧🇷',
    vector: '⚽️👑'
  },
  {
    id: 2,
    title: 'Maradona’s Hand of God',
    year: '1986',
    host: 'Mexico',
    desc: 'Diego Maradona scores the most controversial and the most beautiful goals in World Cup history against England within 4 minutes.',
    grad: 'from-amber-600 via-yellow-700 to-amber-950',
    icon: '🇦🇷',
    vector: '🖐⚽️'
  },
  {
    id: 3,
    title: 'Messi’s Coronation',
    year: '2022',
    host: 'Qatar',
    desc: 'The ultimate fairytale. Lionel Messi lifts the World Cup trophy in Lusail, completing football after an epic penalty shootout against France.',
    grad: 'from-sky-500 via-indigo-900 to-sky-950',
    icon: '🇦🇷',
    vector: '👑🏆'
  },
  {
    id: 4,
    title: 'The First Ever Stage',
    year: '1930',
    host: 'Uruguay',
    desc: 'Thirteen nations gather in Montevideo for the first-ever World Cup. Uruguay emerges victorious, defeating Argentina 4-2 in the final.',
    grad: 'from-slate-600 via-neutral-800 to-slate-950',
    icon: '🇺🇾',
    vector: '⚓️⚽️'
  },
  {
    id: 5,
    title: 'United Host Alliance',
    year: '2026',
    host: 'USA, Canada, Mexico',
    desc: 'The biggest expansion in football history. 48 nations join forces across three sovereign nations to crown the next world champion.',
    grad: 'from-red-600 via-blue-900 to-emerald-900',
    icon: '🌎',
    vector: '🍁🦅🌵'
  },
  {
    id: 6,
    title: 'The Tiki-Taka Triumph',
    year: '2010',
    host: 'South Africa',
    desc: 'Spain’s midfield orchestrators conquer the world in Johannesburg, scoring an extra-time winner against Netherlands for Spain’s first star.',
    grad: 'from-rose-600 via-red-900 to-rose-950',
    icon: '🇪🇸',
    vector: '💫🛡'
  }
];

export default function MemoriesGallery() {
  const [activePhoto, setActivePhoto] = useState(null);

  const handleCardClick = (memory) => {
    soundManager.triggerClick();
    setActivePhoto(memory);
  };

  const handleClose = () => {
    soundManager.triggerClick();
    setActivePhoto(null);
  };

  return (
    <section 
      id="memories" 
      className="relative w-full bg-[#050505] py-20 px-6 overflow-hidden border-t border-white/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 z-10 relative">
        
        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            HISTORIC MOMENTS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-1">
            World Cup Memories
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Click on cards to enlarge historical descriptions and trace the legends who shaped the beautiful game.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {MEMORIES.map((memory) => (
            <div
              key={memory.id}
              onClick={() => handleCardClick(memory)}
              className="break-inside-avoid w-full glass-card rounded-2xl p-5 cursor-pointer clickable select-none overflow-hidden relative group flex flex-col gap-4 min-h-[220px]"
            >
              {/* Dynamic shining light sweep overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              
              {/* Colored abstract canvas background with vector icons */}
              <div className={`w-full h-32 rounded-xl bg-gradient-to-tr ${memory.grad} flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-102 transition-all duration-300`}>
                <span className="text-4xl drop-shadow-lg select-none group-hover:scale-110 transition-transform duration-500">
                  {memory.vector}
                </span>
                <div className="absolute bottom-2 right-2 text-xl drop-shadow">
                  {memory.icon}
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="flex flex-col gap-1 text-left">
                <span className="text-[10px] text-[#FFD700] font-black tracking-widest uppercase">
                  {memory.year} • HOSTED BY {memory.host}
                </span>
                <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FFD700] transition-colors">
                  {memory.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mt-1">
                  {memory.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-[1000] flex items-center justify-center p-6 cursor-pointer"
            >
              {/* Modal Container */}
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                onClick={(e) => e.stopPropagation()} // prevent close
                className="w-full max-w-2xl bg-[#050505] border border-white/10 rounded-2xl overflow-hidden relative cursor-default"
              >
                {/* Large header art panel */}
                <div className={`w-full h-64 bg-gradient-to-tr ${activePhoto.grad} flex items-center justify-center relative`}>
                  <span className="text-6xl drop-shadow-2xl select-none">
                    {activePhoto.vector}
                  </span>
                  <span className="absolute bottom-4 right-6 text-4xl select-none">
                    {activePhoto.icon}
                  </span>

                  {/* Close button */}
                  <button 
                    onClick={handleClose}
                    className="clickable absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 hover:bg-black/80 flex items-center justify-center text-white border border-white/10"
                    aria-label="Close Lightbox"
                  >
                    ✕
                  </button>
                </div>

                {/* Body texts */}
                <div className="p-8 text-left flex flex-col gap-4">
                  <span className="text-[10px] text-[#FFD700] font-black tracking-widest uppercase">
                    FIFA World Cup {activePhoto.year} • Host: {activePhoto.host}
                  </span>
                  
                  <h3 className="font-display font-bold text-3xl text-white">
                    {activePhoto.title}
                  </h3>

                  <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed border-l-2 border-[#FFD700] pl-4">
                    {activePhoto.desc}
                  </p>

                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={handleClose}
                      className="clickable px-6 py-2.5 bg-[#FFD700] hover:bg-[#FFF066] text-black font-bold tracking-widest text-xs uppercase rounded-full"
                    >
                      RETURN TO ARCHIVE
                    </button>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
