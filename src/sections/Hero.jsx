import React from 'react';
import { motion } from 'framer-motion';
import { TypingText } from '../components/TypingText';
import { personalInfo } from '../data/portfolioData';
import { FiArrowRight, FiDownload, FiMessageSquare } from 'react-icons/fi';

const SKILLS = [
  'Python',
  'SQL',
  'Machine Learning',
  'Artificial Intelligence',
  'Data Analytics',
  'Power BI',
  'Data Visualization',
  'Deep Learning',
];

export const Hero = () => {
  const handleScroll = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-4 md:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left Column - Content */}
        <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/60 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
            <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
              Recruiter-Focused Portfolio
            </span>
          </motion.div>

          {/* Name & Headline */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Hi, I'm <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-cyan-500 via-teal-500 to-indigo-600 dark:from-cyan-400 dark:via-teal-400 dark:to-indigo-400 text-transparent bg-clip-text">
                {personalInfo.name}
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-200 flex flex-wrap items-center gap-1.5 min-h-[3rem]"
            >
              <span>Seeking roles as:</span>
              <TypingText
                texts={[
                  'Data Analyst',
                  'Python Developer',
                  'AI Engineer',
                  'Machine Learning Engineer',
                  'Data Scientist',
                  'AI/ML Specialist',
                ]}
              />
            </motion.h2>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-light"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Skill Badges - Floating layout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-2.5 max-w-2xl"
          >
            {SKILLS.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.4 + idx * 0.05 }}
                whileHover={{ y: -3, transition: { duration: 0.1 } }}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/40 shadow-xs hover:border-cyan-500/50 dark:hover:border-cyan-400/50 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => handleScroll('#projects')}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-600/30 transform hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <span>View Projects</span>
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="/resume.pdf"
              download="Gorantla_Kavya_Sree_Resume.pdf"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-200/60 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300/40 dark:border-slate-700/60 font-semibold transform hover:-translate-y-0.5 transition-all"
            >
              <FiDownload />
              <span>Download Resume</span>
            </a>

            <button
              onClick={() => handleScroll('#contact')}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-transparent hover:bg-slate-100/50 dark:hover:bg-slate-800/30 text-slate-700 dark:text-slate-300 border border-slate-300/60 dark:border-slate-700/60 font-semibold transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <FiMessageSquare />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column - Premium Graphic */}
        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[300px] sm:min-h-[400px]">
          {/* Glowing Radial Backgrounds */}
          <div className="absolute w-72 h-72 rounded-full bg-cyan-400/10 dark:bg-cyan-500/5 blur-3xl -top-10 -right-10 pointer-events-none" />
          <div className="absolute w-72 h-72 rounded-full bg-indigo-400/10 dark:bg-indigo-500/5 blur-3xl -bottom-10 -left-10 pointer-events-none" />

          {/* Interactive CSS Neural Orbital Mesh */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
          >
            {/* Outer Orbit Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute w-full h-full rounded-full border border-dashed border-cyan-500/30 dark:border-cyan-400/20"
            />

            {/* Middle Orbit Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
              className="absolute w-[80%] h-[80%] rounded-full border border-double border-indigo-500/30 dark:border-indigo-400/20"
            />

            {/* Inner Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
              className="absolute w-[60%] h-[60%] rounded-full border border-slate-400/20"
            />

            {/* Central Pulsing Core */}
            <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 glow-indigo">
              <span className="text-white text-3xl font-extrabold">AI</span>
              {/* Core pulse ring */}
              <div className="absolute inset-0 rounded-full border-2 border-indigo-500/80 animate-ping pointer-events-none" />
            </div>

            {/* Floating Node 1 - ML */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                x: [0, 5, 0],
              }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute top-4 right-4 w-12 h-12 rounded-xl glass-card flex items-center justify-center shadow-md border border-cyan-400/30"
            >
              <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">ML</span>
            </motion.div>

            {/* Floating Node 2 - Data */}
            <motion.div
              animate={{
                y: [0, 12, 0],
                x: [0, -6, 0],
              }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-6 left-2 w-14 h-14 rounded-xl glass-card flex items-center justify-center shadow-md border border-indigo-400/30"
            >
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">DATA</span>
            </motion.div>

            {/* Floating Node 3 - SQL */}
            <motion.div
              animate={{
                y: [0, -8, 0],
                x: [0, -8, 0],
              }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 2 }}
              className="absolute top-1/2 -left-8 w-11 h-11 rounded-xl glass-card flex items-center justify-center shadow-md border border-teal-400/30"
            >
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400">SQL</span>
            </motion.div>

            {/* Floating Node 4 - Py */}
            <motion.div
              animate={{
                y: [0, 10, 0],
                x: [0, 8, 0],
              }}
              transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1.5 }}
              className="absolute top-1/3 -right-6 w-11 h-11 rounded-xl glass-card flex items-center justify-center shadow-md border border-purple-400/30"
            >
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">Py</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
