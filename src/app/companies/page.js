"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Building2,
  Sprout,
  Globe2,
  ShieldCheck,
  Zap,
  Settings2,
  ArrowRight,
  LayoutGrid,
  List,
  CheckCircle2,
  MapPin,
  Calendar
} from 'lucide-react';
import { HorizontalAd } from '@/components/AdSpaces';

const companies = [
  {
    id: "skylink-systems",
    name: "SkyLink Systems",
    industry: "Manufacturing",
    region: "International",
    founded: "2018",
    hq: "San Francisco, USA",
    icon: Building2,
    verified: true
  },
  {
    id: "agribots-india",
    name: "AgriBots India",
    industry: "Agriculture",
    region: "Domestic",
    founded: "2020",
    hq: "Hyderabad, India",
    icon: Sprout,
    verified: true
  },
  {
    id: "geomap-ai",
    name: "GeoMap AI",
    industry: "Software/GIS",
    region: "International",
    founded: "2015",
    hq: "Berlin, Germany",
    icon: Globe2,
    verified: false
  },
  {
    id: "sentinel-drones",
    name: "Sentinel Drones",
    industry: "Security",
    region: "Domestic",
    founded: "2019",
    hq: "New Delhi, India",
    icon: ShieldCheck,
    verified: true
  },
  {
    id: "fpv-dynamics",
    name: "FPV Dynamics",
    industry: "Racing/Media",
    region: "Global",
    founded: "2021",
    hq: "Singapore",
    icon: Zap,
    verified: false
  },
  {
    id: "aeroparts-pro",
    name: "AeroParts Pro",
    industry: "Components",
    region: "Domestic",
    founded: "2017",
    hq: "Bangalore, India",
    icon: Settings2,
    verified: true
  }
];

export default function CompaniesPage() {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#050505]">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(250,204,21,0.02),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Promotional Ad Space */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-20 glass p-8 md:p-12 rounded-[3rem] border-white/10 border flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl -z-10 group-hover:scale-150 transition-transform duration-1000" />
          <div className="w-32 h-32 bg-accent/10 rounded-[2rem] border border-accent/20 flex items-center justify-center shadow-2xl shrink-0 group-hover:rotate-12 transition-transform">
            <ShieldCheck className="w-16 h-16 text-accent" strokeWidth={1.5} />
          </div>
          <div className="flex-grow text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] block">Unified Procurement Hub</span>
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">One Portal. <span className="text-accent italic">Infinite Industry Reach.</span></h2>
            <p className="text-white/40 max-w-xl mb-8 font-medium">DroneTV acts as your single point of contact for the world's leading drone, AI, and GIS firms. Simplified billing, guaranteed delivery, and enterprise security.</p>
            <button className="px-10 py-4 bg-accent text-black font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-accent/20 flex items-center gap-3 mx-auto md:mx-0">
              Register as Enterprise Buyer <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Header & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 px-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
              <div className="w-12 h-1 bg-accent rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Marketplace Directory</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">Industry <span className="text-accent italic">Leaders</span></h1>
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

        <HorizontalAd index={2} />

        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {companies.map((company, i) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/companies/${company.id}`}>
                    <div className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-accent/30 transition-all duration-500 bg-white/[0.01] backdrop-blur-3xl relative overflow-hidden h-full flex flex-col">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="flex justify-between items-start mb-8">
                        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500 shadow-2xl">
                          <company.icon className="w-10 h-10 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                        </div>
                        {company.verified && (
                          <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                            <CheckCircle2 className="w-3 h-3 text-accent" />
                            <span className="text-[8px] font-black text-accent uppercase tracking-widest">Verified</span>
                          </div>
                        )}
                      </div>

                      <h3 className="text-3xl font-bold mb-2 group-hover:text-white transition-colors">{company.name}</h3>
                      <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black mb-8">{company.industry}</p>

                      <div className="mt-auto grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
                        <div className="flex gap-3">
                          <MapPin className="w-4 h-4 text-white/20 shrink-0" />
                          <div>
                            <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-1">HQ</p>
                            <p className="text-xs font-bold text-white/60">{company.hq.split(',')[0]}</p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Calendar className="w-4 h-4 text-white/20 shrink-0" />
                          <div>
                            <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-1">Est.</p>
                            <p className="text-xs font-bold text-white/60">{company.founded}</p>
                          </div>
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
              {companies.map((company, i) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/companies/${company.id}`}>
                    <div className="glass p-6 rounded-[2rem] border-white/5 hover:border-accent/30 transition-all duration-500 bg-white/[0.01] flex items-center gap-8">
                      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all shrink-0">
                        <company.icon className="w-8 h-8" strokeWidth={1.5} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{company.name}</h3>
                              {company.verified && <CheckCircle2 className="w-4 h-4 text-accent" />}
                              <span className="text-[9px] font-black text-accent bg-accent/10 px-2 py-0.5 rounded-full uppercase tracking-widest">{company.industry}</span>
                            </div>
                            <p className="text-xs text-white/40 font-medium tracking-wide">Headquartered in {company.hq} • Established {company.founded}</p>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right hidden md:block">
                              <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-1">Region</p>
                              <p className="text-xs font-bold text-white/60">{company.region}</p>
                            </div>
                            <div className="w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all">
                              <ArrowRight className="w-5 h-5" />
                            </div>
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
