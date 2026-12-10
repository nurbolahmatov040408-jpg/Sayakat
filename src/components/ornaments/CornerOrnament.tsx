import type { OrnamentProps } from './types';

export default function CornerOrnament({ size = 48, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ color: color ?? 'var(--red, #C8102E)', display: 'block' }}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth={4} strokeLinecap="round">
        <path d="M4 4 C22 4 34 14 34 30 C34 40 25 45 18 40 C12 36 15 28 21 29" />
        <path d="M4 4 C4 22 14 34 30 34 C40 34 45 25 40 18 C36 12 28 15 29 21" />
      </g>
      <circle cx="4" cy="4" r="3" fill="currentColor" />
    </svg>
  );
}
