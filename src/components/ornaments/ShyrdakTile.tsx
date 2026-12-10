interface ShyrdakTileProps {
  size?: number;
  className?: string;
  color?: string;
  opacity?: number;
}

export default function ShyrdakTile({ size = 120, className, color = '#FBBF24', opacity }: ShyrdakTileProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      style={{ opacity, display: 'block' }}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <rect width="120" height="120" fill="#C81D25" />
      <g fill="none" stroke={color} strokeWidth={5} strokeLinecap="round">
        <path d="M60 104 C39 104 22 91 22 72 C22 53 37 43 49 51 C59 58 55 72 45 72 C38 72 35 66 38 59" />
        <path d="M60 104 C81 104 98 91 98 72 C98 53 83 43 71 51 C61 58 65 72 75 72 C82 72 85 66 82 59" />
        <path d="M60 16 C47 16 39 24 42 35 M60 16 C73 16 81 24 78 35" />
      </g>
      <circle cx="60" cy="104" r="6" fill={color} />
    </svg>
  );
}
