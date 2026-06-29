'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 50, stiffness: 200, mass: 0.8 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200); // offset center of 400px width
      mouseY.set(e.clientY - 200); // offset center of 400px height
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <>
      {/* Primary accent radial glow */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-0 h-[400px] w-[400px] rounded-full opacity-35 blur-[120px] mix-blend-screen"
        style={{
          x: glowX,
          y: glowY,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(6, 182, 212, 0.1) 40%, rgba(139, 92, 246, 0) 70%)',
        }}
      />
      {/* Subtle core highlight */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-0 h-[100px] w-[100px] rounded-full opacity-20 blur-[50px] mix-blend-screen"
        style={{
          x: glowX,
          y: glowY,
          transform: 'translate(150px, 150px)', // center it within the parent coordinate space
          background: 'rgba(6, 182, 212, 0.6)',
        }}
      />
    </>
  );
}
