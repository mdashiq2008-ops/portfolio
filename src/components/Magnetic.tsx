import { useEffect, useRef, type ReactNode } from 'react';
import { makeSpring, prefersReducedMotion, springStep, hasFinePointer } from '../lib/motion';
import { subscribe } from '../lib/ticker';

interface MagneticProps {
  children: ReactNode;
  /** Fraction of the pointer offset the element follows. */
  strength?: number;
  /** Extra px around the element where the pull starts. */
  radius?: number;
  className?: string;
}

/**
 * Wraps a control so it is pulled toward the pointer with spring physics.
 * Children marked [data-magnet-inner] move a little further for a layered feel.
 */
export default function Magnetic({ children, strength = 0.32, radius = 70, className }: MagneticProps) {
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const inner = el.querySelector<HTMLElement>('[data-magnet-inner]');
    const sx = makeSpring();
    const sy = makeSpring();
    let tx = 0;
    let ty = 0;
    let active = false;
    let settled = true;

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const reach = Math.max(r.width, r.height) / 2 + radius;
      active = Math.hypot(dx, dy) < reach;
      tx = active ? dx * strength : 0;
      ty = active ? dy * strength : 0;
      if (active) settled = false;
    };
    window.addEventListener('pointermove', move, { passive: true });

    const unsubscribe = subscribe((dt) => {
      if (settled) return;
      const x = springStep(sx, tx, dt, 170, 13);
      const y = springStep(sy, ty, dt, 170, 13);
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (inner) inner.style.transform = `translate3d(${(x * 0.35).toFixed(2)}px, ${(y * 0.35).toFixed(2)}px, 0)`;
      if (!active && Math.abs(x) < 0.05 && Math.abs(y) < 0.05 && Math.abs(sx.v) < 0.05 && Math.abs(sy.v) < 0.05) {
        settled = true;
        el.style.transform = '';
        if (inner) inner.style.transform = '';
      }
    });

    return () => {
      unsubscribe();
      window.removeEventListener('pointermove', move);
    };
  }, [strength, radius]);

  return (
    <span ref={wrap} className={`magnetic ${className ?? ''}`}>
      {children}
    </span>
  );
}
