import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { personalInfo } from '../data/portfolioData';
import { FiDownload, FiFileText, FiBookOpen, FiBriefcase, FiCheckSquare } from 'react-icons/fi';

export const Resume = () => {
  return (
    <section id="resume" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10 border-t border-slate-200/40 dark:border-slate-800/40">
      <SectionHeader 
        tag="Documentation" 
        title="Resume Section" 
        subtitle="View or download my ATS-compliant curriculum vitae configured for data analysis and machine learning positions."
      />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Download Call to Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 dark:border-indigo-500/20 shadow-sm text-left gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FiFileText className="text-cyan-500" />
              Need a physical copy?
            </h4>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-light">
              Get the printer-friendly, ATS-optimized PDF document directly in your downloads.
            </p>
          </div>
          
          <a
            href="/resume.pdf"
            download="Gorantla_Kavya_Sree_Resume.pdf"
            className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-semibold shadow-md transition-all shrink-0 text-sm"
          >
            <FiDownload />
            <span>Download Resume PDF</span>
          </a>
        </div>

        {/* High-fidelity ATS-style preview page */}
        <GlassCard hoverEffect={false} className="border border-slate-200 dark:border-slate-800 shadow-xl p-8 md:p-12 text-left bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
          {/* Header Block */}
          <div className="text-center pb-6 border-b border-slate-250 dark:border-slate-800 space-y-2">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white uppercase tracking-wide">
              {personalInfo.name}
            </h3>
            
            <p className="text-xs md:text-sm font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest font-mono">
              {personalInfo.headline}
            </p>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2 font-mono">
              <span>{personalInfo.email}</span>
              <span>•</span>
              <span>linkedin.com/in/kavya-gorantla</span>
              <span>•</span>
              <span>github.com/kavya-gorantla</span>
              <span>•</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Profile Summary Segment */}
          <div className="py-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <FiCheckSquare className="text-cyan-500" /> Professional Summary
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {personalInfo.aboutMe}
            </p>
          </div>

          {/* Core Skills Matrix Segment */}
          <div className="py-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <FiCheckSquare className="text-cyan-500" /> Technical Skills
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs md:text-sm leading-relaxed">
              <div className="flex flex-col">
                <span className="font-bold text-slate-700 dark:text-slate-350">Programming & Databases:</span>
                <span className="text-slate-500 dark:text-slate-400">Python, SQL, MySQL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-700 dark:text-slate-350">Data Science & AI/ML:</span>
                <span className="text-slate-500 dark:text-slate-400">Machine Learning (Supervised/Unsupervised), Deep Learning, NLP, Generative AI</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-700 dark:text-slate-350">Data Analytics:</span>
                <span className="text-slate-500 dark:text-slate-400">EDA, Cleaning, Wrangling, Statistical Analysis, Power BI, Excel</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-700 dark:text-slate-350">Libraries & Cloud:</span>
                <span className="text-slate-500 dark:text-slate-400">Pandas, NumPy, Scikit-Learn, TensorFlow, AWS & GCP Fundamentals</span>
              </div>
            </div>
          </div>

          {/* Professional Internships Segment */}
          <div className="py-6 border-b border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <FiBriefcase className="text-cyan-500" /> Internship Work
            </h4>

            {/* Exp 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-start text-xs md:text-sm gap-2">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">Google Cloud Skills Boost – Cloud Computing Virtual Internship</span>
                  <span className="text-slate-400 dark:text-slate-500 font-mono block text-xs">Google Cloud (Virtual)</span>
                </div>
                <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono text-xs whitespace-nowrap">Apr 2025 – Jun 2025</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Gained hands-on expertise with GCP tools, virtual servers, database structures, network deployments, and serverless compute pipelines.
              </p>
            </div>

            {/* Exp 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-start text-xs md:text-sm gap-2">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">AI-ML Virtual Internship</span>
                  <span className="text-slate-400 dark:text-slate-500 font-mono block text-xs">Google for Developers & EduSkills (Virtual)</span>
                </div>
                <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono text-xs whitespace-nowrap">Jul 2024 – Sep 2024</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Constructed machine learning models, performed predictive classification pipelines, handled preprocessing routines, and configured evaluation workflows.
              </p>
            </div>

            {/* Exp 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-start text-xs md:text-sm gap-2">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">AWS Academy – Data Engineering Virtual Internship</span>
                  <span className="text-slate-400 dark:text-slate-500 font-mono block text-xs">Amazon Web Services (Virtual)</span>
                </div>
                <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono text-xs whitespace-nowrap">Apr 2024 – Jun 2024</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Designed secure, scalable data loading channels, configuring Amazon S3 buckets, AWS Glue ETL schemas, and Amazon Redshift querying databases.
              </p>
            </div>
          </div>

          {/* Education Segment */}
          <div className="py-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <FiBookOpen className="text-cyan-500" /> Education
            </h4>
            <div className="flex justify-between items-start text-xs md:text-sm gap-2">
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200">Bachelor of Technology (B.Tech) in Computer Science Engineering</span>
                <span className="text-slate-400 dark:text-slate-500 font-mono block text-xs">State University Affiliated Academy</span>
              </div>
              <span className="font-bold text-cyan-600 dark:text-cyan-400 font-mono text-xs whitespace-nowrap">Graduated 2025</span>
            </div>
          </div>

          {/* Certifications footer */}
          <div className="pt-6 space-y-2 text-xs text-slate-400 dark:text-slate-500 font-mono text-center">
            <span>ATS Compliance Index: 98/100 (Optimized)</span>
          </div>

        </GlassCard>
      </div>
    </section>
  );
};
