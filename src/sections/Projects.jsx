import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { projectsData } from '../data/portfolioData';
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp, FiFolder } from 'react-icons/fi';

export const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <SectionHeader 
        tag="Creative Showcase" 
        title="Featured Projects" 
        subtitle="Explore my latest work spanning blockchain-enabled machine learning, database management systems, and e-commerce analytics."
      />

      {/* Filter Options */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {[
          { label: 'All Projects', value: 'all' },
          { label: 'AI/ML & Blockchain', value: 'ai_ml' },
          { label: 'Python & Databases', value: 'python_db' },
          { label: 'Data Analytics & BI', value: 'analytics' }
        ].map((btn) => (
          <button
            key={btn.value}
            onClick={() => {
              setFilter(btn.value);
              setExpandedProjectId(null); // Collapse when switching filters
            }}
            className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              filter === btn.value
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/15'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Grid Container */}
      <LayoutGroup>
        <motion.div 
          layout 
          className="grid grid-cols-1 gap-8 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isExpanded = expandedProjectId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <GlassCard 
                    hoverEffect={!isExpanded} 
                    className="p-6 md:p-8 text-left border border-slate-200/50 dark:border-slate-800/70"
                  >
                    {/* Upper Header Row */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-2">
                        {/* Tag */}
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30 px-2.5 py-1 rounded-md border border-cyan-100 dark:border-cyan-900/40">
                          {project.categoryLabel}
                        </span>
                        
                        {/* Title */}
                        <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                          {project.title}
                        </h3>
                      </div>

                      {/* Folder Icon / Graphic */}
                      <div className="hidden md:flex p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/30 dark:border-slate-800/40 text-slate-400 dark:text-slate-500 shadow-xs">
                        <FiFolder size={22} className="text-cyan-500" />
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mt-4 font-light leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.technologies.map(tech => (
                        <span 
                          key={tech} 
                          className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 border border-slate-200/30 dark:border-slate-700/30 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden mt-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 space-y-5"
                        >
                          {/* Overview */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Project Overview
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                              {project.overview}
                            </p>
                          </div>

                          {/* Highlights */}
                          <div className="space-y-2">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              Key Highlights
                            </h4>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 font-light">
                              {project.highlights.map((highlight, hIdx) => (
                                <li key={hIdx}>{highlight}</li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Lower Control Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/40">
                      {/* Read More Trigger */}
                      <button
                        onClick={() => toggleExpand(project.id)}
                        className="flex items-center space-x-1.5 text-xs md:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <span>Hide Details</span>
                            <FiChevronUp />
                          </>
                        ) : (
                          <>
                            <span>View Details</span>
                            <FiChevronDown />
                          </>
                        )}
                      </button>

                      {/* Outward Code Links */}
                      <div className="flex items-center space-x-3">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 text-xs md:text-sm font-bold text-slate-600 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-400 transition-colors"
                        >
                          <FiGithub />
                          <span>Code</span>
                        </a>

                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-1.5 text-xs md:text-sm font-bold text-slate-600 hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-400 transition-colors"
                          >
                            <FiExternalLink />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
};
