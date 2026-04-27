"use client";
import { motion } from 'framer-motion';

const packs = [
  {
    name: "Reach Pack",
    tagline: "ESTABLISH PRESENCE",
    price: "25,000",
    gst: "29,500",
    desc: "Verified presence on India's drone industry marketplace. Ideal for companies establishing their digital footprint.",
    features: [
      {
        category: "MARKETPLACE & WEBSITE",
        items: [
          "Verified company profile on DroneTV.in",
          "Dedicated single-page website on DroneTV",
          "Up to 10 product & service listings",
          "B2B enquiry form active on profile"
        ]
      },
      {
        category: "LEAD NOTIFICATIONS",
        items: [
          "Notification email on new enquiry",
          "View full lead details on platform"
        ]
      },
      {
        category: "SOCIAL MEDIA",
        items: [
          "2 promotional posts — one-time at onboarding",
          "Published on YouTube, LinkedIn, Instagram, Facebook"
        ]
      },
      {
        category: "MAGAZINE",
        items: [
          "Industry Directory listing — logo & category (1 issue)"
        ]
      }
    ]
  },
  {
    name: "Scale Pack",
    tagline: "BEST VALUE",
    price: "75,000",
    gst: "88,500",
    desc: "Full-year brand presence with video interviews, social media, content, and magazine advertising. Best value for established drone companies.",
    featured: true,
    complimentary: {
      name: "Drone Simulator Zone Plan",
      value: "7,500"
    },
    features: [
      {
        category: "MARKETPLACE & WEBSITE",
        items: [
          "Featured profile with Featured Supplier badge",
          "Enhanced single-page website — gallery, services, lead form",
          "Up to 25 product & service listings",
          "Featured category placement — 3 months during the year"
        ]
      },
      {
        category: "LEAD NOTIFICATIONS",
        items: [
          "Notification email on new enquiry",
          "View full lead details on platform",
          "Monthly lead summary report — enquiry count & profile views"
        ]
      },
      {
        category: "SOCIAL MEDIA & VIDEO",
        items: [
          "6 promotional posts over 12 months (bi-monthly)",
          "2 short reels (30-60 sec) produced & published",
          "1 video interview (5-min) — YouTube + platform page"
        ]
      },
      {
        category: "CONTENT",
        items: [
          "1 editorial article (600-800 words) on DroneTV.in"
        ]
      },
      {
        category: "MAGAZINE",
        items: [
          "Half-page advertisement in 2 issues",
          "Industry Directory listing — logo & tagline"
        ]
      }
    ]
  },
  {
    name: "Brand Pack",
    tagline: "INDUSTRY AUTHORITY",
    price: "1,50,000",
    gst: "1,77,000",
    desc: "Complete industry authority — media, marketplace, magazine, expo stall branding, and full buyer data. For companies that lead their category.",
    complimentary: {
      name: "Drone Simulator Pro Plan",
      value: "21,500"
    },
    features: [
      {
        category: "MARKETPLACE & WEBSITE",
        items: [
          "Premium Profile with Industry Partner badge",
          "Full single-page website — premium layout + custom banner",
          "Unlimited product & service listings",
          "Homepage & category feature — 12 months, quarterly refresh",
          "Priority ranking in DroneTV.in search results"
        ]
      },
      {
        category: "LEAD NOTIFICATIONS",
        items: [
          "Notification email on new enquiry",
          "View full lead details on platform",
          "Monthly analytics — enquiries, views, listing performance",
          "Full buyer contact details on platform — name, company, email, phone"
        ]
      },
      {
        category: "SOCIAL MEDIA & VIDEO",
        items: [
          "12 promotional posts — one per month around milestones",
          "4 short reels (30-60 sec) produced & published",
          "2 video interviews (5-min) — YouTube + embedded on platform"
        ]
      },
      {
        category: "CONTENT",
        items: [
          "3 feature articles (700-1000 words) on DroneTV.in",
          "Up to 6 DroneTV News items per year"
        ]
      },
      {
        category: "MAGAZINE",
        items: [
          "Full-page advertisement in 4 issues (quarterly)",
          "1 full editorial article (2-3 pages) in one issue",
          "Magazine cover feature eligibility",
          "Industry Directory listing with logo & tagline in all issues"
        ]
      },
      {
        category: "INDUSTRY & EXPO",
        items: [
          "Company branding in DroneTV expo stall materials where applicable"
        ]
      }
    ]
  }
];

export default function PricingPage() {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8 bg-[#0a0a0a] min-h-screen text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[10px] font-bold tracking-[0.3em] uppercase">Three Annual Packages — Year 2026</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Designed for <span className="text-accent italic">every</span><br />
            <span className="text-accent italic">stage</span> of your growth.
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-2xl mb-4">
            12-month subscription · 100% advance on confirmation. All prices exclusive of GST.
          </p>
          <div className="flex flex-wrap gap-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">
            <span className="flex items-center gap-1"><span className="text-accent">✓</span> Razorpay secure</span>
            <span className="flex items-center gap-1"><span className="text-accent">✓</span> UPI · Cards · Netbanking</span>
            <span className="flex items-center gap-1"><span className="text-accent">✓</span> GST Invoice in 24h</span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-32">
          {packs.map((pack, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex flex-col rounded-3xl overflow-hidden transition-all duration-500 border ${
                pack.featured 
                ? "bg-[#14140a] border-accent/40 shadow-[0_0_50px_rgba(250,204,21,0.05)] scale-105 z-10" 
                : "bg-[#0f0f0f] border-white/5"
              }`}
            >
              {pack.featured && (
                <div className="bg-[#ff4081] text-white text-[8px] font-black uppercase tracking-[0.2em] py-1 text-center">
                  ★ Best Value
                </div>
              )}
              
              <div className="p-8 pb-4">
                <span className="text-[10px] font-bold text-accent tracking-[0.2em] uppercase mb-4 block">{pack.tagline}</span>
                <h2 className="text-4xl font-bold mb-4">{pack.name}</h2>
                <p className="text-xs text-white/40 leading-relaxed min-h-[3rem] mb-6">{pack.desc}</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[10px] font-bold text-white/40 uppercase mr-1">₹</span>
                    <span className="text-5xl font-bold">{pack.price}</span>
                    <span className="text-[10px] font-bold text-white/40 uppercase">/year</span>
                  </div>
                  <p className="text-[9px] font-bold text-white/30 uppercase mt-2 tracking-widest">
                    + 18% GST — ₹{pack.price.split(',')[0] === '1' ? '27,000' : pack.price.split(',')[0] === '75' ? '13,500' : '4,500'} — Total ₹{pack.gst}
                  </p>
                </div>

                <button className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-xs transition-all ${
                  pack.featured 
                  ? "bg-accent text-black hover:bg-[#e6b800]" 
                  : "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20"
                }`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Select & Pay · {pack.name}
                </button>
              </div>

              {/* Complimentary Section */}
              {pack.complimentary && (
                <div className="px-8 pb-4">
                  <div className="bg-[#1a1a00] border border-dashed border-accent/30 rounded-xl p-4">
                    <span className="text-[8px] font-black text-accent tracking-widest uppercase mb-1 block">★ COMPLIMENTARY</span>
                    <h4 className="text-xs font-bold mb-1">{pack.complimentary.name}</h4>
                    <p className="text-[9px] text-white/40 italic">Worth ₹{pack.complimentary.value}/year — Special offer · Limited time</p>
                  </div>
                </div>
              )}

              {/* Feature List */}
              <div className="p-8 pt-4 flex-grow space-y-8 max-h-[600px] overflow-y-auto custom-scrollbar">
                {pack.features.map((cat, idx) => (
                  <div key={idx}>
                    <h4 className="text-[10px] font-black text-accent tracking-[0.2em] uppercase mb-4">{cat.category}</h4>
                    <ul className="space-y-3">
                      {cat.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex gap-3 text-[11px] leading-relaxed text-white/70">
                          <span className="text-accent text-[10px] mt-0.5">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="p-8 pt-0 mt-auto">
                <button className="text-[10px] font-bold text-white/30 uppercase tracking-widest hover:text-white transition-colors">
                  — Show less
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[10px] font-bold text-white/40 uppercase tracking-widest border-t border-white/5 pt-10">
          <span className="flex items-center gap-1"><span className="text-accent">✓</span> Profile live in 7 business days</span>
          <span className="flex items-center gap-1"><span className="text-accent">✓</span> Up to 2 revision rounds</span>
          <span className="flex items-center gap-1"><span className="text-accent">✓</span> Content approval before publish</span>
          <span className="flex items-center gap-1"><span className="text-accent">✓</span> Perpetual usage rights</span>
        </div>

        {/* Comparison Table Section */}
        <div className="mt-40">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[10px] font-bold tracking-[0.3em] uppercase">Side-By-Side</span>
            </div>
            <h2 className="text-5xl font-bold mb-6">Package comparison at a glance.</h2>
            <p className="text-white/50 max-w-xl">
              Every benefit across Reach, Scale, and Brand — so you can pick on fit, not guesswork.
            </p>
          </div>

          <div className="glass rounded-[2rem] overflow-hidden border border-white/5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="p-10 text-[10px] font-bold text-white/40 uppercase tracking-widest">Feature</th>
                  <th className="p-10 text-center">
                    <span className="text-xl font-bold block mb-1">Reach Pack</span>
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">₹25,000/yr + GST</span>
                  </th>
                  <th className="p-10 text-center bg-accent text-black">
                    <span className="text-xl font-bold block mb-1">Scale Pack</span>
                    <span className="text-[10px] font-bold text-black/60 uppercase tracking-widest">₹75,000/yr + GST</span>
                  </th>
                  <th className="p-10 text-center">
                    <span className="text-xl font-bold block mb-1">Brand Pack</span>
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">₹1,50,000/yr + GST</span>
                  </th>
                </tr>
              </thead>
              <tbody className="text-[11px] font-medium text-white/70">
                <tr className="bg-white/5">
                  <td colSpan="4" className="px-10 py-4 text-[10px] font-black text-accent tracking-[0.2em] uppercase">Marketplace & Website</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-6 pl-10 border-r border-white/5">Company Profile</td>
                  <td className="p-6 text-center border-r border-white/5">Verified</td>
                  <td className="p-6 text-center border-r border-white/5 bg-accent/5">Featured</td>
                  <td className="p-6 text-center">Premium</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-6 pl-10 border-r border-white/5">Single Page Website</td>
                  <td className="p-6 text-center border-r border-white/5">Basic</td>
                  <td className="p-6 text-center border-r border-white/5 bg-accent/5">Enhanced</td>
                  <td className="p-6 text-center">Full Premium</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-6 pl-10 border-r border-white/5">Product / Service Listings</td>
                  <td className="p-6 text-center border-r border-white/5">Up to 10</td>
                  <td className="p-6 text-center border-r border-white/5 bg-accent/5">Up to 25</td>
                  <td className="p-6 text-center">Unlimited</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-6 pl-10 border-r border-white/5">B2B Enquiry Form</td>
                  <td className="p-6 text-center border-r border-white/5 text-accent">✓</td>
                  <td className="p-6 text-center border-r border-white/5 bg-accent/5 text-accent">✓</td>
                  <td className="p-6 text-center text-accent">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(250, 204, 21, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(250, 204, 21, 0.4);
        }
      `}</style>
    </div>
  );
}
