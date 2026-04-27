"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-8 flex flex-col lg:flex-row items-center justify-between overflow-hidden grid-background">
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      
      <div className="lg:w-1/2 z-10 pl-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Powering India’s <br />
            <span className="text-accent text-glow">Drone Intelligence</span> <br />
            with AI & GIS
          </h1>
          <p className="text-base text-white/70 max-w-xl mb-10 leading-relaxed">
            From aerial data to real-world decisions — explore drones, mapping, 
            and intelligent insights in one platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-accent text-black font-bold rounded-xl neon-glow hover:scale-105 transition-all">
              Explore Platform
            </button>
            <button className="px-8 py-4 glass text-white font-bold rounded-xl hover:bg-white/10 transition-all border-white/10 border">
              Watch Live
            </button>
          </div>
        </motion.div>
      </div>

      <div className="lg:w-1/2 mt-16 lg:mt-0 relative lg:-ml-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10"
        >
          {/* Main Visual */}
          <div className="relative w-full mt-8 rounded-3xl overflow-hidden border border-white/10 shadow-2xl" style={{ aspectRatio: '4/3' }}>
            <Image 
              src="/images/hero-drone.png" 
              alt="Drone Intelligence" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 glass p-4 rounded-2xl flex items-center gap-3 border-accent/20 border"
          >
            <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            </div>
            <div>
              <p className="text-xs text-white/50 font-medium">Live Feed</p>
              <p className="text-sm font-bold">Drone #42 - Active</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-1/2 -right-10 glass p-4 rounded-2xl border-white/10 border"
          >
            <div className="flex flex-col gap-2">
              <p className="text-xs text-accent font-bold tracking-widest">AI ANALYSIS</p>
              <div className="h-2 w-32 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ width: ["10%", "85%", "45%", "95%"] }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="h-full bg-accent"
                />
              </div>
              <p className="text-xs text-white/70 italic">Detecting Crop Stress...</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 left-1/4 glass p-4 rounded-2xl border-white/10 border"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                 <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A2 2 0 013 15.487V6.513a2 2 0 011.553-1.943L9 2l5.447 2.724A2 2 0 0115 6.513v8.974a2 2 0 01-1.553 1.943L9 20z" />
                 </svg>
              </div>
              <div>
                <p className="text-xs text-white/50">GIS Mapping</p>
                <p className="text-sm font-bold">Terrain Grid Active</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
