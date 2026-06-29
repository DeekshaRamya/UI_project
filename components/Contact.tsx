'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, MessageSquareDot } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate send request
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 w-full overflow-hidden px-6 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Background radial glows */}
      <div className="absolute top-[35%] right-[5%] w-[35%] h-[35%] rounded-full glow-spot-blue filter blur-[150px] opacity-15 pointer-events-none" />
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
            <MessageSquareDot size={12} className="text-[#3B82F6]" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#3B82F6] uppercase">
              CONTACT
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-4"
          >
            Let's Build Something Great
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
          />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Form Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="text-left space-y-6">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                Contact Information
              </h3>
              <p className="text-[#94A3B8] font-light leading-relaxed text-sm sm:text-base">
                Have a project in mind or want to discuss collaborating? Feel free to reach out via the form, or direct email.
              </p>

              {/* Info Items */}
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-[#3B82F6]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-[#94A3B8] font-semibold uppercase tracking-wider mb-0.5">Email Me</h4>
                    <a href="mailto:ramyak@systechusa.com" className="text-sm font-semibold text-white hover:text-[#3B82F6] transition-colors">
                      ramyak@systechusa.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-left">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-[#06B6D4]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-[#94A3B8] font-semibold uppercase tracking-wider mb-0.5">Location</h4>
                    <span className="text-sm font-semibold text-white">
                      San Francisco Bay Area, CA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social channels (Inline SVGs) */}
            <div className="flex items-center gap-4 pt-8 lg:pt-0">
              <a
                href="#"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-[#3B82F6]/30 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-300 group"
              >
                <svg className="w-5 h-5 fill-current text-[#94A3B8] group-hover:text-white transition-colors" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-[#8B5CF6]/30 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-300 group"
              >
                <svg className="w-5 h-5 fill-current text-[#94A3B8] group-hover:text-white transition-colors" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="relative p-8 rounded-[24px] bg-[#111827]/60 border border-white/5 backdrop-blur-xl flex flex-col gap-5 hover:border-white/10 transition-colors"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-[#3B82F6]/50 focus:bg-white/10 outline-none text-white text-sm transition-all placeholder:text-[#94A3B8]/40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter your email"
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-[#3B82F6]/50 focus:bg-white/10 outline-none text-white text-sm transition-all placeholder:text-[#94A3B8]/40"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 text-left">
                <label htmlFor="subject" className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Enter message subject"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-[#3B82F6]/50 focus:bg-white/10 outline-none text-white text-sm transition-all placeholder:text-[#94A3B8]/40"
                />
              </div>

              <div className="flex flex-col gap-2 text-left">
                <label htmlFor="message" className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-[#3B82F6]/50 focus:bg-white/10 outline-none text-white text-sm transition-all placeholder:text-[#94A3B8]/40 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer mt-2"
              >
                {status === 'sending' ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : (
                  <>
                    Send Message
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
