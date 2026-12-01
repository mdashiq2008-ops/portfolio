import { useEffect, useRef } from 'react';
import { pointer, hasFinePointer, prefersReducedMotion, makeSpring, springStep } from '../lib/motion';
import { subscribe } from '../lib/ticker';

/** Glowing cursor follower for mouse devices. The native cursor stays visible. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');
    const sx = makeSpring(-100);
    const sy = makeSpring(-100);
    let hover = false;

    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      hover = !!t?.closest('a, button, [role="tab"], [data-hover]');
      ring.current?.classList.toggle('is-hover', hover);
    };
    const leave = () => ring.current?.classList.add('is-away');
    const enter = () => ring.current?.classList.remove('is-away');
    const down = () => ring.current?.classList.add('is-down');
    const up = () => ring.current?.classList.remove('is-down');
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });

    const unsubscribe = subscribe((dt) => {
      const x = springStep(sx, pointer.cx, dt, 260, 26);
      const y = springStep(sy, pointer.cy, dt, 260, 26);
      if (ring.current) ring.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${pointer.cx}px, ${pointer.cy}px, 0)`;
    });

    return () => {
      unsubscribe();
      root.classList.remove('has-cursor');
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span /></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
