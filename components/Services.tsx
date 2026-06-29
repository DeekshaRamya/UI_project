'use client';

import { motion } from 'framer-motion';
import { Layout, Server, Database, Gauge, Laptop } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Frontend Development',
    desc: 'Crafting responsive, high-performance web interfaces with React and Next.js. Utilizing CSS grids, modern animations, and access-first semantic structures.',
    icon: Layout,
    color: 'from-[#3B82F6] to-[#06B6D4]',
    glow: 'rgba(59, 130, 246, 0.1)',
  },
  {
    id: 2,
    title: 'Backend & API Engineering',
    desc: 'Designing fast, scalable backend systems with Node.js and Express. Authoring robust RESTful endpoints with strict JWT validation and input parsing.',
    icon: Server,
    color: 'from-[#06B6D4] to-[#8B5CF6]',
    glow: 'rgba(6, 182, 212, 0.1)',
  },
  {
    id: 3,
    title: 'Database & Schema Modeling',
    desc: 'Structuring normalized relational schemas with PostgreSQL and mapping them type-safely via Prisma. Handling indexes, migrations, and caching.',
    icon: Database,
    color: 'from-[#8B5CF6] to-[#3B82F6]',
    glow: 'rgba(139, 92, 246, 0.1)',
  },
  {
    id: 4,
    title: 'Speed & SEO Optimization',
    desc: 'Auditing page loads for 90+ core web vitals. Optimizing bundle size, caching headers, server-side data fetches, and implementing search layouts.',
    icon: Gauge,
    color: 'from-[#3B82F6] to-[#8B5CF6]',
    glow: 'rgba(59, 130, 246, 0.1)',
  },
];

export default function Services() {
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
    <section
      id="services"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[30%] left-[5%] w-[35%] h-[35%] rounded-full glow-spot-blue filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[35%] h-[35%] rounded-full glow-spot-violet filter blur-[130px] opacity-25 pointer-events-none" />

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
            <Laptop size={12} className="text-[#06B6D4]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#06B6D4] uppercase">
              SERVICES
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            What I Bring To The Table
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]"
          />
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="relative p-8 rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl transition-all duration-300 hover:border-white/10 group flex flex-col justify-between"
              >
                {/* Background glow overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${service.glow} 0%, transparent 60%)`,
                  }}
                />

                <div className="flex flex-col items-start text-left mb-6">
                  {/* Icon wrapper */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:scale-105 transition-all duration-300 mb-6">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-semibold text-lg text-white mb-3 group-hover:text-[#06B6D4] transition-colors">
                    {service.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-sm text-[#94A3B8] leading-relaxed font-light">
                    {service.desc}
                  </p>
                </div>

                {/* Arrow indicator */}
                <div className="flex items-center gap-1 text-xs font-semibold tracking-wider text-[#94A3B8] group-hover:text-white transition-colors cursor-pointer mt-auto">
                  Learn More
                  <span className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </div>

                {/* Bottom decorative color border */}
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
