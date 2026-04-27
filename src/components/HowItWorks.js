"use client";
import { motion } from 'framer-motion';

const steps = [
  {
    title: "Data Capture",
    description: "Advanced drones scan terrain with multi-spectral sensors, capturing high-resolution aerial data.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visual: "scanning"
  },
  {
    title: "AI Processing",
    description: "Our neural networks analyze raw data in real-time, identifying patterns, objects, and anomalies.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    visual: "neural"
  },
  {
    title: "GIS Intelligence",
    description: "Convert insights into actionable GIS maps, heatzones, and 3D terrain measurements.",
    icon: (
      <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visual: "gis"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent font-bold tracking-[0.2em] mb-4 uppercase"
          >
            Efficiency Redefined
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            How DroneTV Works
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative mb-8">
                <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500 neon-glow">
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-[2px] bg-gradient-to-r from-accent/50 to-transparent -translate-x-4 z-0" />
                )}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {step.description}
              </p>
              
              {/* Visual Simulators */}
              <div className="mt-8 h-48 glass rounded-2xl overflow-hidden relative border-white/5 border">
                {step.visual === 'scanning' && (
                   <div className="absolute inset-0 bg-[#0B0F1A]">
                      <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[2px] bg-accent neon-glow z-10" 
                      />
                      <div className="grid grid-cols-8 grid-rows-6 h-full opacity-20">
                        {Array.from({length: 48}).map((_, i) => (
                          <div key={i} className="border-[0.5px] border-accent/30" />
                        ))}
                      </div>
                   </div>
                )}
                {step.visual === 'neural' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-32 h-32">
                      {Array.from({length: 8}).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ 
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.8, 0.3]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            delay: i * 0.2 
                          }}
                          style={{ rotate: `${i * 45}deg` }}
                          className="absolute top-0 left-1/2 w-1 h-16 bg-accent origin-bottom"
                        />
                      ))}
                    </div>
                  </div>
                )}
                {step.visual === 'gis' && (
                  <div className="absolute inset-0 bg-accent/5">
                    <div className="absolute inset-4 border border-accent/20 rounded-lg overflow-hidden">
                       <motion.div 
                        animate={{ 
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,212,0,0.2)_0%,transparent_70%)]"
                       />
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-mono text-accent/50">
                          LAT: 28.6139<br/>
                          LON: 77.2090
                       </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
