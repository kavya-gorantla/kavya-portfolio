import React from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Certifications } from './sections/Certifications';
import { Achievements } from './sections/Achievements';
import { GitHub } from './sections/GitHub';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden text-slate-800 dark:text-slate-200">
      {/* Dynamic neural-mesh background */}
      <AnimatedBackground />

      {/* Floating navigation header */}
      <Navbar />

      {/* Main scrolling index */}
      <main className="flex-1 w-full relative z-10 flex flex-col">
        {/* Sections */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <GitHub />
        <Resume />
        <Contact />
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}

export default App;
