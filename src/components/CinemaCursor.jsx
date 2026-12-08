import React, { useEffect, useRef, useState } from 'react';

const CinemaCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'action' | 'play' | 'drag' | 'hidden'
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isFinePointer && !prefersReduced;
  });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('cinema-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const updateTarget = (target) => {
      if (!target || !(target instanceof Element)) {
        setCursorLabel('');
        setCursorVariant('default');
        return;
      }

      if (target.closest('input, textarea, iframe')) {
        setCursorLabel('');
        setCursorVariant('hidden');
        return;
      }

      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        const mode = customEl.getAttribute('data-cursor') || '';
        if (mode === 'play') {
          setCursorLabel('PLAY ▸');
          setCursorVariant('play');
          return;
        }
        if (mode === 'drag') {
          setCursorLabel('DRAG ⇄');
          setCursorVariant('drag');
          return;
        }
        setCursorLabel(mode);
        setCursorVariant('action');
        return;
      }

      if (target.closest('a, button')) {
        setCursorLabel('');
        setCursorVariant('action');
        return;
      }

      setCursorLabel('');
      setCursorVariant('default');
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      updateTarget(e.target);
    };

    const handleMouseLeave = () => {
      setCursorVariant('hidden');
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('cinema-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isExpanded = cursorVariant === 'play' || cursorVariant === 'drag' || Boolean(cursorLabel);
  const isHidden = cursorVariant === 'hidden';

  return (
    <>
      {/* Exact Precision Center Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[1200] pointer-events-none -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#FF3B1F] transition-opacity duration-200 ${
          isHidden || isExpanded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Spring-Following Cinema Lens Ring / Action Badge */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[1199] pointer-events-none flex items-center justify-center rounded-full transition-[width,height,margin,background-color,border-color,opacity] duration-250 ease-out ${
          isHidden
            ? 'opacity-0 w-6 h-6 -ml-3 -mt-3'
            : cursorVariant === 'play'
              ? 'opacity-100 w-24 h-24 -ml-12 -mt-12 bg-[#FF3B1F] text-[#080709] border border-[#FFBC42] shadow-[0_0_40px_rgba(255,59,31,0.55)]'
              : cursorVariant === 'drag'
                ? 'opacity-100 w-24 h-24 -ml-12 -mt-12 bg-[#FFBC42] text-[#080709] border border-[#080709]/25 shadow-2xl'
                : cursorLabel
                  ? 'opacity-100 w-20 h-20 -ml-10 -mt-10 bg-[#73D2DE] text-[#080709] border border-[#080709]/20 shadow-xl'
                  : cursorVariant === 'action'
                    ? 'opacity-100 w-11 h-11 -ml-[22px] -mt-[22px] border border-[#FFBC42] bg-[#FFBC42]/12'
                    : 'opacity-85 w-8 h-8 -ml-4 -mt-4 border border-[#73D2DE]/65 mix-blend-difference'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
};

export default CinemaCursor;
