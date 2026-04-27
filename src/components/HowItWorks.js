"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const steps = [
  {
    id: "capture",
    title: "Data Capture",
    subtitle: "Precision Aerial Scanning",
    description: "Advanced drones equipped with multi-spectral sensors scan terrain in real-time, capturing high-resolution data with centimeter-level accuracy.",
    color: "#facc15"
  },
  {
    id: "processing",
    title: "AI Processing",
    subtitle: "Neural Insight Engine",
    description: "Our proprietary AI models process raw imagery instantly, detecting crop health, structural anomalies, or terrain changes with human-like precision.",
    color: "#facc15"
  },
  {
    id: "intelligence",
    title: "GIS Intelligence",
    subtitle: "Actionable Geospatial Data",
    description: "Complex data is converted into interactive 3D maps, heatzones, and GIS overlays, providing actionable insights for immediate decision making.",
    color: "#facc15"
  }
];

const DataCaptureVisual = () => (
  <div className="absolute inset-0 overflow-hidden bg-black/40">
    <div className="absolute inset-0 grid-background opacity-20" />
    
    {/* Terrain Contours (Subtle land representation) */}
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" viewBox="0 0 400 200">
        <path d="M0 150 Q100 100 200 150 T400 120" fill="none" stroke="#facc15" strokeWidth="1" />
        <path d="M0 170 Q150 120 300 180 T400 160" fill="none" stroke="#facc15" strokeWidth="1" />
      </svg>
    </div>

    {/* Scanning Waves */}
    <motion.div 
      animate={{ 
        scale: [1, 2],
        opacity: [0.6, 0]
      }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-accent/40 rounded-full"
    />
    
    {/* Drone and Scanning Beam */}
    <motion.div
      animate={{ 
        x: [-30, 30, -30],
        y: [-15, 15, -15]
      }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
    >
      <div className="relative z-10 text-accent">
        <svg className="w-16 h-16 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </div>
      
      {/* Scanning Beam */}
      <motion.div 
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scaleX: [1, 1.2, 1]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-[80%] w-48 h-32 bg-gradient-to-b from-accent/50 to-transparent"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transformOrigin: 'top center' }}
      />
    </motion.div>
  </div>
);

const AIProcessingVisual = () => (
  <div className="absolute inset-0 overflow-hidden bg-black/40 flex items-center justify-center">
    {/* Rotating Neural Ring */}
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute w-32 h-32 border border-dashed border-accent/30 rounded-full"
    />

    {/* Central Processing Unit */}
    <div className="relative">
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-20 h-20 glass rounded-2xl flex items-center justify-center relative z-10 border-accent/30 shadow-[0_0_20px_rgba(250,204,21,0.2)]"
      >
        <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      </motion.div>
      <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />
    </div>

    {/* Data Particles flowing in */}
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: [0, 1, 0],
          scale: [0, 1.2, 0],
          x: [Math.cos(i * (360/15) * Math.PI / 180) * 160, 0],
          y: [Math.sin(i * (360/15) * Math.PI / 180) * 160, 0]
        }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          delay: i * 0.15,
          ease: "circIn"
        }}
        className="absolute w-1 h-1 bg-accent rounded-full shadow-[0_0_8px_#facc15]"
      />
    ))}
  </div>
);

const GISIntelligenceVisual = () => (
  <div className="absolute inset-0 overflow-hidden bg-black/40">
    <div className="absolute inset-0" style={{ perspective: '600px' }}>
      <motion.div 
        animate={{ rotateX: [25, 30, 25] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 grid-background opacity-30 origin-bottom scale-[2]"
      />
    </div>

    {/* Location Pins and Heatmap Pulses */}
    {[...Array(4)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute"
        style={{ 
          top: ['30%', '45%', '65%', '35%'][i], 
          left: ['25%', '75%', '45%', '85%'][i] 
        }}
      >
        <motion.div
          animate={{ scale: [0, 2], opacity: [0.4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
          className="w-16 h-16 bg-accent/20 rounded-full -translate-x-1/2 -translate-y-1/2"
        />
        <motion.div 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.4 + 1 }}
          className="text-accent flex flex-col items-center"
        >
          <svg className="w-6 h-6 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_8px_#facc15]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {/* Lat/Long tags */}
          <div className="absolute top-4 bg-black/80 px-2 py-0.5 rounded text-[8px] font-mono whitespace-nowrap border border-accent/20 -translate-x-1/2">
            OBJ_{i+102} ACTIVE
          </div>
        </motion.div>
      </motion.div>
    ))}
    
    {/* Data Overlay Scanning Line */}
    <motion.div 
      animate={{ left: ['-5%', '105%'] }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      className="absolute top-0 bottom-0 w-[1.5px] bg-accent/40 shadow-[0_0_20px_#facc15] z-10"
    />
  </div>
);

export default function HowItWorks() {
  return (
    <section className="relative py-24 px-8 overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full grid-background opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 glass rounded-full text-accent text-xs font-bold tracking-[0.3em] uppercase mb-4 border-accent/20"
          >
            Workflow
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            How <span className="text-accent text-glow">DroneTV</span> Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-2xl mx-auto text-base"
          >
            A seamless three-step process turning raw aerial perspectives into 
            powerful business intelligence.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connector Lines (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent -translate-y-1/2 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group"
            >
              {/* Step Card */}
              <div className="glass rounded-[2rem] p-8 border-white/5 hover:border-accent/30 transition-all duration-500 relative z-10 h-full flex flex-col">
                
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 glass rounded-2xl flex items-center justify-center font-bold text-accent border-accent/20 shadow-xl">
                  0{index + 1}
                </div>

                {/* Animated Visual Simulator */}
                <div className="w-full h-56 rounded-2xl overflow-hidden relative mb-8 border border-white/5 shadow-inner group-hover:border-accent/20 transition-colors">
                  {step.id === 'capture' && <DataCaptureVisual />}
                  {step.id === 'processing' && <AIProcessingVisual />}
                  {step.id === 'intelligence' && <GISIntelligenceVisual />}
                </div>

                <div className="mt-auto">
                  <p className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
                    {step.subtitle}
                  </p>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
