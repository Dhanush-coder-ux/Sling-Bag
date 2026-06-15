import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlipWords } from '../components/ui/flipwords';

const Hero = () => {
  return (
    <div className='relative w-full overflow-hidden flex flex-col items-center justify-center min-h-[90vh] py-20'>
      
      {/* Animated Background Mesh Gradient */}
      <motion.div 
        animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[70%] bg-purple-400/20 rounded-full blur-[120px] pointer-events-none z-0"
      />
      <motion.div 
        animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[60%] bg-blue-400/20 rounded-full blur-[120px] pointer-events-none z-0"
      />

      {/* Floating Parallax Badges */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:flex absolute top-[20%] left-[10%] z-20 glass-panel px-6 py-3 rounded-2xl shadow-xl items-center gap-3 backdrop-blur-md bg-white/40 border border-white/50"
      >
        <span className="text-2xl">✨</span>
        <span className="font-semibold text-gray-800">Premium Leather</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:flex absolute bottom-[25%] right-[10%] z-20 glass-panel px-6 py-3 rounded-2xl shadow-xl items-center gap-3 backdrop-blur-md bg-white/40 border border-white/50"
      >
        <span className="text-2xl">🔥</span>
        <span className="font-semibold text-gray-800">10k+ Customers</span>
      </motion.div>

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center mt-10'>
        
        {/* Animated Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel shadow-sm text-sm font-semibold text-gray-800 border border-white/50 bg-white/30 backdrop-blur-md"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
          New Collection 2026 Out Now
        </motion.div>

        {/* Main Heading */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className='text-6xl sm:text-7xl md:text-8xl font-extrabold leading-[1.1] tracking-tight'
        >
          <h1 className="text-gray-900">
            Experience Premium <br className="hidden sm:block" /> 
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
              <FlipWords
                words={["Style", "Comfort", "Elegance", "Utility"]}
                duration={3000}
                className="text-transparent"
              />
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className='mt-8 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium'
        >
          Discover the perfect sling bag that fits your style and needs. 
          Explore our curated collection of luxury and utility bags to elevate your everyday carry.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
          className='mt-12 flex flex-col sm:flex-row justify-center gap-6 w-full sm:w-auto relative z-30'
        >
          <Link to={'/collections'} className="w-full sm:w-auto">
            <button className="relative group w-full sm:w-auto overflow-hidden rounded-full bg-black text-white px-10 py-4 font-semibold shadow-2xl hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-300">
              <span className="relative z-10 flex items-center gap-2">
                Shop Collection
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </button>
          </Link>
        </motion.div>
  
      </div>
    </div>
  );
};

export default Hero;