import { useState, type ReactNode } from 'react';
import Magnetic from './Magnetic';

interface CircleCtaProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  size?: 'md' | 'lg';
  label?: string;
}

/** Glowing circular call to action: magnetic pull, expanding halo, press ripple. */
export default function CircleCta({ href, children, external, onClick, size = 'md', label }: CircleCtaProps) {
  const [burst, setBurst] = useState(0);
  return (
    <Magnetic strength={0.38} radius={90}>
      <a
        className={`circle-cta ${size === 'lg' ? 'is-lg' : ''}`}
        href={href}
        aria-label={label}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={(e) => {
          setBurst((n) => n + 1);
          onClick?.(e);
        }}
      >
        <span className="circle-halo" aria-hidden="true" />
        <span className="circle-ring" aria-hidden="true" />
        {burst > 0 && <span key={burst} className="circle-burst" aria-hidden="true" />}
        <span className="circle-label" data-magnet-inner>{children}</span>
      </a>
    </Magnetic>
  );
}
