"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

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

const languages = ["English", "Hindi", "Bengali", "Telugu", "Tamil", "Kannada", "Odia", "Assamese", "Nepali", "Spanish", "French", "Chinese"];

export default function Navbar() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [langOpen, setLangOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 w-full z-50 flex justify-center items-center py-2 bg-[#fbc819] text-black shadow-lg"
    >
      <div className="w-full max-w-[1400px] px-4 md:px-8 flex justify-between items-center">
      {/* Left Side: Logo + Links */}
      <div className="flex items-center gap-2 xl:gap-4">
        {/* Logo */}
        <Link href="/" className="relative w-32 h-10 shrink-0 flex items-center">
          <Image 
            src="/Drone Tv 1 PNG.png" 
            alt="DroneTV Logo" 
            fill
            className="object-contain object-left scale-[1.7] origin-left mix-blend-multiply"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <div className="hidden xl:flex items-center gap-0.5 text-[12px] 2xl:text-[13px] font-semibold text-black overflow-hidden">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`px-2 py-1.5 rounded-lg transition-colors whitespace-nowrap ${link.name === 'Home' ? 'bg-black/10' : 'hover:bg-black/5'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">

        {/* Login Dropdown */}
        <div className="relative">
          <button 
            onClick={() => { setLoginOpen(!loginOpen); setLangOpen(false); }}
            className="flex items-center gap-1 px-2 py-1.5 text-[13px] font-semibold hover:bg-black/10 rounded-lg transition-colors"
          >
            Login
            <svg className={`w-4 h-4 transition-transform duration-200 ${loginOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {loginOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-[#fbc819] rounded-xl shadow-xl border border-black/10 p-1.5 z-50">
              <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest px-3 py-1">Select Account Type</p>
              <Link 
                href="/login" 
                onClick={() => setLoginOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-black font-semibold hover:bg-black/10 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Login
              </Link>
              <Link 
                href="/register" 
                onClick={() => setLoginOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-black font-semibold hover:bg-black/10 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button 
            onClick={() => { setLangOpen(!langOpen); setLoginOpen(false); }}
            className="flex items-center gap-1.5 px-2 py-1.5 text-[13px] font-semibold hover:bg-black/10 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span className="hidden sm:inline">{selectedLanguage}</span>
            <svg className={`w-3 h-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {langOpen && (
            <div className="absolute top-full right-0 mt-2 w-44 bg-[#fbc819] rounded-xl shadow-xl border border-black/10 p-1.5 max-h-[280px] overflow-y-auto custom-scrollbar z-50">
              <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest px-3 py-1">Select Language</p>
              {languages.map((lang) => (
                <button 
                  key={lang} 
                  onClick={() => { setSelectedLanguage(lang); setLangOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    selectedLanguage === lang 
                      ? 'bg-black/15 text-black' 
                      : 'text-black hover:bg-black/10'
                  }`}
                >
                  {lang}
                  {selectedLanguage === lang && (
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <button className="xl:hidden p-2 text-black hover:bg-black/10 rounded-lg transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
      </div>
    </motion.nav>
  );
}

