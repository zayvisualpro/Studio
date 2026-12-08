import React, { useState, useEffect } from 'react';
import { ArrowUp, Play, MessageSquare } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import ProcessAndLab from './components/ProcessAndLab';
import QuoteContact from './components/QuoteContact';
import Preloader from './components/Preloader';
import TimelineScrubber from './components/TimelineScrubber';
import CinemaCursor from './components/CinemaCursor';
import VideoModal from './components/VideoModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import { BRAND, PROJECTS_DATA } from './data/studioData';

const CURRENT_YEAR = new Date().getFullYear();

function getInitialLang() {
  if (typeof window === 'undefined') return 'fr';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'fr') return queryLang;
  return 'fr';
}

function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [preselectedFormat, setPreselectedFormat] = useState('shorts');

  useScrollReveal();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'services', 'process', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openShowreel = () => setSelectedProject(PROJECTS_DATA[0]);

  const handleBookService = (serviceKey) => {
    setPreselectedFormat(serviceKey || 'shorts');
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#080709] text-[#E4ECE5] font-sans antialiased relative selection:bg-[#FF3B1F] selection:text-[#080709] overflow-x-hidden">
      <CinemaCursor />
      <TimelineScrubber activeSection={activeSection} lang={lang} />
      <Preloader lang={lang} />
      <div className="film-grain" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        lang={lang}
        onChangeLang={setLang}
        onOpenShowreel={openShowreel}
      />

      <main className="opacity-100">
        <Hero lang={lang} onOpenShowreel={openShowreel} />
        <Projects
          lang={lang}
          onSelectProject={setSelectedProject}
          onBookService={handleBookService}
        />
        <Services lang={lang} onBookService={handleBookService} />
        <ProcessAndLab lang={lang} />
        <QuoteContact
          lang={lang}
          selectedFormat={preselectedFormat}
          onSelectFormat={setPreselectedFormat}
        />
      </main>

      {/* Studio Footer */}
      <footer className="bg-[#060507] overflow-hidden">
        <div className="w-full h-1.5 palette-bar" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 pb-10">
          <div className="pb-10 mb-8 border-b border-[#E4ECE5]/12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-display font-extrabold uppercase text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#E4ECE5]/92 leading-none">
                {BRAND.name}{' '}
                <span className="font-serif italic font-normal text-[#FFBC42]">&apos;26</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#73D2DE] mt-2">
                {lang === 'fr' ? 'PAR' : 'BY'} {BRAND.founder.toUpperCase()} — VIDEO EDITING &amp; MOTION DESIGN
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                data-cursor="play"
                onClick={openShowreel}
                className="inline-flex items-center gap-1.5 text-[#FF3B1F] hover:text-[#FFBC42] font-bold transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Showreel</span>
              </button>
              <span className="text-[#E4ECE5]/20">/</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[#73D2DE] hover:text-[#FFBC42] transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Discord : {BRAND.discord}</span>
              </a>
              <span className="text-[#E4ECE5]/20">/</span>
              <a
                href="#home"
                className="inline-flex items-center gap-1 text-[#E4ECE5]/75 hover:text-[#FF3B1F] transition-colors"
              >
                <span>{lang === 'fr' ? 'Haut' : 'Top'}</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/45">
            <span>
              © {CURRENT_YEAR} {BRAND.name} ({BRAND.founder}) —{' '}
              {lang === 'fr' ? 'TOUS DROITS RÉSERVÉS' : 'ALL RIGHTS RESERVED'}
            </span>
            <span className="text-[#73D2DE]/70">
              AFTER EFFECTS • PREMIERE PRO • FR / EN
            </span>
          </div>
        </div>
      </footer>

      <VideoModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onBookService={handleBookService}
      />
    </div>
  );
}

export default App;
