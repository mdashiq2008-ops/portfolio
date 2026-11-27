import { ArrowRight, Command, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const commands = [
  { title: 'Home', detail: 'Start at the introduction', path: '/' },
  { title: 'About', detail: 'Background and approach', path: '/#about' },
  { title: 'Selected work', detail: 'Projects and case studies', path: '/#work' },
  { title: 'Experience', detail: 'Internship experience', path: '/#experience' },
  { title: 'Capabilities', detail: 'Technical skills', path: '/#capabilities' },
  { title: 'Education', detail: 'Degree and certifications', path: '/#education' },
  { title: 'Contact', detail: 'Email and professional links', path: '/#contact' },
  { title: 'NEXUS RAG V2', detail: 'Open the technical case study', path: '/projects/nexus-rag' },
];

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((isOpen) => !isOpen);
      } else if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const activeElement = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => activeElement?.focus();
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setQuery('');
  }, [location.pathname, location.hash]);

  const filteredCommands = commands.filter(({ title, detail }) =>
    `${title} ${detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const execute = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  const keepFocusInDialog = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return;
    const items = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <>
      <button
        aria-controls="command-menu"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        aria-label="Open command menu"
        className="command-trigger"
        data-magnetic
        onClick={() => setOpen(true)}
        type="button"
      >
        <Command size={15} />
        <kbd>⌘ K</kbd>
      </button>
      {open && (
        <div
          className="command-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            aria-labelledby="command-title"
            aria-modal="true"
            className="command-dialog"
            id="command-menu"
            onKeyDown={keepFocusInDialog}
            role="dialog"
          >
            <div className="command-search">
              <Search aria-hidden="true" size={18} />
              <label className="sr-only" htmlFor="command-query">Search pages and sections</label>
              <input
                autoComplete="off"
                id="command-query"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to a page or section..."
                ref={inputRef}
                value={query}
              />
              <button aria-label="Close command menu" className="icon-button" onClick={() => setOpen(false)} type="button">
                <X size={17} />
              </button>
            </div>
            <div className="command-results">
              <h2 id="command-title">QUICK NAVIGATION</h2>
              {filteredCommands.length ? filteredCommands.map(({ title, detail, path }) => (
                <button className="command-result" key={path} onClick={() => execute(path)} type="button">
                  <span><strong>{title}</strong><small>{detail}</small></span>
                  <ArrowRight aria-hidden="true" size={15} />
                </button>
              )) : <p className="command-empty">No matching destinations.</p>}
            </div>
            <div className="command-footer"><span>Navigate your way</span><kbd>ESC</kbd><span>to close</span></div>
          </section>
        </div>
      )}
    </>
  );
}
