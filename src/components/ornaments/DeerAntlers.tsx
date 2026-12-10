import type { OrnamentProps } from './types';

// Deer antlers: symmetric, 3 curled tines per side, bold filled strokes.
export default function DeerAntlers({ size = 24, className, color }: OrnamentProps) {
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
      <g stroke="currentColor" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
        {/* trunk */}
        <path d="M50 88 C50 68 50 52 50 40" />
        <path d="M50 40 C50 26 44 16 34 12 C28 10 24 14 27 19 C30 24 36 24 38 20" />
        <path d="M50 40 C50 26 56 16 66 12 C72 10 76 14 73 19 C70 24 64 24 62 20" />
        {/* tines left */}
        <path d="M50 60 C42 58 34 52 32 44" />
        <path d="M50 48 C44 44 40 38 40 32" />
        {/* tines right */}
        <path d="M50 60 C58 58 66 52 68 44" />
        <path d="M50 48 C56 44 60 38 60 32" />
      </g>
      <circle cx={50} cy={88} r={7} fill="currentColor" />
    </svg>
  );
}
