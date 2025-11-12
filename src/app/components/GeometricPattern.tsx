import { cn } from '@/lib/utils';

interface GeometricPatternProps {
  className?: string;
}

export function GeometricPattern({ className }: GeometricPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full fill-transparent stroke-gold/10',
        className
      )}
    >
      <defs>
        <pattern
          id="pattern-squares"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
          x="50%"
          y="50%"
        >
          <path d="M 0 80 V 0 H 80" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pattern-squares)" />
    </svg>
  );
}
