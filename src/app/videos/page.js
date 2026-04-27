"use client";
import { motion } from 'framer-motion';

const videos = [
  { title: "Industrial AI Inspection", duration: "3:45", category: "Case Study" },
  { title: "Smart Agriculture Overview", duration: "2:20", category: "Training" },
  { title: "DroneTV Platform Demo", duration: "5:12", category: "Product" },
  { title: "FPV Cinematic Reel 2026", duration: "1:55", category: "Entertainment" },
  { title: "GIS Mapping Fundamentals", duration: "10:30", category: "Education" },
  { title: "Sentinel Pro Night Ops", duration: "4:05", category: "Security" }
];

export default function VideosPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Video <span className="text-accent text-glow">Library</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Watch our drones in action. From deep-dive case studies to cinematic 
            showcases, explore the power of aerial intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-3xl overflow-hidden border-white/5 group relative cursor-pointer"
            >
              <div className="aspect-video bg-white/5 flex items-center justify-center relative overflow-hidden">
                <div className="w-16 h-16 bg-accent text-black rounded-full flex items-center justify-center text-xl pl-1 group-hover:scale-110 transition-transform shadow-xl">
                  ▶
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-1 rounded text-[10px] font-bold">{vid.duration}</div>
              </div>
              <div className="p-6">
                <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-2 block">{vid.category}</span>
                <h3 className="text-xl font-bold group-hover:text-white transition-colors">{vid.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
