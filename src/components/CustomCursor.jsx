import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const spotlightRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const dot = dotRef.current;
    const spotlight = spotlightRef.current;
    if (!dot || !spotlight) return;

    let mouseX = 0;
    let mouseY = 0;
    let spotlightX = 0;
    let spotlightY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsHidden(false);

      // Instantly position the dot
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    // Smooth lerping for the spotlight cursor
    const updateSpotlight = () => {
      // Lerp coefficient: 0.1 for high delay / smooth lagging
      spotlightX += (mouseX - spotlightX) * 0.1;
      spotlightY += (mouseY - spotlightY) * 0.1;

      spotlight.style.left = `${spotlightX}px`;
      spotlight.style.top = `${spotlightY}px`;

      requestAnimationFrame(updateSpotlight);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const animationId = requestAnimationFrame(updateSpotlight);

    // Dynamic hover states for links and buttons
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'SELECT' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.clickable') ||
        target.classList.contains('clickable');
      
      setIsHovered(!!isClickable);
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (isHidden) return null;

  return (
    <>
      {/* Lagging radial glow spotlight */}
      <div 
        ref={spotlightRef} 
        className={`cursor-spotlight transition-all duration-300 pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full ${
          isHovered ? 'scale-150 opacity-80' : 'scale-100 opacity-50'
        }`}
      />
      {/* Precision cursor dot */}
      <div 
        ref={dotRef} 
        className={`cursor-dot pointer-events-none fixed z-[10000] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-200 ease-out ${
          isHovered ? 'scale-[2.5] bg-red-600 shadow-[0_0_15px_#B22222]' : 'scale-100 bg-[#FFD700] shadow-[0_0_10px_#FFD700]'
        }`}
      />
    </>
  );
}
