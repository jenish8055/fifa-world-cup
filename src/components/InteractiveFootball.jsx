import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 3D Ball Model inside Canvas
function SoccerBall({ scrollPercent }) {
  const ballRef = useRef();

  // Generate procedural soccer ball leather panel texture
  const ballTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base leather color (white/off-white)
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, 512, 512);

    // Draw lines/stitches
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 6;

    // Draw classic black pentagons
    ctx.fillStyle = '#111111';
    
    // Coordinates for 12 pentagons mapped onto canvas
    const points = [
      [80, 80], [256, 50], [432, 80],
      [50, 256], [256, 256], [462, 256],
      [80, 432], [256, 462], [432, 432]
    ];

    points.forEach(([x, y]) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(angle) * 45;
        const py = y + Math.sin(angle) * 45;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // Stitch details
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(angle) * 45;
        const py = y + Math.sin(angle) * 45;
        ctx.moveTo(x, y);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame(() => {
    if (ballRef.current) {
      // Rotation matches the rolling scroll motion
      const currentScroll = scrollPercent.current;
      ballRef.current.rotation.z = -currentScroll * Math.PI * 2.5; // lateral roll
      ballRef.current.rotation.y = currentScroll * Math.PI * 0.5; // slight yaw
    }
  });

  return (
    <mesh ref={ballRef} castShadow>
      <sphereGeometry args={[1.1, 48, 48]} />
      <meshStandardMaterial
        color="#ffffff"
        roughness={0.15}
        metalness={0.1}
        map={ballTexture}
        bumpMap={ballTexture}
        bumpScale={0.06}
      />
    </mesh>
  );
}

export default function InteractiveFootball() {
  const containerRef = useRef(null);
  const ballWrapperRef = useRef(null);
  const shadowRef = useRef(null);
  const scrollPercent = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const ballWrapper = ballWrapperRef.current;
    const shadow = shadowRef.current;
    if (!container || !ballWrapper || !shadow) return;

    // Timeline to translate the ball horizontally across screen
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top bottom', // Start rolling in when top enters screen
        end: 'bottom top',   // Finish when bottom leaves screen
        scrub: 0.8,
        onUpdate: (self) => {
          scrollPercent.current = self.progress;
          // Synchronize scale of shadow to mimic ball bounce or speed
          const shadowScale = 1 - Math.abs(Math.sin(self.progress * Math.PI * 4)) * 0.15;
          shadow.style.transform = `scaleX(${shadowScale}) scaleY(${shadowScale})`;
        }
      }
    });

    // Translate ball from off-screen left to off-screen right
    tl.fromTo(ballWrapper, 
      { x: '-20vw' }, 
      { x: '110vw', ease: 'none' }
    );

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[220px] bg-gradient-to-b from-[#050505] via-[#02142d] to-[#050505] flex items-center overflow-hidden border-y border-white/5"
    >
      {/* Pitch markings overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        {/* Center circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-dashed border-white rounded-full" />
        {/* Pitch divider */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white" />
      </div>

      {/* Floating 3D Ball Container */}
      <div 
        ref={ballWrapperRef} 
        className="absolute w-44 h-44 flex flex-col justify-center items-center select-none"
      >
        <div className="w-full h-[150px]">
          <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} gl={{ alpha: true }}>
            <ambientLight intensity={0.7} />
            <pointLight position={[5, 5, 2]} intensity={2.0} />
            <pointLight position={[-5, -2, -2]} intensity={0.5} />
            <SoccerBall scrollPercent={scrollPercent} />
          </Canvas>
        </div>

        {/* Realistic Ball Drop Shadow */}
        <div 
          ref={shadowRef}
          className="w-24 h-[12px] bg-black/70 rounded-full blur-[6px] -mt-1 transition-transform" 
        />
      </div>

      {/* Aesthetic Callout */}
      <div className="absolute bottom-4 left-6 z-15 select-none pointer-events-none">
        <span className="text-[10px] text-[#FFD700] font-black tracking-[0.3em] glow-gold uppercase">
          Match Ball Physics
        </span>
      </div>
    </div>
  );
}
