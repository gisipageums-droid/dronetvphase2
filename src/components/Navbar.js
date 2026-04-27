"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const menuGroups = [
  {
    name: "Marketplace",
    links: [
      { name: "All Products", href: "/products", icon: "📦" },
      { name: "Companies", href: "/companies", icon: "🏢" },
      { name: "Pricing", href: "/pricing", icon: "💰" },
    ]
  },
  {
    name: "Ecosystem",
    links: [
      { name: "Services", href: "/services", icon: "⚙️" },
      { name: "Professionals", href: "/professionals", icon: "👨‍✈️" },
      { name: "Partner with us", href: "/partner", icon: "🤝" },
    ]
  },
  {
    name: "Resources",
    links: [
      { name: "Events", href: "/events", icon: "📅" },
      { name: "Video Library", href: "/videos", icon: "📺" },
      { name: "Gallery", href: "/gallery", icon: "🖼️" },
      { name: "About Us", href: "/about", icon: "📖" },
    ]
  }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
          isScrolled ? 'm-0 rounded-none bg-black/80 backdrop-blur-xl border-b border-white/10' : 'm-2 md:m-4 rounded-2xl glass border border-white/5'
        }`}
      >
        <div className="max-w-[1600px] mx-auto flex justify-between items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.3)] group-hover:rotate-12 transition-transform">
              <span className="text-black font-black text-2xl tracking-tighter">D</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">DroneTV</span>
              <span className="text-[8px] font-black text-accent uppercase tracking-[0.3em]">Intelligence</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-2">
            {menuGroups.map((group) => (
              <div 
                key={group.name}
                onMouseEnter={() => setActiveDropdown(group.name)}
                onMouseLeave={() => setActiveDropdown(null)}
                className="relative"
              >
                <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-black uppercase tracking-widest text-white/60 hover:text-accent transition-colors">
                  {group.name}
                  <svg className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === group.name ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {activeDropdown === group.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-64 glass border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-3xl overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-full h-1 bg-accent/20" />
                      <div className="space-y-1">
                        {group.links.map((link) => (
                          <Link 
                            key={link.name} 
                            href={link.href}
                            className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all group/item"
                          >
                            <span className="text-lg group-hover/item:scale-125 transition-transform">{link.icon}</span>
                            <span className="text-xs font-bold text-white/60 group-hover/item:text-accent transition-colors">{link.name}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link href="/contact" className="px-4 py-2 text-[13px] font-black uppercase tracking-widest text-white/60 hover:text-accent transition-colors">Contact</Link>
          </div>

          {/* Search Bar - Professional Marketplaces have this */}
          <div className="hidden lg:flex flex-grow max-w-md relative group">
            <input 
              type="text" 
              placeholder="Search drones, experts, services..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 px-6 pl-12 text-[11px] font-medium focus:bg-white/10 focus:border-accent/40 outline-none transition-all placeholder:text-white/20"
            />
            <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-accent/60 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <button className="hidden sm:flex px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
              Post Request
            </button>
            <div className="w-px h-6 bg-white/10 hidden sm:block" />
            <button className="p-2 text-white/40 hover:text-accent transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            
            {/* Mobile Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-white/40 hover:text-accent"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-[#050505] p-8 flex flex-col pt-32"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 glass rounded-full flex items-center justify-center text-white/40"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="flex flex-col gap-10 overflow-y-auto pb-20 custom-scrollbar">
              {menuGroups.map((group) => (
                <div key={group.name}>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-6">{group.name}</p>
                  <div className="grid gap-6">
                    {group.links.map((link) => (
                      <Link 
                        key={link.name} 
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-4 group"
                      >
                        <span className="text-2xl">{link.icon}</span>
                        <span className="text-xl font-bold text-white group-hover:text-accent transition-colors">{link.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link 
                href="/contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-black tracking-tighter hover:text-accent transition-colors"
              >
                Let's Talk
              </Link>
            </div>
            
            <div className="mt-auto pt-8 border-t border-white/5 flex gap-4">
               <button className="flex-grow py-4 bg-accent text-black font-black text-[10px] uppercase tracking-widest rounded-2xl">Login</button>
               <button className="flex-grow py-4 glass border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl">Register</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
