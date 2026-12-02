import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Plane, Laptop, Coffee, Bike } from 'lucide-react';
import { Link } from 'react-router-dom';

const LifestyleParallax = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], [-80, 40]);
  const xRight = useTransform(scrollYProgress, [0, 1], [80, -40]);

  const cards = [
    {
      icon: <Laptop className="w-5 h-5 text-indigo-500" />,
      tag: "DAILY COMMUTE",
      title: "The Urban Tech Minimalist",
      desc: "Carry your tablet, power bank, cables, and daily accessories without the bulk of a full backpack.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
      stat: "Holds 11-inch Tablet"
    },
    {
      icon: <Plane className="w-5 h-5 text-blue-500" />,
      tag: "AIRPORT & TRANSIT",
      title: "Frictionless Travel Carry",
      desc: "Speed through TSA and security checkpoints with quick passport, boarding pass, and AirPods access.",
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
      stat: "TSA Ready Pass-through"
    },
    {
      icon: <Bike className="w-5 h-5 text-emerald-500" />,
      tag: "MOTION & CYCLING",
      title: "Active Kinetic Stability",
      desc: "Triple-point strap stabilization ensures zero bounce or sway whether you're cycling, skating, or running.",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop",
      stat: "Zero-Bounce Lock"
    },
    {
      icon: <Coffee className="w-5 h-5 text-amber-500" />,
      tag: "LEISURE & WEEKEND",
      title: "Effortless Streetwear Luxury",
      desc: "Sleek silhouette tailored to match formal suits, casual denim, and elevated techwear aesthetics.",
      image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?q=80&w=800&auto=format&fit=crop",
      stat: "Luxury Nappa Accents"
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Versatility in Motion
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 mt-3 tracking-tight">
              One Sling. <br className="hidden sm:block"/>
              Infinite Destinations.
            </h2>
          </div>
          <p className="text-gray-500 max-w-md text-sm sm:text-base leading-relaxed">
            Engineered to adapt to whatever your day demands. From city boardroom meetings to cross-country flights and weekend coffee runs.
          </p>
        </div>

        {/* Parallax Card Row 1 */}
        <motion.div 
          style={{ x: xLeft }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
        >
          {cards.slice(0, 2).map((card, idx) => (
            <div 
              key={idx}
              className="group relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-900 shadow-md">
                  {card.icon}
                  <span>{card.tag}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/20">
                  {card.stat}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Parallax Card Row 2 */}
        <motion.div 
          style={{ x: xRight }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {cards.slice(2, 4).map((card, idx) => (
            <div 
              key={idx}
              className="group relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-900 shadow-md">
                  {card.icon}
                  <span>{card.tag}</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/20">
                  {card.stat}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Call to action bar */}
        <div className="mt-14 text-center">
          <Link to="/collections">
            <button className="inline-flex items-center gap-3 bg-black hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-all text-sm uppercase tracking-wider">
              <span>Explore All Configurations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default LifestyleParallax;
