import { useState } from 'react';
import { Camera } from 'lucide-react';
import { themeGradient } from '@/data/pricing';
import type { RouteItem } from '@/data/routes';
import type { Lang } from '@/i18n';

interface RoutePhotoProps {
  route: RouteItem;
  lang: Lang;
  className?: string;
}

const FALLBACK_PHOTO =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80';

// Route cover photo. If the primary image fails to load (offline, CDN
// blocked), swaps in a working mountain-lake fallback before showing the
// gradient card — never a blank placeholder.
export default function RoutePhoto({ route, lang, className = '' }: RoutePhotoProps) {
  const [src, setSrc] = useState(route.photo);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={route.photoAlt[lang]}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${themeGradient[route.theme]} ${className}`}
      >
        <div className="absolute inset-0 bg-brand-navy/25" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
          <Camera size={26} aria-hidden className="text-white/80" />
          <span className="text-sm font-bold text-white drop-shadow-sm">{route.name[lang]}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-brand-navy/10 ${className}`}>
      <img
        src={src}
        alt={route.photoAlt[lang]}
        loading="lazy"
        onError={() => {
          if (src !== FALLBACK_PHOTO) setSrc(FALLBACK_PHOTO);
          else setFailed(true);
        }}
        className="h-full w-full object-cover transition-transform duration-300"
      />
    </div>
  );
}
