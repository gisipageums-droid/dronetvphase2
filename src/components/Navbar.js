"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 glass border-b-0 m-4 rounded-2xl"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center neon-glow">
          <span className="text-black font-bold text-xl">D</span>
        </div>
        <span className="text-2xl font-bold tracking-tighter">DroneTV</span>
      </div>

      <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
        <Link href="#" className="hover:text-accent transition-colors">Platform</Link>
        <Link href="#" className="hover:text-accent transition-colors">Solutions</Link>
        <Link href="#" className="hover:text-accent transition-colors">Marketplace</Link>
        <Link href="#" className="hover:text-accent transition-colors">Resources</Link>
      </div>

      <div className="flex gap-4">
        <button className="px-5 py-2 text-sm font-semibold hover:text-accent transition-colors">Login</button>
        <button className="px-5 py-2 text-sm font-semibold bg-accent text-black rounded-full neon-glow hover:scale-105 transition-all">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
