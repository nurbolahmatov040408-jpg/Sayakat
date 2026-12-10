import type { OrnamentProps } from './types';

export default function KyrgyzSunIcon({ size = 24, className, color }: OrnamentProps) {
  const rays = Array.from({ length: 40 }, (_, index) => index * 9);
  const parallelLines = [-12, -4, 4, 12];

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={color ? { color } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <g transform="translate(50 50)" stroke="currentColor" strokeLinecap="round">
        {rays.map((angle) => (
          <path
            key={angle}
            d="M0 -22 Q2.5 -27 0 -32 Q-2.5 -36 0 -40"
            transform={`rotate(${angle})`}
            strokeWidth="1.8"
          />
        ))}
        <circle r="21" strokeWidth="3.5" />
        <g strokeWidth="2.2">
          {parallelLines.map((offset) => (
            <path key={`horizontal-${offset}`} d={`M-16 ${offset} H16`} />
          ))}
          {parallelLines.map((offset) => (
            <path key={`vertical-${offset}`} d={`M${offset} -16 V16`} />
          ))}
        </g>
        <circle r="4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
