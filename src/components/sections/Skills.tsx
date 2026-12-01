import { lazy, Suspense, useRef, useState, type KeyboardEvent } from 'react';
import SplitTitle from '../SplitTitle';
import { skillGroups } from '../../data/portfolio';
import { prefersReducedMotion, webglAvailable } from '../../lib/motion';
import { useInView } from '../../hooks/useInView';

const SkillsScene = lazy(() => import('./SkillsScene'));

export default function Skills() {
  const [active, setActive] = useState(-1);
  const [near, nearView] = useInView<HTMLDivElement>({ margin: '30% 0px 30% 0px', once: true });
  const [stage, visible] = useInView<HTMLDivElement>({ once: false, margin: '0px', threshold: 0 });
  const [canRender] = useState(() => webglAvailable());
  const [still] = useState(() => prefersReducedMotion());
  // tabs[0] is "All", tabs[i + 1] is skillGroups[i]
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const wrapRef = near; // `near` loads the 3D chunk early; `stage` pauses rendering off-screen

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const total = skillGroups.length + 1;
    const n = (i + 1 + d + total) % total;
    setActive(n - 1);
    tabs.current[n]?.focus();
  };

  const shown = active < 0 ? skillGroups : [skillGroups[active]];

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <SplitTitle id="skills-title" lines={['TOOLS OF', 'INTELLIGENCE']} />

      <div className="skills-grid" ref={wrapRef}>
        {canRender && (
          <div className="skills-stage" ref={stage}>
            {nearView && (
              <Suspense fallback={null}>
                <SkillsScene active={active} onSelect={(g) => setActive((cur) => (cur === g ? -1 : g))} visible={visible} still={still} />
              </Suspense>
            )}
          </div>
        )}

        <div className="skills-panel glass">
          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            <button ref={(el) => { tabs.current[0] = el; }} type="button" role="tab" aria-selected={active < 0} tabIndex={active < 0 ? 0 : -1} onClick={() => setActive(-1)} onKeyDown={(e) => onKey(e, -1)}>All</button>
            {skillGroups.map((g, i) => (
              <button
                key={g.id}
                ref={(el) => { tabs.current[i + 1] = el; }}
                type="button"
                role="tab"
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="skills-list" role="tabpanel">
            {shown.map((g) => (
              <div key={g.id} className="skills-group">
                <h3 className="label">{g.label}</h3>
                <ul>{g.items.map((it) => <li className="chip" key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
