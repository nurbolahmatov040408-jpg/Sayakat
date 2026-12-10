import KyrgyzBorder from './KyrgyzBorder';

interface OrnamentDividerProps {
  className?: string;
  color?: string;
}

export default function OrnamentDivider({ className, color }: OrnamentDividerProps) {
  return <KyrgyzBorder height={12} color={color ?? '#FBBF24'} className={className} />;
}
