import { useEffect } from 'react';
import Hero from '../components/hero/Hero';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Contact from '../components/sections/Contact';
import Footer from '../components/sections/Footer';
import Marquee from '../components/Marquee';
import { scrollToSection } from '../lib/scrollTo';

const BAND = ['PYTHON', 'GENERATIVE AI', 'RAG', 'HYBRID SEARCH', 'DOCUMENT INTELLIGENCE'];

export default function Home() {
  // Honour deep links such as /#projects once the page has laid out.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => scrollToSection(id, { updateHash: false }), 2600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Marquee words={BAND} />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
