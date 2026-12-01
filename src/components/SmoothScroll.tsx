import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { smooth, pointer, scroll, prefersReducedMotion, clamp } from '../lib/motion';
import { subscribe } from '../lib/ticker';
import { setLenis } from '../lib/scrollTo';

/**
 * Owns the global input state: smooth scrolling (Lenis, native scrolling is never blocked),
 * scroll progress, and the pointer/touch position used by the cursor, headline and 3D scenes.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;
    if (!prefersReducedMotion()) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      setLenis(lenis);
    }

    let prevY = window.scrollY;
    const onScroll = () => {
      scroll.y = window.scrollY;
      scroll.hero = clamp(scroll.y / window.innerHeight, 0, 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setPointer = (cx: number, cy: number) => {
      pointer.cx = cx;
      pointer.cy = cy;
      pointer.x = (cx / window.innerWidth) * 2 - 1;
      pointer.y = (cy / window.innerHeight) * 2 - 1;
      pointer.last = performance.now();
    };
    const onMove = (e: PointerEvent) => setPointer(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) setPointer(t.clientX, t.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });

    const unsubscribe = subscribe((dt, time) => {
      lenis?.raf(time * 1000);
      const k = 1 - Math.exp(-dt * 6);
      smooth.x += (pointer.x - smooth.x) * k;
      smooth.y += (pointer.y - smooth.y) * k;
      const dy = scroll.y - prevY;
      prevY = scroll.y;
      scroll.velocity += (dy - scroll.velocity) * (1 - Math.exp(-dt * 8));
    });

    return () => {
      unsubscribe();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
