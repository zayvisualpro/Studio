import React from 'react';
import { Check, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRAND, SERVICES_DATA, UI_COPY } from '../data/studioData';

const Services = ({ lang, onBookService }) => {
  const t = UI_COPY[lang].services;

  return (
    <section
      id="services"
      className="paper-grain text-[#0C0A0D] relative overflow-hidden"
    >
      <div className="w-full h-2 palette-bar" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
        {/* Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 border-b border-[#0C0A0D]/20 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#0C0A0D]/70 reveal-init">
          <span className="text-[#8F2D56] font-bold">{t.eyebrow}</span>
          <span className="text-[#218380] font-semibold">{t.mastMid}</span>
          <span className="bg-[#FFBC42] text-[#0C0A0D] px-2 py-0.5 font-bold">{t.mastRight}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal-init">
          <div className="lg:col-span-8">
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-[#0C0A0D]">
              {t.titleA}{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#8F2D56]">
                {t.titleB}
              </span>{' '}
              {t.titleC}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#0C0A0D]/80 leading-relaxed border-l-4 border-[#218380] pl-4">
              {t.intro}
            </p>
          </div>
        </div>

        {/* 4 Detailed "Sur Devis" Format Offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#0C0A0D]/20 mb-20 reveal-init">
          {SERVICES_DATA.map((service) => {
            const isGold = service.accent === '#FFBC42';
            return (
              <div
                key={service.key}
                className="p-7 sm:p-9 border-r border-b border-[#0C0A0D]/20 bg-[#E4ECE5] hover:bg-[#D6E2D8] transition-colors flex flex-col justify-between gap-6 relative"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: service.accent }}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pt-1">
                    <span
                      className="font-display font-extrabold text-4xl leading-none"
                      style={{ color: isGold ? '#0C0A0D' : service.accent }}
                    >
                      {service.number}
                    </span>
                    <span
                      className="font-mono text-[9.5px] uppercase tracking-[0.18em] px-2.5 py-1 font-bold"
                      style={{
                        backgroundColor: service.accent,
                        color: isGold ? '#0C0A0D' : '#E4ECE5',
                      }}
                    >
                      {service.badge[lang]}
                    </span>
                  </div>

                  <h3 className="font-serif italic text-3xl sm:text-4xl text-[#0C0A0D] leading-tight mb-1">
                    {service.title[lang]}
                  </h3>
                  <p
                    className="font-mono text-[10.5px] uppercase tracking-[0.14em] font-bold mb-4"
                    style={{ color: isGold ? '#8F2D56' : service.accent }}
                  >
                    {service.subtitle[lang]}
                  </p>

                  <p className="text-xs sm:text-sm text-[#0C0A0D]/80 leading-relaxed mb-6">
                    {service.description[lang]}
                  </p>

                  {/* Concrete Deliverables List */}
                  <ul className="space-y-2.5 mb-6">
                    {service.deliverables[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#0C0A0D]/85"
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: isGold ? '#8F2D56' : service.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Offer Footer: Turnaround + Book CTA */}
                <div className="pt-5 border-t border-[#0C0A0D]/15 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#0C0A0D]/65 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-[#218380]" />
                    <span>{service.turnaround[lang]}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onBookService(service.key)}
                    className="inline-flex items-center gap-1.5 bg-[#0C0A0D] hover:bg-[#FF3B1F] text-[#E4ECE5] px-4 py-2.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <span>{t.ctaFormat}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Founder Trust Spread */}
        <div className="pt-14 border-t-2 border-[#0C0A0D] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4 reveal-init">
            <div className="border-2 border-[#0C0A0D] bg-[#EFF4F0] p-3 shadow-[10px_10px_0px_#8F2D56] max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#0C0A0D]/65 pb-2 mb-2 border-b border-[#0C0A0D]/15">
                <span>{BRAND.name.toUpperCase()}</span>
                <span className="text-[#218380] font-bold">PARIS • FR / EN</span>
              </div>

              <div className="relative aspect-[3/4] overflow-hidden bg-[#151217]">
                <img
                  src={BRAND.photoUrl}
                  alt="Antony Raimbault — ZayVisual Studio"
                  className="w-full h-full object-cover object-[center_18%]"
                />
                <div className="absolute bottom-3 left-3 bg-[#218380] text-[#E4ECE5] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  {BRAND.founder}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 reveal-init" style={{ transitionDelay: '100ms' }}>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#218380] font-bold block mb-3">
              {t.founderTag}
            </span>

            <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#0C0A0D] leading-[1.15] pb-6 mb-6 border-b border-[#0C0A0D]/20">
              {t.founderQuote}
            </blockquote>

            <div className="space-y-3 text-sm sm:text-[15px] text-[#0C0A0D]/80 leading-relaxed mb-7">
              <p>{t.founderBio1}</p>
              <p>{t.founderBio2}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {t.trustBadges.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3.5 border border-[#0C0A0D]/20 bg-[#EFF4F0] text-xs font-semibold text-[#0C0A0D]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#218380] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#FF3B1F] hover:bg-[#0C0A0D] text-[#E4ECE5] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <span>{t.ctaTalk}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full h-2 palette-bar" aria-hidden="true" />
    </section>
  );
};

export default Services;
