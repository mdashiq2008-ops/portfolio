import { Mail } from 'lucide-react';
import SplitTitle from '../SplitTitle';
import CircleCta from '../CircleCta';
import { profile } from '../../data/portfolio';

const links = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: 'GitHub', text: 'github.com/mdashiq2008-ops', href: profile.github, external: true },
  { label: 'LinkedIn', text: 'linkedin.com/in/mohammed-ashiq-392597399', href: profile.linkedin, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true"><i /><i /><i /></div>
      <SplitTitle id="contact-title" lines={['LET’S BUILD', 'WHAT’S NEXT.']} />

      <div className="contact-body">
        <ul className="contact-list">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="label">{l.label}</span>
                <span className="contact-text">{l.text}</span>
              </a>
            </li>
          ))}
          <li className="contact-loc">
            <span className="label">Location</span>
            <span className="contact-text">{profile.location}</span>
          </li>
        </ul>

        <div className="contact-cta">
          <CircleCta href={`mailto:${profile.email}`} size="lg" label={`Send an email to ${profile.email}`}>
            <Mail size={26} strokeWidth={1.3} aria-hidden="true" />
            <span className="cta-line">Send email</span>
          </CircleCta>
        </div>
      </div>
    </section>
  );
}
