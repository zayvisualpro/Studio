import React, { useState, useEffect, useRef } from 'react';
import { TIMELINE_CHAPTERS } from '../data/studioData';

const TimelineScrubber = ({ activeSection, lang }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [timecode, setTimecode] = useState('00:00:00:00');
  const [isDragging, setIsDragging] = useState(false);
  const [hoverInfo, setHoverInfo] = useState(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;

      const currentProgress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      setScrollProgress(currentProgress);

      const totalFrames = Math.floor((currentProgress / 100) * (4 * 60 * 24));
      const mins = String(Math.floor(totalFrames / (60 * 24))).padStart(2, '0');
      const secs = String(Math.floor((totalFrames % (60 * 24)) / 24)).padStart(2, '0');
      const frames = String(totalFrames % 24).padStart(2, '0');
      setTimecode(`00:${mins}:${secs}:${frames}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrubToClientX = (clientX, smooth = false) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: ratio * totalHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    if (!isDragging) return;
    const handleMouseMove = (e) => scrubToClientX(e.clientX, false);
    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const jumpToSection = (e, id) => {
    e.stopPropagation();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTrackHover = (e) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const pct = ratio * 100;
    const chapter =
      TIMELINE_CHAPTERS.find((c) => pct >= c.start && pct <= c.start + c.width) ||
      TIMELINE_CHAPTERS[TIMELINE_CHAPTERS.length - 1];
    setHoverInfo({ pct, chapter });
  };

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-8 bg-[#080709]/95 backdrop-blur-xl border-b border-[#E4ECE5]/12 select-none hidden sm:flex items-center justify-between px-5 lg:px-8 font-mono text-[10px] text-[#E4ECE5]/55"
      role="navigation"
      aria-label="Interactive NLE timeline"
    >
      <div className="flex items-center gap-2 shrink-0">
        <span className="px-1.5 py-0.5 bg-[#218380]/25 text-[#73D2DE] font-bold text-[9px] border border-[#218380]/60">
          V1
        </span>
        <span className="px-1.5 py-0.5 bg-[#8F2D56]/30 text-[#FFBC42] font-bold text-[9px] border border-[#8F2D56]/65">
          A1
        </span>
        <span className="text-[#E4ECE5]/20">//</span>
        <span className="text-[#E4ECE5] font-semibold tracking-[0.16em]">ZAYVISUAL_26</span>
      </div>

      <div
        ref={trackRef}
        data-cursor="drag"
        onMouseDown={(e) => {
          setIsDragging(true);
          scrubToClientX(e.clientX, true);
        }}
        onMouseMove={handleTrackHover}
        onMouseLeave={() => setHoverInfo(null)}
        className="relative flex-1 max-w-2xl mx-6 h-5 bg-[#0F0C11] border border-[#E4ECE5]/14 overflow-visible flex items-center cursor-ew-resize"
      >
        <div className="absolute inset-0 flex justify-between px-2 opacity-20 pointer-events-none overflow-hidden">
          {Array.from({ length: 29 }).map((_, i) => (
            <span
              key={i}
              className={`w-[1px] bg-[#E4ECE5] ${i % 4 === 0 ? 'h-full' : 'h-1.5'} self-start`}
            />
          ))}
        </div>

        <div className="absolute inset-y-0.5 left-0.5 right-0.5 flex gap-0.5">
          {TIMELINE_CHAPTERS.map((chapter) => {
            const isActive = activeSection === chapter.id;
            const label = lang === 'fr' ? chapter.labelFr : chapter.labelEn;
            const title = lang === 'fr' ? chapter.titleFr : chapter.titleEn;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={(e) => jumpToSection(e, chapter.id)}
                style={{
                  width: `${chapter.width}%`,
                  backgroundColor: isActive ? `${chapter.color}55` : `${chapter.color}24`,
                  borderColor: isActive ? chapter.color : `${chapter.color}60`,
                }}
                className="h-full border flex items-center justify-center px-1.5 overflow-hidden transition-all duration-200 hover:brightness-125 cursor-pointer"
                title={title}
              >
                <span
                  className={`text-[8.5px] tracking-[0.14em] font-semibold truncate transition-colors ${
                    isActive ? 'text-[#E4ECE5]' : 'text-[#E4ECE5]/70'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {hoverInfo && !isDragging && (
          <div
            className="absolute top-0 bottom-0 w-[1px] bg-[#73D2DE]/70 pointer-events-none z-10"
            style={{ left: `${hoverInfo.pct}%` }}
          >
            <div
              className="absolute top-6 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[#080709] border text-[9px] text-[#E4ECE5] whitespace-nowrap shadow-xl"
              style={{ borderColor: hoverInfo.chapter.color }}
            >
              {lang === 'fr' ? hoverInfo.chapter.titleFr : hoverInfo.chapter.titleEn}
            </div>
          </div>
        )}

        <div
          className={`absolute -top-0.5 -bottom-0.5 w-[2px] bg-[#FF3B1F] shadow-[0_0_10px_#FF3B1F] z-20 pointer-events-none ${
            isDragging ? '' : 'transition-[left] duration-75'
          }`}
          style={{ left: `${scrollProgress}%` }}
        >
          <div className="w-2.5 h-2 -ml-[4px] bg-[#FF3B1F] clip-playhead" />
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[#FFBC42] font-bold">TC</span>
        <span className="text-[#73D2DE] font-semibold tracking-[0.14em] text-[11px] tabular-nums">
          {timecode}
        </span>
      </div>
    </div>
  );
};

export default TimelineScrubber;
