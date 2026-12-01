import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main id="main" className="notfound">
      <p className="label">Error 404</p>
      <h1 className="split-title is-in"><span className="split-line"><span className="split-inner">Page not found</span></span></h1>
      <p>That address doesn&apos;t exist on this site. Head back to the portfolio to keep exploring.</p>
      <Link className="btn-line" to="/">Back to portfolio</Link>
    </main>
  );
}
