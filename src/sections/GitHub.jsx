import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { useGitHub } from '../hooks/useGitHub';
import { personalInfo } from '../data/portfolioData';
import { FiGithub, FiUsers, FiFolder, FiGitPullRequest, FiStar, FiGitCommit } from 'react-icons/fi';

// Helper to generate a simulated contribution graph array (365 days, 53 weeks)
const generateSimulatedContributions = () => {
  const contributions = [];
  const levels = ['bg-slate-100 dark:bg-slate-800/40', 'bg-emerald-500/30', 'bg-emerald-500/50', 'bg-emerald-500/80', 'bg-emerald-500'];
  // We want to generate ~200 items (representing last ~6 months of commits) for layout fitting
  for (let i = 0; i < 154; i++) {
    // Weighted selection (more grey, then lighter greens, occasionally bright green)
    const rand = Math.random();
    let lvlIndex = 0;
    if (rand > 0.85) lvlIndex = 4;
    else if (rand > 0.70) lvlIndex = 3;
    else if (rand > 0.50) lvlIndex = 2;
    else if (rand > 0.30) lvlIndex = 1;
    
    contributions.push(levels[lvlIndex]);
  }
  return contributions;
};

export const GitHub = () => {
  const { profile, repos, loading } = useGitHub(personalInfo.githubUsername);
  const contributionGrid = useMemo(() => generateSimulatedContributions(), []);

  return (
    <section id="github" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10 border-t border-slate-200/40 dark:border-slate-800/40">
      <SectionHeader 
        tag="Open Source" 
        title="GitHub Activity" 
        subtitle="Dynamic synchronization with my active code repositories, developer contributions, and programming projects."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
        
        {/* Left Column: Profile Card & Stats (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {loading ? (
            <div className="flex-1 glass-card p-6 flex flex-col items-center justify-center border border-slate-200/40 dark:border-slate-800/50">
              <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-4 font-mono">Loading GitHub Profiler...</span>
            </div>
          ) : (
            <GlassCard hoverEffect={true} className="border border-slate-200/50 dark:border-slate-800/70 text-center flex-1 p-6 flex flex-col justify-between items-center">
              <div className="w-full flex flex-col items-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  <img 
                    src={profile?.avatar_url || "https://avatars.githubusercontent.com/u/100000000?v=4"} 
                    alt={profile?.name || personalInfo.name} 
                    className="w-24 h-24 rounded-full border-2 border-cyan-500 p-0.5"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-slate-900 text-white dark:bg-white dark:text-slate-900 p-1.5 rounded-full shadow-md">
                    <FiGithub size={14} />
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-slate-950 dark:text-white leading-tight">
                  {profile?.name || personalInfo.name}
                </h3>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                  @{profile?.login || personalInfo.githubUsername}
                </span>

                {/* Bio */}
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 max-w-xs leading-relaxed font-light">
                  {profile?.bio || "Computer Science Graduate | Data Analyst & AI Engineer"}
                </p>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4 w-full border-t border-slate-100 dark:border-slate-800/60 pt-6 mt-6">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider">Repositories</div>
                  <div className="text-lg font-bold text-slate-850 dark:text-slate-200 mt-1 flex items-center justify-center gap-1.5">
                    <FiFolder size={14} className="text-cyan-500" />
                    {profile?.public_repos || 12}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider">Followers</div>
                  <div className="text-lg font-bold text-slate-850 dark:text-slate-200 mt-1 flex items-center justify-center gap-1.5">
                    <FiUsers size={14} className="text-indigo-500" />
                    {profile?.followers || 15}
                  </div>
                </div>
              </div>

              {/* View Profile CTA */}
              <a
                href={profile?.html_url || personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-6 py-2.5 rounded-xl bg-slate-950 text-white hover:bg-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold flex items-center justify-center space-x-2 border border-slate-800/80 transition-colors"
              >
                <FiGithub />
                <span>Visit GitHub Profile</span>
              </a>
            </GlassCard>
          )}
        </div>

        {/* Right Column: Repositories & Contribution chart (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Simulated Contribution Graph Card */}
          <GlassCard hoverEffect={false} className="border border-slate-200/40 dark:border-slate-800/50 p-6 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-slate-850 dark:text-slate-100 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <FiGitCommit className="text-emerald-500 animate-pulse" />
                  Code Contributions
                </h4>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Last 6 Months</span>
              </div>
              
              {/* Grid block representation */}
              <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto py-1">
                {contributionGrid.map((bgLvl, idx) => (
                  <div 
                    key={idx} 
                    className={`w-2.5 h-2.5 rounded-[1px] ${bgLvl} transition-colors duration-300 hover:scale-125`} 
                  />
                ))}
              </div>

              {/* Legend row */}
              <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/40 font-mono">
                <span>Learn & Build cycles</span>
                <div className="flex items-center space-x-1">
                  <span>Less</span>
                  <div className="w-2 h-2 rounded-[1px] bg-slate-100 dark:bg-slate-800/40"></div>
                  <div className="w-2 h-2 rounded-[1px] bg-emerald-500/30"></div>
                  <div className="w-2 h-2 rounded-[1px] bg-emerald-500/50"></div>
                  <div className="w-2 h-2 rounded-[1px] bg-emerald-500/80"></div>
                  <div className="w-2 h-2 rounded-[1px] bg-emerald-500"></div>
                  <span>More</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Top Repositories list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {loading ? (
              Array(4).fill(0).map((_, idx) => (
                <div key={idx} className="glass-card h-28 border border-slate-200/30 dark:border-slate-800/40 animate-pulse" />
              ))
            ) : (
              repos.map((repo) => (
                <GlassCard 
                  key={repo.id} 
                  hoverEffect={true} 
                  className="border border-slate-200/40 dark:border-slate-800/50 p-4 text-left flex flex-col justify-between h-full"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm truncate max-w-[80%] hover:text-cyan-500 transition-colors">
                        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                          {repo.name}
                        </a>
                      </h4>
                      <div className="flex items-center text-xs text-slate-400 dark:text-slate-500 font-mono">
                        <FiStar size={10} className="mr-0.5 text-amber-500" />
                        {repo.stargazers_count}
                      </div>
                    </div>
                    
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed font-light">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4 border-t border-slate-100 dark:border-slate-800/40 pt-2 text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span>
                      {repo.language || "Python"}
                    </span>
                    <span>Updated {new Date(repo.updated_at).toLocaleDateString(undefined, {month: 'short', year: 'numeric'})}</span>
                  </div>
                </GlassCard>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
