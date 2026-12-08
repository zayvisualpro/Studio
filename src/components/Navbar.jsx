import React, { useState, useEffect } from 'react';
import { Play, ArrowUpRight, Menu, X, Check, MessageSquare } from 'lucide-react';
import { BRAND, UI_COPY } from '../data/studioData';

const Navbar = ({ activeSection, lang, onChangeLang, onOpenShowreel }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const t = UI_COPY[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.discord);
    } catch {
      // ignore
    }
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2200);
  };

  const links = [
    { id: 'home', num: '01', name: t.intro, href: '#home', color: '#FF3B1F' },
    { id: 'projects', num: '02', name: t.projects, href: '#projects', color: '#FFBC42' },
    { id: 'services', num: '03', name: t.services, href: '#services', color: '#8F2D56' },
    { id: 'process', num: '04', name: t.process, href: '#process', color: '#218380' },
    { id: 'contact', num: '05', name: t.quote, href: '#contact', color: '#73D2DE' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 top-0 sm:top-8 ${
        scrolled
          ? 'bg-[#080709]/92 backdrop-blur-xl border-b border-[#E4ECE5]/12 py-3'
          : 'bg-gradient-to-b from-[#080709]/90 via-[#080709]/45 to-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* ZayVisual Brand */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 border border-[#FF3B1F] bg-[#8F2D56]/30 flex items-center justify-center font-display font-extrabold text-xs tracking-tight text-[#FFBC42] group-hover:bg-[#FF3B1F] group-hover:text-[#080709] transition-colors">
            ZV
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.14em] text-xs sm:text-sm uppercase text-[#E4ECE5] leading-tight">
              {BRAND.name}
            </span>
            <span className="text-[9px] font-mono tracking-[0.18em] text-[#73D2DE] uppercase">
              {t.sub}
            </span>
          </div>
        </a>

        {/* Index Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#E4ECE5] font-semibold' : 'text-[#E4ECE5]/55 hover:text-[#E4ECE5]'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 transition-transform group-hover:scale-125"
                  style={{
                    backgroundColor: isActive ? link.color : 'rgba(228,236,229,0.22)',
                  }}
                />
                <span className="text-[9px] text-[#E4ECE5]/35">{link.num}</span>
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Controls: FR/EN Switch + Discord + Showreel + Quote */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {/* Instant Bilingual Switcher */}
          <div
            className="inline-flex border border-[#E4ECE5]/20 bg-[#100D11] font-mono text-[10px]"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`px-2.5 py-2 uppercase tracking-wider transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-[#73D2DE] text-[#080709] font-bold'
                  : 'text-[#E4ECE5]/60 hover:text-[#E4ECE5]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-2 uppercase tracking-wider transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#73D2DE] text-[#080709] font-bold'
                  : 'text-[#E4ECE5]/60 hover:text-[#E4ECE5]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            data-cursor="COPIER"
            onClick={handleCopyDiscord}
            className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] tracking-[0.1em] transition-colors cursor-pointer ${
              copiedDiscord
                ? 'bg-[#FFBC42] border-[#FFBC42] text-[#080709] font-bold'
                : 'border-[#8F2D56] bg-[#8F2D56]/25 hover:border-[#FFBC42] text-[#E4ECE5]'
            }`}
            title="Copier le pseudo Discord"
          >
            {copiedDiscord ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{t.discordCopied}</span>
              </>
            ) : (
              <>
                <MessageSquare className="w-3.5 h-3.5 text-[#FFBC42]" />
                <span>{BRAND.discord}</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-cursor="play"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1.5 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{t.reelBtn}</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 bg-[#FFBC42] text-[#080709] hover:bg-[#73D2DE] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
          >
            <span>{t.bookBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'fr' ? 'en' : 'fr')}
            className="font-mono text-[10px] font-bold uppercase border border-[#73D2DE]/50 text-[#73D2DE] px-2.5 py-1.5 cursor-pointer"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-[#FF3B1F] text-[#080709] px-2.5 py-1.5 cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Reel</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#E4ECE5]/80 hover:text-[#FFBC42] cursor-pointer"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#080709]/98 backdrop-blur-2xl border-b border-[#E4ECE5]/15 px-6 py-6 space-y-2 animate-card-appear">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between py-2.5 border-b border-[#E4ECE5]/10 font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: activeSection === link.id ? link.color : 'rgba(228,236,229,0.8)' }}
            >
              <span>{link.name}</span>
              <span className="text-[10px] opacity-50">{link.num}</span>
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCopyDiscord}
              className="w-full py-3 border border-[#8F2D56] bg-[#8F2D56]/25 font-mono text-xs uppercase tracking-[0.16em] text-[#FFBC42] cursor-pointer"
            >
              {copiedDiscord ? t.discordCopied : `Discord : ${BRAND.discord}`}
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-[#FFBC42] text-[#080709] font-bold py-3 font-mono text-xs uppercase tracking-[0.18em]"
            >
              {t.bookBtn} ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
