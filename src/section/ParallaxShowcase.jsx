import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Droplets, Compass, Layers, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const ParallaxShowcase = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const yLeftCards = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yRightCards = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const scaleImage = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.05, 0.95]);
  const opacityCenter = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  const features = [
    {
      icon: <Droplets className="w-6 h-6 text-blue-500" />,
      title: "IPX5 Hydro-Shield Fabric",
      desc: "Waterproof 840D recycled ballistic nylon with YKK AquaGuard weatherproof zippers."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Magnetic Fidlock® Buckle",
      desc: "Instant one-handed magnetic quick-release buckle tested for over 50,000 cycles."
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "RFID Anti-Theft Pocket",
      desc: "Discreet rear security pocket blocks digital skimming of cards, passport & essentials."
    },
    {
      icon: <Layers className="w-6 h-6 text-purple-500" />,
      title: "Smart Modular Organization",
      desc: "Dedicated padded sleeve for iPad Mini / Kindle, key leash, and cable organizers."
    }
  ];

  return (
    <section ref={containerRef} className="relative py-28 bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white overflow-hidden">
      {/* Parallax Background Lighting */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute inset-0 pointer-events-none opacity-30"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[140px]" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-widest text-gray-300 mb-4"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Precision Engineering
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Crafted for the <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Modern Urban Explorer
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base sm:text-lg text-gray-400 leading-relaxed"
          >
            Every contour, seam, and buckle is engineered to deliver zero-fatigue carrying, weather resilience, and seamless accessibility.
          </motion.p>
        </div>

        {/* 3-Column Parallax Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Feature Column */}
          <motion.div style={{ y: yLeftCards }} className="lg:col-span-3 space-y-6">
            {features.slice(0, 2).map((feat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4 shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Center Bag Showcase with Parallax Zoom */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <motion.div 
              style={{ scale: scaleImage, opacity: opacityCenter }}
              className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center"
            >
              {/* Radial glow backdrop */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
              
              {/* Interactive Bag Showcase Card */}
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-2xl p-6 flex flex-col items-center justify-center shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop" 
                  alt="Luxury Sling Bag Anatomy"
                  className="w-full h-72 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500" 
                />
                
                <div className="mt-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white font-mono text-[11px] tracking-wider mb-1">
                    MODEL: SLING-X AERO
                  </span>
                  <p className="text-xs text-gray-400">Ultralight 380g • 3.5L Expandable</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Feature Column */}
          <motion.div style={{ y: yRightCards }} className="lg:col-span-3 space-y-6">
            {features.slice(2, 4).map((feat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4 shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Bottom Specs Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          <div>
            <span className="text-3xl font-extrabold text-white block">380g</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Featherlight Weight</span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-white block">100%</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Weatherproof Seal</span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-white block">50k+</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Buckle Cycles</span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-white block">Lifetime</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Craftsmanship Warranty</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ParallaxShowcase;
