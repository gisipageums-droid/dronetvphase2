"use client";
import { motion } from 'framer-motion';

const events = [
  {
    title: "Global Drone Expo 2026",
    date: "Sept 15-17, 2026",
    location: "New Delhi, India",
    type: "Conference"
  },
  {
    title: "AI in GIS Mapping Workshop",
    date: "Oct 05, 2026",
    location: "Virtual Webinar",
    type: "Training"
  },
  {
    title: "Agricultural Drone Summit",
    date: "Nov 12, 2026",
    location: "Bangalore, India",
    type: "Meetup"
  }
];

export default function EventsPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Upcoming <span className="text-accent text-glow">Events</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Stay ahead of the curve. Join our community at leading drone conferences, 
            technical workshops, and industry summits.
          </p>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0a0a0a] p-6 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all flex items-center justify-between gap-6"
            >
              <div className="flex gap-8 items-center">
                <div className="w-16 h-16 bg-[#111] rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-inner">
                  <span className="text-[9px] font-black uppercase text-white/40 tracking-widest">{event.date.split(' ')[0]}</span>
                  <span className="text-xl font-bold text-white tracking-tighter leading-tight">{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div>
                  <span className="text-accent text-[9px] font-black tracking-[0.2em] uppercase mb-1 block">{event.type}</span>
                  <h3 className="text-xl font-bold text-white mb-0.5">{event.title}</h3>
                  <p className="text-xs text-white/40 font-medium">{event.location}</p>
                </div>
              </div>
              <button className="px-6 py-2.5 bg-[#111] border border-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/5 transition-all">
                Register Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
