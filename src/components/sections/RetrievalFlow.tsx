import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { flowNodes } from '../../data/portfolio';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useMedia';

/** Which stage each node belongs to; nodes in the same stage light up together. */
const STAGE: Record<string, number> = { query: 0, bm25: 1, dense: 1, rrf: 2, rerank: 3, llm: 4, cite: 5 };
const LAST = 5;
const EDGES: [string, string][] = [
  ['query', 'bm25'], ['query', 'dense'], ['bm25', 'rrf'], ['dense', 'rrf'], ['rrf', 'rerank'], ['rerank', 'llm'], ['llm', 'cite'],
];

interface Path { key: string; d: string; to: string }

/**
 * Interactive hybrid-retrieval architecture. The same diagram plays the search flow:
 * a question fans out to keyword + meaning search, fuses, reranks, answers and cites.
 * Click any stage to inspect it. Connectors are measured from the real node positions, so it re-flows on any screen.
 */
export default function RetrievalFlow() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [paths, setPaths] = useState<Path[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [step, setStep] = useState(reduce ? LAST : -1);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState('rerank');
  const [wrap, inView] = useInView<HTMLDivElement>({ margin: '0px 0px -25% 0px' });

  const measure = useCallback(() => {
    const c = box.current;
    if (!c) return;
    const cr = c.getBoundingClientRect();
    const out: Path[] = [];
    for (const [a, b] of EDGES) {
      const ea = refs.current[a];
      const eb = refs.current[b];
      if (!ea || !eb) continue;
      const ra = ea.getBoundingClientRect();
      const rb = eb.getBoundingClientRect();
      let d: string;
      if (rb.left > ra.right - 4) {
        const x1 = ra.right - cr.left; const y1 = ra.top + ra.height / 2 - cr.top;
        const x2 = rb.left - cr.left; const y2 = rb.top + rb.height / 2 - cr.top;
        const k = Math.max(24, (x2 - x1) / 2);
        d = `M${x1} ${y1} C${x1 + k} ${y1} ${x2 - k} ${y2} ${x2} ${y2}`;
      } else {
        const x1 = ra.left + ra.width / 2 - cr.left; const y1 = ra.bottom - cr.top;
        const x2 = rb.left + rb.width / 2 - cr.left; const y2 = rb.top - cr.top;
        const k = Math.max(18, (y2 - y1) / 2);
        d = `M${x1} ${y1} C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`;
      }
      out.push({ key: `${a}-${b}`, d, to: b });
    }
    setPaths(out);
    setSize({ w: cr.width, h: cr.height });
  }, []);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    const c = box.current;
    if (!c) return;
    const ro = new ResizeObserver(measure);
    ro.observe(c);
    document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  // Autoplay once when the diagram scrolls into view.
  useEffect(() => {
    if (inView && !reduce) {
      setStep(-1);
      setPlaying(true);
    }
  }, [inView, reduce]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= LAST) {
          window.clearInterval(id);
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [playing]);

  // While playing, the detail panel follows the flow.
  useEffect(() => {
    if (!playing || step < 0) return;
    const lead = flowNodes.filter((n) => STAGE[n.id] === step).pop();
    if (lead) setSelected(lead.id);
  }, [step, playing]);

  const replay = () => {
    setStep(-1);
    window.setTimeout(() => setPlaying(true), 60);
  };

  const pick = (id: string) => {
    setPlaying(false);
    setStep(STAGE[id]);
    setSelected(id);
  };

  const current = flowNodes.find((n) => n.id === selected) ?? flowNodes[0];

  return (
    <div className="flow" ref={wrap}>
      <div className="flow-head">
        <h3 className="flow-title">How a question becomes a cited answer</h3>
        <button type="button" className="btn-line flow-replay" onClick={replay} disabled={reduce}>
          <RotateCcw size={15} aria-hidden="true" /> Replay
        </button>
      </div>

      <div className="flow-map" ref={box}>
        <svg className="flow-wires" width={size.w} height={size.h} viewBox={`0 0 ${size.w || 1} ${size.h || 1}`} aria-hidden="true">
          {paths.map((p) => {
            const lit = step >= STAGE[p.to];
            return (
              <g key={p.key}>
                <path d={p.d} className="wire" />
                {lit && <path d={p.d} className="wire wire-lit" />}
                {playing && step === STAGE[p.to] && !reduce && (
                  <circle r="4" className="packet">
                    <animateMotion key={`${p.key}-${step}`} dur="0.85s" fill="freeze" path={p.d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {flowNodes.map((n) => {
          const lit = step >= STAGE[n.id];
          return (
            <button
              key={n.id}
              ref={(el) => { refs.current[n.id] = el; }}
              type="button"
              className={`flow-node n-${n.id} ${lit ? 'is-lit' : ''} ${selected === n.id ? 'is-selected' : ''}`}
              aria-pressed={selected === n.id}
              onClick={() => pick(n.id)}
            >
              <span className="flow-node-label">{n.label}</span>
              <span className="flow-node-tech">{n.tech}</span>
            </button>
          );
        })}
      </div>

      <div className="flow-detail glass" aria-live="polite">
        <strong>{current.label}</strong>
        <span className="label">{current.tech}</span>
        <p>{current.text}</p>
      </div>
    </div>
  );
}
