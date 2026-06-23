import React, { useState, useEffect, useRef } from 'react';
import Trophy3D from './Trophy3D';
import soundManager from '../utils/SoundManager';
import { FaPlay } from 'react-icons/fa';

export default function CinematicLoader({ onComplete }) {
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showLights, setShowLights] = useState(false);
  const [lensFlash, setLensFlash] = useState(false);
  const canvasRef = useRef(null);

  // Initial consent click to start Web Audio API safely
  const handleStart = () => {
    soundManager.init();
    soundManager.triggerCheer();
    setStarted(true);
  };

  // Run progress counter
  useEffect(() => {
    if (!started) return;

    // Gradual stadium spotlight triggers
    const lightTimer = setTimeout(() => setShowLights(true), 800);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Trigger lens flash transition at 100%
          setLensFlash(true);
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        // Speed variation for realistic loading behavior
        const randInc = Math.random() > 0.7 ? 1 : 2;
        return Math.min(prev + randInc, 100);
      });
    }, 45);

    return () => {
      clearTimeout(lightTimer);
      clearInterval(interval);
    };
  }, [started, onComplete]);

  // Canvas particle stream effect (Golden dust)
  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let particles = [];
    const maxParticles = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 2 + 1;
        this.speedY = -(Math.random() * 1.5 + 0.5);
        this.speedX = Math.random() * 0.6 - 0.3;
        this.alpha = Math.random() * 0.5 + 0.3;
        this.hue = Math.random() * 10 + 40; // Gold colors (yellow-orange)
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha -= 0.002;
        if (this.alpha <= 0 || this.y < -10) {
          this.reset();
        }
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 50%, 0.8)`;
        ctx.fillStyle = `hsla(${this.hue}, 100%, 50%, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [started]);

  return (
    <div className="fixed inset-0 bg-[#050505] z-[999] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Volumetric Light Beams */}
      {started && showLights && (
        <div className="absolute inset-0 pointer-events-none transition-opacity duration-[3000ms] opacity-60">
          {/* Spotlight Left */}
          <div className="absolute top-[-10%] left-[20%] w-[150px] h-[150%] bg-gradient-to-b from-white/10 via-[#FFD700]/5 to-transparent rotate-[20deg] blur-2xl origin-top animate-pulse" style={{ animationDuration: '4s' }} />
          {/* Spotlight Right */}
          <div className="absolute top-[-10%] right-[20%] w-[150px] h-[150%] bg-gradient-to-b from-white/10 via-[#FFD700]/5 to-transparent -rotate-[20deg] blur-2xl origin-top animate-pulse" style={{ animationDuration: '6s' }} />
          
          {/* Ambient stadium backglow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[40%] rounded-full bg-[#002B5B]/20 blur-[120px]" />
        </div>
      )}

      {/* Floating golden dust canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Intro Consent Screen */}
      {!started ? (
        <div className="text-center z-50 flex flex-col items-center max-w-lg px-6 animate-fade-in">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-[#FFD700] tracking-wider mb-2 glow-gold uppercase">
            FIFA 2026
          </h1>
          <p className="text-white/60 tracking-widest text-xs uppercase mb-8">
            The Ultimate Digital Arena Experience
          </p>
          <button
            onClick={handleStart}
            className="clickable group relative px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#E5A900] text-black font-black tracking-widest text-xs sm:text-sm uppercase rounded-full shadow-[0_0_30px_rgba(255,215,0,0.4)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] transition-all duration-300 flex items-center gap-3 active:scale-95"
          >
            <FaPlay className="w-3 h-3 group-hover:scale-110 transition-transform" />
            ENTER THE TOURNAMENT
          </button>
          <p className="text-[10px] text-white/40 mt-4 tracking-wider uppercase">
            Headphones Recommended • Audio Experience Enabled
          </p>
        </div>
      ) : (
        /* Actual Loading Screen */
        <div className="flex flex-col items-center justify-between h-[85vh] w-full max-w-4xl py-12 z-20 px-6">
          <div className="text-center select-none">
            <h2 className="font-display font-bold text-lg sm:text-xl text-white/50 tracking-[0.4em] uppercase mb-1">
              UNITED 2026
            </h2>
            <p className="text-[#FFD700] font-light text-xs tracking-widest uppercase glow-gold">
              BUILDING THE WORLD STAGE
            </p>
          </div>

          {/* Centered 3D Trophy with dynamic rotation */}
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
            {/* Glowing ring under trophy */}
            <div className="absolute w-40 h-40 rounded-full bg-radial from-[#FFD700]/20 to-transparent blur-xl animate-pulse" />
            
            <Trophy3D 
              assembleProgress={progress / 100} 
              interactive={false} 
              cameraDistance={5.0} 
            />
          </div>

          {/* Football Field Loading Bar */}
          <div className="w-full max-w-md flex flex-col items-center gap-4">
            <div className="flex items-center justify-between w-full text-xs tracking-widest font-semibold text-white/60">
              <span>LOADING ARENA...</span>
              <span className="text-[#FFD700] glow-gold font-bold">{progress}%</span>
            </div>

            {/* Field Grid loading track */}
            <div className="relative w-full h-[18px] bg-[#002B5B]/30 border border-white/10 rounded-full p-[2px] overflow-hidden">
              
              {/* Football Field Center Line */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/20 z-0" />
              {/* Field Penalty Boxes */}
              <div className="absolute top-0 bottom-0 left-0 w-[12%] border-r border-y border-white/10 z-0" />
              <div className="absolute top-0 bottom-0 right-0 w-[12%] border-l border-y border-white/10 z-0" />

              {/* Progress fill (green lawn turf style) */}
              <div 
                className="h-full bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-100 relative z-10 flex items-center justify-end"
                style={{ width: `${progress}%` }}
              >
                {/* Micro spinning football rolling on edge */}
                <div 
                  className="w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-lg -mr-1"
                  style={{ transform: `rotate(${progress * 7.2}deg)` }}
                >
                  {/* Soccer panel representation */}
                  <span className="text-[7px] select-none text-black font-black">⚽</span>
                </div>
              </div>
            </div>

            <span className="text-[10px] text-white/30 tracking-widest text-center uppercase animate-pulse">
              HOSTED BY USA, CANADA & MEXICO
            </span>
          </div>
        </div>
      )}

      {/* Lens Flash Overlay (At 100%) */}
      <div 
        className={`absolute inset-0 bg-white transition-opacity duration-700 pointer-events-none z-[1000] ${
          lensFlash ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
