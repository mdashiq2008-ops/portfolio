import { ArrowUp } from 'lucide-react';
import Marquee from '../Marquee';
import { profile } from '../../data/portfolio';
import { scrollToSection } from '../../lib/scrollTo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Marquee words={['MOHAMMED ASHIQ M', 'AI ENGINEER', 'PYTHON DEVELOPER', 'CHENNAI']} reverse />
      <div className="footer-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Three.js and TypeScript.</p>
        <button type="button" className="btn-line" onClick={() => scrollToSection('home')}>
          <ArrowUp size={15} aria-hidden="true" /> Back to top
        </button>
      </div>
    </footer>
  );
}
