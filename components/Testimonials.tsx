'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Lead Architect, DataOptima',
    quote: "Ramya's work on our data visualization modules was stellar. She converted complicated, slow queries into responsive Next.js dashboards that loaded in milliseconds. A truly detail-oriented engineer.",
    initials: 'SC',
    color: 'from-[#3B82F6] to-[#06B6D4]',
  },
  {
    id: 2,
    name: 'Marcus Brody',
    role: 'Product Director, SyncSpace',
    quote: 'A developer who genuinely respects design. Ramya took our core designs and added rich, fluid Framer Motion animations that made our workspace application feel state-of-the-art. Highly recommended.',
    initials: 'MB',
    color: 'from-[#06B6D4] to-[#8B5CF6]',
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Senior Project Manager, Systech',
    quote: 'Ramya is a highly professional team player. She was able to ramp up on our Express/Prisma API suite within days and successfully implemented features that resolved crucial concurrency bugs. A pleasure to work with.',
    initials: 'ER',
    color: 'from-[#8B5CF6] to-[#3B82F6]',
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] rounded-full glow-spot-blue filter blur-[150px] opacity-15 pointer-events-none" />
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
            <MessageSquare size={12} className="text-[#8B5CF6]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#8B5CF6] uppercase">
              FEEDBACK
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            Kind Words From Colleagues
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
          />
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((test) => (
            <motion.div
              key={test.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="relative p-8 rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl transition-all duration-300 hover:border-white/10 group flex flex-col justify-between"
            >
              {/* Quote Mark Icon */}
              <div className="absolute top-6 right-6 text-white/5 group-hover:text-white/10 transition-colors pointer-events-none">
                <Quote size={40} strokeWidth={4} />
              </div>

              {/* Quote Content */}
              <p className="text-sm md:text-base text-[#94A3B8] leading-relaxed mb-8 italic font-light relative z-10">
                "{test.quote}"
              </p>

              {/* Reviewer Meta */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                {/* Circular Gradient Initials Avatar */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${test.color} p-[1.5px] flex-shrink-0 flex items-center justify-center`}>
                  <div className="w-full h-full rounded-full bg-[#111827] flex items-center justify-center text-xs font-heading font-bold text-white tracking-wider">
                    {test.initials}
                  </div>
                </div>

                <div>
                  <h4 className="font-heading font-semibold text-white text-sm">
                    {test.name}
                  </h4>
                  <p className="text-xs text-[#94A3B8]">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
