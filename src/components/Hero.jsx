import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Trophy3D from './Trophy3D';
import soundManager from '../utils/SoundManager';
import confetti from 'canvas-confetti';

export default function Hero() {
  const enterBtnRef = useRef(null);
  const watchBtnRef = useRef(null);

  // Magnetic button physics
  const handleMagnetMove = (e, ref) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  };

  const handleMagnetLeave = (ref) => {
    const btn = ref.current;
    if (!btn) return;
    btn.style.transform = 'translate(0px, 0px)';
  };

  // Sound triggers
  const handleHover = () => {
    soundManager.triggerWhistle();
  };

  const handleWatchHover = () => {
    soundManager.triggerClick();
  };

  const handleCTAClick = () => {
    soundManager.triggerCheer();
    
    // Gold confetti spray on entering tournament
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FFD700', '#FFFFFF', '#002B5B']
    });

    // Scroll to countries globe
    const target = document.getElementById('globe');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWatchClick = () => {
    soundManager.triggerClick();
    const target = document.getElementById('stadiums');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants for letters
  const headingWord = "FIFA";
  const headingWord2 = "WORLD CUP";
  const headingWord3 = "2026";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.3, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        damping: 10,
        stiffness: 100
      }
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between items-center bg-[#050505] overflow-hidden pt-28 pb-16 px-6"
    >
      {/* Dynamic 3D Stadium atmospheric background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        {/* Dynamic lights */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#002B5B]/30 blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#B22222]/15 blur-[150px] animate-pulse" style={{ animationDuration: '6s' }} />
        
        {/* Particle/smoke flow overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050505]" />
      </div>

      {/* Main Grid: Left is Text, Center/Right is 3D Canvas */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 my-auto">
        
        {/* Heading Title Reveal */}
        <div className="lg:col-span-6 text-center lg:text-left flex flex-col justify-center order-2 lg:order-1 select-none">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-1 font-display font-black tracking-tighter"
          >
            {/* FIFA */}
            <div className="flex justify-center lg:justify-start gap-[2px]">
              {headingWord.split("").map((char, index) => (
                <motion.span 
                  key={index}
                  variants={letterVariants}
                  className="text-5xl sm:text-7xl md:text-8xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* WORLD CUP */}
            <div className="flex justify-center lg:justify-start gap-[2px] leading-tight">
              {headingWord2.split("").map((char, index) => (
                <motion.span 
                  key={index}
                  variants={letterVariants}
                  className="text-6xl sm:text-8xl md:text-9xl text-[#FFD700] glow-gold drop-shadow-[0_0_30px_rgba(255,215,0,0.4)]"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>

            {/* 2026 */}
            <div className="flex justify-center lg:justify-start gap-[2px] leading-none">
              {headingWord3.split("").map((char, index) => (
                <motion.span 
                  key={index}
                  variants={letterVariants}
                  className="text-5xl sm:text-7xl md:text-8xl text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-white/60 text-sm sm:text-base md:text-lg max-w-md mt-6 tracking-wide font-light mx-auto lg:mx-0"
          >
            Experience the host nations — Canada, Mexico, and the United States — in a unified tournament that redefines global football.
          </motion.p>
        </div>

        {/* Dynamic 3D Trophy Side */}
        <div className="lg:col-span-6 h-[40vh] sm:h-[50vh] lg:h-[65vh] w-full order-1 lg:order-2 flex items-center justify-center relative">
          {/* Neon background circle behind trophy */}
          <div className="absolute w-[60%] h-[60%] rounded-full bg-[#002B5B]/30 blur-[60px] animate-pulse" />
          
          <Trophy3D 
            assembleProgress={1.0} 
            interactive={true} 
            cameraDistance={3.8} 
          />
        </div>

      </div>

      {/* CTA Buttons - Magnetic */}
      <div className="flex flex-col sm:flex-row gap-6 items-center justify-center z-10 w-full">
        {/* ENTER THE TOURNAMENT */}
        <div 
          className="relative transition-transform duration-200 ease-out"
          onMouseMove={(e) => handleMagnetMove(e, enterBtnRef)}
          onMouseLeave={() => handleMagnetLeave(enterBtnRef)}
        >
          <button
            ref={enterBtnRef}
            onClick={handleCTAClick}
            onMouseEnter={handleHover}
            className="clickable min-w-[240px] px-8 py-4 bg-[#FFD700] hover:bg-[#FFF066] text-black font-black tracking-widest text-xs sm:text-sm uppercase rounded-full shadow-[0_0_30px_rgba(255,215,0,0.3)] transition-all duration-300 transform active:scale-95"
          >
            ENTER THE TOURNAMENT
          </button>
        </div>

        {/* WATCH THE JOURNEY */}
        <div 
          className="relative transition-transform duration-200 ease-out"
          onMouseMove={(e) => handleMagnetMove(e, watchBtnRef)}
          onMouseLeave={() => handleMagnetLeave(watchBtnRef)}
        >
          <button
            ref={watchBtnRef}
            onClick={handleWatchClick}
            onMouseEnter={handleWatchHover}
            className="clickable min-w-[240px] px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold tracking-widest text-xs sm:text-sm uppercase rounded-full border border-white/25 hover:border-[#FFD700]/50 transition-all duration-300 transform active:scale-95"
          >
            WATCH THE JOURNEY
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-50 z-10 animate-bounce">
        <span className="text-[10px] tracking-[0.2em] font-semibold text-white/50">SCROLL DOWN</span>
        <div className="w-[1px] h-6 bg-white/30" />
      </div>

    </section>
  );
}
