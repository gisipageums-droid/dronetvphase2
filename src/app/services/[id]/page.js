"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

const servicesData = {
  "ai-inspection": {
    title: "AI Inspection",
    icon: "🔍",
    description: "Automated structural integrity checks using advanced neural networks. Our system identifies hairline cracks, corrosion, and structural fatigue with 99.9% precision, reducing inspection time by 80%.",
    process: [
      { step: "Data Acquisition", desc: "High-res 4K/Thermal aerial capture." },
      { step: "Neural Processing", desc: "AI-driven anomaly detection." },
      { step: "Expert Validation", desc: "Certified engineer review." },
      { step: "Detailed Reporting", desc: "Comprehensive PDF/Interactive reports." }
    ],
    pricing: [
      { plan: "Standard", price: "₹25,000", features: ["Up to 5 Structures", "Standard AI Report", "48h Delivery"] },
      { plan: "Enterprise", price: "₹75,000", features: ["Unlimited Structures", "Advanced Thermal AI", "24h Priority Delivery"] }
    ]
  },
  "gis-mapping": {
    title: "GIS Mapping",
    icon: "🗺️",
    description: "Transform raw aerial data into centimeter-accurate 2D and 3D maps. Ideal for large-scale urban planning, construction progress tracking, and topographic analysis.",
    process: [
      { step: "GCP Setup", desc: "Ground control points for precision." },
      { step: "Mapping Flight", desc: "Automated grid-pattern capture." },
      { step: "Photogrammetry", desc: "3D point cloud & mesh generation." },
      { step: "GIS Export", desc: "AutoCAD/ArcGIS compatible formats." }
    ],
    pricing: [
      { plan: "Project Based", price: "₹15,000", features: ["Up to 50 Acres", "2D Orthomosaic", "Elevation Model"] },
      { plan: "Portfolio", price: "Custom", features: ["Unlimited Area", "Digital Twin Creation", "Volumetric Analysis"] }
    ]
  }
};

export default function ServiceDetailPage() {
  const params = useParams();
  const id = params.id;
  const service = servicesData[id];

  if (!service) {
    return (
      <div className="pt-32 pb-20 px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="text-accent hover:underline font-bold uppercase tracking-widest text-xs">Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#050505]">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(250,204,21,0.02),transparent)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-20">
          <Link href="/services" className="text-white/30 hover:text-accent transition-colors text-[10px] font-black uppercase tracking-[0.3em] mb-12 block">
            ← Explore All Services
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-32 bg-accent/5 text-accent rounded-[2.5rem] border border-accent/20 flex items-center justify-center text-6xl shadow-2xl shadow-accent/5"
            >
              {service.icon}
            </motion.div>
            <div className="flex-grow">
              <motion.h1 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter"
              >
                {service.title}
              </motion.h1>
              <p className="text-white/40 max-w-2xl text-xl leading-relaxed font-medium">
                {service.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Service Workflow */}
          <section>
            <h2 className="text-[11px] font-black text-accent uppercase tracking-[0.4em] mb-10">Service Workflow</h2>
            <div className="space-y-6">
              {service.process.map((p, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-8 rounded-[2rem] border-white/5 border bg-white/[0.01] flex gap-6 items-start group hover:border-accent/20 transition-all"
                >
                  <div className="text-3xl font-black text-white/5 group-hover:text-accent/20 transition-colors">0{i + 1}</div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{p.step}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Pricing & Booking */}
          <section>
            <h2 className="text-[11px] font-black text-accent uppercase tracking-[0.4em] mb-10">Available Packages</h2>
            <div className="space-y-6">
              {service.pricing.map((plan, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="glass p-10 rounded-[2.5rem] border-white/10 border relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl" />
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h4 className="text-2xl font-bold mb-2">{plan.plan}</h4>
                      <p className="text-4xl font-bold text-accent tracking-tighter">{plan.price}</p>
                    </div>
                    <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
                      Book Service
                    </button>
                  </div>
                  <ul className="space-y-4">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-xs text-white/60">
                        <span className="text-accent">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              
              <div className="p-8 rounded-[2rem] border border-dashed border-white/10 text-center">
                 <p className="text-xs text-white/30 mb-4 font-medium uppercase tracking-widest">Need a custom scope?</p>
                 <button className="text-sm font-bold text-white hover:text-accent transition-colors underline underline-offset-8">
                   Talk to an Expert Analyst
                 </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
