import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import { subscribe } from '../lib/ticker';

/** Moves an element vertically relative to its parent's distance from the viewport centre. */
export function useParallax<T extends HTMLElement>(speed = 0.15) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || prefersReducedMotion()) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '20% 0px' });
    io.observe(parent);
    const off = subscribe(() => {
      if (!visible) return;
      const r = parent.getBoundingClientRect();
      const c = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(c * speed).toFixed(1)}px, 0)`;
    });
    return () => {
      off();
      io.disconnect();
    };
  }, [speed]);
  return ref;
}
