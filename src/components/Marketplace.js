"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingCart, ArrowRight, CheckCircle2, Zap, Target, Navigation, Box, Cpu } from 'lucide-react';
import Link from 'next/link';

const products = [
  {
    name: "AgriGuard X10",
    category: "Agriculture",
    price: "₹4.5L",
    image: "/images/agri-drone.png",
    features: [
      { text: "16L Tank", icon: Box },
      { text: "AI Analysis", icon: Cpu },
      { text: "Autonomous", icon: Navigation }
    ],
    bestseller: true
  },
  {
    name: "Surveyor Pro S2",
    category: "Surveying",
    price: "₹6.2L",
    image: "/images/hero-drone.png",
    features: [
      { text: "RTK Precision", icon: Target },
      { text: "3D Mapping", icon: Zap },
      { text: "50m Flight", icon: Navigation }
    ],
    bestseller: true
  },
  {
    name: "Falcon FPV",
    category: "FPV & Media",
    price: "₹1.8L",
    image: "/images/agri-drone.png",
    features: [
      { text: "4K 60fps", icon: Box },
      { text: "Avoidance", icon: Target },
      { text: "Manual", icon: Navigation }
    ],
    bestseller: false
  }
];

export default function Marketplace() {
  return (
    <section className="py-32 px-4 md:px-8 relative bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 px-4">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Premium Fleet Marketplace</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">The <span className="text-accent italic">Marketplace</span></h2>
          </div>
          <Link href="/products" className="hidden md:flex items-center gap-2 text-accent font-black text-[10px] uppercase tracking-widest hover:translate-x-2 transition-transform">
            Explore All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-[3rem] overflow-hidden border-white/5 border hover:border-accent/30 transition-all duration-500 group flex flex-col h-full bg-white/[0.01] backdrop-blur-3xl"
            >
              <div className="relative aspect-[4/3] bg-white/5 overflow-hidden p-6">
                <div className="w-full h-full relative rounded-[2rem] overflow-hidden border border-white/5">
                   <Image 
                     src={product.image} 
                     alt={product.name} 
                     fill 
                     className="object-cover group-hover:scale-110 transition-transform duration-700"
                   />
                   <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl text-[8px] font-black text-accent tracking-widest uppercase border border-accent/20">
                     {product.category}
                   </div>
                   {product.bestseller && (
                     <div className="absolute top-4 right-4 bg-accent text-black p-2 rounded-xl shadow-2xl">
                        <CheckCircle2 className="w-4 h-4" />
                     </div>
                   )}
                </div>
              </div>
              
              <div className="p-10 pt-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-8">
                   <h3 className="text-3xl font-bold tracking-tight group-hover:text-accent transition-colors">{product.name}</h3>
                   <p className="text-xl font-bold text-white/80 tracking-tighter">{product.price}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-3 mb-10">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex flex-col items-center p-3 glass border-white/5 rounded-2xl bg-white/[0.02]">
                      <feat.icon className="w-4 h-4 text-accent/60 mb-2" strokeWidth={1.5} />
                      <span className="text-[8px] font-bold text-white/40 text-center uppercase tracking-widest leading-none">{feat.text}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full py-4 glass text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-accent hover:text-black transition-all border-white/10 border flex items-center justify-center gap-3 mt-auto">
                  <ShoppingCart className="w-4 h-4" /> Configure & Buy
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
