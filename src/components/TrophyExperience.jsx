import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Trophy3D from './Trophy3D';
import soundManager from '../utils/SoundManager';
import confetti from 'canvas-confetti';

gsap.registerPlugin(ScrollTrigger);

const ASSEMBLY_STEPS = [
  {
    step: 1,
    title: 'THE FOUNDATION',
    desc: 'Crafting the double malachite green rings and gold base bands. The anchor of global football excellence.',
    range: [0, 0.3]
  },
  {
    step: 2,
    title: 'THE GLORIOUS BODY',
    desc: 'Two stylized athlete figures emerging from the base, stretching upwards to cradle the entire world.',
    range: [0.3, 0.7]
  },
  {
    step: 3,
    title: 'THE GLOBAL SPHERE',
    desc: 'A pure golden Earth globe detailing host continents Canada, United States, and Mexico.',
    range: [0.7, 0.9]
  },
  {
    step: 4,
    title: 'THE CHAMPIONS GLORY',
    desc: 'The trophy stands assembled. Golden confetti explosions and global cheering fill the stadium!',
    range: [0.9, 1.0]
  }
];

export default function TrophyExperience() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  
  const [assembleProgress, setAssembleProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const hasCelebrated = useRef(false);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    // Timeline to scrub the assembly progress factor (0 to 1)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top top',
        end: '+=1500', // scroll height
        scrub: 0.5,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          setAssembleProgress(progress);

          // Find active text step based on scroll progress ranges
          const stepIdx = ASSEMBLY_STEPS.findIndex(
            (step) => progress >= step.range[0] && progress <= step.range[1]
          );
          if (stepIdx !== -1) {
            setActiveStep(stepIdx);
          }

          // Trigger victory celebration when fully assembled
          if (progress >= 0.95) {
            if (!hasCelebrated.current) {
              hasCelebrated.current = true;
              soundManager.triggerCheer();
              soundManager.triggerWhistle();
              
              // Spray gold fireworks
              confetti({
                particleCount: 120,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#FFD700', '#FFFFFF', '#002B5B']
              });
            }
          } else {
            // Reset state if they scroll back up
            hasCelebrated.current = false;
          }
        }
      }
    });

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative overflow-hidden w-full bg-[#050505] z-10">
      
      <div className="h-screen w-full flex items-center justify-center relative px-6">
        
        {/* Dynamic ambient backdrop aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-radial from-[#FFD700]/5 to-transparent blur-[120px] pointer-events-none" />

        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
          
          {/* Left Column: Descriptive texts */}
          <div className="md:col-span-5 text-left flex flex-col gap-6 order-2 md:order-1">
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-red-500 border border-red-500/30 px-2 py-0.5 rounded-full font-black tracking-widest uppercase animate-pulse">
                TROPHY ASSEMBLY
              </span>
              <span className="text-[10px] text-white/40 tracking-widest uppercase">
                SCROLL-DRIVEN ASSEMBLY
              </span>
            </div>

            <div className="relative h-44 overflow-hidden">
              {ASSEMBLY_STEPS.map((stepData, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    className={`absolute inset-0 flex flex-col gap-3 transition-all duration-500 transform ${
                      isActive 
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
                        : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                    }`}
                  >
                    <span className="font-display font-black text-xs text-[#FFD700] tracking-widest">
                      STAGE 0{stepData.step} • {stepData.title}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                      {stepData.title}
                    </h3>
                    <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">
                      {stepData.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Micro visual indicator nodes */}
            <div className="flex items-center gap-2 mt-4">
              {ASSEMBLY_STEPS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1 rounded-full transition-all duration-300 ${
                    activeStep === idx ? 'w-8 bg-[#FFD700]' : 'w-2.5 bg-white/20'
                  }`} 
                />
              ))}
            </div>
          </div>

          {/* Right Column: 3D Trophy canvas with scroll assembly progress */}
          <div className="md:col-span-7 h-[45vh] sm:h-[55vh] md:h-[65vh] w-full order-1 md:order-2 flex items-center justify-center relative">
            <Trophy3D 
              assembleProgress={assembleProgress} 
              interactive={false} 
              cameraDistance={3.5} 
            />
            
            {/* Visual shine flash behind when fully assembled */}
            <div 
              className={`absolute inset-0 bg-[#FFD700]/10 rounded-full blur-[100px] pointer-events-none transition-opacity duration-750 ${
                assembleProgress >= 0.95 ? 'opacity-100 scale-125' : 'opacity-0 scale-100'
              }`} 
            />
          </div>

        </div>

      </div>

    </div>
  );
}
