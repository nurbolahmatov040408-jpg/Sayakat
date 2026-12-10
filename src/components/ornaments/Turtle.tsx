import type { OrnamentProps } from './types';

export default function Turtle({ size = 24, className, color }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={color ? { color } : undefined}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g fill="currentColor">
        <ellipse cx="50" cy="57" rx="29" ry="33" />
        <circle cx="50" cy="15" r="11" />
        <ellipse cx="20" cy="40" rx="9" ry="6" transform="rotate(-28 20 40)" />
        <ellipse cx="80" cy="40" rx="9" ry="6" transform="rotate(28 80 40)" />
        <ellipse cx="20" cy="73" rx="9" ry="6" transform="rotate(28 20 73)" />
        <ellipse cx="80" cy="73" rx="9" ry="6" transform="rotate(-28 80 73)" />
      </g>
      <path d="M50 35 C38 42 36 57 50 69 C64 57 62 42 50 35 Z" fill="var(--cream, #FFF8E7)" opacity={0.9} />
      <path d="M50 45 C44 50 44 57 50 62 C56 57 56 50 50 45 Z" fill="currentColor" />
    </svg>
  );
}
