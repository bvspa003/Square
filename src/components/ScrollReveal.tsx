import { type ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks';

interface Props {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'right' | 'left';
  delay?: number;
}

export default function ScrollReveal({ children, className = '', direction = 'up', delay = 0 }: Props) {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1, triggerOnce: true });

  const transforms: Record<string, string> = {
    up: 'translate-y-8',
    right: 'translate-x-8',
    left: '-translate-x-8',
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'translate-x-0 translate-y-0 opacity-100' : `${transforms[direction]} opacity-0`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
