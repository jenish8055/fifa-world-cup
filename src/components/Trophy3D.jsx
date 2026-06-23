import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import * as THREE from 'three';

// Sub-component rendering the procedural trophy mesh
function TrophyMesh({ assembleProgress = 1, interactive = true }) {
  const meshRef = useRef();
  const baseRef = useRef();
  const stemRef = useRef();
  const globeRef = useRef();

  // Mouse hover state for interactive reflection
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    if (!interactive) return;
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  // Generate dynamic canvas textures for the Earth globe
  const globeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Fill background
    ctx.fillStyle = '#d4af37'; // Golden ocean base
    ctx.fillRect(0, 0, 512, 256);
    
    // Draw simplified continents in lighter gold for bump/shine contrast
    ctx.fillStyle = '#ffffff';
    
    // North America
    ctx.beginPath(); ctx.moveTo(80, 50); ctx.lineTo(150, 60); ctx.lineTo(160, 100); ctx.lineTo(110, 120); ctx.lineTo(90, 80); ctx.closePath(); ctx.fill();
    // South America
    ctx.beginPath(); ctx.moveTo(120, 120); ctx.lineTo(160, 140); ctx.lineTo(180, 200); ctx.lineTo(140, 240); ctx.closePath(); ctx.fill();
    // Eurasia / Africa
    ctx.beginPath(); ctx.moveTo(220, 40); ctx.lineTo(340, 50); ctx.lineTo(400, 90); ctx.lineTo(380, 150); ctx.lineTo(260, 130); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(250, 120); ctx.lineTo(310, 130); ctx.lineTo(320, 220); ctx.lineTo(270, 240); ctx.closePath(); ctx.fill();
    // Australia
    ctx.beginPath(); ctx.arc(430, 200, 25, 0, Math.PI * 2); ctx.fill();

    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Constant slow rotate
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.4;
      
      // Hover tilt based on mouse
      if (interactive) {
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, mouse.current.y * 0.15, 0.05);
        meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, -mouse.current.x * 0.15, 0.05);
      }
    }

    // Exploded assembly positions:
    // Base is at index. Stem is at index. Globe is at top.
    // At assembleProgress = 0, elements are scattered apart.
    // At assembleProgress = 1, elements are in place.
    const scatter = 1 - assembleProgress;
    
    if (baseRef.current) {
      baseRef.current.position.y = -1.5 - scatter * 2;
      baseRef.current.position.x = scatter * -0.5;
    }
    if (stemRef.current) {
      stemRef.current.position.y = -0.2;
      stemRef.current.scale.setScalar(THREE.MathUtils.lerp(0.5, 1, assembleProgress));
    }
    if (globeRef.current) {
      globeRef.current.position.y = 1.0 + scatter * 2;
      globeRef.current.position.z = scatter * 0.5;
    }
  });

  // Base materials
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: '#FFD700',
    metalness: 0.9,
    roughness: 0.15,
    envMapIntensity: 1.5,
  });

  const greenBandMaterial = new THREE.MeshStandardMaterial({
    color: '#004B23', // Malachite green
    metalness: 0.6,
    roughness: 0.2,
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* 1. Base Structure (removes scatter downward) */}
      <group ref={baseRef}>
        {/* Gold base ring */}
        <mesh material={goldMaterial}>
          <cylinderGeometry args={[0.7, 0.8, 0.2, 32]} />
        </mesh>
        
        {/* Malachite Green Ring 1 */}
        <mesh position={[0, 0.15, 0]} material={greenBandMaterial}>
          <cylinderGeometry args={[0.65, 0.7, 0.12, 32]} />
        </mesh>

        {/* Gold Middle Base Ring */}
        <mesh position={[0, 0.27, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.62, 0.65, 0.1, 32]} />
        </mesh>

        {/* Malachite Green Ring 2 */}
        <mesh position={[0, 0.39, 0]} material={greenBandMaterial}>
          <cylinderGeometry args={[0.58, 0.62, 0.12, 32]} />
        </mesh>

        {/* Gold Upper Base Plate */}
        <mesh position={[0, 0.5, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.55, 0.58, 0.1, 32]} />
        </mesh>
      </group>

      {/* 2. Abstract Stylized Body/Stem */}
      <group ref={stemRef}>
        {/* Lower torso connection */}
        <mesh position={[0, -0.4, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.3, 0.5, 0.5, 16]} />
        </mesh>

        {/* Dynamic sweeping shapes supporting the globe */}
        {/* Outer Left Sweep */}
        <mesh position={[-0.2, 0.1, 0]} rotation={[0, 0, -0.2]} material={goldMaterial}>
          <cylinderGeometry args={[0.15, 0.25, 0.8, 16]} />
        </mesh>
        {/* Outer Right Sweep */}
        <mesh position={[0.2, 0.1, 0]} rotation={[0, 0, 0.2]} material={goldMaterial}>
          <cylinderGeometry args={[0.15, 0.25, 0.8, 16]} />
        </mesh>

        {/* Inner core support */}
        <mesh position={[0, 0, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.25, 0.15, 0.8, 16]} />
        </mesh>

        {/* Upper cradle holding globe */}
        <mesh position={[0, 0.45, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.55, 0.25, 0.3, 16]} />
        </mesh>
      </group>

      {/* 3. Golden World Globe */}
      <group ref={globeRef}>
        <mesh material={new THREE.MeshStandardMaterial({
          color: '#FFD700',
          metalness: 0.95,
          roughness: 0.1,
          bumpMap: globeTexture,
          bumpScale: 0.05,
        })}>
          <sphereGeometry args={[0.52, 64, 64]} />
        </mesh>
        {/* Small golden glow outer ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
          <torusGeometry args={[0.54, 0.02, 8, 48]} />
        </mesh>
      </group>
    </group>
  );
}

export default function Trophy3D({ 
  assembleProgress = 1, 
  interactive = true, 
  cameraDistance = 4.5 
}) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0.5, cameraDistance], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#fff" />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#FFD700" />
        
        {/* Directing volumetric spotlight onto the trophy */}
        <spotLight 
          position={[0, 8, 2]} 
          angle={0.4} 
          penumbra={1} 
          intensity={3} 
          color="#FFD700" 
          castShadow
        />

        <TrophyMesh assembleProgress={assembleProgress} interactive={interactive} />
      </Canvas>
    </div>
  );
}
