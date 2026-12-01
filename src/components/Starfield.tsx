import { useEffect, useRef } from 'react';
import { scroll, smooth, prefersReducedMotion } from '../lib/motion';
import { subscribe } from '../lib/ticker';

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
  phase: number;
  speed: number;
}

/** Sparse drifting star field with scroll + pointer parallax. Pure 2D canvas, paused when the tab is hidden. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const count = w < 768 ? 46 : Math.min(150, Math.floor((w * h) / 13000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        z: 0.2 + Math.random() * 0.8,
        r: 0.4 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
      }));
      draw(0);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const drift = reduce ? 0 : t * 4 * s.z;
        const px = (s.x * w + smooth.x * -16 * s.z + w * 2) % w;
        const py = (((s.y * h - scroll.y * 0.12 * s.z - drift) % h) + h) % h;
        const tw = reduce ? 0.7 : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = tw * (0.25 + s.z * 0.6);
        ctx.fillStyle = '#f4f4f1';
        ctx.beginPath();
        ctx.arc(px, py, s.r * s.z, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    const unsubscribe = reduce ? () => undefined : subscribe((_dt, t) => draw(t));

    return () => {
      unsubscribe();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
