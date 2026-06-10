import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { SkillProgress } from '../components/SkillProgress';
import { GlassCard } from '../components/GlassCard';
import { skillsData } from '../data/portfolioData';
import { 
  FiCode, FiTrendingUp, FiSliders, FiCpu, 
  FiFileText, FiDatabase, FiTool, FiCloud, FiBriefcase 
} from 'react-icons/fi';

const CATEGORY_ICONS = {
  programming: <FiCode className="text-cyan-500" />,
  analytics: <FiTrendingUp className="text-emerald-500" />,
  ml: <FiSliders className="text-indigo-500" />,
  ai: <FiCpu className="text-purple-500" />,
  libraries: <FiFileText className="text-pink-500" />,
  bi_tools: <FiBriefcase className="text-amber-500" />,
  databases: <FiDatabase className="text-blue-500" />,
  platforms: <FiTool className="text-teal-500" />,
  cloud: <FiCloud className="text-sky-500" />,
};

export const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = skillsData.categories;

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
  };

  const filteredCategories = selectedCategory === 'all'
    ? categories
    : categories.filter(c => c.id === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <SectionHeader 
        tag="Technical Inventory" 
        title="Technical Skills" 
        subtitle="A detailed breakdown of my tech stack, analytical frameworks, machine learning models, and cloud technologies."
      />

      {/* Skills Radar & Progress Bars Dashboard */}
      <div className="mb-16">
        <SkillProgress />
      </div>

      {/* Detailed Skill Directory Header */}
      <div className="flex flex-col items-center justify-between border-t border-slate-200/60 dark:border-slate-800/60 pt-16 mb-8 text-left w-full">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 self-start mb-6">
          Skill Directory
        </h3>

        {/* Filters/Tabs */}
        <div className="flex flex-wrap gap-2 w-full">
          <button
            onClick={() => handleCategoryClick('all')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/10'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/10'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40'
              }`}
            >
              <span>{CATEGORY_ICONS[cat.id]}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((cat, catIdx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={cat.id}
            >
              <GlassCard 
                hoverEffect={true} 
                className="h-full border border-slate-200/40 dark:border-slate-800/50 text-left p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                      {CATEGORY_ICONS[cat.id]}
                    </div>
                    <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base leading-tight">
                      {cat.name}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800/60 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 dark:border-slate-800/50 pt-3 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider">
                  <span>Capacity Block</span>
                  <span>Verified</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
