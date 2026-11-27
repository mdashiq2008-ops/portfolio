import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="not-found section-shell">
      <span className="case-label">404 / WRONG TURN</span>
      <p className="not-found-code">404</p>
      <h1>This page isn&apos;t<br /><em>in the index.</em></h1>
      <p className="not-found-copy">The address may have changed, or the page may not exist.</p>
      <Link className="button button-primary" to="/"><ArrowLeft size={16} /> Back to home</Link>
      <Link className="text-link not-found-work" to="/#work">Browse selected work <ArrowUpRight size={16} /></Link>
    </main>
  );
}
