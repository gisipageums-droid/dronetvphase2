"use client";
import { motion } from 'framer-motion';

export default function MediaAndStats() {
  const stats = [
    { label: "Drones Deployed", value: "2,500+" },
    { label: "Acres Mapped", value: "1.2M+" },
    { label: "Active Pilots", value: "450+" },
    { label: "AI Detections", value: "15M+" },
  ];

  return (
    <>
      {/* Media Section */}
      <section className="py-24 px-8 bg-accent/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-accent font-bold tracking-widest mb-4 uppercase">DroneTV Academy</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Learn before you buy.</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Join our weekly live discussions with industry experts. From GIS mapping deep-dives to agricultural ROI analysis, we empower you with knowledge before you invest.
            </p>
            <div className="flex flex-col gap-4">
              {["Live Workshops", "Case Studies", "Technical Tutorials"].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 glass rounded-xl border-white/5 border">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-video glass rounded-3xl overflow-hidden group cursor-pointer border-white/10 border">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-bold text-accent mb-2">{stat.value}</p>
                <p className="text-white/50 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
