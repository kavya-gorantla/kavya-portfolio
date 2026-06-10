import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ 
  children, 
  className = '', 
  delay = 0, 
  hoverEffect = true,
  onClick = null
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, delay: delay, ease: "easeOut" }
    }
  };

  const hoverProps = hoverEffect ? {
    whileHover: { 
      y: -6, 
      scale: 1.015,
      transition: { duration: 0.2, ease: "easeInOut" }
    },
    whileTap: { scale: 0.985 }
  } : {};

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={cardVariants}
      {...hoverProps}
      onClick={onClick}
      className={`glass-card p-6 rounded-2xl relative overflow-hidden transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Dynamic glow overlay for premium card look */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/0 via-indigo-500/0 to-indigo-500/5 dark:to-cyan-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      {children}
    </motion.div>
  );
};
