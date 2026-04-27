"use client";
import { motion } from 'framer-motion';

export default function PartnerPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-12 rounded-[3rem] border-white/10 border text-center shadow-2xl"
        >
          <div className="w-20 h-20 bg-accent text-black rounded-3xl flex items-center justify-center text-3xl mx-auto mb-8 neon-glow">
            🤝
          </div>
          <h1 className="text-5xl font-bold mb-6">
            Partner <span className="text-accent text-glow">With Us</span>
          </h1>
          <p className="text-xl text-white/60 mb-10">
            Join the DroneTV ecosystem. Whether you're a manufacturer, software developer, 
            or a service provider, let's build the future of India's drone industry together.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 text-left mb-10">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
              <h3 className="font-bold mb-2">Manufacturers</h3>
              <p className="text-sm text-white/40">List your products on our marketplace and reach thousands of buyers.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
              <h3 className="font-bold mb-2">Service Partners</h3>
              <p className="text-sm text-white/40">Join our certified network and receive high-value mission leads.</p>
            </div>
          </div>

          <button className="px-10 py-4 bg-accent text-black font-bold rounded-2xl neon-glow hover:scale-105 transition-all">
            Apply for Partnership
          </button>
        </motion.div>
      </div>
    </div>
  );
}
