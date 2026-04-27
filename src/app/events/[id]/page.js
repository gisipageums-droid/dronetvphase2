"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const eventsData = {
  "global-drone-expo-2026": {
    title: "Global Drone Expo 2026",
    date: "Sept 15-17, 2026",
    location: "Pragati Maidan, New Delhi",
    type: "Conference",
    description: "The largest drone exposition in South Asia. Join thousands of industry leaders, government officials, and innovators as we showcase the latest in UAV technology, GIS mapping solutions, and AI-driven aerial intelligence.",
    highlights: [
      "Live Flight Demonstrations",
      "Regulatory Policy Keynotes",
      "B2B Networking Lounge",
      "Startup Innovation Zone"
    ],
    schedule: [
      { time: "09:00 AM", event: "Opening Ceremony" },
      { time: "11:30 AM", event: "Future of Urban Air Mobility" },
      { time: "02:00 PM", event: "AI in Disaster Response" },
      { time: "04:30 PM", event: "Networking Dinner" }
    ]
  },
  "ai-gis-mapping-workshop": {
    title: "AI in GIS Mapping Workshop",
    date: "Oct 05, 2026",
    location: "Virtual Webinar (Zoom)",
    type: "Training",
    description: "A deep-dive technical workshop focused on integrating neural networks with GIS data. Learn how to automate feature extraction, terrain analysis, and crop health monitoring using our proprietary platform.",
    highlights: [
      "Hands-on Coding Session",
      "Dataset Preparation Tips",
      "API Integration Guide",
      "Certification of Participation"
    ],
    schedule: [
      { time: "10:00 AM", event: "Introduction to Neural GIS" },
      { time: "12:00 PM", event: "Feature Extraction Lab" },
      { time: "03:00 PM", event: "Automated Reporting" },
      { time: "05:00 PM", event: "Q&A Session" }
    ]
  },
  "agricultural-drone-summit": {
    title: "Agricultural Drone Summit",
    date: "Nov 12, 2026",
    location: "GKVK Campus, Bangalore",
    type: "Meetup",
    description: "Bringing together farmers, agronomists, and drone tech providers to discuss the future of precision agriculture in India. Focus on ROI, spraying regulations, and multispectral analysis.",
    highlights: [
      "Precision Spraying Demo",
      "Farmer Success Stories",
      "Investment Opportunities",
      "Agri-Tech Expo"
    ],
    schedule: [
      { time: "08:30 AM", event: "Welcome & Breakfast" },
      { time: "10:00 AM", event: "The Tech Behind the Spray" },
      { time: "01:30 PM", event: "GIS for Soil Health" },
      { time: "04:00 PM", event: "Panel Discussion" }
    ]
  }
};

export default function EventDetailPage() {
  const params = useParams();
  const id = params.id;
  const event = eventsData[id];

  if (!event) {
    return (
      <div className="pt-32 pb-20 px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Event Not Found</h1>
          <Link href="/events" className="text-accent hover:underline">Back to Events</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accent/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-500/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link href="/events" className="text-white/40 hover:text-white transition-colors flex items-center gap-2 mb-8 text-sm font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Events
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="text-accent text-[11px] font-black tracking-[0.3em] uppercase mb-4 block">{event.type}</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap gap-6 text-white/60">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-medium">{event.location}</span>
                </div>
              </div>
            </div>
            <button className="px-10 py-4 bg-accent text-black font-bold rounded-2xl neon-glow hover:scale-105 transition-all text-sm">
              Secure Your Spot
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 space-y-12"
          >
            <div className="glass p-10 rounded-[2.5rem] border-white/10 border">
              <h2 className="text-2xl font-bold mb-6">About the Event</h2>
              <p className="text-white/60 leading-relaxed text-lg mb-8">
                {event.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {event.highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/70">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full neon-glow" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-10 rounded-[2.5rem] border-white/10 border">
              <h2 className="text-2xl font-bold mb-8">Event Schedule</h2>
              <div className="space-y-6">
                {event.schedule.map((item, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-24 text-[11px] font-black text-accent uppercase tracking-widest pt-1 shrink-0">
                      {item.time}
                    </div>
                    <div className="flex-grow pb-6 border-b border-white/5 last:border-0 last:pb-0">
                      <h4 className="text-lg font-bold text-white/90">{item.event}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-[2rem] border-white/10 border">
              <h3 className="font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Venue Info
              </h3>
              <div className="aspect-video bg-white/5 rounded-2xl mb-4 flex items-center justify-center text-white/20 font-bold border border-white/5">
                [Map Integration]
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                Detailed parking and accessibility information will be shared via email post-registration.
              </p>
            </div>

            <div className="glass p-8 rounded-[2rem] border-accent/20 border bg-accent/[0.02]">
              <h3 className="font-bold mb-4">Need Help?</h3>
              <p className="text-sm text-white/60 mb-6">
                Our team is available 24/7 for support regarding registrations and sponsorship.
              </p>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                Contact Support
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
