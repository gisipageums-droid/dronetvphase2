"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Calendar, 
  MapPin, 
  LayoutGrid, 
  List, 
  ArrowRight, 
  Ticket, 
  Star,
  Users2,
  Trophy,
  ChevronRight
} from 'lucide-react';

const events = [
  {
    id: "global-drone-expo-2026",
    title: "Global Drone Expo 2026",
    date: "Sept 15-17, 2026",
    location: "New Delhi, India",
    type: "Conference",
    image: "/about_drone.png",
    trending: true
  },
  {
    id: "ai-gis-mapping-workshop",
    title: "AI in GIS Mapping Workshop",
    date: "Oct 05, 2026",
    location: "Virtual Webinar",
    type: "Training",
    image: "/about_drone.png",
    trending: false
  },
  {
    id: "agricultural-drone-summit",
    title: "Agricultural Drone Summit",
    date: "Nov 12, 2026",
    location: "Bangalore, India",
    type: "Meetup",
    image: "/about_drone.png",
    trending: true
  }
];

export default function EventsPage() {
  const [viewMode, setViewMode] = useState('list');

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(250,204,21,0.02),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Promotional Ad Space */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-20 glass p-1.5 rounded-[3rem] border-white/5 bg-white/[0.01] overflow-hidden group cursor-pointer"
        >
          <div className="flex flex-col lg:flex-row items-center">
             <div className="w-full lg:w-1/3 aspect-video relative overflow-hidden rounded-[2.5rem] lg:rounded-none">
                <img src="/about_drone.png" alt="Featured" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-1000 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent hidden lg:block" />
                <div className="absolute top-6 left-6 bg-accent text-black font-black text-[9px] px-3 py-1.5 rounded-xl uppercase tracking-widest flex items-center gap-2">
                   <Star className="w-3 h-3 fill-black" />
                   Featured Event
                </div>
             </div>
             <div className="p-8 lg:p-12 flex-grow">
                <div className="flex items-center gap-3 mb-6">
                   <span className="text-white/20 text-[9px] font-black uppercase tracking-widest">Organized by DroneTV</span>
                   <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                   <span className="text-accent text-[9px] font-black uppercase tracking-widest">Registering Now</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-white">Aerial <span className="text-accent italic">AI Summit</span> 2026</h2>
                <p className="text-white/40 max-w-xl mb-10 leading-relaxed font-medium">Join 5,000+ industry leaders for the largest drone technology gathering in South Asia. ISO-certified workshops and live technical demonstrations.</p>
                <div className="flex flex-wrap gap-4">
                   <button className="px-10 py-4 bg-accent text-black font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-accent/20 flex items-center gap-2">
                     <Ticket className="w-4 h-4" /> Get Tickets
                   </button>
                   <button className="px-10 py-4 glass border border-white/10 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all">Sponsorship Kit</button>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 px-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Global Events Network</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">Upcoming <span className="text-accent italic">Summits</span></h1>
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
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/events/${event.id}`}>
                    <div className="glass rounded-[3rem] overflow-hidden border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] backdrop-blur-3xl flex flex-col h-full relative">
                      <div className="aspect-[16/10] relative overflow-hidden p-3">
                         <div className="w-full h-full relative rounded-[2rem] overflow-hidden border border-white/5">
                            <img src={event.image} alt={event.title} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-6 left-6 bg-[#050505]/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-accent border border-accent/20">{event.type}</div>
                            {event.trending && (
                              <div className="absolute top-6 right-6 bg-accent text-black p-2 rounded-xl">
                                <Trophy className="w-3.5 h-3.5" />
                              </div>
                            )}
                         </div>
                      </div>
                      <div className="p-10 pt-4 flex flex-col flex-grow">
                        <div className="flex items-center gap-4 mb-6">
                           <div className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center group-hover:border-accent/20 transition-colors shrink-0">
                              <span className="text-[9px] font-black uppercase text-white/40 leading-none mb-1">{event.date.split(' ')[0]}</span>
                              <span className="text-xl font-bold text-white tracking-tighter leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                           </div>
                           <div className="flex flex-col">
                              <div className="flex items-center gap-2 mb-0.5">
                                 <MapPin className="w-3 h-3 text-accent" />
                                 <p className="text-[10px] text-white/40 font-black uppercase tracking-widest leading-none">{event.location}</p>
                              </div>
                              <p className="text-[9px] text-white/20 font-bold">In-person & Virtual</p>
                           </div>
                        </div>
                        <h3 className="text-3xl font-bold group-hover:text-accent transition-colors tracking-tight leading-tight mb-10 flex-grow">{event.title}</h3>
                        <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                           <span className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-accent transition-colors">Details</span>
                           <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-black transition-all">
                              Register <ArrowRight className="w-3.5 h-3.5" />
                           </button>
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
              className="flex flex-col gap-6"
            >
              {events.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] -z-10 blur-xl" />
                  <Link href={`/events/${event.id}`}>
                    <div className="glass p-6 rounded-[2.5rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] flex flex-col md:flex-row items-center justify-between gap-10">
                      <div className="flex gap-10 items-center w-full md:w-auto">
                        <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex flex-col items-center justify-center border border-white/10 shadow-inner group-hover:border-accent/40 transition-all shrink-0">
                          <span className="text-[11px] font-black uppercase text-white/40 tracking-widest mb-1">{event.date.split(' ')[0]}</span>
                          <span className="text-3xl font-bold text-white tracking-tighter leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-3 mb-2">
                             <span className="text-accent text-[10px] font-black tracking-[0.2em] uppercase">{event.type}</span>
                             {event.trending && <div className="flex items-center gap-1 px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-full"><Trophy className="w-2.5 h-2.5 text-accent fill-accent" /><span className="text-[8px] font-black text-accent uppercase">Trending</span></div>}
                          </div>
                          <h3 className="text-4xl font-bold text-white mb-3 group-hover:text-accent transition-colors tracking-tight">{event.title}</h3>
                          <div className="flex items-center gap-6">
                             <div className="flex items-center gap-2">
                               <MapPin className="w-4 h-4 text-white/20" />
                               <p className="text-xs text-white/40 font-bold">{event.location}</p>
                             </div>
                             <div className="flex items-center gap-2">
                               <Users2 className="w-4 h-4 text-white/20" />
                               <p className="text-xs text-white/40 font-bold">500+ attending</p>
                             </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 w-full md:w-auto justify-end">
                        <div className="w-12 h-12 glass border border-white/10 rounded-2xl flex items-center justify-center text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all">
                           <ChevronRight className="w-6 h-6" />
                        </div>
                        <button className="px-10 py-4 bg-accent text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-all shadow-xl shadow-accent/20">Register</button>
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
