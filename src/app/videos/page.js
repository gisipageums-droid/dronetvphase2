"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const videos = [
  { 
    id: "industrial-ai-inspection",
    title: "Industrial AI Inspection", 
    duration: "3:45", 
    category: "Case Study",
    views: "12K",
    date: "2 months ago"
  },
  { 
    id: "smart-agriculture-overview",
    title: "Smart Agriculture Overview", 
    duration: "2:20", 
    category: "Training",
    views: "8.5K",
    date: "1 month ago"
  },
  { 
    id: "dronetv-platform-demo",
    title: "DroneTV Platform Demo", 
    duration: "5:12", 
    category: "Product",
    views: "25K",
    date: "3 weeks ago"
  },
  { 
    id: "fpv-cinematic-reel-2026",
    title: "FPV Cinematic Reel 2026", 
    duration: "1:55", 
    category: "Entertainment",
    views: "45K",
    date: "1 week ago"
  },
  { 
    id: "gis-mapping-fundamentals",
    title: "GIS Mapping Fundamentals", 
    duration: "10:30", 
    category: "Education",
    views: "5.2K",
    date: "5 days ago"
  },
  { 
    id: "sentinel-pro-night-ops",
    title: "Sentinel Pro Night Ops", 
    duration: "4:05", 
    category: "Security",
    views: "18K",
    date: "2 days ago"
  }
];

export default function VideosPage() {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(250,204,21,0.02),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-1 bg-accent mx-auto mb-10 rounded-full"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter"
          >
            Aerial <span className="text-accent italic">Intelligence</span> TV
          </motion.h1>
          <p className="text-white/40 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
            From deep-dive technical webinars to high-speed cinematic FPV reels. 
            Experience the future of drone technology in motion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((vid, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/videos/${vid.id}`}>
                <div className="glass rounded-[2.5rem] overflow-hidden border-white/5 bg-white/[0.01] hover:border-accent/40 transition-all duration-500 flex flex-col h-full group relative">
                  <div className="aspect-video bg-white/5 flex items-center justify-center relative overflow-hidden">
                    {/* Fake Thumbnail Decor */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent group-hover:opacity-100 transition-opacity" />
                    <div className="w-20 h-20 bg-accent text-black rounded-full flex items-center justify-center text-2xl pl-1 group-hover:scale-110 transition-all duration-500 shadow-2xl shadow-accent/20">
                      ▶
                    </div>
                    <div className="absolute bottom-6 right-6 bg-black/80 px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest">{vid.duration}</div>
                  </div>
                  
                  <div className="p-10 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] text-accent font-black uppercase tracking-[0.2em]">{vid.category}</span>
                      <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{vid.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold group-hover:text-white transition-colors leading-tight flex-grow mb-6">{vid.title}</h3>
                    
                    <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                       <div className="flex -space-x-2">
                         {[1,2,3].map(i => (
                           <div key={i} className="w-6 h-6 rounded-full border-2 border-[#0a0a0a] bg-white/10" />
                         ))}
                       </div>
                       <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{vid.views} Views</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
