"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

const products = [
  {
    name: "AeroScan X1",
    category: "Mapping & Survey",
    price: "$4,999",
    specs: ["45MP Full Frame", "RTK Ready", "55m Flight Time"],
    image: "/about_drone.png"
  },
  {
    name: "AgriDrone V4",
    category: "Agriculture",
    price: "$3,499",
    specs: ["Multispectral", "Auto-Sprayer", "20L Capacity"],
    image: "/about_drone.png"
  },
  {
    name: "Sentinel Pro",
    category: "Security",
    price: "$6,299",
    specs: ["Thermal Imaging", "Night Vision", "Live AI Feed"],
    image: "/about_drone.png"
  }
];

export default function ProductsPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Drone <span className="text-accent text-glow">Marketplace</span>
          </motion.h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Explore our curated selection of high-performance drones designed for 
            professional industrial, agricultural, and security applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-3xl overflow-hidden border-white/5 hover:border-accent/30 transition-all duration-500 group"
            >
              <div className="aspect-video relative overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-accent text-black font-bold px-4 py-1 rounded-full text-xs">
                  {product.category}
                </div>
              </div>
              <div className="p-8 bg-[#0a0a0a]">
                <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.specs.map(spec => (
                    <div key={spec} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                      <span className="text-[9px] uppercase tracking-wider text-white/50 font-bold">
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-auto pt-4">
                  <span className="text-2xl font-bold text-accent">{product.price}</span>
                  <button className="px-6 py-2.5 bg-accent/5 border border-accent/30 text-accent rounded-xl hover:bg-accent hover:text-black transition-all font-bold text-xs">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
