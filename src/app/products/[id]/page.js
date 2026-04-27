"use client";
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const productsData = {
  "aeroscan-x1": {
    name: "AeroScan X1",
    brand: "SkyLink Systems",
    category: "Mapping & Survey",
    price: "₹4,99,999",
    oldPrice: "₹5,49,999",
    rating: 4.8,
    reviews: 24,
    description: "The AeroScan X1 is a professional-grade mapping drone equipped with a 45MP full-frame sensor and integrated RTK for centimeter-level accuracy. Designed for high-precision surveying, urban planning, and large-scale topographic mapping.",
    specs: {
      "Sensor": "45MP Full Frame CMOS",
      "Flight Time": "55 Minutes",
      "Accuracy": "1cm + 1ppm (RTK)",
      "Range": "15km (OcuSync Enterprise)",
      "Weight": "6.3kg (with batteries)",
      "Wind Resistance": "15 m/s"
    },
    features: [
      "Integrated Laser Rangefinder",
      "Smart Oblique Capture",
      "IP45 Weather Protection",
      "Hot-Swappable Batteries"
    ],
    image: "/about_drone.png"
  },
  "agridrone-v4": {
    name: "AgriDrone V4",
    brand: "AgriBots India",
    category: "Agriculture",
    price: "₹3,49,999",
    oldPrice: "₹3,99,999",
    rating: 4.9,
    reviews: 42,
    description: "Engineered for modern precision farming, the AgriDrone V4 features a 20L spray tank and multispectral sensors for real-time crop health monitoring. Automate your farm operations with intelligent path planning and precise liquid delivery.",
    specs: {
      "Tank Capacity": "20 Liters",
      "Spray Width": "4-6 Meters",
      "Sensor": "Multispectral (Red, Green, NIR)",
      "Efficiency": "15 Acres/Hour",
      "Battery": "30,000mAh Smart Battery",
      "Navigation": "Dual RTK Antennas"
    },
    features: [
      "Terrain Following Radar",
      "Obstacle Avoidance System",
      "Swirl-Free Nozzle Design",
      "Automated Refill Alerts"
    ],
    image: "/about_drone.png"
  },
  "sentinel-pro": {
    name: "Sentinel Pro",
    brand: "Sentinel Security",
    category: "Security",
    price: "₹6,29,999",
    oldPrice: "₹6,99,999",
    rating: 4.7,
    reviews: 18,
    description: "The Sentinel Pro is the ultimate choice for critical infrastructure protection and tactical surveillance. Featuring high-resolution thermal imaging and night vision, it provides 24/7 situational awareness with integrated AI threat detection.",
    specs: {
      "Thermal Camera": "640 x 512 Vox Microbolometer",
      "Visual Zoom": "40x Optical Zoom",
      "Night Vision": "Starlight Sensor (0.0001 lux)",
      "AI Processing": "Integrated NVIDIA Jetson",
      "Security": "AES-256 Data Encryption",
      "Deployment": "Rapid 30-Second Launch"
    },
    features: [
      "Auto-Track Moving Targets",
      "Perimeter Breach Alerts",
      "Silent Flight Mode",
      "Dual-Control Support"
    ],
    image: "/about_drone.png"
  }
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id;
  const product = productsData[id];

  if (!product) {
    return (
      <div className="pt-32 pb-20 px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="text-accent hover:underline font-bold uppercase tracking-widest text-xs">Back to Marketplace</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 min-h-screen relative overflow-hidden bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Breadcrumbs */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-12"
        >
          <Link href="/products" className="hover:text-accent transition-colors">Marketplace</Link>
          <span>/</span>
          <span className="text-white/20">{product.category}</span>
          <span>/</span>
          <span className="text-accent">{product.name}</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Image Gallery (Simplified for now) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="aspect-[4/3] relative rounded-[3rem] overflow-hidden border border-white/5 bg-[#0a0a0a] group">
              <Image 
                src={product.image} 
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-2xl border border-white/5 bg-white/5 hover:border-accent/30 transition-all cursor-pointer overflow-hidden relative">
                   <Image src={product.image} alt="Thumbnail" fill className="object-cover opacity-40 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent/10 text-accent border border-accent/20 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  {product.brand}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className={`text-sm ${s <= Math.floor(product.rating) ? 'text-accent' : 'text-white/10'}`}>★</span>
                  ))}
                  <span className="ml-2 text-[10px] font-bold text-white/40 uppercase tracking-widest">{product.reviews} Reviews</span>
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">{product.name}</h1>
              <p className="text-white/60 leading-relaxed text-lg mb-8 max-w-xl">
                {product.description}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {product.features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/5 p-4 rounded-2xl">
                  <div className="w-2 h-2 bg-accent rounded-full neon-glow" />
                  <span className="text-xs font-bold text-white/80">{f}</span>
                </div>
              ))}
            </div>

            {/* Pricing & CTA */}
            <div className="mt-auto glass p-8 rounded-[2.5rem] border-white/10 border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                <div>
                  <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest mb-1 block">Starting From</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl md:text-5xl font-bold text-white">{product.price}</span>
                    <span className="text-sm text-white/30 line-through">{product.oldPrice}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex-grow px-8 py-4 bg-accent text-black font-bold rounded-2xl shadow-[0_0_30px_rgba(250,204,21,0.2)] hover:scale-105 transition-all text-sm uppercase tracking-widest">
                    Request Quote
                  </button>
                  <button className="w-14 h-14 glass flex items-center justify-center rounded-2xl border-white/10 hover:bg-white/5 transition-all text-white/60">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technical Specifications Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-32"
        >
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Technical <span className="text-accent italic">Specifications</span></h2>
            <div className="w-20 h-1 bg-accent rounded-full" />
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {Object.entries(product.specs).slice(0, 3).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-4 border-b border-white/5">
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{key}</span>
                  <span className="text-sm font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {Object.entries(product.specs).slice(3).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-4 border-b border-white/5">
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{key}</span>
                  <span className="text-sm font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
