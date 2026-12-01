import { createElement, type CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';

interface SplitTitleProps {
  lines: string[];
  as?: 'h2' | 'h3' | 'p';
  className?: string;
  id?: string;
  style?: CSSProperties;
}

/** Display headline whose lines wipe in from a clipped mask when scrolled into view. */
export default function SplitTitle({ lines, as = 'h2', className = '', id, style }: SplitTitleProps) {
  const [ref, inView] = useInView<HTMLElement>({ margin: '0px 0px -8% 0px' });
  return createElement(
    as,
    { ref, id, className: `split-title ${className} ${inView ? 'is-in' : ''}`, style },
    lines.map((line, i) => (
      <span className="split-line" key={line}>
        <span className="split-inner" style={{ transitionDelay: `${i * 110}ms` }}>
          {line}
        </span>
      </span>
    )),
  );
}
