import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link aria-label="Mohammed Ashiq M — home" className="brand" to="/">
      <span aria-hidden="true" className="brand-mark">M<span>.</span></span>
      <span className="brand-name">Mohammed Ashiq M</span>
    </Link>
  );
}
