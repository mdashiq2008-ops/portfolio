import { useRef, useState, type KeyboardEvent } from 'react';
import { restaurant } from '../../data/portfolio';
import Tilt from '../Tilt';

type Facet = (typeof restaurant.facets)[number]['id'];

/** Hand-drawn, dashed chart sketches. They show the kind of chart used, never results. */
function Sketch({ kind }: { kind: Facet }) {
  switch (kind) {
    case 'clean':
      return (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} style={{ ['--i' as string]: i }} className="sk-in">
              <rect x={40 + (i % 3) * 6} y={46 + i * 36} width={120 - ((i * 37) % 40)} height="14" rx="3" className="sk-dash" />
              <rect x="290" y={46 + i * 36} width="150" height="14" rx="3" className="sk-solid" />
              <path d="M452 53 l5 5 l9 -11" className="sk-tick" transform={`translate(0 ${i * 36})`} />
            </g>
          ))}
          <path d="M190 150 H262 M252 140 l12 10 l-12 10" className="sk-arrow" />
        </g>
      );
    case 'cuisine':
      return (
        <g>
          {[360, 300, 250, 190, 150, 100, 70].map((w, i) => (
            <rect key={i} x="40" y={36 + i * 38} width={w} height="22" rx="3" className="sk-solid sk-in" style={{ ['--i' as string]: i }} />
          ))}
        </g>
      );
    case 'rating':
      return (
        <g>
          {[40, 78, 128, 176, 214, 176, 128, 78, 40].map((h, i) => (
            <rect key={i} x={50 + i * 44} y={260 - h} width="32" height={h} rx="2" className="sk-solid sk-up" style={{ ['--i' as string]: i }} />
          ))}
          <path d="M40 270 H450" className="sk-axis" />
        </g>
      );
    case 'price':
      return (
        <g>
          {[110, 190, 150, 90].map((h, i) => (
            <rect key={i} x={70 + i * 96} y={260 - h} width="70" height={h} rx="3" className="sk-dash sk-up" style={{ ['--i' as string]: i }} />
          ))}
          <path d="M40 270 H450" className="sk-axis" />
        </g>
      );
    case 'city':
      return (
        <g>
          {Array.from({ length: 28 }, (_, i) => {
            const cx = 70 + (i % 7) * 58;
            const cy = 64 + Math.floor(i / 7) * 64;
            const r = 6 + ((i * 7) % 5) * 3;
            return <circle key={i} cx={cx} cy={cy} r={r} className="sk-dash sk-pop" style={{ ['--i' as string]: i }} />;
          })}
        </g>
      );
  }
}

export default function Restaurant() {
  const [active, setActive] = useState<Facet>('clean');
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const facets = restaurant.facets;
  const current = facets.find((f) => f.id === active) ?? facets[0];

  const onKey = (e: KeyboardEvent, index: number) => {
    const next = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const f = facets[(index + next + facets.length) % facets.length];
    setActive(f.id);
    tabs.current[f.id]?.focus();
  };

  return (
    <article id="restaurant" className="project restaurant" aria-labelledby="rest-title">
      <header className="rest-head">
        <p className="label">Internship project, {restaurant.org}</p>
        <h3 id="rest-title" className="rest-title">RESTAURANT<br />DATA ANALYSIS</h3>
        <p className="rest-summary">{restaurant.summary}</p>
        <ul className="rest-stack" aria-label="Technology">{restaurant.stack.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
      </header>

      <Tilt className="sheet glass" max={2.5}>
        <div className="sheet-tabs" role="tablist" aria-label="Analysis steps" aria-orientation="vertical">
          {facets.map((f, i) => (
            <button
              key={f.id}
              ref={(el) => { tabs.current[f.id] = el; }}
              id={`tab-${f.id}`}
              role="tab"
              type="button"
              aria-selected={active === f.id}
              aria-controls="sheet-panel"
              tabIndex={active === f.id ? 0 : -1}
              onClick={() => setActive(f.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="sheet-panel" id="sheet-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
          <svg key={active} viewBox="0 0 480 300" className="sheet-plot" aria-hidden="true">
            <Sketch kind={active} />
          </svg>
          <p className="sheet-text">{current.text}</p>
          <p className="sheet-note">Sketch of the chart type for this step. It shows the approach, not results.</p>
        </div>
      </Tilt>
    </article>
  );
}
