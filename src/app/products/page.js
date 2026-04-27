"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LayoutGrid, 
  List, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Radio, 
  Battery, 
  ShieldCheck,
  Zap,
  ShoppingCart,
  ChevronRight,
  Star
} from 'lucide-react';
import { AdCarousel } from '@/components/AdSpaces';

const products = [
  {
    id: "aeroscan-x1",
    name: "AeroScan X1",
    brand: "SkyLink",
    category: "Mapping & Survey",
    price: "₹4,99,999",
    oldPrice: "₹5,49,999",
    rating: 4.8,
    reviews: 24,
    specs: { processor: "AI-Gen 3", signal: "Lidar RTK", battery: "55m Flight" },
    image: "/about_drone.png",
    status: "In Stock",
    bestseller: true
  },
  {
    id: "agridrone-v4",
    name: "AgriDrone V4",
    brand: "AgriBots",
    category: "Agriculture",
    price: "₹3,49,999",
    oldPrice: "₹3,99,999",
    rating: 4.9,
    reviews: 42,
    specs: { processor: "Multispectral", signal: "Auto-Spray", battery: "20L Capacity" },
    image: "/about_drone.png",
    status: "In Stock",
    bestseller: true
  },
  {
    id: "sentinel-pro",
    name: "Sentinel Pro",
    brand: "Sentinel",
    category: "Security",
    price: "₹6,29,999",
    oldPrice: "₹6,99,999",
    rating: 4.7,
    reviews: 18,
    specs: { processor: "Thermal Gen-2", signal: "Night Vision", battery: "Live AI Feed" },
    image: "/about_drone.png",
    status: "Limited Stock",
    bestseller: false
  }
];

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Promotional Ad Space */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-16 relative h-64 md:h-80 rounded-[3rem] overflow-hidden border border-white/10 group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
          <Image src="/about_drone.png" alt="Promo" fill className="object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" />
          <div className="absolute inset-0 z-20 p-8 md:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
               <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em]">Featured Innovation</span>
               <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tighter">SkyLink VTOL <span className="text-accent italic">Gen-3</span></h2>
            <p className="text-white/40 text-sm max-w-lg mb-8 hidden md:block font-medium">The world's first AI-integrated VTOL with 4-hour endurance. ISO-9001 certified manufacturing for mission-critical operations.</p>
            <div className="flex gap-4">
              <button className="px-8 py-3.5 bg-accent text-black font-black text-[10px] uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-xl shadow-accent/20 flex items-center gap-2">
                Pre-Order Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="absolute top-8 right-8 z-20 flex flex-col items-end gap-2">
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
               <TrendingUp className="w-3 h-3 text-accent" />
               <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">Trending</span>
            </div>
          </div>
        </motion.div>

        {/* Header & Controls */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8 px-4">
          <div>
            <div className="flex items-center gap-3 mb-6">
               <div className="w-12 h-1 bg-accent rounded-full" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Marketplace Hub</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">Premium <span className="text-accent italic text-glow">Fleet</span></h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-end">
            <div className="glass p-1.5 rounded-2xl border-white/5 flex gap-1 bg-white/[0.02]">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-accent text-black shadow-xl' : 'text-white/40 hover:text-white'}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-accent text-black shadow-xl' : 'text-white/40 hover:text-white'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            <div className="glass px-6 py-3.5 rounded-2xl border-white/5 flex items-center gap-4 bg-white/[0.02]">
              <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">Filter By:</span>
              <select className="bg-transparent text-white text-[11px] font-bold outline-none cursor-pointer appearance-none pr-4">
                <option className="bg-[#0a0a0a]">All Categories</option>
                <option className="bg-[#0a0a0a]">Mapping</option>
                <option className="bg-[#0a0a0a]">Agriculture</option>
              </select>
            </div>
          </div>
        </div>

        {/* Listings */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="glass rounded-[3rem] overflow-hidden border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] backdrop-blur-3xl flex flex-col h-full relative">
                      <div className="aspect-[4/3] relative p-6">
                        <div className="w-full h-full relative rounded-[2rem] overflow-hidden border border-white/5">
                          <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute top-6 left-6 flex flex-col gap-2">
                             <div className="bg-[#050505]/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                               <span className="text-accent text-[9px] font-black uppercase tracking-widest">{product.category}</span>
                             </div>
                          </div>
                          {product.bestseller && (
                            <div className="absolute top-6 right-6 bg-accent text-black p-2 rounded-xl shadow-2xl">
                               <CheckCircle2 className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="p-10 pt-4 flex flex-col flex-grow">
                        <div className="mb-8 flex justify-between items-start">
                          <div>
                            <p className="text-white/20 text-[9px] font-black uppercase tracking-widest mb-1">{product.brand}</p>
                            <h3 className="text-3xl font-bold group-hover:text-accent transition-colors tracking-tight">{product.name}</h3>
                          </div>
                          <div className="text-right">
                             <div className="flex items-center gap-1 mb-1">
                                <Star className="w-3 h-3 text-accent fill-accent" />
                                <span className="text-[10px] font-bold text-white">{product.rating}</span>
                             </div>
                             <p className="text-[8px] text-white/20 font-black uppercase tracking-widest">{product.reviews} Reviews</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-3 mb-10">
                           <div className="flex flex-col items-center p-3 glass border-white/5 rounded-2xl bg-white/[0.02]">
                              <Cpu className="w-4 h-4 text-accent/60 mb-2" strokeWidth={1.5} />
                              <span className="text-[8px] font-bold text-white/40 text-center uppercase tracking-widest leading-none">{product.specs.processor}</span>
                           </div>
                           <div className="flex flex-col items-center p-3 glass border-white/5 rounded-2xl bg-white/[0.02]">
                              <Radio className="w-4 h-4 text-accent/60 mb-2" strokeWidth={1.5} />
                              <span className="text-[8px] font-bold text-white/40 text-center uppercase tracking-widest leading-none">{product.specs.signal}</span>
                           </div>
                           <div className="flex flex-col items-center p-3 glass border-white/5 rounded-2xl bg-white/[0.02]">
                              <Battery className="w-4 h-4 text-accent/60 mb-2" strokeWidth={1.5} />
                              <span className="text-[8px] font-bold text-white/40 text-center uppercase tracking-widest leading-none">{product.specs.battery}</span>
                           </div>
                        </div>

                        <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                          <div>
                            <p className="text-[10px] text-white/20 line-through mb-0.5 font-medium tracking-tight">{product.oldPrice}</p>
                            <p className="text-3xl font-bold text-white tracking-tighter">{product.price}</p>
                          </div>
                          <div className="w-12 h-12 bg-white/5 border border-white/10 text-white rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-black group-hover:scale-110 transition-all shadow-xl">
                            <ChevronRight className="w-6 h-6" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <Link href={`/products/${product.id}`}>
                    <div className="glass p-6 rounded-[2.5rem] border-white/5 hover:border-accent/40 transition-all duration-500 bg-white/[0.01] flex flex-col md:flex-row items-center gap-10">
                      <div className="w-full md:w-48 aspect-video relative rounded-[2rem] overflow-hidden shrink-0 border border-white/5">
                        <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-accent text-[10px] font-black uppercase tracking-widest">{product.category}</span>
                              <div className="w-1 h-1 rounded-full bg-white/20" />
                              <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">{product.brand}</span>
                              {product.bestseller && <div className="flex items-center gap-1 px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-full"><Star className="w-2.5 h-2.5 text-accent fill-accent" /><span className="text-[8px] font-black text-accent uppercase">Bestseller</span></div>}
                            </div>
                            <h3 className="text-4xl font-bold group-hover:text-accent transition-colors tracking-tight">{product.name}</h3>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-white/20 line-through mb-1 font-medium">{product.oldPrice}</p>
                            <p className="text-4xl font-bold text-white tracking-tighter">{product.price}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-8 items-center">
                          <div className="flex gap-6">
                            <div className="flex items-center gap-3">
                               <Cpu className="w-4 h-4 text-white/20" />
                               <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{product.specs.processor}</span>
                            </div>
                            <div className="flex items-center gap-3">
                               <Battery className="w-4 h-4 text-white/20" />
                               <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{product.specs.battery}</span>
                            </div>
                          </div>
                          <div className="ml-auto flex gap-4">
                             <div className="px-5 py-2.5 glass border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors flex items-center gap-2">
                                <Zap className="w-3.5 h-3.5" /> {product.status}
                             </div>
                             <div className="w-12 h-12 glass border border-white/10 rounded-2xl flex items-center justify-center text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all">
                                <ArrowRight className="w-6 h-6" />
                             </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-32">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-1 bg-accent rounded-full" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Marketplace Partners</span>
          </div>
          <AdCarousel />
        </div>
      </div>
    </div>
  );
}
