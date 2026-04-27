"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2"
          >
            <h1 className="text-5xl lg:text-7xl font-bold mb-8">
              Pioneering the <br />
              <span className="text-accent text-glow">Sky's Intelligence</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              At DroneTV, we're not just flying drones; we're building the infrastructure for India's 
              aerial future. By combining advanced GIS mapping with proprietary AI, we turn raw 
              aerial data into actionable intelligence.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="glass p-6 rounded-2xl border-accent/20 border">
                <p className="text-3xl font-bold text-accent mb-1">500+</p>
                <p className="text-sm text-white/50">Successful Missions</p>
              </div>
              <div className="glass p-6 rounded-2xl border-accent/20 border">
                <p className="text-3xl font-bold text-accent mb-1">50k+</p>
                <p className="text-sm text-white/50">Acres Mapped</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/3]">
              <Image 
                src="/about_drone.png" 
                alt="Drone Intelligence" 
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision - Glassmorphism Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Our Mission",
              text: "To democratize aerial intelligence and provide every industry with the tools to make data-driven decisions from the sky.",
              icon: "🚀"
            },
            {
              title: "Our Vision",
              text: "To be the backbone of India's drone ecosystem, connecting hardware, software, and professionals in one intelligent platform.",
              icon: "👁️"
            },
            {
              title: "Our Values",
              text: "Safety first, innovation always, and a commitment to precision that defines every flight we take and every map we make.",
              icon: "🛡️"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2rem] border-white/5 hover:border-accent/30 transition-all duration-500 group"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Technology Section */}
        <div className="mt-32 flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">
              The Power of <span className="text-accent text-glow">Proprietary AI</span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              Our platform processes terabytes of aerial data using custom-trained neural networks. 
              From identifying crop stress in agriculture to detecting structural hairline cracks in industrial 
              chimneys, our AI is the eyes that never blink.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time Object Detection",
                "Automated Damage Assessment",
                "Thermal Heatmap Analysis",
                "Predictive Maintenance Modeling"
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-white/60">
                  <div className="w-2 h-2 bg-accent rounded-full neon-glow" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/3]">
              <Image 
                src="/tech_drone.png" 
                alt="AI Technology" 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
