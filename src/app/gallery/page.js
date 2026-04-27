"use client";
import { motion } from 'framer-motion';

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Aerial <span className="text-accent text-glow">Gallery</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            A collection of high-resolution captures, from thermal heatmaps to 
            stunning 3D models of India's evolving landscapes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[200px]">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`glass rounded-3xl overflow-hidden border-white/5 relative group cursor-pointer ${
                i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/20 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center text-accent/20 text-4xl font-bold">
                IMG_{i + 1}
              </div>
              <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-sm font-bold">Location Name, India</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
