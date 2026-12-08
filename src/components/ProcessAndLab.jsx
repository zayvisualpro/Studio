import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal, Sliders, ChevronDown } from 'lucide-react';
import { PROCESS_STEPS, FAQ_DATA, PROJECTS_DATA, UI_COPY } from '../data/studioData';

const SWATCHES = [
  { hex: '#FFBC42', name: 'GOLD' },
  { hex: '#8F2D56', name: 'BERRY' },
  { hex: '#FF3B1F', name: 'SCARLET' },
  { hex: '#218380', name: 'TEAL' },
  { hex: '#73D2DE', name: 'FROST' },
];

const ProcessAndLab = ({ lang }) => {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDraggingLab, setIsDraggingLab] = useState(false);
  const [activeLabIdx, setActiveLabIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);
  const labRef = useRef(null);
  const t = UI_COPY[lang].process;

  useEffect(() => {
    if (!isDraggingLab) return;
    const onMove = (e) => {
      if (!labRef.current) return;
      const rect = labRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSliderPos(Math.min(94, Math.max(6, pct)));
    };
    const onUp = () => setIsDraggingLab(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isDraggingLab]);

  const interviewProject = PROJECTS_DATA.find((p) => p.code === 'MEDIA_02');
  const ytProject = PROJECTS_DATA.find((p) => p.code === 'YT_03');

  const labSamples = [
    {
      code: 'MEDIA_02',
      label: lang === 'fr' ? 'Podcast / Interview' : 'Podcast / Interview',
      img: interviewProject?.thumbnail,
      lut: 'TEAL & GOLD STUDIO REC.709',
    },
    {
      code: 'YT_03',
      label: lang === 'fr' ? 'YouTube Face Caméra' : 'YouTube Talking Head',
      img: ytProject?.thumbnail,
      lut: 'WARM SUNFLOWER CONTRAST +16',
    },
  ];

  const currentSample = labSamples[activeLabIdx];

  const updateSliderFromClientX = (clientX) => {
    if (!labRef.current) return;
    const rect = labRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(94, Math.max(6, pct)));
  };

  return (
    <section
      id="process"
      className="py-24 sm:py-32 bg-[#080709] text-[#E4ECE5] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-16 border-b border-[#E4ECE5]/15 reveal-init">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#73D2DE] font-semibold inline-flex items-center gap-2 mb-3">
              <Sliders className="w-3.5 h-3.5 text-[#218380]" />
              <span>{t.eyebrow}</span>
            </span>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] tracking-[-0.035em] text-[#E4ECE5] leading-[0.92]">
              {t.titleA}{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FFBC42]">
                {t.titleB}
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#E4ECE5]/68 font-light leading-relaxed">
              {t.desc}
            </p>
          </div>
        </div>

        {/* INTERACTIVE BEFORE/AFTER COLOR GRADING LAB */}
        <div className="mb-16 border border-[#218380]/55 bg-[#100D11] reveal-init">
          <div className="px-4 sm:px-6 py-3 border-b border-[#E4ECE5]/12 bg-[#0B090C] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#73D2DE]" />
              <span className="text-[#E4ECE5] font-bold">{t.labTitle}</span>
              <span className="hidden md:inline text-[#FFBC42]">{t.labDrag}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {labSamples.map((sample, idx) => (
                <button
                  key={sample.code}
                  type="button"
                  onClick={() => setActiveLabIdx(idx)}
                  className={`px-3 py-1 border text-[9.5px] tracking-[0.15em] transition-colors cursor-pointer ${
                    activeLabIdx === idx
                      ? 'bg-[#218380] border-[#73D2DE] text-[#E4ECE5] font-bold'
                      : 'border-[#E4ECE5]/15 text-[#E4ECE5]/60 hover:text-[#73D2DE]'
                  }`}
                >
                  {sample.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#E4ECE5]/12 bg-[#080709]">
              <div
                ref={labRef}
                data-cursor="drag"
                onMouseDown={(e) => {
                  setIsDraggingLab(true);
                  updateSliderFromClientX(e.clientX);
                }}
                onTouchMove={(e) => {
                  if (e.touches[0]) updateSliderFromClientX(e.touches[0].clientX);
                }}
                onTouchStart={(e) => {
                  if (e.touches[0]) updateSliderFromClientX(e.touches[0].clientX);
                }}
                className="relative aspect-video w-full overflow-hidden border border-[#E4ECE5]/20 select-none cursor-ew-resize bg-black"
                role="slider"
                aria-label="Color grading before and after slider"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(6, p - 5));
                  if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(94, p + 5));
                }}
              >
                <img
                  src={currentSample.img}
                  alt="Final cinema grade"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover contrast-112 saturate-115 brightness-102"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={currentSample.img}
                    alt="Raw log footage"
                    draggable={false}
                    className="w-full h-full object-cover saturate-[0.28] contrast-[0.74] brightness-[1.08] sepia-[0.09]"
                  />
                </div>

                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#080709]/85 border border-[#73D2DE]/50 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#73D2DE] pointer-events-none">
                  S-LOG3 // RAW
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#FFBC42] font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#080709] pointer-events-none">
                  MASTER REC.709 // GRADED
                </div>

                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-[#FF3B1F] shadow-[0_0_16px_rgba(255,59,31,0.8)] pointer-events-none z-20"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FF3B1F] text-[#080709] border-2 border-[#FFBC42] flex items-center justify-center shadow-2xl">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#E4ECE5]/85 bg-[#080709]/80 px-3 py-1.5 border border-[#E4ECE5]/12 pointer-events-none">
                  <span>{currentSample.label}</span>
                  <span className="text-[#73D2DE] hidden sm:inline">LUT : {currentSample.lut}</span>
                  <span className="text-[#FFBC42]">SPLIT {Math.round(sliderPos)}%</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#110D13]">
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#73D2DE] font-semibold block">
                  {t.labSub}
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#E4ECE5] leading-tight">
                  {t.labHeading}
                </h3>
                <p className="text-xs sm:text-sm text-[#E4ECE5]/72 font-light leading-relaxed">
                  {t.labDesc}
                </p>

                <div className="grid grid-cols-5 gap-1 pt-2">
                  {SWATCHES.map((s) => (
                    <div key={s.hex} className="text-center">
                      <div className="h-3 w-full" style={{ backgroundColor: s.hex }} />
                      <span className="block font-mono text-[8px] text-[#E4ECE5]/45 mt-1">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4ECE5]/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55">
                <span>BEFORE / AFTER</span>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  className="text-[#FFBC42] hover:text-[#FF3B1F] font-bold cursor-pointer"
                >
                  {t.labReset}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-STEP CLIENT ORDER WORKFLOW */}
        <div className="border border-[#E4ECE5]/15 bg-[#100D11] p-6 sm:p-9 mb-16 reveal-init">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E4ECE5]/12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FFBC42] font-bold block mb-1">
                {t.stepsEyebrow}
              </span>
              <h3 className="font-serif italic text-3xl sm:text-4xl text-[#E4ECE5]">
                {t.stepsTitle}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E4ECE5]/12">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  style={{
                    backgroundColor: isSelected ? `${item.color}1E` : '#0B090C',
                    borderTop: isSelected ? `3px solid ${item.color}` : '3px solid transparent',
                  }}
                  className="p-6 border-r border-b border-[#E4ECE5]/12 transition-all"
                >
                  <span
                    className="font-display font-extrabold text-3xl block mb-3"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </span>
                  <h4 className="font-serif italic text-2xl text-[#E4ECE5] leading-tight mb-2">
                    {item.title[lang]}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#E4ECE5]/70 font-light leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CLIENT FAQ ACCORDION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start reveal-init">
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#73D2DE] font-bold block mb-2">
              {t.faqEyebrow}
            </span>
            <h3 className="font-serif italic text-3xl sm:text-4xl text-[#E4ECE5] leading-tight">
              {t.faqTitle}
            </h3>
          </div>

          <div className="lg:col-span-8 border-t border-[#E4ECE5]/15">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q.en} className="border-b border-[#E4ECE5]/15">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <span className="font-medium text-sm sm:text-base text-[#E4ECE5] group-hover:text-[#FFBC42] transition-colors">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#73D2DE] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF3B1F]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-xs sm:text-sm text-[#E4ECE5]/72 font-light leading-relaxed pr-8">
                      {item.a[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessAndLab;
