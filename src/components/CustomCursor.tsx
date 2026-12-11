import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hoveringInteractive = false;
    let visible = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [data-cursor="interactive"]')
      );
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const update = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (innerRef.current) {
        innerRef.current.style.opacity = visible ? '1' : '0';
        innerRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0) scale(${
          hoveringInteractive ? 1.5 : 1
        })`;
      }

      if (outerRef.current) {
        outerRef.current.style.opacity = visible ? (hoveringInteractive ? '0.95' : '0.6') : '0';
        outerRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${
          hoveringInteractive ? 1.35 : 1
        })`;
      }

      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[#00E5FF]/65 pointer-events-none z-[100] transition-opacity duration-150 will-change-transform shadow-[0_0_18px_rgba(139,92,246,0.32)]"
        style={{ opacity: 0 }}
      />
      <div
        ref={innerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] pointer-events-none z-[100] will-change-transform shadow-[0_0_10px_rgba(0,229,255,0.9)]"
        style={{ opacity: 0 }}
      />
    </>
  );
}
