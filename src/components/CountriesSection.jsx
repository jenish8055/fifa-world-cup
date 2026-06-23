import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import soundManager from '../utils/SoundManager';
import { motion, AnimatePresence } from 'framer-motion';

const TEAM_DATA = {
  USA: {
    name: 'United States',
    flag: '🇺🇸',
    coach: 'Mauricio Pochettino',
    captain: 'Christian Pulisic',
    ranking: '16',
    history: 'Third Place (1930), QF (2002)',
    goals: '48 Goals in World Cups',
    color: '#002B5B'
  },
  Canada: {
    name: 'Canada',
    flag: '🇨🇦',
    coach: 'Jesse Marsch',
    captain: 'Alphonso Davies',
    ranking: '35',
    history: 'Group Stage (1986, 2022)',
    goals: '2 Goals in World Cups',
    color: '#B22222'
  },
  Mexico: {
    name: 'Mexico',
    flag: '🇲🇽',
    coach: 'Javier Aguirre',
    captain: 'Edson Álvarez',
    ranking: '15',
    history: 'Quarterfinals (1970, 1986)',
    goals: '62 Goals in World Cups',
    color: '#004B23'
  },
  Brazil: {
    name: 'Brazil',
    flag: '🇧🇷',
    coach: 'Dorival Júnior',
    captain: 'Marquinhos',
    ranking: '5',
    history: '5-Time Champions (Record)',
    goals: '237 Goals in World Cups',
    color: '#FFD700'
  },
  Argentina: {
    name: 'Argentina',
    flag: '🇦🇷',
    coach: 'Lionel Scaloni',
    captain: 'Lionel Messi',
    ranking: '1',
    history: '3-Time Champions (Current)',
    goals: '152 Goals in World Cups',
    color: '#75AADB'
  },
  France: {
    name: 'France',
    flag: '🇫🇷',
    coach: 'Didier Deschamps',
    captain: 'Kylian Mbappé',
    ranking: '2',
    history: '2-Time Champions (1998, 2018)',
    goals: '136 Goals in World Cups',
    color: '#002395'
  },
  England: {
    name: 'England',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    coach: 'Thomas Tuchel',
    captain: 'Harry Kane',
    ranking: '4',
    history: 'Champions (1966)',
    goals: '104 Goals in World Cups',
    color: '#ffffff'
  },
  Spain: {
    name: 'Spain',
    flag: '🇪🇸',
    coach: 'Luis de la Fuente',
    captain: 'Álvaro Morata',
    ranking: '3',
    history: 'Champions (2010)',
    goals: '108 Goals in World Cups',
    color: '#F1BF00'
  }
};

const PINS = [
  { id: 'USA', lat: 37.09, lon: -95.71, label: 'USA 🇺🇸' },
  { id: 'Canada', lat: 56.13, lon: -106.34, label: 'Canada 🇨🇦' },
  { id: 'Mexico', lat: 23.63, lon: -102.55, label: 'Mexico 🇲🇽' },
  { id: 'Brazil', lat: -14.23, lon: -51.92, label: 'Brazil 🇧🇷' },
  { id: 'Argentina', lat: -38.41, lon: -63.61, label: 'Argentina 🇦🇷' },
  { id: 'France', lat: 46.22, lon: 2.21, label: 'France 🇫🇷' },
  { id: 'England', lat: 55.37, lon: -3.43, label: 'England 🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'Spain', lat: 40.46, lon: -3.74, label: 'Spain 🇪🇸' }
];

// Helper to convert lat/lon to 3D Cartesian coordinates
function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.sin(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  return new THREE.Vector3(x, y, z);
}

// 3D Globe Mesh Component
function Globe({ onSelectCountry, selectedCountry }) {
  const globeRef = useRef();
  const radius = 2.0;

  // Generate high-end procedural globe texture
  const globeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Navy Blue Oceans
    ctx.fillStyle = '#001A3A';
    ctx.fillRect(0, 0, 1024, 512);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    // Longitudes
    for (let i = 0; i < 1024; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
    }
    // Latitudes
    for (let j = 0; j < 512; j += 32) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(1024, j);
      ctx.stroke();
    }

    // Paint stylized golden continental outlines
    ctx.fillStyle = '#FFD700';
    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(255, 215, 0, 0.4)';

    // Abstract representation of continents
    const drawLand = (points) => {
      ctx.beginPath();
      points.forEach(([x, y], idx) => {
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    };

    // North America
    drawLand([[100, 100], [280, 120], [320, 200], [200, 250], [150, 180], [120, 150]]);
    // South America
    drawLand([[200, 250], [280, 270], [330, 360], [290, 480], [250, 480], [220, 350]]);
    // Africa
    drawLand([[480, 220], [580, 200], [640, 250], [620, 340], [560, 420], [500, 380], [460, 280]]);
    // Eurasia
    drawLand([[450, 80], [700, 60], [900, 90], [850, 200], [700, 260], [550, 220], [480, 180]]);
    // Australia
    drawLand([[820, 360], [920, 370], [940, 440], [840, 450]]);

    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame(() => {
    // Slow drift when no country is actively clicked
    if (globeRef.current && !selectedCountry) {
      globeRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={globeRef}>
      {/* 3D Sphere base */}
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={globeTexture}
          roughness={0.4}
          metalness={0.1}
          bumpMap={globeTexture}
          bumpScale={0.03}
        />
      </mesh>

      {/* Grid Aura glow wrapper */}
      <mesh>
        <sphereGeometry args={[radius + 0.02, 32, 32]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.04}
          wireframe
        />
      </mesh>

      {/* 3D Interactive Pins */}
      {PINS.map((pin) => {
        const position = latLonToVector3(pin.lat, pin.lon, radius + 0.05);
        const isSelected = selectedCountry === pin.id;

        return (
          <PinMesh
            key={pin.id}
            position={position}
            isSelected={isSelected}
            onClick={() => onSelectCountry(pin.id)}
            label={pin.label}
          />
        );
      })}
    </group>
  );
}

// Sub-component for coordinate pin mesh animations
function PinMesh({ position, isSelected, onClick, label }) {
  const pinRef = useRef();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => { document.body.style.cursor = ''; };
  }, [hovered]);

  useFrame((state) => {
    if (pinRef.current) {
      const time = state.clock.getElapsedTime();
      // Floating pin effect
      pinRef.current.position.y = position.y + Math.sin(time * 3 + position.x) * 0.04;
      // Pulse scale if selected
      const scale = isSelected ? 1.5 + Math.sin(time * 5) * 0.2 : hovered ? 1.3 : 1.0;
      pinRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group 
      ref={pinRef} 
      position={position} 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
    >
      {/* Dynamic Pin Cone */}
      <mesh rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.06, 0.18, 8]} />
        <meshBasicMaterial 
          color={isSelected ? '#B22222' : hovered ? '#fff' : '#FFD700'} 
          toneMapped={false}
        />
      </mesh>
      
      {/* Base glow pulse ring */}
      <mesh position={[0, -0.09, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color={isSelected ? '#B22222' : '#FFD700'} />
      </mesh>
    </group>
  );
}

export default function CountriesSection() {
  const [selectedCountry, setSelectedCountry] = useState('USA');
  const cardData = TEAM_DATA[selectedCountry];

  const handleSelectCountry = (id) => {
    soundManager.triggerClick();
    setSelectedCountry(id);
  };

  return (
    <section 
      id="globe" 
      className="relative min-h-screen w-full bg-[#050505] flex flex-col justify-center items-center py-20 px-6 overflow-hidden border-t border-white/5"
    >
      {/* Backdrop glowing details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-radial from-[#002b5b]/10 to-transparent blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 z-10">
        
        {/* Title */}
        <div className="text-center">
          <span className="text-[10px] text-[#FFD700] tracking-[0.4em] font-black uppercase glow-gold">
            EXPLORE THE CONTENDERS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mt-2">
            Interactive World Globe
          </h2>
          <p className="text-white/40 text-xs sm:text-sm max-w-md mx-auto mt-2">
            Click on host and challenger countries to view team statistics, coach profiles, and historical rankings.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[500px]">
          
          {/* 3D Globe Window */}
          <div className="lg:col-span-7 h-[400px] sm:h-[500px] w-full relative flex items-center justify-center">
            {/* Legend guide */}
            <div className="absolute top-4 left-4 bg-white/5 border border-white/10 rounded-lg p-3 text-[10px] sm:text-xs z-10 flex flex-col gap-1">
              <span className="text-white/60 font-bold">CONTENDERS PINS:</span>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700]" />
                <span>Available Nations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B22222]" />
                <span>Selected</span>
              </div>
              <span className="text-white/30 text-[9px] mt-1 select-none">DRAG TO ROTATE GLOBE</span>
            </div>

            <Canvas camera={{ position: [0, 0, 3.8], fov: 60 }} gl={{ antialias: true }}>
              <ambientLight intensity={0.8} />
              <pointLight position={[10, 10, 10]} intensity={1.8} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              <Globe 
                onSelectCountry={handleSelectCountry} 
                selectedCountry={selectedCountry} 
              />
              <OrbitControls 
                enableZoom={true} 
                minDistance={2.5} 
                maxDistance={6.0} 
                enablePan={false}
              />
            </Canvas>
          </div>

          {/* Dynamic Team Info Glassmorphic Card */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <AnimatePresence mode="wait">
              {cardData && (
                <motion.div
                  key={selectedCountry}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="w-full max-w-md glass-card rounded-2xl p-6 relative overflow-hidden"
                >
                  {/* Glowing header strip using country color */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1.5 opacity-80"
                    style={{ backgroundColor: cardData.color }}
                  />

                  {/* Glass Card Shine Reflection Effect */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/5 to-white/0 -translate-y-full hover:translate-y-full transition-transform duration-1000" />

                  {/* Flag and Title Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl drop-shadow-md select-none">{cardData.flag}</span>
                      <div>
                        <h3 className="font-display font-bold text-2xl text-white">
                          {cardData.name}
                        </h3>
                        <span className="text-[10px] text-white/50 tracking-widest uppercase">
                          Qualified Contender
                        </span>
                      </div>
                    </div>

                    {/* Rank Badge */}
                    <div className="flex flex-col items-center justify-center bg-white/5 border border-white/10 w-12 h-12 rounded-xl">
                      <span className="text-[9px] text-[#FFD700] font-black uppercase">RANK</span>
                      <span className="text-lg font-bold text-white leading-none">#{cardData.ranking}</span>
                    </div>
                  </div>

                  {/* Statistics Listing */}
                  <div className="flex flex-col gap-4 text-sm">
                    {/* Head Coach */}
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/50 font-medium">Head Coach</span>
                      <span className="text-white font-bold text-right">{cardData.coach}</span>
                    </div>
                    {/* Team Captain */}
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/50 font-medium">Captain</span>
                      <span className="text-white font-bold text-right">{cardData.captain}</span>
                    </div>
                    {/* Goals tally */}
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/50 font-medium">Goals Record</span>
                      <span className="text-white font-bold text-right">{cardData.goals}</span>
                    </div>
                    {/* Historic Results */}
                    <div className="flex flex-col gap-1">
                      <span className="text-white/50 font-medium">World Cup History</span>
                      <span className="text-xs text-white/90 bg-white/5 border border-white/5 rounded-lg p-2.5 font-light leading-relaxed">
                        {cardData.history}
                      </span>
                    </div>
                  </div>

                  {/* Flag rising visual graphic */}
                  <div className="mt-6 flex items-center justify-between bg-gradient-to-r from-white/5 to-transparent rounded-lg p-3 border border-white/5">
                    <span className="text-[10px] text-[#FFD700] tracking-widest font-black uppercase">
                      FLAG RISEN
                    </span>
                    <motion.span 
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', damping: 8, delay: 0.2 }}
                      className="text-2xl"
                    >
                      🚩
                    </motion.span>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Quick click controls below globe */}
        <div className="flex flex-wrap justify-center gap-3">
          {PINS.map((pin) => (
            <button
              key={pin.id}
              onClick={() => handleSelectCountry(pin.id)}
              className={`clickable px-4 py-2 text-xs tracking-wider rounded-full border transition-all ${
                selectedCountry === pin.id
                  ? 'bg-[#FFD700] border-[#FFD700] text-black font-black'
                  : 'bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/20'
              }`}
            >
              {pin.id}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
