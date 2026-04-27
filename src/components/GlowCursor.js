"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function GlowCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-64 h-64 bg-accent/10 rounded-full pointer-events-none z-[-1] blur-[100px]"
      animate={{
        x: position.x - 128,
        y: position.y - 128,
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 150, mass: 0.5 }}
    />
  );
}
