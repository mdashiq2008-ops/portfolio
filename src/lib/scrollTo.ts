import type Lenis from 'lenis';
import { prefersReducedMotion } from './motion';

let lenis: Lenis | null = null;
export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};
export const getLenis = () => lenis;

/** Smoothly scroll to a section, move keyboard focus there and keep the URL hash in sync. */
export function scrollToSection(id: string, options: { updateHash?: boolean } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = prefersReducedMotion();
  if (lenis && !reduce) {
    lenis.scrollTo(el, { offset: id === 'home' ? 0 : -8, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else {
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  if (options.updateHash !== false) history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
  return true;
}
