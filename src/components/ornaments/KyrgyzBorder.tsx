import { useId } from 'react';

interface KyrgyzBorderProps {
  height?: number;
  className?: string;
  color?: string;
  background?: string;
}

export default function KyrgyzBorder({ height = 36, className, color = '#FBBF24', background = '#C81D25' }: KyrgyzBorderProps) {
  const patternId = `kyrgyz-border-${useId().replace(/:/g, '')}`;
  const scale = height / 36;

  return (
    <svg className={className} width="100%" height={height} aria-hidden="true">
      <defs>
        <filter id={`${patternId}-gold`} colorInterpolationFilters="sRGB">
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
            result="source-alpha"
          />
          <feFlood floodColor={color} result="ornament-color" />
          <feComposite in="ornament-color" in2="source-alpha" operator="in" />
        </filter>
        <pattern
          id={patternId}
          width="160"
          height="36"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <rect width="160" height="36" fill={background} />
          <image
            href="/ornament.png"
            x="62"
            y="-58"
            width="36"
            height="152"
            preserveAspectRatio="xMidYMid meet"
            transform="rotate(90 80 18)"
            filter={`url(#${patternId}-gold)`}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
