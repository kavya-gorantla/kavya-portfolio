import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeader = ({ tag, title, subtitle = '', align = 'center' }) => {
  const isLeft = align === 'left';
  
  return (
    <div className={`mb-12 md:mb-16 flex flex-col ${isLeft ? 'items-start text-left' : 'items-center text-center'} max-w-3xl ${isLeft ? '' : 'mx-auto'}`}>
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs md:text-sm font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase mb-2 block"
        >
          {tag}
        </motion.span>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
      >
        {title}
      </motion.h2>

      {/* Decorative Line */}
      <div className={`h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full mt-4 mb-6 relative overflow-hidden`}>
        <motion.div
          initial={{ left: '-100%' }}
          whileInView={{ left: '100%' }}
          viewport={{ once: true }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
          className="absolute top-0 w-1/2 h-full bg-white/40 blur-[2px]"
        />
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
