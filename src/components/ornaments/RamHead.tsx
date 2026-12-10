import type { OrnamentProps } from './types';

export default function RamHead({ size = 24, className, color }: OrnamentProps) {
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
      <g stroke="currentColor" strokeWidth={9} strokeLinecap="round" fill="none">
        <path d="M36 44 C22 44 12 34 14 22 C16 12 26 10 30 17 C33 23 28 29 23 27" />
        <path d="M64 44 C78 44 88 34 86 22 C84 12 74 10 70 17 C67 23 72 29 77 27" />
      </g>
      <path d="M50 96 C37 88 30 77 32 65 C34 54 42 48 50 48 C58 48 66 54 68 65 C70 77 63 88 50 96 Z" fill="currentColor" />
      <path d="M50 61 C55 65 56 72 50 78 C44 72 45 65 50 61 Z" fill="var(--cream, #FFF8E7)" />
      <circle cx={42} cy={70} r={2.5} fill="var(--cream, #FFF8E7)" />
      <circle cx={58} cy={70} r={2.5} fill="var(--cream, #FFF8E7)" />
    </svg>
  );
}
