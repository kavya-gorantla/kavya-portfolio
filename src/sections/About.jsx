import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { personalInfo } from '../data/portfolioData';
import { FiDatabase, FiGrid, FiActivity, FiAward, FiBookOpen, FiUser } from 'react-icons/fi';

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <SectionHeader 
        tag="Profile Overview" 
        title="About Me" 
        subtitle="Bridging Computer Science foundations with advanced analytical and machine learning capabilities."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column - Mock Analytics Dashboard */}
        <div className="lg:col-span-5">
          <GlassCard hoverEffect={false} className="shadow-lg relative overflow-hidden p-5 border border-slate-200/60 dark:border-slate-800/80">
            {/* Window bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/50 dark:border-slate-800/60 mb-5">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-[10px] md:text-xs font-mono text-slate-400 dark:text-slate-500">analytics_dashboard.py</span>
            </div>

            {/* Dashboard Mock Content */}
            <div className="space-y-4 font-mono text-left">
              {/* Row 1: Key Metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50/80 dark:bg-slate-900/40 rounded-xl border border-slate-200/30 dark:border-slate-800/40 text-center">
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-sans">Accuracy</div>
                  <div className="text-sm md:text-base font-bold text-cyan-500">98.4%</div>
                </div>
                <div className="p-3 bg-slate-50/80 dark:bg-slate-900/40 rounded-xl border border-slate-200/30 dark:border-slate-800/40 text-center">
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-sans">Loss</div>
                  <div className="text-sm md:text-base font-bold text-indigo-500">0.012</div>
                </div>
                <div className="p-3 bg-slate-50/80 dark:bg-slate-900/40 rounded-xl border border-slate-200/30 dark:border-slate-800/40 text-center">
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-sans">Records</div>
                  <div className="text-sm md:text-base font-bold text-teal-500">1.2M+</div>
                </div>
              </div>

              {/* Row 2: Code Snippet */}
              <div className="p-3.5 bg-slate-950 text-slate-300 rounded-xl border border-slate-800 text-xs leading-relaxed overflow-x-auto select-none">
                <div className="text-slate-500"># Model evaluation pipeline</div>
                <div><span className="text-purple-400">import</span> pandas <span className="text-purple-400">as</span> pd</div>
                <div><span className="text-purple-400">from</span> sklearn.model <span className="text-purple-400">import</span> evaluate</div>
                <div className="mt-1.5"><span className="text-blue-400">df</span> = pd.read_csv(<span className="text-amber-300">"fraud_data.csv"</span>)</div>
                <div><span className="text-blue-400">model</span> = train_federated_nodes(df)</div>
                <div><span className="text-blue-400">results</span> = model.predict(test_x)</div>
                <div className="mt-1"><span className="text-emerald-400">print</span>(f<span className="text-amber-300">"Precision: {"{results.precision}"}"</span>)</div>
              </div>

              {/* Row 3: Live chart mock */}
              <div className="p-3 bg-slate-50/80 dark:bg-slate-900/40 rounded-xl border border-slate-200/30 dark:border-slate-800/40">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 font-sans flex items-center gap-1.5">
                    <FiActivity size={12} className="text-cyan-500 animate-pulse" />
                    Model Convergence (Epochs)
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">Live</span>
                </div>
                
                {/* SVG mock graph */}
                <div className="h-16 flex items-end justify-between px-1">
                  <div className="w-1.5 bg-cyan-500/30 rounded-t-sm" style={{ height: '30%' }}></div>
                  <div className="w-1.5 bg-cyan-500/40 rounded-t-sm" style={{ height: '45%' }}></div>
                  <div className="w-1.5 bg-cyan-500/50 rounded-t-sm" style={{ height: '60%' }}></div>
                  <div className="w-1.5 bg-cyan-500/70 rounded-t-sm" style={{ height: '75%' }}></div>
                  <div className="w-1.5 bg-indigo-500/80 rounded-t-sm" style={{ height: '85%' }}></div>
                  <div className="w-1.5 bg-gradient-to-t from-cyan-500 to-indigo-500 rounded-t-sm" style={{ height: '95%' }}></div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column - Profile Copy & Details */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FiUser className="text-cyan-500" />
              Professional Summary
            </h3>
            
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {personalInfo.aboutMe}
            </p>
          </motion.div>

          {/* Education & Bio Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Education Card */}
            <GlassCard hoverEffect={true} className="p-4 border border-slate-200/50 dark:border-slate-800/50">
              <div className="flex items-start space-x-3 text-left">
                <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 dark:text-indigo-400 mt-1">
                  <FiBookOpen size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">B.Tech in CSE (8.2 CGPA)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Dr.K.V.Subba Reddy Institute of Technology, Kurnool</p>
                  <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 mt-1">Class of 2026</p>
                </div>
              </div>
            </GlassCard>

            {/* Core Focus Card */}
            <GlassCard hoverEffect={true} className="p-4 border border-slate-200/50 dark:border-slate-800/50">
              <div className="flex items-start space-x-3 text-left">
                <div className="p-2.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/40 text-cyan-500 dark:text-cyan-400 mt-1">
                  <FiGrid size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Target Roles</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Data Analyst, Python Developer & AI/ML Engineer</p>
                  <p className="text-xs font-semibold text-cyan-500 dark:text-cyan-400 mt-1">Full-Time / Internship</p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-2 border-t border-slate-200 dark:border-slate-800/60 text-sm">
            <div>
              <span className="text-slate-400 dark:text-slate-500 block text-xs">EMAIL</span>
              <a href={`mailto:${personalInfo.email}`} className="font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                {personalInfo.email}
              </a>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 block text-xs">LOCATION</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {personalInfo.location}
              </span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 block text-xs">LINKEDIN</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                linkedin.com/in/kavya-gorantla
              </a>
            </div>
            <div>
              <span className="text-slate-400 dark:text-slate-500 block text-xs">GITHUB</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                github.com/kavya-gorantla
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
