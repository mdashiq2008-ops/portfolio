/** Shared, mutable motion state read by DOM effects and by the WebGL scenes (no React re-renders). */

export const pointer = {
  /** Raw pointer, -1..1 from the viewport centre. */
  x: 0,
  y: 0,
  /** Client pixels. */
  cx: -999,
  cy: -999,
  /** performance.now() of the last real pointer or touch movement. */
  last: 0,
};

/** Spring-smoothed copy of the pointer, updated once per frame in App. */
export const smooth = { x: 0, y: 0 };

export const scroll = {
  y: 0,
  /** 0..1 progress through the first viewport. */
  hero: 0,
  /** Pixels per frame, smoothed. */
  velocity: 0,
};

export const intro = { ready: false };

export interface Spring {
  x: number;
  v: number;
}

export const makeSpring = (x = 0): Spring => ({ x, v: 0 });

/** Semi-implicit damped spring. Returns the new position. */
export function springStep(s: Spring, target: number, dt: number, stiffness = 140, damping = 18): number {
  const a = stiffness * (target - s.x) - damping * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
  return s.x;
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Lower-powered devices get a lighter 3D budget. */
export function renderQuality(): 'high' | 'low' {
  if (typeof window === 'undefined') return 'low';
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  return coarse || cores <= 4 || window.innerWidth < 768 ? 'low' : 'high';
}
