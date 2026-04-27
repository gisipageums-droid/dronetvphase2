"use client";
import { motion } from 'framer-motion';

export default function ProfessionalsPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Drone <span className="text-accent text-glow">Professionals</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Connect with certified pilots, GIS analysts, and drone technicians. 
            Our network of experts is ready to support your most complex missions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { role: "Certified Pilots", count: "1200+", desc: "DGCA-certified operators for all drone categories." },
            { role: "GIS Analysts", count: "450+", desc: "Experts in terrain mapping and multispectral data processing." },
            { role: "Repair Technicians", count: "300+", desc: "Specialized in hardware maintenance and custom integrations." }
          ].map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-accent/30 transition-all text-center"
            >
              <h3 className="text-4xl font-bold text-accent mb-2">{cat.count}</h3>
              <p className="text-xl font-bold mb-4">{cat.role}</p>
              <p className="text-white/50">{cat.desc}</p>
              <button className="mt-8 px-8 py-3 glass border-white/10 border rounded-xl hover:bg-white/5 transition-all text-sm font-bold">
                Find Experts
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
