import { useEffect, useRef } from 'react';
import { scroll, prefersReducedMotion } from '../lib/motion';
import { subscribe } from '../lib/ticker';

/** Large type band that slides horizontally as you scroll, and drifts when idle. */
export default function Marquee({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    let offset = 0;
    const unsubscribe = subscribe((dt) => {
      const half = el.scrollWidth / 2;
      if (!half) return;
      offset += (24 + Math.abs(scroll.velocity) * 38) * dt * (reverse ? -1 : 1);
      const wrapped = ((offset % half) + half) % half;
      el.style.transform = `translate3d(${(-wrapped).toFixed(1)}px, 0, 0)`;
    });
    return unsubscribe;
  }, [reverse]);

  const row = words.map((w) => (
    <span className="marquee-item" key={w}>
      {w}
    </span>
  ));

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={track}>
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
