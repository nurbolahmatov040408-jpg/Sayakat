import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import type { Lang } from '@/i18n';
import { OrnamentBorder } from './ornaments';

const languages: { value: Lang; label: string }[] = [
  { value: 'ky', label: 'КЫР' },
  { value: 'ru', label: 'РУС' },
  { value: 'en', label: 'EN' },
];

export default function Header() {
  const { lang, setLang, t } = useApp();
  return (
    <header className="sticky top-0 z-30 bg-brand-cream/85 backdrop-blur-md">
      <div className="border-b border-brand-navy/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2" aria-label="SAYAKAT">
            <img
              src="/logo-emblem.png"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-bold tracking-wide text-brand-navy">SAYAKAT</span>
          </Link>
          <div
            className="flex overflow-hidden rounded-lg border-2 border-brand-navy/15 text-xs font-semibold"
            role="group"
            aria-label={t('lang.switch')}
          >
            {languages.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setLang(value)}
                aria-pressed={lang === value}
                className={`min-h-[36px] px-3 transition-colors ${
                  lang === value ? 'text-white' : 'bg-white/70 text-brand-navy hover:bg-brand-navy/5'
                }`}
                style={lang === value ? { backgroundColor: 'var(--red)' } : undefined}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: 'var(--red)' }} className="h-8">
        <OrnamentBorder height={32} />
      </div>
    </header>
  );
}
