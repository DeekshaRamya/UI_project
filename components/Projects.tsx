'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles } from 'lucide-react';

const categories = ['All', 'Full Stack', 'Frontend', 'AI'];

const projects = [
  {
    id: 1,
    title: 'QueryMinded AI',
    category: 'AI',
    desc: 'An AI-powered enterprise data assistant that translates natural language questions into secure PostgreSQL queries, executing them to render dynamic data dashboards.',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'OpenAI API', 'Tailwind CSS'],
    github: '#',
    demo: '#',
    featured: true,
    accent: 'from-[#3B82F6] to-[#06B6D4]',
    glow: 'rgba(6, 182, 212, 0.1)',
  },
  {
    id: 2,
    title: 'SyncSpace Workspaces',
    category: 'Full Stack',
    desc: 'A collaborative canvas workspace designed for product teams. Features real-time state synchronization, drag-and-drop workflow builders, and detailed history tracking.',
    tags: ['React', 'Node.js', 'Express', 'Socket.io', 'MongoDB'],
    github: '#',
    demo: '#',
    featured: true,
    accent: 'from-[#8B5CF6] to-[#3B82F6]',
    glow: 'rgba(139, 92, 246, 0.1)',
  },
  {
    id: 3,
    title: 'Aura Commerce UI',
    category: 'Frontend',
    desc: 'A high-fidelity glassmorphic e-commerce prototype inspired by Apple Store design aesthetics. Implements smooth cart transitions and full responsive catalogs.',
    tags: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Radix UI'],
    github: '#',
    demo: '#',
    featured: false,
    accent: 'from-[#06B6D4] to-[#8B5CF6]',
    glow: 'rgba(6, 182, 212, 0.1)',
  },
  {
    id: 4,
    title: 'DevFlow Analytics Dashboard',
    category: 'Frontend',
    desc: 'A premium developer-focused metrics dashboard utilizing GSAP and Chart.js to animate system health metrics, package distribution speed, and build states.',
    tags: ['React', 'GSAP', 'Chart.js', 'Tailwind CSS'],
    github: '#',
    demo: '#',
    featured: false,
    accent: 'from-[#3B82F6] to-[#8B5CF6]',
    glow: 'rgba(59, 130, 246, 0.1)',
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[30%] left-[10%] w-[35%] h-[35%] rounded-full glow-spot-blue filter blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[35%] h-[35%] rounded-full glow-spot-violet filter blur-[130px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4"
          >
            <FolderGit2 size={12} className="text-[#8B5CF6]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#8B5CF6] uppercase">
              PROJECTS
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            Featured Creations
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
          />
        </div>

        {/* Category Filters */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-2xl border border-white/5 backdrop-blur-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryTab"
                    className="absolute inset-0 bg-white/10 rounded-xl border border-white/5"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="relative rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl p-8 flex flex-col justify-between overflow-hidden group shadow-lg"
              >
                {/* Subtle project background gradient glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${project.glow} 0%, transparent 60%)`,
                  }}
                />
                
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-6">
                    {/* Category & Badge */}
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[9px] font-bold text-[#3B82F6]">
                          <Sparkles size={8} />
                          FEATURED
                        </span>
                      )}
                    </div>
                    
                    {/* Project Links */}
                    <div className="flex items-center gap-3">
                      <a
                        href={project.github}
                        className="p-2 rounded-xl bg-white/5 border border-white/5 text-[#94A3B8] hover:text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center"
                        title="View Source"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                      <a
                        href={project.demo}
                        className="p-2 rounded-xl bg-white/5 border border-white/5 text-[#94A3B8] hover:text-white hover:bg-white/10 transition-all duration-200"
                        title="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-2xl text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#94A3B8] transition-all duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 font-light">
                    {project.desc}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-white/5 text-xs text-white/70 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Accent border bar on bottom */}
                <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
