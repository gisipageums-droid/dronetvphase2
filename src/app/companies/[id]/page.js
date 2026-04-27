"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Globe2, 
  Users2, 
  CheckCircle2, 
  ArrowLeft,
  Mail,
  Phone,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Target,
  Award,
  Box,
  FileText,
  ShoppingCart
} from 'lucide-react';
import { HorizontalAd } from '@/components/AdSpaces';

const companiesData = {
  "skylink-systems": {
    name: "SkyLink Systems",
    industry: "Drone Manufacturing",
    founded: "2018",
    hq: "San Francisco, USA",
    size: "250-500 Employees",
    about: "SkyLink Systems is a global leader in high-end drone manufacturing, specializing in autonomous flight systems for industrial inspection and logistics. Our mission is to bridge the gap between complex aerial robotics and everyday industrial utility.",
    stats: [
      { label: "Flight Hours", value: "1.2M+", icon: Zap },
      { label: "Countries", value: "45+", icon: Globe2 },
      { label: "Patents", value: "82", icon: ShieldCheck }
    ],
    services: [
      { title: "Industrial Inspection", description: "Automated structural analysis for power lines and bridges.", icon: Building2 },
      { title: "Fleet Management", description: "Cloud-based control for large-scale drone operations.", icon: Target },
      { title: "Custom Payloads", description: "Modular hardware integration for specialized sensors.", icon: Box }
    ],
    team: [
      { name: "Dr. Elena Vance", role: "Chief Technology Officer" },
      { name: "Marcus Thorne", role: "Head of Operations" }
    ]
  },
  "agribots-india": {
    name: "AgriBots India",
    industry: "Agriculture Technology",
    founded: "2020",
    hq: "Hyderabad, India",
    size: "100-250 Employees",
    about: "AgriBots India is revolutionizing the Indian agricultural landscape with AI-powered spraying and mapping drones. We focus on empowering small to medium scale farmers with affordable automation.",
    stats: [
      { label: "Farmers Helped", value: "50k+", icon: Users2 },
      { label: "States", value: "12", icon: MapPin },
      { label: "Efficiency Boost", value: "40%", icon: Zap }
    ],
    services: [
      { title: "Crop Spraying", description: "Precision pesticide and fertilizer delivery.", icon: Zap },
      { title: "Soil Analysis", description: "Multispectral mapping for nutrient tracking.", icon: Globe2 },
      { title: "Farm Monitoring", description: "Real-time crop health alerts via mobile app.", icon: Target }
    ],
    team: [
      { name: "Rajesh Kumar", role: "CEO & Founder" },
      { name: "Priya Sharma", role: "Lead Agronomist" }
    ]
  }
};

const defaultData = {
  name: "Company Profile",
  industry: "Drone Industry Partner",
  founded: "TBA",
  hq: "Unknown",
  size: "N/A",
  about: "This company profile is currently being verified. DroneTV ensures all listed partners meet our enterprise standards.",
  stats: [
    { label: "Verified", value: "Pending", icon: ShieldCheck },
    { label: "Listing", value: "Active", icon: CheckCircle2 }
  ],
  services: [],
  team: []
};

export default function CompanyDetailPage() {
  const params = useParams();
  const id = params?.id;
  
  if (!id) return null;

  const company = companiesData[id] || { 
    ...defaultData, 
    name: id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') 
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(250,204,21,0.05),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(250,204,21,0.03),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Back Button */}
        <Link href="/companies" className="inline-flex items-center gap-2 text-white/40 hover:text-accent transition-colors mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Back to Directory</span>
        </Link>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-start gap-16 mb-24">
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em]">
                  {company.industry}
                </span>
                <div className="flex items-center gap-2 text-white/20">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span className="text-[9px] font-black uppercase tracking-widest">DroneTV Fulfilled Partner</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                {company.name.split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? "text-accent italic" : ""}>{word} </span>
                ))}
              </h1>
              <p className="text-white/40 text-lg md:text-xl font-medium leading-relaxed max-w-xl">
                {company.about}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-0.5">Base of Operations</p>
                  <p className="text-sm font-bold">{company.hq}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 glass border border-white/10 rounded-xl flex items-center justify-center text-accent">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-0.5">Platform Status</p>
                  <p className="text-sm font-bold">Enterprise Tier</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/2"
          >
            <div className="glass rounded-[3rem] p-8 md:p-12 border-white/10 bg-white/[0.01] relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl" />
               <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                  <ShoppingCart className="w-5 h-5 text-accent" /> Secure Procurement
               </h3>
               <p className="text-white/40 text-sm mb-10 font-medium">All transactions and inquiries for {company.name} are managed by DroneTV to ensure industrial-grade security and compliance.</p>
               
               <div className="space-y-6 mb-12">
                  <div className="p-6 rounded-2xl glass border-white/5 flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <ShieldCheck className="w-8 h-8 text-accent/40" />
                        <div>
                           <p className="text-sm font-bold text-white">Guaranteed Delivery</p>
                           <p className="text-[9px] text-white/20 font-black uppercase tracking-widest">Insured by DroneTV</p>
                        </div>
                     </div>
                  </div>
                  <div className="p-6 rounded-2xl glass border-white/5 flex items-center justify-between group">
                     <div className="flex items-center gap-4">
                        <FileText className="w-8 h-8 text-accent/40" />
                        <div>
                           <p className="text-sm font-bold text-white">Centralized Billing</p>
                           <p className="text-[9px] text-white/20 font-black uppercase tracking-widest">Unified GST Invoicing</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="flex flex-col gap-4">
                  <button className="w-full py-5 bg-accent text-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] transition-all shadow-xl shadow-accent/20 flex items-center justify-center gap-3">
                     Request Quotation via DroneTV <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button className="w-full py-5 glass border border-white/10 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white/5 transition-all">
                     Download Capability Deck
                  </button>
               </div>
               
               <p className="text-center mt-8 text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Point of contact: procurement@dronetv.io</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {company.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] border-white/5 flex items-center gap-8 group hover:border-accent/30 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:bg-accent group-hover:text-black group-hover:rotate-6 transition-all duration-500">
                <stat.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-4xl font-bold tracking-tighter mb-1">{stat.value}</p>
                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <HorizontalAd index={3} />

        {/* Services / Products */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-1 bg-accent rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Core Capabilities</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Enterprise <span className="text-accent italic">Solutions</span></h2>
            </div>
            <p className="text-white/40 text-lg font-medium max-w-sm text-right hidden md:block">Specialized high-performance technology for mission critical tasks.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {company.services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="glass p-12 rounded-[3rem] border-white/5 bg-white/[0.01] hover:border-accent/40 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed font-medium">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* About Team */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-1 bg-accent rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Leadership</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-10">Behind the <span className="text-accent italic">Innovation</span></h2>
            <p className="text-white/40 text-lg leading-relaxed mb-12">
               The team at {company.name} consists of world-class engineers, data scientists, and industry experts dedicated to pushing the boundaries of what's possible in the drone ecosystem.
            </p>
            <div className="space-y-6">
               {company.team.map((member, i) => (
                 <div key={i} className="flex items-center gap-6 p-6 glass rounded-2xl border-white/5 hover:border-white/20 transition-all group">
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                       <Users2 className="w-8 h-8 text-white/10" />
                    </div>
                    <div>
                       <h4 className="text-lg font-bold text-white group-hover:text-accent transition-colors">{member.name}</h4>
                       <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">{member.role}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          <div className="aspect-square relative rounded-[4rem] overflow-hidden border border-white/10 group">
             <img src="/about_drone.png" alt="Company Culture" className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
             <div className="absolute bottom-12 left-12">
                <Award className="w-12 h-12 text-accent mb-4" />
                <p className="text-2xl font-bold tracking-tight">Voted Top Drone Employer 2026</p>
                <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Industry Choice Awards</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
