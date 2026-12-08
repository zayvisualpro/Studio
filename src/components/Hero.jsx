import React, { useState } from 'react';
import {
  Play,
  ArrowDownRight,
  ArrowUpRight,
  MessageSquare,
  Check,
  Sparkles,
} from 'lucide-react';
import { BRAND, PROJECTS_DATA, UI_COPY } from '../data/studioData';

const Hero = ({ lang, onOpenShowreel }) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const t = UI_COPY[lang].hero;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.discord);
    } catch {
      // ignore
    }
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2200);
  };

  const parallaxX = (mousePos.x - 0.5) * -22;
  const parallaxY = (mousePos.y - 0.5) * -22;

  const row1 = PROJECTS_DATA;
  const row2 = [
    PROJECTS_DATA[3],
    PROJECTS_DATA[0],
    PROJECTS_DATA[5],
    PROJECTS_DATA[1],
    PROJECTS_DATA[4],
    PROJECTS_DATA[2],
  ];

  const showreel = PROJECTS_DATA[0];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#080709] pt-24 sm:pt-32"
    >
      {/* Background 35mm Contact-Sheet Marquee */}
      <div
        className="absolute inset-[-70px] sm:inset-[-110px] pointer-events-none overflow-hidden transition-transform duration-300 ease-out will-change-transform z-0 flex flex-col justify-center gap-6 opacity-34"
        style={{
          transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1.04) rotate(-2deg)`,
        }}
      >
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-left flex gap-5 shrink-0 items-center">
            {[...row1, ...row1, ...row1].map((p, idx) => (
              <div
                key={`h1-${idx}`}
                className="w-72 sm:w-96 aspect-video overflow-hidden border border-[#E4ECE5]/15 bg-[#100D11] relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle[lang]}
                  className="w-full h-full object-cover saturate-80 contrast-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-transparent to-[#080709]/30" />
                <div className="absolute top-2 left-2.5 font-mono text-[9px] tracking-[0.18em] text-[#73D2DE]/85 uppercase">
                  {p.code} // {p.timecode}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-right flex gap-5 shrink-0 items-center">
            {[...row2, ...row2, ...row2].map((p, idx) => (
              <div
                key={`h2-${idx}`}
                className="w-72 sm:w-96 aspect-video overflow-hidden border border-[#E4ECE5]/15 bg-[#100D11] relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle[lang]}
                  className="w-full h-full object-cover saturate-80 contrast-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-transparent to-[#080709]/30" />
                <div className="absolute top-2 left-2.5 font-mono text-[9px] tracking-[0.18em] text-[#FFBC42]/85 uppercase">
                  {p.code} // {p.fps}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Tone Cinema Darkroom Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,7,9,0.58)_0%,rgba(8,7,9,0.95)_88%)] pointer-events-none z-[1]" />
      <div
        className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none z-[1] opacity-30"
        style={{ background: '#8F2D56' }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none z-[1] opacity-25"
        style={{ background: '#218380' }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255, 59, 31, 0.16), rgba(255, 188, 66, 0.05) 35%, transparent 65%)`,
        }}
      />

      {/* Main Client Poster Stage */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-between py-6 sm:py-10">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E4ECE5]/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 bg-[#FF3B1F]" />
            <span className="text-[#E4ECE5] font-semibold">
              {BRAND.name} — {lang === 'fr' ? 'PAR' : 'BY'} {BRAND.founder.toUpperCase()}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="text-[#73D2DE]">AFTER EFFECTS • PREMIERE PRO</span>
            <span className="hidden md:inline text-[#E4ECE5]/25">/</span>
            <span className="text-[#FFBC42] font-bold">{t.status}</span>
          </div>
        </div>

        {/* MONUMENTAL CLIENT VALUE HEADLINE */}
        <div className="my-auto py-8 sm:py-10">
          <div className="flex flex-wrap items-center gap-3 mb-5 sm:mb-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FF3B1F] text-[#080709] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-3 h-3" />
              <span>{t.status}</span>
            </span>
            <span className="px-2.5 py-1 bg-[#8F2D56]/40 border border-[#8F2D56] text-[#FFBC42] font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
              {t.subBadge}
            </span>
          </div>

          <h1 className="select-none">
            <span className="block font-display font-extrabold uppercase text-[clamp(2rem,8.1vw,7.8rem)] leading-[0.88] tracking-[-0.04em] text-[#E4ECE5]">
              {t.line1a}{' '}
              <span className="text-stroke-frosted font-extrabold">{t.line1b}</span>
            </span>
            <span className="block mt-1 sm:mt-2 leading-[0.92]">
              <span className="font-serif italic font-normal text-[clamp(2.5rem,8.8vw,8.4rem)] text-[#FF3B1F] mr-3 sm:mr-5">
                {t.line2a}
              </span>
              <span className="font-display font-extrabold uppercase text-[clamp(1.85rem,7.2vw,6.9rem)] tracking-[-0.04em] text-[#E4ECE5]">
                {t.line2b}
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Client Conversion Deck */}
        <div className="pt-8 border-t border-[#E4ECE5]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left 7 Cols: Pitch + CTAs + Proof Stats */}
          <div className="lg:col-span-7 space-y-6">
            <p className="max-w-2xl text-sm sm:text-base text-[#E4ECE5]/80 font-light leading-relaxed">
              {t.pitch}
            </p>

            {/* Primary Client CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-cursor="play"
                onClick={onOpenShowreel}
                className="inline-flex items-center gap-3 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t.ctaReel}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#FFBC42] hover:bg-[#73D2DE] text-[#080709] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>{t.ctaQuote}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                data-cursor="COPIER"
                onClick={handleCopyDiscord}
                className={`inline-flex items-center gap-2 border px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  copiedDiscord
                    ? 'bg-[#73D2DE] border-[#73D2DE] text-[#080709] font-bold'
                    : 'border-[#73D2DE]/50 hover:bg-[#218380]/30 hover:border-[#73D2DE] text-[#73D2DE]'
                }`}
              >
                {copiedDiscord ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t.ctaDiscord}</span>
                  </>
                )}
              </button>
            </div>

            {/* 3 Studio Trust Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {t.stats.map((st, idx) => (
                <div
                  key={st.label}
                  className="px-3.5 py-2.5 border border-[#E4ECE5]/12 bg-[#100D11]/85"
                >
                  <span
                    className={`block font-mono text-[9px] uppercase tracking-[0.2em] font-bold mb-0.5 ${
                      idx === 0 ? 'text-[#FFBC42]' : idx === 1 ? 'text-[#73D2DE]' : 'text-[#FF3B1F]'
                    }`}
                  >
                    {st.label}
                  </span>
                  <span className="text-xs font-semibold text-[#E4ECE5]">{st.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Mini Showreel Box + Rotating Circular Stamp */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-6">
            <button
              type="button"
              data-cursor="play"
              onClick={onOpenShowreel}
              className="group relative w-full sm:w-52 aspect-video overflow-hidden border border-[#FFBC42]/45 hover:border-[#FF3B1F] bg-[#100D11] text-left transition-colors cursor-pointer shrink-0"
              aria-label={t.ctaReel}
            >
              <img
                src={showreel.thumbnail}
                alt={showreel.title[lang]}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-[#080709]/25 to-transparent" />
              <div className="absolute top-2 left-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#73D2DE] font-bold">
                REEL_01 • 24 FPS
              </div>
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-[#E4ECE5]">
                <span className="text-[#FFBC42] font-semibold">SHOWREEL 2026</span>
                <Play className="w-3 h-3 fill-current text-[#FF3B1F]" />
              </div>
            </button>

            <button
              type="button"
              data-cursor="play"
              onClick={onOpenShowreel}
              className="hidden sm:flex relative w-28 h-28 items-center justify-center group cursor-pointer shrink-0"
              aria-label={t.ctaReel}
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-spin-slow text-[#FFBC42] group-hover:text-[#73D2DE] transition-colors"
              >
                <defs>
                  <path
                    id="studioStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="9.1"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2.2"
                  fontWeight="700"
                >
                  <textPath href="#studioStampCircle">{t.stamp}</textPath>
                </text>
              </svg>
              <span className="absolute w-12 h-12 rounded-full bg-[#FF3B1F] text-[#080709] flex items-center justify-center group-hover:scale-115 group-hover:bg-[#73D2DE] transition-all duration-300 shadow-[0_0_30px_rgba(255,59,31,0.5)]">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 5-Color Bar + Sprockets */}
      <div className="relative z-10 w-full">
        <div className="w-full h-1 palette-bar" aria-hidden="true" />
        <div className="w-full border-b border-[#E4ECE5]/12 bg-[#0C0A0E] py-2.5 px-5 sm:px-8 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#73D2DE]/80 shrink-0">
            ZAYVISUAL // 60 FPS MASTER
          </span>
          <div className="flex-1 h-2.5 film-sprockets opacity-85" aria-hidden="true" />
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#FFBC42] hover:text-[#FF3B1F] transition-colors shrink-0 font-bold"
          >
            <span>{t.bottomCue}</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
