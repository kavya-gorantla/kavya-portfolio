import React from 'react';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="w-full bg-slate-50 dark:bg-[#080B12] border-t border-slate-200/60 dark:border-slate-900 py-12 px-4 md:px-8 text-slate-500 dark:text-slate-400 text-sm mt-auto relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left info signature */}
        <div className="text-center md:text-left space-y-1">
          <p className="font-extrabold text-slate-900 dark:text-white text-base">
            Gorantla Kavya Sree
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-light">
            Portfolio targeting Data Analyst, Python & AI/ML Engineer Roles
          </p>
        </div>

        {/* Center: Social Quicklinks */}
        <div className="flex items-center space-x-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-350 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
            aria-label="GitHub Profile"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-355 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-355 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            aria-label="Email Address"
          >
            <FiMail size={18} />
          </a>
        </div>

        {/* Right side: scroll to top and copyright */}
        <div className="flex items-center space-x-6">
          <span className="text-xs font-mono">
            © 2026 Kavya Sree. All rights reserved.
          </span>
          
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-200/40 hover:bg-slate-200 dark:bg-slate-800/40 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/40 transition-colors cursor-pointer group"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
