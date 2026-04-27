"use client";
import { motion } from 'framer-motion';

const services = [
  {
    title: "AI Inspection",
    desc: "Automated structural integrity checks for power lines, wind turbines, and bridges using neural networks.",
    icon: "🔍"
  },
  {
    title: "GIS Mapping",
    desc: "Centimeter-accurate 2D and 3D terrain mapping for construction and urban planning.",
    icon: "🗺️"
  },
  {
    title: "Agri-Tech",
    desc: "Multispectral crop health analysis and precision spraying services for modern farming.",
    icon: "🌱"
  },
  {
    title: "Media Production",
    desc: "4K cinematic aerial cinematography and FPV racing drone footage for film and marketing.",
    icon: "🎬"
  },
  {
    title: "Disaster Response",
    desc: "Rapid deployment for search and rescue operations and post-disaster damage assessment.",
    icon: "🚨"
  },
  {
    title: "Custom Solutions",
    desc: "Bespoke drone hardware and software development for unique industrial requirements.",
    icon: "⚙️"
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Intelligent <span className="text-accent text-glow">Drone Services</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            From industrial inspections to agricultural optimization, our AI-powered 
            services provide the data you need to scale your operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-accent/30 transition-all duration-500 group"
            >
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-3xl mb-8 border-white/10 border group-hover:bg-accent group-hover:text-black transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
