'use client';

import { motion } from 'framer-motion';
import { Layers, Code2, Database, ShieldCheck } from 'lucide-react';

const categories = [
  {
    title: 'Frontend Mastery',
    icon: Code2,
    color: 'text-[#3B82F6] bg-[#3B82F6]/10 border-[#3B82F6]/20',
    skills: [
      { name: 'React', desc: 'Component architecture, Hooks, State' },
      { name: 'Next.js', desc: 'App Router, SSR, SSG, Route Handlers' },
      { name: 'TypeScript', desc: 'Strict typing, Interfaces, Generics' },
      { name: 'Tailwind CSS', desc: 'Utility-first, Custom Themes, Responsive' },
      { name: 'Framer Motion', desc: '60fps micro-interactions, Page transitions' },
      { name: 'HTML5 / CSS3', desc: 'Semantic layouts, Flexbox/Grid, Keyframes' },
    ],
  },
  {
    title: 'Backend & Databases',
    icon: Database,
    color: 'text-[#06B6D4] bg-[#06B6D4]/10 border-[#06B6D4]/20',
    skills: [
      { name: 'Node.js', desc: 'Asynchronous event-driven runtimes' },
      { name: 'Express', desc: 'Scalable RESTful API development' },
      { name: 'PostgreSQL', desc: 'Relational data design, indexing, queries' },
      { name: 'Prisma ORM', desc: 'Type-safe schema modeling & migrations' },
      { name: 'MongoDB', desc: 'NoSQL document schemas, aggregation' },
      { name: 'REST APIs', desc: 'Strict HTTP design, auth pipelines' },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: ShieldCheck,
    color: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/20',
    skills: [
      { name: 'Git & GitHub', desc: 'Version control, Pull requests, GitFlow' },
      { name: 'Docker', desc: 'Containerization, local environment mirroring' },
      { name: 'Vercel / Netlify', desc: 'Deployment architectures, CI/CD' },
      { name: 'REST & GraphQL', desc: 'Dynamic endpoint query optimization' },
      { name: 'Postman / Bruno', desc: 'Strict API testing and mock tooling' },
      { name: 'NPM / PNPM', desc: 'Dependency tracking and monorepos' },
    ],
  },
];

export default function TechStack() {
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
      id="skills"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[20%] left-[5%] w-[35%] h-[35%] rounded-full glow-spot-violet filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[35%] h-[35%] rounded-full glow-spot-blue filter blur-[130px] opacity-25 pointer-events-none" />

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
            <Layers size={12} className="text-[#06B6D4]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#06B6D4] uppercase">
              TECH STACK
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            My Technical Arsenal
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {categories.map((cat, catIdx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={catIdx}
                variants={cardVariants}
                className="relative rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl p-8 flex flex-col hover:border-white/10 transition-colors duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-3 rounded-2xl border ${cat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill List */}
                <div className="flex flex-col gap-5 flex-grow">
                  {cat.skills.map((skill, skillIdx) => (
                    <div
                      key={skillIdx}
                      className="group flex flex-col items-start gap-1 pb-4 border-b border-white/5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-sm font-semibold text-white group-hover:text-[#3B82F6] transition-colors duration-200">
                          {skill.name}
                        </span>
                        
                        {/* Bullet detail status dots */}
                        <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-[#3B82F6] transition-all duration-300 transform scale-75 group-hover:scale-100" />
                      </div>
                      
                      <span className="text-xs text-[#94A3B8] leading-normal font-light">
                        {skill.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
