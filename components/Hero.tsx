'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen pt-20 flex items-center overflow-hidden bg-gradient-to-br from-[#F5F3FF] via-[#FAF5FF] to-[#FFF7ED]">
      {/* Right Side Abstract Graphic (SVG Wireframe) */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] pointer-events-none opacity-60 md:opacity-100 hidden sm:block">
        <motion.svg 
          viewBox="0 0 800 800" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <linearGradient id="wireframeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <g stroke="url(#wireframeGrad)" strokeWidth="1.5" opacity="0.5">
            {/* Geometric outer projection */}
            <polygon points="400,50 750,200 750,600 400,750 50,600 50,200" fill="none"/>
            {/* Inner polygon */}
            <polygon points="400,200 600,320 600,550 400,600 200,550 200,320" fill="none"/>
            {/* Connecting lines */}
            <line x1="400" y1="50" x2="400" y2="200" />
            <line x1="750" y1="200" x2="600" y2="320" />
            <line x1="750" y1="600" x2="600" y2="550" />
            <line x1="400" y1="750" x2="400" y2="600" />
            <line x1="50" y1="600" x2="200" y2="550" />
            <line x1="50" y1="200" x2="200" y2="320" />
            
            {/* Cross connections to give 3D depth */}
            <line x1="400" y1="200" x2="600" y2="550" />
            <line x1="600" y1="550" x2="200" y2="550" />
            <line x1="200" y1="550" x2="400" y2="200" />
            
            <line x1="200" y1="320" x2="600" y2="320" />
            <line x1="600" y1="320" x2="400" y2="600" />
            <line x1="400" y1="600" x2="200" y2="320" />
          </g>
        </motion.svg>
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 md:px-16 lg:px-24 relative z-10">
        <div className="max-w-2xl flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#7C3AED] text-xl sm:text-2xl font-medium tracking-wide mb-3">
              Hi, I'm
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-[#7C3AED] to-[#F97316] mb-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-7xl sm:text-8xl md:text-9xl text-[#0F172A] mb-6 leading-none tracking-tight"
          >
            Ramya
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl text-[#334155] mb-6 font-medium"
          >
            Fullstack Developer
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#64748B] text-lg sm:text-xl font-light max-w-md mb-12 leading-relaxed"
          >
            UI/UX Designer crafting beautiful, user-centered digital solutions that drive results.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group flex items-center gap-4 bg-gradient-to-r from-[#6366F1] via-[#D946EF] to-[#F97316] rounded-full pl-8 pr-2.5 py-2.5 shadow-[0_10px_30px_-10px_rgba(217,70,239,0.5)] hover:shadow-[0_10px_40px_-10px_rgba(217,70,239,0.7)] hover:scale-[1.02] transition-all duration-300"
          >
            <span className="text-white text-sm font-bold tracking-[0.2em] uppercase">VIEW MY WORK</span>
            <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300">
              <ArrowRight size={18} className="text-[#D946EF]" />
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
