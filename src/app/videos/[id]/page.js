"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const videosData = {
  "industrial-ai-inspection": {
    title: "Industrial AI Inspection",
    duration: "3:45",
    category: "Case Study",
    views: "12K",
    date: "2 months ago",
    description: "Witness how our proprietary AI models identify structural anomalies in real-time. This case study features the inspection of a 150m high-tension power tower in Himachal Pradesh.",
    tags: ["AI", "Inspection", "Energy", "India"],
    related: [
      { id: "sentinel-pro-night-ops", title: "Sentinel Pro Night Ops", duration: "4:05" },
      { id: "dronetv-platform-demo", title: "DroneTV Platform Demo", duration: "5:12" }
    ]
  },
  "dronetv-platform-demo": {
    title: "DroneTV Platform Demo",
    duration: "5:12",
    category: "Product",
    views: "25K",
    date: "3 weeks ago",
    description: "A complete walkthrough of the DroneTV platform. From listing your drone products to hiring certified professionals and booking AI-powered GIS mapping services.",
    tags: ["Product", "Software", "Demo", "Tutorial"],
    related: [
       { id: "gis-mapping-fundamentals", title: "GIS Mapping Fundamentals", duration: "10:30" },
       { id: "smart-agriculture-overview", title: "Smart Agriculture Overview", duration: "2:20" }
    ]
  }
};

export default function VideoWatchPage() {
  const params = useParams();
  const id = params.id;
  const video = videosData[id];

  if (!video) {
    return (
      <div className="pt-32 pb-20 px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Video Not Found</h1>
          <Link href="/videos" className="text-accent hover:underline font-bold uppercase tracking-widest text-xs">Back to Library</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#050505]">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content: Player & Info */}
          <div className="lg:col-span-2 space-y-10">
            {/* Player Placeholder */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-video bg-black rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 bg-accent text-black rounded-full flex items-center justify-center text-3xl pl-1 shadow-[0_0_50px_rgba(250,204,21,0.3)] group-hover:scale-110 transition-transform cursor-pointer">
                   ▶
                 </div>
              </div>
              {/* Overlay Info */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-[10px] font-bold text-white/80">
                   1080p • 60fps • HEVC
                 </div>
              </div>
            </motion.div>

            {/* Video Meta */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-accent text-[10px] font-black uppercase tracking-[0.2em]">{video.category}</span>
                <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">• {video.date} • {video.views} Views</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">{video.title}</h1>
              <div className="glass p-8 rounded-[2rem] border-white/5 border bg-white/[0.01]">
                 <p className="text-lg text-white/60 leading-relaxed mb-8">
                   {video.description}
                 </p>
                 <div className="flex flex-wrap gap-2">
                   {video.tags.map(tag => (
                     <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-white/40 hover:text-accent hover:border-accent/30 transition-colors cursor-pointer">
                       #{tag}
                     </span>
                   ))}
                 </div>
              </div>
            </div>
          </div>

          {/* Sidebar: Related Videos */}
          <div className="space-y-10">
            <h3 className="text-[11px] font-black text-accent uppercase tracking-[0.4em]">Up Next</h3>
            <div className="space-y-6">
              {video.related.map((rel, i) => (
                <Link key={i} href={`/videos/${rel.id}`} className="group block">
                  <div className="flex gap-4">
                    <div className="w-32 aspect-video bg-white/5 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden shrink-0">
                      <span className="text-white/10 text-xs">▶</span>
                      <div className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-[8px] font-bold">{rel.duration}</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white/80 group-hover:text-accent transition-colors line-clamp-2 leading-tight mb-2">{rel.title}</h4>
                      <p className="text-[9px] text-white/20 font-black uppercase tracking-widest">Video • Watch Now</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="glass p-8 rounded-[2rem] border-accent/20 border bg-accent/[0.02] mt-12">
               <h3 className="font-bold mb-4">Want More?</h3>
               <p className="text-xs text-white/50 leading-relaxed mb-6">
                 Subscribe to our newsletter for weekly case studies and industry insights.
               </p>
               <div className="flex gap-2">
                 <input type="email" placeholder="Email" className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 text-xs outline-none focus:border-accent transition-colors" />
                 <button className="px-4 py-3 bg-accent text-black rounded-xl text-[10px] font-black uppercase tracking-widest">Join</button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
