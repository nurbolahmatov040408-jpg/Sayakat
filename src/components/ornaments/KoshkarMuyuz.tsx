import type { OrnamentProps } from './types';

// Koshkar muyuz ("ram's horns") — bold filled-scroll silhouette, one color.
export default function KoshkarMuyuz({ size = 24, className, color }: OrnamentProps) {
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
      <g stroke="currentColor" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 70 C62 70 78 62 78 46 C78 32 66 26 58 32 C51 37 53 46 60 46" />
        <path d="M50 70 C38 70 22 62 22 46 C22 32 34 26 42 32 C49 37 47 46 40 46" />
      </g>
      <circle cx={50} cy={70} r={8} fill="currentColor" />
      <circle cx={60} cy={46} r={4} fill="currentColor" />
      <circle cx={40} cy={46} r={4} fill="currentColor" />
    </svg>
  );
}
