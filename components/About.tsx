'use client';

import { motion } from 'framer-motion';
import { User, Sparkles, Code2, Terminal } from 'lucide-react';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial blurs */}
      <div className="absolute top-[30%] right-[10%] w-[35%] h-[35%] rounded-full glow-spot-cyan filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[35%] h-[35%] rounded-full glow-spot-violet filter blur-[130px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4"
          >
            <User size={12} className="text-[#3B82F6]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#3B82F6] uppercase">
              ABOUT ME
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            Crafting Digital Convergence
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Bio Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Who is Ramya?
            </h3>
            <p className="text-[#94A3B8] leading-relaxed font-light text-sm sm:text-base">
              I am an enthusiastic Full Stack Engineer dedicated to designing, building, and optimizing web systems. My engineering ethos revolves around coding type-safe architectures, developing intuitive UI controls, and maintaining high performance at scale.
            </p>
            <p className="text-[#94A3B8] leading-relaxed font-light text-sm sm:text-base">
              Whether optimizing PostgreSQL schemas with complex recursive queries, implementing real-time data syncs via WebSockets, or fine-tuning Web Vitals to score perfect lighthouse marks, I focus on building software that solves user needs cleanly.
            </p>
            
            {/* Inline Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#3B82F6]">
                  <Code2 size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Architecture</h4>
                  <p className="text-xs text-[#94A3B8] font-light">Modular Next.js applications with strong layout structures.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-start">
                <div className="p-2.5 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/25 text-[#06B6D4]">
                  <Terminal size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Scalability</h4>
                  <p className="text-xs text-[#94A3B8] font-light">High performance indexing, serverless caches, and routing.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Graphic Block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient card design */}
            <div className="relative rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl p-8 overflow-hidden shadow-2xl">
              {/* Corner accent glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] filter blur-[35px] opacity-20 pointer-events-none" />
              
              <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] mb-6">
                <Sparkles size={12} />
                <span>ACTIVE_ENGINE_STATUS</span>
              </div>
              
              <div className="space-y-4 font-mono text-xs sm:text-sm text-left text-slate-400">
                <p className="border-b border-white/5 pb-2">
                  <span className="text-[#3B82F6]">const</span> developer = &#123;
                </p>
                <p className="pl-4">
                  name: <span className="text-[#8B5CF6]">'Ramya'</span>,
                </p>
                <p className="pl-4">
                  specialty: <span className="text-[#8B5CF6]">'Full Stack Systems'</span>,
                </p>
                <p className="pl-4">
                  focusFields: [<span className="text-[#06B6D4]">'React'</span>, <span className="text-[#06B6D4]">'Next.js'</span>, <span className="text-[#06B6D4]">'Postgres'</span>],
                </p>
                <p className="pl-4">
                  lovesChallenges: <span className="text-[#3B82F6]">true</span>,
                </p>
                <p className="pl-4">
                  currentStatus: <span className="text-[#8B5CF6]">'Building production web tools'</span>
                </p>
                <p className="border-t border-white/5 pt-2">
                  &#125;;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
