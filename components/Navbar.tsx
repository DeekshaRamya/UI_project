'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { name: 'About & Achievements', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Challenging Part', href: '#challenging' },
  { name: 'Contact Me', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Disable scrolling when menu is open & handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset'; // Clean up on unmount
    };
  }, [isOpen]);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[60] px-6 py-4 sm:px-12 md:px-16 flex items-center justify-between transition-colors duration-500 ${
          isOpen ? 'bg-transparent shadow-none' : 'bg-[#151722] shadow-md'
        }`}
      >
        {/* Brand Logo */}
        <a 
          href="#home" 
          className="flex items-center gap-3 relative z-[60]" 
          onClick={() => setIsOpen(false)}
        >
          {/* Gradient Ring Logo */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#D946EF] p-[3px]">
            <div className={`w-full h-full rounded-full transition-colors duration-500 ${isOpen ? 'bg-[#050505]' : 'bg-[#151722]'}`} />
          </div>
          <span className="font-heading font-medium text-white text-lg tracking-wide">
            Ramya
          </span>
        </a>

        {/* Hamburger Menu morphing into X */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="relative z-[60] w-10 h-10 flex flex-col items-center justify-center gap-[6px] hover:opacity-80 transition-opacity cursor-pointer"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <motion.div 
            animate={{ 
              rotate: isOpen ? 45 : 0, 
              y: isOpen ? 8 : 0 
            }} 
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-8 h-[2px] bg-white origin-center" 
          />
          <motion.div 
            animate={{ opacity: isOpen ? 0 : 1 }} 
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-8 h-[2px] bg-white" 
          />
          <motion.div 
            animate={{ 
              rotate: isOpen ? -45 : 0, 
              y: isOpen ? -8 : 0 
            }} 
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-8 h-[2px] bg-white origin-center" 
          />
        </button>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-center px-6 sm:px-12 md:px-24 lg:px-32 cursor-default"
            onClick={() => setIsOpen(false)} // Close when clicking outside menu items
          >
            {/* Menu Items Container */}
            <nav 
              className="flex flex-col gap-6 md:gap-10 max-w-7xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside nav
            >
              {menuItems.map((item, i) => (
                <div key={item.name} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: isOpen ? 0.3 + (i * 0.1) : 0,
                      ease: [0.33, 1, 0.68, 1] 
                    }}
                  >
                    <a 
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="group inline-block text-[32px] sm:text-[40px] md:text-[56px] font-heading font-bold text-[#EAEAEA] transition-transform duration-[350ms] ease-out hover:translate-x-2 cursor-pointer"
                    >
                      <span className="bg-clip-text text-[#EAEAEA] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#7C3AED] group-hover:to-[#EC4899] transition-all duration-[350ms]">
                        {item.name}
                      </span>
                    </a>
                  </motion.div>
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
