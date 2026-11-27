import { useEffect, useRef } from 'react';

export default function InteractionEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
        progress.style.transform = `scaleX(${Math.max(0, Math.min(1, amount))})`;
        frame = 0;
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    const motionPreference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!cursor || !motionPreference.matches) return;

    let activeElement: HTMLElement | null = null;
    const clearMagnet = (element: HTMLElement) => {
      element.style.removeProperty('--mag-x');
      element.style.removeProperty('--mag-y');
      element.style.removeProperty('--tilt-x');
      element.style.removeProperty('--tilt-y');
      element.style.removeProperty('--pointer-x');
      element.style.removeProperty('--pointer-y');
    };

    const handlePointerMove = (event: PointerEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('is-visible');

      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-magnetic]')
        : null;
      if (activeElement && activeElement !== target) {
        clearMagnet(activeElement);
        activeElement = null;
      }
      if (!target) {
        cursor.classList.remove('is-interactive');
        return;
      }

      activeElement = target;
      cursor.classList.add('is-interactive');
      const bounds = target.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      target.style.setProperty('--mag-x', `${((x - 0.5) * 8).toFixed(2)}px`);
      target.style.setProperty('--mag-y', `${((y - 0.5) * 7).toFixed(2)}px`);
      target.style.setProperty('--tilt-x', `${((0.5 - y) * 4).toFixed(2)}deg`);
      target.style.setProperty('--tilt-y', `${((x - 0.5) * 5).toFixed(2)}deg`);
      target.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
      target.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
    };

    const handlePointerLeave = () => {
      if (activeElement) clearMagnet(activeElement);
      activeElement = null;
      cursor.classList.remove('is-visible', 'is-interactive');
    };
    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) handlePointerLeave();
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', handlePointerLeave);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', handlePointerLeave);
      if (activeElement) clearMagnet(activeElement);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="scroll-progress">
        <span ref={progressRef} />
      </div>
      <div aria-hidden="true" className="custom-cursor" ref={cursorRef}>
        <span className="cursor-ring" />
        <span className="cursor-dot" />
      </div>
    </>
  );
}
