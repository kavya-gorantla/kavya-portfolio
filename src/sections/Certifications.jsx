import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { certificationsData } from '../data/portfolioData';
import { 
  FiCloud, FiCode, FiDatabase, FiCpu, FiSliders,
  FiBarChart2, FiCheckCircle 
} from 'react-icons/fi';

const CERT_ICONS = {
  ai: <FiCpu className="text-pink-500 text-xl" />,
  cloud: <FiCloud className="text-sky-500 text-xl" />,
  brain: <FiSliders className="text-indigo-500 text-xl" />,
  code: <FiCode className="text-cyan-500 text-xl" />,
  chart: <FiBarChart2 className="text-emerald-500 text-xl" />,
  db: <FiDatabase className="text-blue-500 text-xl" />,
  bi: <FiBarChart2 className="text-amber-500 text-xl" />,
};

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10 border-t border-slate-200/40 dark:border-slate-800/40">
      <SectionHeader 
        tag="Credentials" 
        title="Certifications" 
        subtitle="Professional validations and academy achievements in software programming, database architecture, analytics, and machine learning."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificationsData.map((cert, index) => (
          <GlassCard 
            key={cert.id} 
            delay={index * 0.05}
            className="border border-slate-200/40 dark:border-slate-800/50 p-5 flex flex-col justify-between text-left h-full"
          >
            <div>
              {/* Icon Row */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/30 dark:border-slate-800/40 shadow-xs">
                  {CERT_ICONS[cert.icon] || <FiCheckCircle />}
                </div>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Verified
                </span>
              </div>

              {/* Title */}
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base leading-snug mb-2">
                {cert.title}
              </h3>
            </div>

            {/* Bottom Meta details */}
            <div className="mt-6 border-t border-slate-100 dark:border-slate-800/40 pt-3 flex items-center justify-between text-[11px]">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                {cert.issuer}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
