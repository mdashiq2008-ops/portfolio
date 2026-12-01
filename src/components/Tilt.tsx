import { useRef, type ReactNode, type CSSProperties } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../lib/motion';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
  as?: 'div' | 'article' | 'section';
}

/** 3D tilt toward the pointer plus a cursor-following highlight (--px / --py). */
export default function Tilt({ children, className = '', max = 5, style, as: Tag = 'div' }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = typeof window !== 'undefined' && hasFinePointer() && !prefersReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !enabled || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--px', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--py', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <Tag ref={ref as never} className={`tilt ${className}`} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </Tag>
  );
}
