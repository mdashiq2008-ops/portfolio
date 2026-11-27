import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand />
          <p className="footer-note">Building useful things, one thoughtful iteration at a time.</p>
        </div>
        <div className="footer-right">
          <a className="footer-email" href={`mailto:${profile.email}`}>
            {profile.email}<ArrowUpRight size={15} />
          </a>
          <div className="social-links">
            <a aria-label="GitHub profile" href={profile.github} rel="noreferrer" target="_blank"><Github size={17} /></a>
            <a aria-label="LinkedIn profile" href={profile.linkedin} rel="noreferrer" target="_blank"><Linkedin size={17} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Mohammed Ashiq M</span>
        <span>Designed &amp; built with care <span aria-hidden="true" className="footer-dot">●</span> Chennai, India</span>
      </div>
    </footer>
  );
}
