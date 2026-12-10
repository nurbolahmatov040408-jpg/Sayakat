import type { OrnamentProps } from './types';

export default function Tumar({ size = 24, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={color ? { color } : undefined}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth={4.5} strokeLinecap="round">
        <path d="M40 66 C25 66 13 56 13 42 C13 30 23 23 32 28 C39 32 37 42 30 43 C25 44 22 40 24 35" />
        <path d="M40 66 C55 66 67 56 67 42 C67 30 57 23 48 28 C41 32 43 42 50 43 C55 44 58 40 56 35" />
        <path d="M40 14 C31 14 25 20 27 27 M40 14 C49 14 55 20 53 27" />
      </g>
      <circle cx="40" cy="66" r="4" fill="currentColor" />
    </svg>
  );
}
