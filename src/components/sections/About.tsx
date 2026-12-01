import SplitTitle from '../SplitTitle';
import Tilt from '../Tilt';
import { aboutParagraphs, profile } from '../../data/portfolio';
import { useParallax } from '../../hooks/useParallax';

export default function About() {
  const ghost = useParallax<HTMLDivElement>(-0.18);

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about-ghost" aria-hidden="true" ref={ghost}>AI</div>

      <SplitTitle id="about-title" lines={['BEHIND', 'THE', 'INTELLIGENCE']} />

      <div className="about-body">
        <div className="about-copy">
          <p className="about-lead">{aboutParagraphs[0]}</p>
          <p>{aboutParagraphs[1]}</p>
          <p>{aboutParagraphs[2]}</p>
        </div>

        <div className="about-panels">
          <Tilt className="glass about-panel">
            <span className="label">Studying</span>
            <strong>{profile.degree}</strong>
            <span>{profile.school}</span>
            <span>{profile.year}, expected graduation {profile.graduation}</span>
          </Tilt>
          <Tilt className="glass about-panel">
            <span className="label">Interests</span>
            <strong>RAG systems, hybrid search, machine learning</strong>
          </Tilt>
          <Tilt className="glass about-panel">
            <span className="label">Based in</span>
            <strong>{profile.location}</strong>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
