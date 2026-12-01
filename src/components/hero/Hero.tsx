import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import Clock from '../Clock';
import CircleCta from '../CircleCta';
import HeroHeadline from './HeroHeadline';
import HeroFallback from './HeroFallback';
import { profile } from '../../data/portfolio';
import { prefersReducedMotion, renderQuality, webglAvailable } from '../../lib/motion';
import { scrollToSection } from '../../lib/scrollTo';

const HeroScene = lazy(() => import('./HeroScene'));

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn('3D scene unavailable, showing static artwork.', error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [canRender] = useState(() => webglAvailable());
  const [quality] = useState(() => renderQuality());
  const [still] = useState(() => prefersReducedMotion());

  // Stop rendering while the hero is off-screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = (
    <div className="hero-figure"><HeroFallback /></div>
  );

  return (
    <section id="home" ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hud hud-tl">
        <span>{profile.name.toUpperCase()}</span>
        <span>CHENNAI / INDIA</span>
      </div>
      <div className="hud hud-tr">
        <span>AI ENGINEER PORTFOLIO</span>
        <span>LOCAL TIME <Clock /></span>
      </div>

      <HeroHeadline />

      <div className={`hero-stage ${sceneReady ? 'is-ready' : ''}`}>
        {canRender ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <HeroScene active={visible} quality={quality} still={still} onReady={() => setSceneReady(true)} />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
      </div>

      <div className="hero-id">
        <p>MOHAMMED ASHIQ M</p>
        <p>AI ENGINEER</p>
        <p>PYTHON DEVELOPER</p>
        <p>GENERATIVE AI</p>
      </div>

      <div className="hero-claim">
        <p>BUILDING INTELLIGENT SYSTEMS</p>
        <p>CREATING PRACTICAL AI APPLICATIONS</p>
      </div>

      <div className="hero-cta">
        <CircleCta href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} label="Let's talk: go to the contact section">
          LET&apos;S TALK
        </CircleCta>
      </div>
    </section>
  );
}
