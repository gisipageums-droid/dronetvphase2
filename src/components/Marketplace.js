"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

const products = [
  {
    name: "AgriGuard X10",
    category: "Agriculture",
    price: "Starting from ₹4.5L",
    image: "/images/agri-drone.png",
    features: ["16L Tank", "AI Crop Analysis", "Autonomous Pathing"]
  },
  {
    name: "Surveyor Pro S2",
    category: "Surveying",
    price: "Starting from ₹6.2L",
    image: "/images/hero-drone.png", // Reuse hero image for variety
    features: ["RTK Precision", "3D Mapping", "50min Flight Time"]
  },
  {
    name: "Falcon FPV",
    category: "FPV & Media",
    price: "Starting from ₹1.8L",
    image: "/images/agri-drone.png", // Placeholder reuse
    features: ["4K 60fps", "Obstacle Avoidance", "Manual Control"]
  }
];

export default function Marketplace() {
  return (
    <section className="py-24 px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">The Marketplace</h2>
            <p className="text-white/50">High-performance drones tailored for your mission.</p>
          </div>
          <button className="hidden md:block text-accent font-bold hover:underline">
            View All Categories →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-[2rem] overflow-hidden border-white/10 border hover:border-accent/30 transition-colors group"
            >
              <div className="relative h-64 bg-white/5 overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-accent tracking-widest uppercase">
                  {product.category}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-accent font-mono mb-6">{product.price}</p>
                
                <div className="space-y-3 mb-8">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-white/50 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {feat}
                    </div>
                  ))}
                </div>

                <button className="w-full py-4 glass text-white font-bold rounded-xl hover:bg-accent hover:text-black transition-all border-white/10 border">
                  Configure & Buy
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
