import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Tilt from '../Tilt';
import Magnetic from '../Magnetic';
import DocumentScan from './DocumentScan';
import RetrievalFlow from './RetrievalFlow';
import { nexus } from '../../data/portfolio';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useMedia';
import { easeOutCubic } from '../../lib/motion';

const R = 92;
const C = 2 * Math.PI * R;

function Benchmark() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setT(1);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1800);
      setT(easeOutCubic(p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);

  const v = nexus.benchmark.value;
  return (
    <Tilt className="bench glass" max={7}>
      <div ref={ref} className="bench-ring" role="img" aria-label={`${nexus.benchmark.metric} ${v.toFixed(3)}. ${nexus.benchmark.note}`}>
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r={R} className="ring-track" />
          <circle cx="110" cy="110" r={R} className="ring-fill" strokeDasharray={C} strokeDashoffset={C * (1 - v * t)} transform="rotate(-90 110 110)" />
        </svg>
        <span className="bench-value" aria-hidden="true">{(v * t).toFixed(3)}</span>
      </div>
      <div className="bench-meta">
        <strong>{nexus.benchmark.metric}</strong>
        <p>{nexus.benchmark.note}</p>
      </div>
    </Tilt>
  );
}

export default function Nexus() {
  return (
    <article id="nexus" className="project nexus" aria-labelledby="nexus-title">
      <header className="nexus-head">
        <Tilt className="nexus-title-wrap" max={3}>
          <p className="label">Project, local document intelligence</p>
          <h3 id="nexus-title" className="nexus-title">{nexus.title}</h3>
        </Tilt>
        <p className="nexus-summary">{nexus.summary}</p>
      </header>

      <div className="nexus-grid">
        <section aria-label="Document processing"><DocumentScan /></section>
        <Benchmark />
      </div>

      <RetrievalFlow />

      <div className="stack">
        <h4 className="stack-title">Technology</h4>
        <div className="stack-groups">
          {nexus.stack.map((g) => (
            <div key={g.group} className="stack-group">
              <span className="label">{g.group}</span>
              <ul>{g.items.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>

      <Magnetic strength={0.12} radius={60} className="gh-wrap">
        <a className="gh-cta" href={nexus.repo} target="_blank" rel="noopener noreferrer">
          <span className="gh-text">View NEXUS RAG V2 on GitHub</span>
          <ArrowUpRight className="gh-arrow" size={64} strokeWidth={1.2} aria-hidden="true" />
        </a>
      </Magnetic>
    </article>
  );
}
