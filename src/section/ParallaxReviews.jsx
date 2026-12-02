import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, CheckCircle2, Quote } from 'lucide-react';

const ParallaxReviews = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const reviewsCol1 = [
    {
      name: "Alexander Reed",
      role: "Architect & Creative Director",
      comment: "The magnetic buckle and quick-draw orientation completely replaced my backpack. Sleek enough for design client meetings, rugged enough for travel.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Marcus Sterling",
      role: "Tech Lead & Digital Nomad",
      comment: "I carry an iPad Mini, AirPods Pro, passport, and battery bank everywhere in Tokyo. Zero strain on my neck or shoulders even after 20,000 steps.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Elena Rostova",
      role: "UX Designer",
      comment: "The materials feel like a $400 designer piece. The hidden RFID pocket gave me total peace of mind in crowded transit stations.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const reviewsCol2 = [
    {
      name: "David Chen",
      role: "Streetwear Photographer",
      comment: "The water-repellent nylon survived heavy monsoons while keeping all my memory cards and phone bone dry. Essential EDC gear.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Sophia Martinez",
      role: "Urban Cyclist",
      comment: "The stability on a bicycle is unreal. No swinging forward when leaning into turns. Plus, the quick release is super satisfying.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Karan Verma",
      role: "Product Manager",
      comment: "Ordered on Monday, delivered swiftly. The packaging and craftsmanship blew me away. 10/10 recommend to anyone looking for clean utility.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <section ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold mb-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span>4.9 / 5 Rating from 2,400+ Owners</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            Loved by Urban Nomads Worldwide
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-500">
            Real feedback from creators, commuters, and travelers who put Sling Bag to the test every day.
          </p>
        </div>

        {/* Parallax Dual Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Column 1 */}
          <motion.div style={{ y: col1Y }} className="space-y-6">
            {reviewsCol1.map((rev, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative group"
              >
                <Quote className="w-8 h-8 text-gray-200 absolute top-6 right-6" />
                
                <div className="flex text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                  "{rev.comment}"
                </p>

                <div className="flex items-center gap-3">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name} 
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-gray-900 text-sm">{rev.name}</h4>
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <p className="text-xs text-gray-500">{rev.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: col2Y }} className="space-y-6">
            {reviewsCol2.map((rev, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative group"
              >
                <Quote className="w-8 h-8 text-gray-200 absolute top-6 right-6" />
                
                <div className="flex text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                  "{rev.comment}"
                </p>

                <div className="flex items-center gap-3">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name} 
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-gray-900 text-sm">{rev.name}</h4>
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <p className="text-xs text-gray-500">{rev.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ParallaxReviews;
