"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Plane, 
  Database, 
  Wrench, 
  GraduationCap, 
  ArrowRight, 
  LayoutGrid, 
  List,
  Award,
  CheckCircle2,
  Users2,
  Briefcase
} from 'lucide-react';

const professionalCategories = [
  { 
    id: "certified-pilots",
    role: "Certified Pilots", 
    count: "1200+", 
    desc: "DGCA-certified operators for all drone categories including Small, Medium, and Large UAVs.",
    skills: ["FPV Racing", "Mapping", "Agriculture Spraying"],
    icon: Plane,
    verified: true
  },
  { 
    id: "gis-analysts",
    role: "GIS Analysts", 
    count: "450+", 
    desc: "Experts in terrain mapping, multispectral data processing, and 3D reconstruction using Pix4D & DJI Terra.",
    skills: ["Orthomosaics", "NDVI Analysis", "Lidar Processing"],
    icon: Database,
    verified: true
  },
  { 
    id: "repair-technicians",
    role: "Repair Technicians", 
    count: "300+", 
    desc: "Specialized in hardware maintenance, ESC calibrations, and custom carbon-fiber airframe integrations.",
    skills: ["ESC Soldering", "Firmware Updates", "Frame Tuning"],
    icon: Wrench,
    verified: false
  }
];

export default function ProfessionalsPage() {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Promotional Ad Space */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 glass p-10 rounded-[3rem] border-white/10 border bg-gradient-to-br from-white/[0.02] to-transparent flex flex-col lg:flex-row items-center gap-12 group cursor-pointer"
        >
          <div className="w-24 h-24 bg-accent rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(250,204,21,0.2)] group-hover:scale-110 group-hover:rotate-6 transition-all shrink-0">
            <GraduationCap className="w-12 h-12 text-black" strokeWidth={1.5} />
          </div>
          <div className="flex-grow text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em]">Educational Portal</span>
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tighter text-white">Get <span className="text-accent italic text-glow">Drone Certified</span></h2>
            <p className="text-white/40 text-sm max-w-2xl mb-6 font-medium">Master the skies with our DGCA-approved training partners. Enrollment open for May 2026 batches. High-performance racing & industrial mapping tracks available.</p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="px-8 py-3 bg-accent text-black font-black text-[10px] uppercase tracking-widest rounded-xl hover:scale-105 transition-all flex items-center gap-2">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-3 bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all">Course Syllabus</button>
            </div>
          </div>
          <div className="hidden lg:block w-px h-24 bg-white/10" />
          <div className="hidden lg:flex flex-col items-center">
             <p className="text-4xl font-black text-accent mb-1 tracking-tighter">15K+</p>
             <p className="text-[9px] font-black text-white/20 uppercase tracking-widest text-center">Trained Pilots</p>
          </div>
        </motion.div>

        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24 px-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Expert Network Hub</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">Find Your <span className="text-accent italic">Expert</span></h1>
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
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {professionalCategories.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem] -z-10" />
                  <div className="glass p-12 rounded-[3rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] backdrop-blur-3xl flex flex-col h-full">
                    <div className="flex justify-between items-start mb-10">
                      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500 shadow-2xl">
                        <cat.icon className="w-10 h-10 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-white group-hover:text-accent transition-colors tracking-tighter">{cat.count}</p>
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Active Experts</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold">{cat.role}</h3>
                      {cat.verified && <Award className="w-5 h-5 text-accent" />}
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed mb-8 flex-grow">{cat.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-10">
                      {cat.skills.map(skill => (
                        <span key={skill} className="text-[9px] font-bold text-white/30 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">{skill}</span>
                      ))}
                    </div>
                    <Link href={`/professionals/${cat.id}`} className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
                      View Expert Network
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              {professionalCategories.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/professionals/${cat.id}`}>
                    <div className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] flex flex-col md:flex-row items-center gap-10">
                      <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all shrink-0">
                        <cat.icon className="w-12 h-12" strokeWidth={1.5} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-3xl font-bold group-hover:text-accent transition-colors">{cat.role}</h3>
                              {cat.verified && <CheckCircle2 className="w-5 h-5 text-accent" />}
                            </div>
                            <p className="text-sm text-white/40 max-w-xl font-medium">{cat.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-4xl font-bold text-white group-hover:text-accent transition-colors tracking-tighter">{cat.count}</p>
                            <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Global Experts</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3 items-center">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                            <Users2 className="w-3 h-3 text-white/20" />
                            <span className="text-[9px] font-bold text-white/40">Verified Network</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
                            <Briefcase className="w-3 h-3 text-white/20" />
                            <span className="text-[9px] font-bold text-white/40">Enterprise Ready</span>
                          </div>
                          <div className="ml-auto w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all">
                            <ArrowRight className="w-5 h-5" />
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
