"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const professionalsData = {
  "certified-pilots": {
    role: "Certified Pilots",
    icon: "👨‍✈️",
    count: "1200+",
    description: "Our pilot network consists of DGCA-certified operators with thousands of logged flight hours across various industrial and agricultural missions.",
    categories: [
      { name: "Industrial Inspection", exp: "5+ Years", price: "₹15,000/day" },
      { name: "Agricultural Spraying", exp: "3+ Years", price: "₹12,000/day" },
      { name: "Cinematography", exp: "8+ Years", price: "₹25,000/day" }
    ],
    requirements: [
      "Valid Remote Pilot Certificate (RPC)",
      "Logbook with 500+ missions",
      "Insurance coverage compliance",
      "Safety protocol certification"
    ],
    topExperts: [
      { name: "Rahul Sharma", location: "Mumbai", rating: 4.9, jobs: 156 },
      { name: "Ananya Iyer", location: "Bangalore", rating: 5.0, jobs: 89 },
      { name: "Vikram Singh", location: "Delhi", rating: 4.8, jobs: 210 }
    ]
  },
  "gis-analysts": {
    role: "GIS Analysts",
    icon: "📊",
    count: "450+",
    description: "Specialized data scientists who transform raw aerial captures into centimeter-accurate maps, thermal models, and multispectral analysis reports.",
    categories: [
      { name: "Terrain Modeling", exp: "4+ Years", price: "₹10,000/job" },
      { name: "Thermal Analysis", exp: "6+ Years", price: "₹18,000/job" },
      { name: "Urban Planning", exp: "7+ Years", price: "₹22,000/job" }
    ],
    requirements: [
      "Proficiency in Pix4D/Agisoft",
      "Degrees in Geoinformatics/Civil Eng",
      "AI Data Processing experience",
      "BIM Integration knowledge"
    ],
    topExperts: [
      { name: "Dr. S. K. Gupta", location: "Pune", rating: 5.0, jobs: 124 },
      { name: "Meera Reddy", location: "Hyderabad", rating: 4.9, jobs: 67 },
      { name: "Amit Patel", location: "Ahmedabad", rating: 4.7, jobs: 145 }
    ]
  }
};

export default function ProfessionalDetailPage() {
  const params = useParams();
  const id = params.id;
  const network = professionalsData[id];

  if (!network) {
    return (
      <div className="pt-32 pb-20 px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Network Not Found</h1>
          <Link href="/professionals" className="text-accent hover:underline font-bold uppercase tracking-widest text-xs">Back to Professionals</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(250,204,21,0.03),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20">
          <Link href="/professionals" className="text-white/30 hover:text-accent transition-colors text-[10px] font-black uppercase tracking-[0.3em] mb-12 block">
            ← Back to Professional Network
          </Link>
          <div className="flex flex-col md:flex-row md:items-center gap-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-32 bg-accent text-black rounded-[2.5rem] flex items-center justify-center text-6xl shadow-[0_0_50px_rgba(250,204,21,0.1)]"
            >
              {network.icon}
            </motion.div>
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter"
              >
                {network.role}
              </motion.h1>
              <p className="text-white/40 max-w-2xl text-xl leading-relaxed">
                {network.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Main List */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-[11px] font-black text-accent uppercase tracking-[0.4em] mb-8">Specialization Packages</h2>
              <div className="grid gap-4">
                {network.categories.map((cat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="glass p-8 rounded-[2rem] border-white/5 border bg-white/[0.01] flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-accent/20 transition-all group"
                  >
                    <div>
                      <h3 className="text-xl font-bold mb-1 group-hover:text-accent transition-colors">{cat.name}</h3>
                      <p className="text-xs text-white/40 font-medium">Average Experience: {cat.exp}</p>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-xs text-white/20 font-black uppercase tracking-widest mb-1">Base Rate</p>
                        <p className="text-xl font-bold text-white">{cat.price}</p>
                      </div>
                      <button className="px-6 py-3 bg-accent text-black font-bold rounded-xl text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                        Hire Expert
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-[11px] font-black text-accent uppercase tracking-[0.4em] mb-8">Certification Standards</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {network.requirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                    <span className="text-sm font-medium text-white/70">{req}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: Top Experts */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-[2.5rem] border-white/10 border relative overflow-hidden">
               <h3 className="text-sm font-black uppercase tracking-widest mb-10 text-white/40">Verified Top Performers</h3>
               <div className="space-y-8">
                 {network.topExperts.map((expert, i) => (
                   <div key={i} className="flex items-center gap-4 group cursor-pointer">
                     <div className="w-14 h-14 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-xl group-hover:bg-accent group-hover:text-black transition-all">
                       👤
                     </div>
                     <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-white/90 group-hover:text-accent transition-colors">{expert.name}</h4>
                          <span className="text-accent text-[10px] font-bold italic">★ {expert.rating}</span>
                        </div>
                        <p className="text-[10px] text-white/30 uppercase tracking-widest">{expert.location} • {expert.jobs} Missions</p>
                     </div>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-12 py-4 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                 View All Professionals
               </button>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border-accent/20 border bg-accent/[0.02]">
               <h3 className="font-bold mb-4">Enterprise Solutions</h3>
               <p className="text-xs text-white/50 leading-relaxed mb-8">
                 Need a dedicated team for a large-scale project? We provide managed expert groups for long-term deployments.
               </p>
               <button className="w-full py-4 bg-accent text-black font-black rounded-2xl text-[10px] uppercase tracking-widest shadow-xl">
                 Consult Our Team
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
