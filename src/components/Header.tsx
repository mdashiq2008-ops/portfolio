import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand';
import CommandMenu from './CommandMenu';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Home', href: '/#top' },
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#capabilities' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const observedSections = links
      .map(({ href }) => document.getElementById(href.split('#')[1]))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <header className={`site-header${location.pathname === '/' ? ' on-hero' : ' on-page'}`}>
      <div className="header-inner">
        <Brand />
        <nav
          aria-label="Main navigation"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map(({ label, href }) => (
            <a
              aria-current={activeSection === href.slice(2) ? 'location' : undefined}
              className={activeSection === href.slice(2) ? 'is-active' : undefined}
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <Link className="mobile-contact" onClick={closeMenu} to="/#contact">
            Get in touch <ArrowUpRight size={15} />
          </Link>
        </nav>
        <div className="header-actions">
          <CommandMenu />
          <ThemeToggle />
          {location.pathname === '/projects/nexus-rag' ? (
            <NavLink className="header-cta" data-magnetic to="/#work">All work <ArrowUpRight size={15} /></NavLink>
          ) : (
            <a className="header-cta" data-magnetic href="/#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          )}
        </div>
        <button
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle icon-button"
          data-magnetic
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
