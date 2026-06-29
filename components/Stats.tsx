'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, Flame, Zap } from 'lucide-react';

const stats = [
  {
    id: 1,
    value: '20+',
    label: 'Projects Completed',
    icon: Briefcase,
    color: 'from-[#3B82F6] to-[#06B6D4]',
    glow: 'rgba(59, 130, 246, 0.15)',
  },
  {
    id: 2,
    value: '2+',
    label: 'Years Learning',
    icon: Calendar,
    color: 'from-[#06B6D4] to-[#8B5CF6]',
    glow: 'rgba(6, 182, 212, 0.15)',
  },
  {
    id: 3,
    value: '100%',
    label: 'Passion & Dedication',
    icon: Flame,
    color: 'from-[#8B5CF6] to-[#3B82F6]',
    glow: 'rgba(139, 92, 246, 0.15)',
  },
  {
    id: 4,
    value: 'Fast',
    label: 'Performance Focused',
    icon: Zap,
    color: 'from-[#3B82F6] to-[#8B5CF6]',
    glow: 'rgba(59, 130, 246, 0.15)',
  },
];

export default function Stats() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <div className="relative w-full px-6 sm:px-12 md:px-16 lg:px-24 -mt-8 sm:-mt-12 z-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="relative p-6 rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl transition-all duration-300 hover:border-white/10 group overflow-hidden"
              style={{
                boxShadow: `0 4px 30px rgba(0, 0, 0, 0.2)`,
              }}
            >
              {/* Subtle hover background radial glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${stat.glow} 0%, transparent 60%)`,
                }}
              />
              
              <div className="flex items-center justify-between mb-4">
                {/* Value */}
                <h3
                  className={`font-heading font-bold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r ${stat.color} tracking-tight`}
                >
                  {stat.value}
                </h3>
                
                {/* Icon wrapper */}
                <div className="p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-white/80 group-hover:text-white" />
                </div>
              </div>
              
              {/* Label */}
              <p className="text-sm font-semibold tracking-wide text-white/95">
                {stat.label.split(' ')[0]}
                <span className="text-[#94A3B8] font-normal">
                  {' ' + stat.label.split(' ').slice(1).join(' ')}
                </span>
              </p>
              
              {/* Decorative accent bar on card bottom */}
              <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${stat.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
