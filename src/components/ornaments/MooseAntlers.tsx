import type { OrnamentProps } from './types';

// Moose antlers: wide flat symmetric crown with 3 curled tines per side.
export default function MooseAntlers({ size = 24, className, color }: OrnamentProps) {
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
        <path d="M50 88 C50 74 48 64 44 56" />
        <path d="M44 56 C34 56 22 50 16 38 C12 30 16 24 22 26 C28 28 28 34 24 36" />
        <path d="M44 56 C50 46 50 36 44 28 C40 22 32 22 32 28 C32 33 37 35 40 32" />
        <path d="M44 56 C54 46 54 36 60 28 C64 22 72 22 72 28 C72 33 67 35 64 32" />
        <path d="M44 56 C56 56 68 50 74 38 C78 30 74 24 68 26 C62 28 62 34 66 36" />
      </g>
      <circle cx={50} cy={88} r={7} fill="currentColor" />
    </svg>
  );
}
