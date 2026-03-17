import { useCountUp } from '@/hooks';

interface Props {
  end: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

export default function AnimatedCounter({ end, prefix = '', suffix = '', className = '', duration = 2000 }: Props) {
  const { ref, display } = useCountUp({ end, prefix, suffix, duration });

  return (
    <span ref={ref} className={className} aria-live="polite">
      {display}
    </span>
  );
}
