import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion, scroll, smooth } from '../../lib/motion';
import { subscribe } from '../../lib/ticker';

const MAIN = ['ENGINEERING', 'INTELLIGENCE'];
const ALT = ['BUILDING', 'THE FUTURE'];

/**
 * Giant condensed headline that is measured to fill the hero width exactly (any font, any screen).
 * Every ~8s it wipes to the alternate line and back. Reduced motion keeps the main line only.
 */
export default function HeroHeadline() {
  const outer = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [fs, setFs] = useState(0);
  const [alt, setAlt] = useState(false);

  const fit = () => {
    const el = outer.current;
    const pr = probe.current;
    if (!el || !pr) return;
    const unit = pr.getBoundingClientRect().width / 100; // width of the longest word per 1px of font-size
    if (!unit) return;
    const byWidth = el.clientWidth / unit;
    const hero = el.closest('.hero') as HTMLElement | null;
    const byHeight = hero ? ((hero.clientHeight * 0.56) / (2 * 0.8)) : byWidth;
    setFs(Math.floor(Math.min(byWidth, byHeight)));
  };

  useLayoutEffect(fit, []);
  useEffect(() => {
    window.addEventListener('resize', fit);
    document.fonts.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timer = 0;
    const schedule = (showAlt: boolean) => {
      timer = window.setTimeout(() => {
        setAlt(!showAlt);
        schedule(!showAlt);
      }, showAlt ? 3800 : 8200);
    };
    // First swap only after the intro has played.
    timer = window.setTimeout(() => schedule(false), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  // Depth: the type drifts against the pointer and rises slower than the page.
  useEffect(() => {
    const el = outer.current;
    if (!el || prefersReducedMotion()) return;
    return subscribe(() => {
      el.style.transform = `translate3d(${(smooth.x * -14).toFixed(2)}px, ${(scroll.y * 0.22 + smooth.y * -6).toFixed(2)}px, 0)`;
    });
  }, []);

  const phrase = (lines: string[], on: boolean, hidden: boolean) => (
    <span className={`hl-phrase ${on ? 'is-on' : ''}`} aria-hidden={hidden || undefined}>
      {lines.map((line, i) => (
        <span className="hl-line" key={line} style={{ ['--d' as string]: `${i * 140}ms` }}>
          <span className="hl-text">{line}</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="headline-wrap" ref={outer}>
      <span ref={probe} className="hl-probe" aria-hidden="true">INTELLIGENCE</span>
      <h1 className="headline" style={{ fontSize: fs ? `${fs}px` : undefined, opacity: fs ? 1 : 0 }}>
        <span className="sr-only">Engineering Intelligence</span>
        {phrase(MAIN, !alt, true)}
        {phrase(ALT, alt, true)}
      </h1>
    </div>
  );
}
