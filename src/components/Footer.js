"use client";
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-[#05070A] pt-24 pb-12 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Final CTA */}
        <div className="glass p-12 md:p-20 rounded-[3rem] text-center mb-24 relative overflow-hidden border-accent/20 border">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/5 to-transparent z-0" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Start your drone journey <br /> with intelligence</h2>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="px-10 py-5 bg-accent text-black font-bold rounded-2xl neon-glow hover:scale-105 transition-all">
                Get Started Now
              </button>
              <button className="px-10 py-5 glass text-white font-bold rounded-2xl border-white/10 border hover:bg-white/5">
                Talk to Expert
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
                <span className="text-black font-bold">D</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter">DroneTV</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed">
              India's premier AI-powered drone ecosystem. We bridge the gap between aerial data and intelligent decision-making.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-accent cursor-pointer">AI Analysis</li>
              <li className="hover:text-accent cursor-pointer">GIS Mapping</li>
              <li className="hover:text-accent cursor-pointer">Live Feed</li>
              <li className="hover:text-accent cursor-pointer">Security</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-accent cursor-pointer">About Us</li>
              <li className="hover:text-accent cursor-pointer">Marketplace</li>
              <li className="hover:text-accent cursor-pointer">Academy</li>
              <li className="hover:text-accent cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-white/30 text-xs">
          <p>© 2026 DroneTV (dronetv.in). All rights reserved.</p>
          <div className="flex gap-8">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
