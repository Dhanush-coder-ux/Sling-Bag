import React from 'react'
import Title from '../components/Title'
import { GrayBgButton } from '../components/Buttons' 
import { ourWork, ourWorkImageUrl } from '../constant'
import { motion } from 'framer-motion'

export default function KnowUsPage() {
  return (
    <div className="bg-white min-h-screen relative overflow-hidden">
      
      {/* Main Container */}
      <div className='max-w-6xl mx-auto px-6 py-24 md:py-32 relative z-10'>

        {/* --- SECTION 1: OUR STORY --- */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='flex flex-col items-center text-center mb-32'
        >
          <div className='mb-8'>
            <Title 
                text1={"Our"} 
                text2={"Story"} 
                text1ClassName={"text-4xl md:text-5xl font-light text-gray-400 tracking-tight"} 
                text2ClassName={"text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"} 
            />
          </div>

          <div className='max-w-3xl'>
            <p className='text-gray-600 text-lg md:text-xl leading-relaxed font-medium'>
              {ourWork || "We started with a simple idea: to build bags that matter. Over the years, our passion for craftsmanship and design has grown into a dedicated team creating the perfect everyday carry."}
            </p>
          </div>
        </motion.section>

        {/*Divider */}
        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-32 hidden md:block"
        ></motion.div>

        {/* --- SECTION 2: OUR WORK --- */}
        <section>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className='mb-16 text-center md:text-left'
          >
            <Title 
                text1={"Our"} 
                text2={"Craft"} 
                text1ClassName={"text-4xl md:text-5xl font-light text-gray-400 tracking-tight"} 
                text2ClassName={"text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"} 
            />
          </motion.div>

          {/* Grid Layout: Image Left, Text Right */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-center'>
            
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className='relative group overflow-hidden rounded-[2rem] shadow-2xl'
            >
              <img 
                src={ourWorkImageUrl } 
                alt="Our Featured Work" 
                className='w-full h-[500px] object-cover transform transition-transform duration-700 group-hover:scale-110'
              />
              {/* Animated Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                 <p className="text-sm font-semibold tracking-widest uppercase">Premium Quality</p>
                 <p className="text-2xl font-bold">Handcrafted Perfection</p>
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className='flex flex-col justify-center space-y-8'
            >
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Delivering Excellence in Every Stitch
              </h3>
              
              <p className='text-gray-600 leading-relaxed font-medium text-lg'>
                {ourWork || "Every bag is meticulously crafted using the finest materials. We don't just make accessories; we build companions for your daily journey. From durable zippers to premium vegan leather, every detail is considered."}
              </p>

              <div className="pt-4">
                 <button className="relative overflow-hidden px-8 py-4 rounded-full bg-black text-white font-semibold group hover:shadow-xl transition-all">
                    <span className="relative z-10">Discover Our Process</span>
                    <div className="absolute inset-0 w-full h-full bg-gray-800 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
                 </button>
              </div>
            </motion.div>

          </div>
        </section>

      </div>
    </div>
  )
}