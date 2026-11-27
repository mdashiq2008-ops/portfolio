import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Github,
  MapPin,
  MoveUpRight,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { certifications, nexusTechnologies, profile, skills } from '../data/portfolio';

const HeroScene = lazy(() => import('../components/HeroScene'));

const experience = [
  { role: 'Data Analytics Intern', company: 'Cognifyz Technologies' },
  { role: 'Machine Learning Intern', company: 'Saiket Systems' },
];

const localTimeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
});

function LocalClock() {
  const [time, setTime] = useState(() => localTimeFormatter.format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(localTimeFormatter.format(new Date()));
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span aria-label={`Local time ${time}`}>{time}</span>;
}

function SectionHeading({ index, title, note }: { index: string; title: string; note: string }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index} / 05</span>
      <h2>{title}<span className="heading-period">.</span></h2>
      <p>{note}</p>
    </div>
  );
}

function HeroVisual() {
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setTimeout(() => setEnableWebGL(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-label="Procedural black chrome AI android bust"
      className="hero-visual"
      role="img"
    >
      {enableWebGL && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <section aria-labelledby="hero-title" className="hero section-shell" id="top">
        <div className="hero-meta">
          <div><strong>MOHAMMED ASHIQ M</strong><span>CHENNAI / INDIA</span></div>
          <div><strong>AI ENGINEER PORTFOLIO</strong><span>LOCAL TIME / <LocalClock /></span></div>
        </div>
        <div className="hero-title-wrap">
          <h1 className="hero-title" id="hero-title">
            <span>ENGINEERING</span>
            <span>INTELLIGENCE</span>
          </h1>
        </div>
        <div className="hero-visual-wrap"><HeroVisual /></div>
        <p className="hero-note hero-note-left">COMPUTER SCIENCE<br />+ ARTIFICIAL INTELLIGENCE</p>
        <p className="hero-note hero-note-right">BUILDING INTELLIGENT SYSTEMS<br />CREATING PRACTICAL AI APPLICATIONS</p>
        <div className="hero-bottom">
          <span>ASPIRING AI ENGINEER <i>/</i> PYTHON DEVELOPER <i>/</i> GENERATIVE AI</span>
          <span>INDEPENDENT THINKING / USEFUL SOFTWARE</span>
        </div>
        <a aria-label="Let's talk — jump to contact" className="hero-contact" data-magnetic href="#contact">
          <span>LET&apos;S<br />TALK</span><ArrowUpRight size={17} />
        </a>
        <a aria-label="Scroll to about" className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={13} /></a>
      </section>

      <section className="content-section section-shell" id="about">
        <SectionHeading index="01" note="A little context" title="Behind the intelligence" />
        <div className="about-grid">
          <Reveal><p className="about-statement">I like making complex ideas <em>clear, useful,</em> and real.</p></Reveal>
          <Reveal delay={100}>
            <div className="about-copy">
              <p>I&apos;m pursuing a B.Sc. in Computer Science with Artificial Intelligence at The New College, Chennai. My interests sit where software engineering meets practical AI: Python applications, generative AI, retrieval-augmented generation, and data analytics.</p>
              <p>Recently, I built a local document question-answering system that combines multiple retrieval techniques and returns answers grounded in source passages. Projects like this keep me curious about the work behind the interface — data preparation, evaluation, and thoughtful system design.</p>
              <p>I&apos;m early in my engineering journey and motivated by a simple question: can this solve a real problem, and can I make it work better?</p>
              <a className="text-link" href="#experience">More about my background <ArrowRight size={16} /></a>
            </div>
          </Reveal>
        </div>
        <div className="about-footnote"><span><Braces size={16} /> COMPUTER SCIENCE + AI</span><span>SECOND YEAR · EXPECTED 2028</span></div>
      </section>

      <section className="content-section projects-section section-shell" id="work">
        <SectionHeading index="02" note="Selected work" title="Selected engineering works" />
        <Reveal className="project-feature">
          <article className="project-card project-nexus" data-magnetic>
            <div className="project-head">
              <span className="project-number">01 — DOCUMENT INTELLIGENCE</span>
              <Link aria-label="Open NEXUS RAG V2 case study" className="round-link" to="/projects/nexus-rag"><MoveUpRight size={19} /></Link>
            </div>
            <div className="project-main">
              <div className="project-description">
                <h3>NEXUS <span>RAG V2</span></h3>
                <p>A local-first document intelligence app. Ask questions across PDFs and get grounded answers with page-level citations.</p>
                <ul className="project-highlights">
                  <li>Hybrid retrieval: BM25 + dense search</li>
                  <li>Reciprocal Rank Fusion and cross-encoder reranking</li>
                  <li>Local inference, PDF extraction, OCR, and citations</li>
                </ul>
                <div className="project-links">
                  <Link className="text-link" to="/projects/nexus-rag">Explore case study <ArrowRight size={16} /></Link>
                  <a aria-label="NEXUS RAG V2 on GitHub (opens in a new tab)" className="github-link" href={`${profile.github}/nexus-rag`} rel="noreferrer" target="_blank"><Github size={17} /> Source</a>
                </div>
              </div>
              <div className="benchmark-panel">
                <span className="benchmark-label">RETRIEVAL EVALUATION</span>
                <strong>0.850</strong>
                <span className="benchmark-name">Recall@5 <span>with reranking</span></span>
                <div className="benchmark-rule"><i /></div>
                <span className="benchmark-foot">50-question benchmark</span>
                <span className="benchmark-mark" aria-hidden="true">N/02</span>
              </div>
            </div>
            <div className="project-tech-row">
              <span>BUILT WITH</span>
              <div>{nexusTechnologies.slice(0, 7).map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div>
            </div>
          </article>
        </Reveal>
        <Reveal className="secondary-project" delay={90}>
          <article className="project-card project-secondary" data-magnetic>
            <div className="project-head">
              <span className="project-number">02 — DATA ANALYTICS · INTERNSHIP</span>
              <a aria-label="Cognifyz Technologies website" className="round-link small-round-link" href="https://cognifyz.com/" rel="noreferrer" target="_blank"><MoveUpRight size={17} /></a>
            </div>
            <div className="secondary-project-body">
              <div>
                <h3>Restaurant data<br />analysis</h3>
                <p>Exploring a restaurant dataset through cleaning, analysis, and visualization as part of my Cognifyz Technologies internship.</p>
              </div>
              <div className="analysis-topics">
                <span>AREAS EXPLORED</span>
                <p>Cuisine distribution <i>·</i> Ratings <i>·</i> Price range <i>·</i> City insights <i>·</i> Data visualization</p>
              </div>
            </div>
            <div className="project-tech-row">
              <span>TOOLS</span><div>{['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Excel'].map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="content-section experience-section section-shell" id="experience">
        <SectionHeading index="03" note="Learning by doing" title="The engineering journey" />
        <div className="experience-layout">
          <Reveal><p className="experience-intro">Early career.<br /><em>Real work. More to learn.</em></p></Reveal>
          <div className="experience-list">
            {experience.map((item, index) => (
              <Reveal delay={index * 100} key={item.company}>
                <article className="experience-item">
                  <span className="experience-index">0{index + 1}</span>
                  <div><h3>{item.role}</h3><p>{item.company}</p></div>
                  <span className="experience-type">INTERNSHIP</span>
                </article>
              </Reveal>
            ))}
            <p className="experience-note">Role titles and organizations are listed without unverified dates or responsibilities.</p>
          </div>
        </div>
      </section>

      <section className="content-section capabilities-section section-shell" id="capabilities">
        <SectionHeading index="04" note="Tools I work with" title="Tools of intelligence" />
        <div className="skills-grid">
          {skills.map((group, index) => (
            <Reveal delay={index * 70} key={group.name}>
              <article className="skill-group" data-magnetic>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.name}</h3>
                <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section education-section section-shell" id="education">
        <SectionHeading index="05" note="Foundations & continued learning" title="Education & learning" />
        <div className="education-grid">
          <Reveal>
            <article className="education-card">
              <span className="education-eyebrow">CURRENTLY STUDYING</span>
              <h3>B.Sc. Computer Science<br /><span>with Artificial Intelligence</span></h3>
              <p>The New College <i>·</i> Chennai</p>
              <span className="education-year">EXPECTED GRADUATION <b>2028</b></span>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <div className="certifications">
              <span className="education-eyebrow">CERTIFICATIONS & LEARNING</span>
              <ul>{certifications.map((cert) => <li key={cert}><span>{cert}</span></li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-top"><span>HAVE SOMETHING INTERESTING IN MIND?</span><span>CHENNAI, IN <MapPin size={14} /></span></div>
            <div className="contact-body">
              <h2>Let&apos;s make<br /><em>something matter.</em></h2>
              <div className="contact-action">
                <p>Open to internship opportunities, thoughtful collaborations, and conversations about building useful technology.</p>
                <a aria-label="Start an email conversation" className="button button-primary contact-circle" data-magnetic href={`mailto:${profile.email}`}>
                  <span>LET&apos;S<br />BUILD<br />WHAT&apos;S NEXT</span><ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="contact-bottom">
              <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={15} /></a>
              <span>NO FORMS. JUST A DIRECT EMAIL.</span>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default HomePage;
