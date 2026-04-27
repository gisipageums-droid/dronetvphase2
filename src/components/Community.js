"use client";
import { motion } from 'framer-motion';

export default function Community() {
  return (
    <section className="py-24 px-8 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="grid-background h-full w-full opacity-30" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">India's Largest Drone Ecosystem</h2>
          <p className="text-white/50">Connecting experts, startups, and government bodies.</p>
        </div>

        <div className="relative h-[400px] flex items-center justify-center">
          {/* Animated Connecting Lines (Visual abstraction) */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400">
            <motion.path
              d="M100 200 Q 400 50 700 200"
              stroke="#FFD400"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity }}
            />
             <motion.path
              d="M100 200 Q 400 350 700 200"
              stroke="#FFD400"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            />
             <motion.path
              d="M100 200 L 700 200"
              stroke="#FFD400"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </svg>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full">
            {["Experts", "Startups", "Companies", "Government"].map((label, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-20 h-20 glass rounded-full flex items-center justify-center border-accent/30 border neon-glow">
                   <div className="w-10 h-10 bg-accent/20 rounded-full" />
                </div>
                <span className="font-bold text-white/70">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
