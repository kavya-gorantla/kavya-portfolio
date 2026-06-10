import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { experienceData } from '../data/portfolioData';
import { FiCalendar, FiMapPin, FiBriefcase } from 'react-icons/fi';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <SectionHeader 
        tag="Career Steps" 
        title="Internship Experience" 
        subtitle="Hands-on experience gained through specialized virtual internships in cloud infrastructure, data pipelines, and machine learning solutions."
      />

      {/* Vertical Timeline container */}
      <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
        {/* Central timeline line */}
        <div className="absolute top-0 bottom-0 left-[27px] md:left-1/2 w-0.5 bg-slate-200 dark:bg-slate-800 pointer-events-none" />

        {/* Timeline Items */}
        <div className="space-y-12">
          {experienceData.map((exp, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={exp.id} 
                className={`flex flex-col md:flex-row relative items-start md:items-center ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot Node */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-[7px] md:-translate-x-[16px] z-10">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white border-4 border-white dark:border-slate-900 shadow-md shadow-indigo-500/20"
                  >
                    <FiBriefcase size={12} />
                  </motion.div>
                </div>

                {/* Left/Right Card Spacer */}
                <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-8 text-left">
                  <motion.div
                    initial={{ 
                      opacity: 0, 
                      x: isEven ? 30 : -30 
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <GlassCard 
                      hoverEffect={true} 
                      className="border border-slate-200/50 dark:border-slate-800/70 p-6 shadow-sm"
                    >
                      {/* Date & Metadata */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 dark:text-slate-500 mb-2 font-mono">
                        <span className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold">
                          <FiCalendar size={12} />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiMapPin size={12} />
                          {exp.company}
                        </span>
                      </div>

                      {/* Role Title */}
                      <h3 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
                        {exp.role}
                      </h3>

                      {/* Responsibilities list */}
                      <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-light list-none">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start">
                            <span className="text-cyan-500 mr-2 mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </motion.div>
                </div>

                {/* Blank Space column on desktop */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
