"use client";
import { motion } from 'framer-motion';
import { Sprout, Map, Building2, Zap, ArrowRight, ShieldCheck, Camera, Activity } from 'lucide-react';

const cases = [
  {
    title: "Agriculture",
    sector: "Precision Farming",
    description: "Multispectral analysis to detect pest infestation and optimize irrigation with centimeter-level precision.",
    color: "from-green-500/10",
    icon: Sprout
  },
  {
    title: "Surveying",
    sector: "Land Intelligence",
    description: "High-resolution terrain mapping and 3D modeling for infrastructure and urban development projects.",
    color: "from-blue-500/10",
    icon: Map
  },
  {
    title: "Real Estate",
    sector: "Digital Twins",
    description: "Hyper-realistic 3D walkthroughs and site context mapping for commercial property developers.",
    color: "from-purple-500/10",
    icon: Building2
  },
  {
    title: "Infrastructure",
    sector: "Asset Integrity",
    description: "Safe, remote inspection of bridges, power lines, and turbines using advanced thermal imaging.",
    color: "from-orange-500/10",
    icon: Zap
  }
];

export default function UseCases() {
  return (
    <section className="py-32 px-4 md:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.03),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Industry Applications</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Intelligence <span className="text-accent italic">Across Sectors</span></h2>
          </div>
          <p className="text-white/40 text-lg font-medium max-w-sm text-right hidden md:block">Specialized AI-drone solutions tailored for every industry requirement.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`p-10 rounded-[3rem] glass border-white/5 border bg-gradient-to-br ${item.color} to-transparent group cursor-pointer relative overflow-hidden flex flex-col h-full`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-white/40 group-hover:bg-accent group-hover:text-black group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                <item.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              
              <p className="text-accent font-black text-[9px] tracking-[0.3em] uppercase mb-3 opacity-60">{item.sector}</p>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-white transition-colors tracking-tight">{item.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-10 flex-grow font-medium">
                {item.description}
              </p>
              
              <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent opacity-40 group-hover:opacity-100 transition-all">
                Explore Solution <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Strip */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 py-12 border-y border-white/5">
           {[
             { icon: ShieldCheck, label: "DGCA Compliant" },
             { icon: Camera, label: "8K Cinematic" },
             { icon: Activity, label: "AI Integrated" },
             { icon: Zap, label: "Live Streaming" }
           ].map((feature, i) => (
             <div key={i} className="flex items-center gap-3">
                <feature.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                <span className="text-[11px] font-black uppercase tracking-widest text-white/40">{feature.label}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
