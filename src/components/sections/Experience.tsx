import { useEffect, useRef } from 'react';
import SplitTitle from '../SplitTitle';
import { certifications, experience, profile } from '../../data/portfolio';
import { clamp, prefersReducedMotion } from '../../lib/motion';
import { subscribe } from '../../lib/ticker';
import { scrollToSection } from '../../lib/scrollTo';
import { useInView } from '../../hooks/useInView';

function Entry({ item, side }: { item: (typeof experience)[number]; side: 'l' | 'r' }) {
  const [ref, inView] = useInView<HTMLLIElement>({ margin: '0px 0px -18% 0px' });
  return (
    <li ref={ref} className={`tl-item ${side === 'l' ? 'is-left' : 'is-right'} ${inView ? 'is-in' : ''}`}>
      <span className="tl-marker" aria-hidden="true" />
      <div className="tl-card">
        <h3>{item.role}</h3>
        <p className="tl-org">{item.org}</p>
        {item.link && (
          <a
            className="tl-link"
            href={`#${item.link.target}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(item.link!.target);
            }}
          >
            {item.link.label}
          </a>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  const line = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  // The timeline draws itself as you scroll through it.
  useEffect(() => {
    const el = line.current;
    const f = fill.current;
    if (!el || !f) return;
    if (prefersReducedMotion()) {
      f.style.transform = 'scaleY(1)';
      return;
    }
    return subscribe(() => {
      const r = el.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.62 - r.top) / r.height, 0, 1);
      f.style.transform = `scaleY(${p.toFixed(3)})`;
    });
  }, []);

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <SplitTitle id="experience-title" lines={['THE', 'ENGINEERING', 'JOURNEY']} />

      <div className="timeline" ref={line}>
        <div className="tl-rail" aria-hidden="true"><span ref={fill} /></div>
        <ol>
          {experience.map((item, i) => <Entry key={item.id} item={item} side={i % 2 === 0 ? 'r' : 'l'} />)}
        </ol>
      </div>

      <div className="edu">
        <div className="edu-main">
          <h3 className="edu-kicker">Education</h3>
          <p className="edu-big" aria-label="B.Sc.">B.Sc.</p>
          <p className="edu-degree">{profile.degree.replace('B.Sc. ', '')}</p>
          <p className="edu-meta">{profile.school}</p>
          <p className="edu-meta">{profile.year}, expected graduation {profile.graduation}</p>
        </div>

        <div className="certs">
          <h3 className="edu-kicker">Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <span className="cert-name">{c.name}</span>
                {c.issuer && <span className="cert-issuer">{c.issuer}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
