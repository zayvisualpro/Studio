import React, { useState, useEffect } from 'react';
import { BRAND, UI_COPY } from '../data/studioData';

const Preloader = ({ lang, onFinish }) => {
  const [counter, setCounter] = useState(0);
  const [phase, setPhase] = useState('loading');
  const t = UI_COPY[lang].preloader;

  const skipIntro = () => {
    setPhase('exit');
    setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 550);
  };

  useEffect(() => {
    const steps = [16, 42, 68, 90, 100];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        setCounter(steps[idx]);
        idx += 1;
      } else {
        clearInterval(interval);
      }
    }, 145);

    const exitTimer = setTimeout(() => setPhase('exit'), 900);
    const finishTimer = setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 1540);

    return () => {
      clearInterval(interval);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={skipIntro}
      className={`fixed inset-0 z-[1000] bg-[#080709] flex flex-col justify-between cursor-pointer transition-transform duration-650 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        phase === 'exit' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div>
        <div className="w-full h-1.5 palette-bar" aria-hidden="true" />
        <div className="border-b border-[#E4ECE5]/12 px-6 sm:px-12 py-4 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#E4ECE5]/60 uppercase">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#FF3B1F]" />
            <span>{t.topLeft}</span>
          </div>
          <span className="hidden sm:inline text-[#FFBC42]">{t.topMid}</span>
          <span className="text-[#73D2DE] font-semibold">60 FPS</span>
        </div>
      </div>

      <div className="px-6 sm:px-12 my-auto">
        <div className="max-w-5xl mx-auto border-y border-[#E4ECE5]/15 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-9">
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#FFBC42] mb-3">
              {t.eyebrow}
            </span>
            <h1 className="font-display font-extrabold text-[clamp(2.4rem,8vw,6rem)] tracking-[-0.04em] text-[#E4ECE5] leading-[0.9] uppercase">
              {BRAND.name}
              <br />
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#73D2DE]">
                studio
              </span>
            </h1>
          </div>

          <div className="md:col-span-3 md:text-right font-mono">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#E4ECE5]/45 mb-1">
              {t.loading}
            </span>
            <span className="text-4xl sm:text-6xl font-bold text-[#FF3B1F] tabular-nums leading-none">
              {String(counter).padStart(2, '0')}
              <span className="text-lg text-[#FFBC42]">%</span>
            </span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-4 h-[3px] bg-[#E4ECE5]/10 overflow-hidden">
          <div
            className="h-full palette-bar transition-[width] duration-200 ease-out"
            style={{ width: `${counter}%` }}
          />
        </div>
      </div>

      <div className="border-t border-[#E4ECE5]/12 px-6 sm:px-12 py-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#E4ECE5]/50 uppercase">
        <span className="text-[#FFBC42]">{t.bottomLeft}</span>
        <span className="hidden sm:inline text-[#E4ECE5]/35">{t.skip}</span>
        <span className="text-[#73D2DE]">48 KHZ • 24-BIT</span>
      </div>
    </div>
  );
};

export default Preloader;
