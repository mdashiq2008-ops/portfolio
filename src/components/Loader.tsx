import { useEffect, useRef, useState } from 'react';
import { intro, prefersReducedMotion } from '../lib/motion';

/** Opening transition: a counter runs to 100, then the black curtain lifts and the hero reveals. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [value, setValue] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const duration = reduce ? 250 : 1500;
    const start = performance.now();
    let raf = 0;
    let fontsReady = false;
    document.fonts.ready.then(() => (fontsReady = true));
    // Never let a slow font hold the page hostage.
    const fontTimeout = window.setTimeout(() => (fontsReady = true), 2500);

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setValue(Math.round(eased * 100));
      if (t < 1 || !fontsReady) {
        raf = requestAnimationFrame(step);
      } else if (!done.current) {
        done.current = true;
        setLeaving(true);
        document.documentElement.dataset.ready = 'true';
        intro.ready = true;
        window.setTimeout(onDone, reduce ? 0 : 1000);
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fontTimeout);
    };
  }, [onDone]);

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <span className="sr-only">Loading portfolio</span>
      <div className="loader-body" aria-hidden="true">
        <span className="loader-name">Mohammed Ashiq M</span>
        <span className="loader-count">{String(value).padStart(3, '0')}</span>
        <span className="loader-bar"><i style={{ transform: `scaleX(${value / 100})` }} /></span>
      </div>
    </div>
  );
}
