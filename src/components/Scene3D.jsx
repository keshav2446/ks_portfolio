import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';

/**
 * Section3DWrapper
 * Drives a true 3D camera fly-in as each portfolio section enters the viewport:
 * rotateX: 28deg -> 0deg, scale: 0.85 -> 1, opacity: 0.2 -> 1
 */
export function Section3DWrapper({ children, className = '', id }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start 28%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.5,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [28, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.2, 1]);
  const z = useTransform(smoothProgress, [0, 1], [-120, 0]);

  return (
    <div
      id={id}
      ref={containerRef}
      style={{ perspective: '1400px' }}
      className={`relative w-full ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          z,
          transformStyle: 'preserve-3d',
          transformOrigin: 'center top',
        }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Card3D
 * Heavy ±18deg 3D tilt card with preserve-3d and dynamic specular light reflection glare.
 * Child elements can use `transform: translateZ(25px | 50px | 75px)` for true parallax depth.
 */
export function Card3D({
  children,
  className = '',
  maxTilt = 18,
  glareColor = 'rgba(0, 240, 255, 0.22)',
}) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]),
    { stiffness: 220, damping: 20, mass: 0.45 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]),
    { stiffness: 220, damping: 20, mass: 0.45 }
  );

  const glareX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(mouseY, [0, 1], ['0%', '100%']);

  const specularGlare = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, ${glareColor}, rgba(16, 185, 129, 0.08) 38%, transparent 72%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, px)));
    mouseY.set(Math.max(0, Math.min(1, py)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: '1200px' }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative will-change-transform ${className}`}
      >
        {/* Dynamic Specular Light Glare */}
        <motion.div
          style={{
            background: specularGlare,
            transform: 'translateZ(1px)',
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl z-10"
        />
        {children}
      </motion.div>
    </div>
  );
}

export default Section3DWrapper;