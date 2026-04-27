"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Companies", href: "/companies" },
  { name: "Products", href: "/products" },
  { name: "Pricing", href: "/pricing" },
  { name: "Services", href: "/services" },
  { name: "Professionals", href: "/professionals" },
  { name: "Partner with us", href: "/partner" },
  { name: "Videos", href: "/videos" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 md:px-8 py-4 glass border-b border-white/5 m-2 md:m-4 rounded-2xl"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center neon-glow">
          <span className="text-black font-bold text-xl">D</span>
        </div>
        <span className="text-[28px] font-bold tracking-tighter hidden lg:block">DroneTV</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden xl:flex gap-4 2xl:gap-6 text-[15px] font-medium text-white/90">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className="hover:text-accent transition-colors whitespace-nowrap"
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        {/* Login Dropdown */}
        <div className="group relative">
          <button className="flex items-center gap-1 px-3 py-2 text-[15px] font-medium hover:text-accent transition-colors">
            Login
            <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {/* Subtle Dropdown Placeholder */}
          <div className="absolute top-full right-0 mt-2 w-48 glass rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 border border-white/10 p-2">
            <Link href="/login" className="block px-4 py-2 text-sm hover:bg-white/5 rounded-lg">Login</Link>
            <Link href="/register" className="block px-4 py-2 text-sm hover:bg-white/5 rounded-lg">Register</Link>
          </div>
        </div>

        {/* Language Selector */}
        <div className="group relative">
          <button className="flex items-center gap-2 px-3 py-2 text-[15px] font-medium hover:text-accent transition-colors">
            <svg className="w-5 h-5 text-white/50 group-hover:text-accent transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span className="hidden sm:inline">Language</span>
          </button>
          <div className="absolute top-full right-0 mt-2 w-40 glass rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 border border-white/10 p-2 max-h-[300px] overflow-y-auto custom-scrollbar">
            {["English", "Hindi", "Bengali", "Telugu", "Tamil", "Kannada", "Odia", "Assamese", "Nepali", "Spanish", "French", "Chinese"].map((lang) => (
              <button key={lang} className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 rounded-lg whitespace-nowrap">{lang}</button>
            ))}
          </div>
        </div>

        {/* Mobile Menu Icon (Placeholder for functionality) */}
        <button className="xl:hidden p-2 text-white/70">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </motion.nav>
  );
}
