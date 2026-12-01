import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { navItems, profile } from '../data/portfolio';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { getLenis, scrollToSection } from '../lib/scrollTo';

const ids = navItems.map((n) => n.id);

export default function Header() {
  const active = useScrollSpy(ids);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !link) return;
    setIndicator({ left: link.offsetLeft, width: link.offsetWidth, ready: true });
  }, [active]);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (open) {
      // Let the menu release its scroll lock before moving the page.
      setOpen(false);
      window.setTimeout(() => scrollToSection(id), 80);
    } else {
      scrollToSection(id);
    }
  };

  // Mobile menu: lock scroll, trap focus, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    const menu = menuRef.current;
    const focusables = () => Array.from(menu?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [toggleRef.current, ...focusables()].filter((el): el is HTMLElement => !!el);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      getLenis()?.start();
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const close = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={(e) => go(e, 'home')} aria-label={`${profile.name}, back to top`}>
        <span>MA</span>
      </a>

      <nav className="nav" aria-label="Primary">
        <svg className="nav-slant" viewBox="0 0 22 34" aria-hidden="true"><path d="M0 0.5 L21.5 33.5" /></svg>
        <div className="nav-track">
        <ul ref={listRef}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.id === 'home' ? '/' : `#${item.id}`}
                data-id={item.id}
                aria-current={active === item.id ? 'true' : undefined}
                className={active === item.id ? 'is-active' : ''}
                onClick={(e) => go(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <span
          className={`nav-indicator ${indicator.ready ? 'is-ready' : ''}`}
          style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
          aria-hidden="true"
        />
        </div>
        <svg className="nav-slant flip" viewBox="0 0 22 34" aria-hidden="true"><path d="M0.5 33.5 L22 0.5" /></svg>
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className={`menu-toggle ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <i /><i />
      </button>

      <div id="mobile-menu" ref={menuRef} className={`mobile-menu ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.id === 'home' ? '/' : `#${item.id}`} onClick={(e) => go(e, item.id)} aria-current={active === item.id ? 'true' : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p>{profile.location}</p>
      </div>
    </header>
  );
}
