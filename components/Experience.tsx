'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, Milestone } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer',
    company: 'Independent / Freelance',
    period: '2025 - Present',
    desc: 'Designing and building bespoke web applications, specializing in PostgreSQL schemas, Prisma mappings, and high-performance Next.js architectures. Authoring secure OAuth2 pipelines and real-time Socket systems.',
    icon: Briefcase,
    color: 'from-[#3B82F6] to-[#06B6D4]',
  },
  {
    id: 2,
    role: 'Full Stack Training & Specialization',
    company: 'Dev Academy & Bootcamps',
    period: '2024 - 2025',
    desc: 'Intensive focus on database management, API design, algorithms, caching layers, and type-safe backend systems using TypeScript. Built multiple projects, including query engines and analytics boards.',
    icon: GraduationCap,
    color: 'from-[#06B6D4] to-[#8B5CF6]',
  },
  {
    id: 3,
    role: 'Frontend Development Internship',
    company: 'Systech Solutions',
    period: '2023 - 2024',
    desc: 'Assisted in building custom dashboard mockups, refactoring state logic (Redux Toolkit), and implementing performance-oriented micro-animations. Worked closely with UX designers to code pixel-perfect responsive web pages.',
    icon: Briefcase,
    color: 'from-[#8B5CF6] to-[#3B82F6]',
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] rounded-full glow-spot-violet filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[35%] h-[35%] rounded-full glow-spot-cyan filter blur-[130px] opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4"
          >
            <Milestone size={12} className="text-[#3B82F6]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#3B82F6] uppercase">
              TIMELINE
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            My Career Journey
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
          />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 py-2">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="relative pl-8 md:pl-12 mb-12 sm:mb-16 last:mb-0 group text-left"
              >
                {/* Timeline node marker */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#081120] border border-white/10 flex items-center justify-center group-hover:border-[#3B82F6]/50 transition-colors duration-300 shadow-md">
                  <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${exp.color} p-[1px] flex items-center justify-center`}>
                    <div className="w-full h-full rounded-full bg-[#081120]" />
                  </div>
                </div>

                {/* Left side static date marker on desktop */}
                <div className="absolute left-[-160px] top-2 hidden md:flex items-center gap-1.5 text-right w-28 justify-end text-xs font-mono font-bold text-slate-500">
                  <Calendar size={12} />
                  <span>{exp.period}</span>
                </div>

                {/* Content Card */}
                <div className="relative rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl p-6 sm:p-8 hover:border-white/10 transition-colors duration-300">
                  {/* Small screen inline period label */}
                  <span className="inline-flex md:hidden items-center gap-1.5 text-[10px] font-mono font-bold text-slate-500 mb-3 uppercase tracking-wider">
                    <Calendar size={10} />
                    {exp.period}
                  </span>
                  
                  {/* Job title & Logo header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs sm:text-sm font-semibold text-[#06B6D4]">
                        {exp.company}
                      </span>
                    </div>

                    <div className={`p-3 rounded-2xl bg-white/5 border border-white/5 text-[#3B82F6] flex-shrink-0 w-fit`}>
                      <Icon className="w-5 h-5 text-white/80" />
                    </div>
                  </div>

                  {/* Job desc */}
                  <p className="text-sm text-[#94A3B8] leading-relaxed font-light">
                    {exp.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
