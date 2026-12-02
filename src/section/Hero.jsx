import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FlipWords } from '../components/ui/flipwords';
import { ArrowRight, Star, Compass } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  // Scroll Parallax
  const yHeroText = useTransform(scrollY, [0, 500], [0, 80]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0.2]);

  // Interactive mouse glow
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className='relative w-full overflow-hidden flex flex-col items-center justify-center min-h-[85vh] py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50/60 to-white select-none'
    >
      
      {/* 🌟 1. Subtle Architectural Dot-Grid Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.35] [background-size:32px_32px]"
        style={{
          backgroundImage: `radial-gradient(circle, #9ca3af 1px, transparent 1px)`
        }}
      />

      {/* 🔮 2. Dynamic Multi-Color Animated Aurora Gradient Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
          y: [0, -30, 0],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[15%] w-[480px] h-[480px] bg-gradient-to-tr from-amber-200/30 via-orange-200/25 to-rose-200/20 rounded-full blur-[110px] pointer-events-none"
      />

      <motion.div 
        animate={{ 
          scale: [1.1, 0.9, 1.1],
          x: [0, -50, 0],
          y: [0, 40, 0],
          rotate: [0, -90, 0]
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[15%] w-[520px] h-[520px] bg-gradient-to-bl from-indigo-200/30 via-purple-200/25 to-blue-200/20 rounded-full blur-[120px] pointer-events-none"
      />

      <motion.div 
        animate={{ 
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-emerald-100/20 via-sky-100/25 to-amber-100/20 rounded-full blur-[100px] pointer-events-none"
      />

      {/* 🔦 3. Interactive Cursor Spotlight Highlight */}
      <div 
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-60 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.03), transparent 70%)`
        }}
      />

      {/* 🧭 4. Subtle Concentric Geometric Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full border border-gray-200/40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[960px] h-[960px] rounded-full border border-gray-100/30 pointer-events-none" />

      {/* 💎 5. Center Hero Content */}
      <motion.div 
        style={{ y: yHeroText, opacity: opacityHero }}
        className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center'
      >
        
        {/* Top Minimalist Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full shadow-sm text-xs font-bold uppercase tracking-wider text-gray-900 border border-gray-200/90 bg-white/90 backdrop-blur-xl hover:border-black transition"
        >
          <Compass className="w-3.5 h-3.5 text-amber-500" />
          <span>Architectural Carry 2026</span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-1 font-bold text-gray-700">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> 4.9 Rating
          </span>
        </motion.div>

        {/* Main Hero Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className='text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.08] tracking-tight text-gray-950'
        >
          <h1 className="flex flex-col items-center justify-center">
            <span>Engineered for</span>
            <div className="mt-1">
              <FlipWords
                words={["Everyday Carry", "Urban Agility", "Minimal Living", "Global Travel"]}
                duration={2800}
                className="bg-gradient-to-r from-gray-950 via-gray-700 to-black bg-clip-text text-transparent"
              />
            </div>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='mt-6 text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed font-normal'
        >
          Zero fatigue. Weather-sealed. Instant magnetic access. The ultimate minimalist carry designed for modern creators, nomads, and everyday commuters.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className='mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto relative z-30'
        >
          <Link to='/collections' className="w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full bg-black text-white hover:bg-gray-800 px-9 py-4 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>

          <Link to='/contact' className="w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-50 text-gray-800 border border-gray-200/90 px-8 py-4 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-sm hover:shadow transition-all hover:scale-[1.02] active:scale-[0.98]">
              <Compass className="w-4 h-4 text-gray-600" />
              <span>Contact Studio</span>
            </button>
          </Link>
        </motion.div>
  
      </motion.div>
    </div>
  );
};

export default Hero;