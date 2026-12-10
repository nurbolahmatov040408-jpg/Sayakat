import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, Users, Star, TriangleAlert as AlertTriangle, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { matchRoutes, type MatchResult } from '@/lib/matcher';
import { formatSom } from '@/lib/format';
import RoutePhoto from '@/components/RoutePhoto';
import { KoshkarMuyuz, OrnamentDivider, Tumar } from '@/components/ornaments';
import type { TKey } from '@/i18n';

export default function Results() {
  const { t, lang, wizard } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const theme = (wizard.theme ?? 'trek') as MatchResult['route']['theme'];

  const output = useMemo(
    () =>
      matchRoutes({
        theme,
        hours: wizard.hours,
        people: wizard.people,
        budget: wizard.budget,
      }),
    [theme, wizard.hours, wizard.people, wizard.budget]
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-xl space-y-4" aria-busy>
        <div className="h-8 w-2/3 animate-pulse-soft rounded bg-brand-navy/10" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-44 animate-pulse-soft rounded-2xl bg-brand-navy/10" />
        ))}
      </div>
    );
  }

  if (output.results.length === 0) {
    const deficit = output.cheapestMissing;
    return (
      <div className="mx-auto max-w-xl animate-fade-up px-4 text-center">
        <div className="card relative overflow-hidden p-8">
          <div className="absolute right-4 top-4 opacity-20" aria-hidden="true">
            <KoshkarMuyuz size={38} color="var(--red)" className="rotate-90" />
          </div>
          <Tumar size={56} color="var(--red)" className="mx-auto" />
          <h1 className="mt-4 text-xl font-bold text-brand-navy">{t('res.empty.title')}</h1>
          <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">{t('label.noResult')}</p>
          {deficit && (
            <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-gold/20 px-4 py-2 text-sm font-semibold text-brand-navy">
              <AlertTriangle size={16} aria-hidden />
              {t('label.needMore')} {formatSom(deficit.deficit, lang)}
            </p>
          )}
          <button type="button" onClick={() => navigate('/wizard')} className="btn-primary mt-6 w-full">
            {t('btn.changeBudget')}
          </button>
        </div>
      </div>
    );
  }

  const badgeKey: Record<MatchResult['badge'], TKey> = {
    economy: 'res.badge.economy',
    optimal: 'res.badge.optimal',
    comfort: 'res.badge.comfort',
  };

  const count = output.results.length;
  const ruVariantWord = count === 1 ? 'лучший вариант' : count >= 5 ? 'лучших вариантов' : 'лучших варианта';
  const subtitle = t('res.subtitle')
    .replace('{count}', String(count))
    .replace('{word}', lang === 'ru' ? ruVariantWord : lang === 'en' ? (count === 1 ? 'match' : 'matches') : 'вариант')
    .replace('{all}', lang === 'ru' && count === 1 ? 'всё' : 'все');
  const badgeStyle: Record<MatchResult['badge'], string> = {
    economy: 'bg-emerald-100 text-emerald-800',
    optimal: 'bg-brand-gold/30 text-brand-navy',
    comfort: 'bg-brand-red/10 text-brand-red',
  };

  return (
    <div className="mx-auto max-w-xl animate-fade-up">
      <h1 className="text-xl font-bold text-brand-navy sm:text-2xl">{t('res.title')}</h1>
      <p className="mt-1 text-sm text-brand-navy/60">{subtitle}</p>
      <OrnamentDivider className="my-4" />

      <div className="mt-5 space-y-4">
        {output.results.map((r) => {
          return (
            <Link
              key={r.route.id}
              to={`/route/${r.route.id}`}
              state={{ fromResults: true }}
              className="card block overflow-hidden hover:shadow-md"
            >
              <div className="relative">
                <RoutePhoto route={r.route} lang={lang} className="h-40 w-full" />
                <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${badgeStyle[r.badge]}`}>
                  {t(badgeKey[r.badge])}
                </span>
                {r.nearTheme && (
                  <span className="absolute right-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-navy backdrop-blur-sm">
                    {t('res.badge.nearTheme')}
                  </span>
                )}
                {r.route.permit && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-brand-navy">
                    {t('res.permitExperienced')}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h2 className="text-base font-bold leading-snug text-brand-navy">{r.route.name[lang]}</h2>
                <p className="mt-0.5 text-xs text-brand-navy/60">{r.route.region[lang]}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-navy/70">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} aria-hidden /> {r.hours < 24 ? `${r.hours} ${t('label.hours')}` : `${r.hours / 24} ${t('label.days')}`}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users size={14} aria-hidden /> {wizard.people}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star size={14} aria-hidden /> {t('res.hidden')} {r.route.hiddenScore}/10
                  </span>
                </div>
                {/* hidden score bar */}
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-navy/10">
                  <div className="h-full rounded-full bg-brand-gold" style={{ width: `${r.route.hiddenScore * 10}%` }} />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-lg font-bold text-brand-red">{formatSom(r.total, lang)}</p>
                    <p className="text-xs text-brand-navy/60">
                      ≈ {formatSom(r.perPerson, lang)} {t('label.perPerson')}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                    {t('btn.more')} <ChevronRight size={16} aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
