import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  return (
    <button
      aria-label="Back to top"
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      type="button"
    >
      <ArrowUp size={17} />
    </button>
  );
}
