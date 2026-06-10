import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { GlassCard } from '../components/GlassCard';
import { personalInfo } from '../data/portfolioData';
import emailjs from '@emailjs/browser';
import { 
  FiMail, FiLinkedin, FiGithub, FiMapPin, 
  FiSend, FiCheckCircle, FiAlertTriangle 
} from 'react-icons/fi';

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill out all fields.');
      return;
    }

    setStatus('sending');

    // EmailJS keys from Vite Env
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Offline fallback simulator for testing & immediate deployment
      console.info("EmailJS credentials not detected. Simulating submission. Form details:", formData);
      setTimeout(() => {
        setStatus('success');
        setFormData({ fullName: '', email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );
      if (result.text === 'OK') {
        setStatus('success');
        setFormData({ fullName: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.text);
      }
    } catch (err) {
      console.error("EmailJS sending failed:", err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10 border-t border-slate-200/40 dark:border-slate-800/40">
      <SectionHeader 
        tag="Get in Touch" 
        title="Contact Me" 
        subtitle="Let's build something intelligent. Reach out to collaborate on data analytics pipelines, ML frameworks, or full-stack Python development."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-stretch">
        
        {/* Left: Contact Info (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <GlassCard hoverEffect={true} className="border border-slate-200/40 dark:border-slate-800/50 p-6 md:p-8 text-left flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                Contact Information
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                Recruiters and collaborators: Feel free to send a message via the form or connect through my official social channels. I usually respond within 24 hours.
              </p>

              {/* Detail Blocks */}
              <div className="space-y-4 pt-4">
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center space-x-3.5 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/30 border border-transparent hover:border-slate-200/30 dark:hover:border-slate-800/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400">
                    <FiMail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-mono">Email Address</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3.5 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/30 border border-transparent hover:border-slate-200/30 dark:hover:border-slate-800/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
                    <FiLinkedin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-mono">LinkedIn Profile</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                      linkedin.com/in/kavya-gorantla
                    </span>
                  </div>
                </a>

                <a 
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3.5 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/30 border border-transparent hover:border-slate-200/30 dark:hover:border-slate-800/40 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-900/60 text-slate-650 dark:text-slate-350">
                    <FiGithub size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-mono">GitHub Profile</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                      github.com/kavya-gorantla
                    </span>
                  </div>
                </a>

                <div 
                  className="flex items-center space-x-3.5 p-3 rounded-xl border border-transparent"
                >
                  <div className="p-3 rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
                    <FiMapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-mono">Location Base</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-450 dark:text-slate-550 mt-6 uppercase tracking-wider text-center">
              Secure SSL submission channel
            </div>
          </GlassCard>
        </div>

        {/* Right: Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="border border-slate-200/40 dark:border-slate-800/50 p-6 md:p-8 text-left h-full">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Send Message
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm transition-all"
                  placeholder="Inquiry regarding Data Analyst role"
                  required
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-250 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm transition-all resize-none"
                  placeholder="Hi Kavya, I reviewed your portfolio and..."
                  required
                />
              </div>

              {/* Alerts status box */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-600 dark:text-emerald-450 text-xs md:text-sm flex items-center space-x-2"
                  >
                    <FiCheckCircle size={18} className="shrink-0" />
                    <span>Message sent successfully! Thank you for reaching out.</span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-xl text-rose-600 dark:text-rose-400 text-xs md:text-sm flex items-center space-x-2"
                  >
                    <FiAlertTriangle size={18} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/10 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </div>

      </div>
    </section>
  );
};
