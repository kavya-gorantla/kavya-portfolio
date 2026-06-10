import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { achievementsData } from '../data/portfolioData';
import { FiAward, FiCpu, FiTrendingUp, FiCloud, FiBookOpen, FiZap } from 'react-icons/fi';

const ACHIEVEMENT_ICONS = [
  <FiCpu className="text-pink-500 text-xl" />,
  <FiTrendingUp className="text-emerald-500 text-xl" />,
  <FiCloud className="text-sky-500 text-xl" />,
  <FiAward className="text-amber-500 text-xl" />,
  <FiZap className="text-teal-500 text-xl" />
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10 border-t border-slate-200/40 dark:border-slate-800/40">
      <SectionHeader 
        tag="Milestones" 
        title="Key Achievements" 
        subtitle="Highlights of core milestones achieved throughout my academic journey and technical specialization."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {achievementsData.map((ach, index) => (
          <GlassCard 
            key={ach.id}
            delay={index * 0.05}
            className={`border border-slate-200/40 dark:border-slate-800/50 p-6 flex flex-col justify-between text-left h-full ${
              index === 3 || index === 4 ? 'lg:col-span-1.5' : ''
            }`}
          >
            <div>
              {/* Header Icon */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/30 dark:border-slate-800/40 shadow-xs">
                  {ACHIEVEMENT_ICONS[index] || <FiBookOpen />}
                </div>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Milestone {ach.id}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-base md:text-lg font-extrabold text-slate-950 dark:text-white mb-2 leading-tight">
                {ach.title}
              </h3>

              {/* Description */}
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                {ach.description}
              </p>
            </div>

            {/* Verification label */}
            <div className="mt-6 border-t border-slate-100 dark:border-slate-800/40 pt-3 text-[10px] text-slate-400 dark:text-slate-500 font-mono flex items-center justify-between">
              <span>STATUS</span>
              <span className="text-emerald-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                COMPLETED
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
