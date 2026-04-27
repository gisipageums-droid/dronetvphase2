"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ScanSearch, 
  Map, 
  Leaf, 
  Film, 
  AlertCircle, 
  Wrench, 
  ArrowRight,
  LayoutGrid,
  List,
  ShieldCheck,
  Zap,
  Clock,
  ChevronRight
} from 'lucide-react';

const services = [
  {
    id: "ai-inspection",
    title: "AI Inspection",
    desc: "Automated structural integrity checks for power lines, wind turbines, and bridges using advanced neural networks.",
    icon: ScanSearch,
    price: "From ₹25,000",
    time: "24-48h Delivery",
    enterprise: true
  },
  {
    id: "gis-mapping",
    title: "GIS Mapping",
    desc: "Centimeter-accurate 2D orthomosaics and 3D terrain models for construction and urban development.",
    icon: Map,
    price: "From ₹15,000",
    time: "3-5 Days Delivery",
    enterprise: true
  },
  {
    id: "agri-tech",
    title: "Agri-Tech",
    desc: "Multispectral crop health analysis, pest detection, and precision spraying services for high-yield farming.",
    icon: Leaf,
    price: "From ₹800/Acre",
    time: "Same Day Service",
    enterprise: false
  },
  {
    id: "media-production",
    title: "Media Production",
    desc: "4K cinematic aerial cinematography and high-speed FPV drone footage for commercials and real estate.",
    icon: Film,
    price: "From ₹35,000",
    time: "Flexible Scheduling",
    enterprise: false
  },
  {
    id: "disaster-response",
    title: "Disaster Response",
    desc: "Rapid deployment for search and rescue operations, forest fire monitoring, and flood assessment.",
    icon: AlertCircle,
    price: "On-Call Pricing",
    time: "2h Response Time",
    enterprise: true
  },
  {
    id: "custom-solutions",
    title: "Custom Solutions",
    desc: "Bespoke drone hardware engineering and software integration for unique industrial mission profiles.",
    icon: Wrench,
    price: "Consultation Required",
    time: "Project Based",
    enterprise: true
  }
];

export default function ServicesPage() {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(250,204,21,0.03),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Promotional Ad Space */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 relative rounded-[3rem] overflow-hidden border border-white/10 group cursor-pointer aspect-[21/9] md:aspect-[21/6]"
        >
          <img src="/about_drone.png" alt="Promo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
          <div className="absolute inset-0 p-8 md:px-16 md:py-12 flex flex-col justify-end">
             <div className="flex items-center gap-3 mb-4">
                <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em]">Service Spotlight</span>
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
             </div>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">Enterprise <span className="text-accent italic">Fleet Management</span></h2>
             <p className="text-white/60 text-sm md:text-lg max-w-2xl mb-8 font-medium">Outsource your entire drone operations to our expert teams. Maintenance, compliance, and missions handled end-to-end with ISO-certified protocols.</p>
             <button className="w-fit px-10 py-4 bg-accent text-black font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3">
               Enquire Now <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </motion.div>

        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 px-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Intelligent Solutions</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">Aerial <span className="text-accent italic">Services</span></h1>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-end">
            <div className="glass p-1.5 rounded-2xl border-white/5 flex gap-1 bg-white/[0.02]">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-accent text-black shadow-xl' : 'text-white/40 hover:text-white'}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-accent text-black shadow-xl' : 'text-white/40 hover:text-white'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <Link href={`/services/${service.id}`}>
                    <div className="glass p-12 rounded-[3rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] backdrop-blur-3xl flex flex-col h-full relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="flex justify-between items-start mb-10">
                        <div className="w-16 h-16 glass rounded-2xl border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500 shadow-2xl">
                          <service.icon className="w-8 h-8" strokeWidth={1.5} />
                        </div>
                        {service.enterprise && (
                          <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                            <ShieldCheck className="w-3 h-3 text-accent" />
                            <span className="text-[8px] font-black text-accent uppercase tracking-widest">Enterprise</span>
                          </div>
                        )}
                      </div>
                      
                      <h3 className="text-3xl font-bold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed mb-10 flex-grow">{service.desc}</p>
                      
                      <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Starting At</p>
                          <p className="text-sm font-bold text-white group-hover:text-accent transition-colors">{service.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Delivery</p>
                          <p className="text-sm font-bold text-white/60">{service.time}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              {services.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/services/${service.id}`}>
                    <div className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] flex items-center gap-10">
                      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all shrink-0">
                        <service.icon className="w-10 h-10" strokeWidth={1.5} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{service.title}</h3>
                              {service.enterprise && <ShieldCheck className="w-4 h-4 text-accent" />}
                            </div>
                            <p className="text-sm text-white/40 max-w-xl font-medium">{service.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">Starting Price</p>
                            <p className="text-2xl font-bold text-accent tracking-tighter">{service.price}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                           <div className="flex gap-8">
                              <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-white/20" />
                                <span className="text-[10px] font-bold text-white/60">{service.time}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Zap className="w-3.5 h-3.5 text-white/20" />
                                <span className="text-[10px] font-bold text-white/60">Instant Booking</span>
                              </div>
                           </div>
                           <div className="w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all">
                              <ChevronRight className="w-5 h-5" />
                           </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
