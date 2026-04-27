"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight, Zap, ShieldCheck, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const ads = [
  {
    id: 1,
    type: "SPONSORED",
    title: "DJI Matrice 350 RTK",
    subtitle: "New Standard for Industrial Drones",
    cta: "Pre-order Now",
    image: "/about_drone.png",
    color: "from-blue-600/20",
    icon: Zap
  },
  {
    id: 2,
    type: "PARTNER",
    title: "SkyLink Enterprise Cloud",
    subtitle: "Unified GIS Data Management",
    cta: "Start Free Trial",
    image: "/about_drone.png",
    color: "from-accent/20",
    icon: ShieldCheck
  },
  {
    id: 3,
    type: "TRENDING",
    title: "Aerial AI Workshop",
    subtitle: "Master GIS with Neural Networks",
    cta: "Join Webinar",
    image: "/about_drone.png",
    color: "from-purple-600/20",
    icon: TrendingUp
  }
];

export function HorizontalAd({ index = 0 }) {
  const ad = ads[index % ads.length];
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`w-full glass rounded-[2.5rem] border-white/10 border overflow-hidden relative group cursor-pointer h-40 md:h-52 my-12`}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${ad.color} to-transparent z-10`} />
      <Image 
        src={ad.image} 
        alt={ad.title} 
        fill 
        className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
      />
      
      <div className="absolute inset-0 z-20 p-8 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
            <ad.icon className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent text-[8px] font-black uppercase tracking-widest">{ad.type}</span>
              <div className="w-1 h-1 rounded-full bg-accent/40" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tighter text-white mb-1">{ad.title}</h3>
            <p className="text-white/40 text-sm font-medium">{ad.subtitle}</p>
          </div>
        </div>
        
        <button className="hidden md:flex items-center gap-3 px-8 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-black transition-all">
          {ad.cta} <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export function AdCarousel() {
  return (
    <div className="flex gap-6 overflow-hidden py-12 relative w-full">
      <div className="flex gap-6 animate-marquee whitespace-nowrap">
        {[...ads, ...ads].map((ad, i) => (
          <div key={i} className="inline-block glass p-6 rounded-[2rem] border-white/5 min-w-[350px] relative overflow-hidden group">
            <div className={`absolute inset-0 bg-gradient-to-br ${ad.color} to-transparent opacity-20`} />
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                <ad.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-[8px] font-black uppercase tracking-widest text-accent mb-1">{ad.type}</p>
                <p className="text-sm font-bold text-white">{ad.title}</p>
                <p className="text-[10px] text-white/40 font-medium">{ad.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
