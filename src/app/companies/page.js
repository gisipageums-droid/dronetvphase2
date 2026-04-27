"use client";
import { motion } from 'framer-motion';

const companies = [
  { name: "SkyLink Systems", industry: "Manufacturing", region: "International" },
  { name: "AgriBots India", industry: "Agriculture", region: "Domestic" },
  { name: "GeoMap AI", industry: "Software/GIS", region: "International" },
  { name: "Sentinel Drones", industry: "Security", region: "Domestic" },
  { name: "FPV Dynamics", industry: "Racing/Media", region: "Global" },
  { name: "AeroParts Pro", industry: "Components", region: "Domestic" }
];

export default function CompaniesPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Partnered <span className="text-accent text-glow">Companies</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            We collaborate with the world's leading drone manufacturers, software 
            innovators, and component suppliers to bring you the best in drone tech.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {companies.map((company, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-accent/30 transition-all text-center group cursor-pointer"
            >
              <div className="w-16 h-16 bg-white/5 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl group-hover:bg-accent/10 transition-colors">
                🏢
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{company.name}</h3>
              <p className="text-xs text-white/40 uppercase tracking-widest font-bold">{company.industry}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <span className="text-[10px] text-accent/60 font-bold">{company.region}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
