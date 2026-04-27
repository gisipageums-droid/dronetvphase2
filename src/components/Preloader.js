"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
        >
          {/* Subtle noise/grid background */}
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 pointer-events-none mix-blend-overlay" />
          <div className="absolute inset-0 grid-background opacity-10 pointer-events-none" />

          {/* Futuristic HUD Container */}
          <div className="relative flex flex-col items-center justify-center">
            
            {/* Spinning Tech Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 rounded-full border border-white/5 border-t-white/20 border-b-white/20"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute w-96 h-96 rounded-full border border-dashed border-white/5 border-l-white/10"
            />

            {/* Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-48 h-48 z-10"
            >
              <Image 
                src="/logo.png" 
                alt="DroneTV Logo" 
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Loading HUD Elements */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -bottom-24 flex flex-col items-center gap-3"
            >
              {/* Progress Bar Container */}
              <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative backdrop-blur-sm">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "circOut" }}
                  className="absolute left-0 top-0 bottom-0 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                />
              </div>

              {/* Status Text */}
              <div className="flex gap-4 text-[9px] font-mono tracking-[0.3em] text-white/50 uppercase">
                <motion.span
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  System
                </motion.span>
                <span>|</span>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                >
                  Online
                </motion.span>
              </div>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
