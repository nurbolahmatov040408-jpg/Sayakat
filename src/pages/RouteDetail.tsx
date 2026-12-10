import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Car, Home, Compass as CompassIcon, QrCode, Star, Phone, Clock, TriangleAlert as AlertTriangle, Lightbulb, ChevronLeft, Users } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { routes, HUB_NAMES } from '@/data/routes';
import { calculateRoute, distanceForRoute } from '@/lib/matcher';
import { formatSom } from '@/lib/format';
import { getPartner, driverIncludes, stayIncludes, guideIncludes, ticketIncludes } from '@/data/partners';
import { type Tariff } from '@/data/pricing';
import RouteMap from '@/components/RouteMap';
import RoutePhoto from '@/components/RoutePhoto';
import SeasonPreparation from '@/components/SeasonPreparation';
import { KoshkarMuyuz, OrnamentDivider } from '@/components/ornaments';
import type { TKey } from '@/i18n';

const TARIFFS: Tariff[] = ['economy', 'standard', 'comfort'];

export default function RouteDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, lang, wizard } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [tariff, setTariff] = useState<Tariff>('standard');

  const route = routes.find((r) => r.id === id);

  const prices = useMemo(() => {
    if (!route) return null;
    const hours = wizard.hours;
    return calculateRoute({
      distanceKm: distanceForRoute(route),
      durationHours: hours,
      people: wizard.people,
      tariff,
      entryFeePerPerson: route.entryFeePerPerson,
    });
  }, [route, tariff, wizard.hours, wizard.people]);

  if (!route || !prices) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-brand-navy/70">404</p>
        <button type="button" onClick={() => navigate('/')} className="btn-primary mt-4">
          {t('cta.start')}
        </button>
      </div>
    );
  }

  const hours = wizard.hours;
  const nights = hours <= 8 ? 0 : Math.max(1, Math.round(hours / 24) - 1);
  const people = wizard.people;

  const driver = getPartner('driver', route.id, tariff);
  const stay = getPartner('stay', route.id, tariff);
  const guide = getPartner('guide', route.id, tariff);

  const packageCards = [
    {
      icon: Car,
      title: t('pkg.driver'),
      partner: driver.name,
      price: prices.transport,
      includes: driverIncludes[tariff][lang],
      rating: driver.rating,
      phone: driver.phone,
    },
    {
      icon: Home,
      title: t('pkg.stay'),
      partner: stay.name,
      price: prices.stay,
      includes: stayIncludes[tariff][lang],
      rating: stay.rating,
      phone: stay.phone,
    },
    {
      icon: CompassIcon,
      title: t('pkg.guide'),
      partner: guide.name,
      price: prices.guide,
      includes: guideIncludes[tariff][lang],
      rating: guide.rating,
      phone: guide.phone,
    },
    {
      icon: QrCode,
      title: t('pkg.ticket'),
      partner: 'SAYAKAT',
      price: prices.service,
      includes: ticketIncludes[lang],
      rating: 5.0,
      phone: null,
    },
  ];

  const days = Math.max(1, Math.round(hours / 24));
  const itineraryItems = route.itinerary.filter((it) => it.day <= days);

  return (
    <div className="mx-auto max-w-3xl animate-fade-up pb-24">
      <button
        type="button"
        onClick={() => navigate('/results', { state: { from: location.pathname } })}
        className="mb-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand-navy/70 hover:text-brand-red"
      >
        <ChevronLeft size={18} aria-hidden /> {t('btn.back')}
      </button>

      {/* hero */}
      <div className="relative overflow-hidden rounded-3xl">
        <RoutePhoto route={route} lang={lang} className="h-56 w-full sm:h-64" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" aria-hidden="true" />
        <h1 className="absolute bottom-3 left-4 right-4 text-xl font-bold text-white drop-shadow-sm sm:text-2xl">{route.name[lang]}</h1>
        {route.permit && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-brand-navy">
            <AlertTriangle size={13} aria-hidden /> {t('label.permit')}
          </span>
        )}
      </div>

      <h1 className="sr-only">{route.name[lang]}</h1>
      <p className="mt-3 text-sm text-brand-navy/60">
        {route.region[lang]} · {HUB_NAMES[route.hub][lang]} →
      </p>
      <p className="mt-3 text-sm leading-relaxed text-brand-navy/80">{route.summary[lang]}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-navy/5 px-3 py-1.5 text-xs font-semibold text-brand-navy">
          <Clock size={13} aria-hidden /> {hours < 24 ? `${hours} ${t('label.hours')}` : `${hours / 24} ${t('label.days')}`}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-navy/5 px-3 py-1.5 text-xs font-semibold text-brand-navy">
          <Users size={13} aria-hidden /> {people}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/25 px-3 py-1.5 text-xs font-semibold text-brand-navy">
          <Star size={13} aria-hidden /> {t('res.hidden')} {route.hiddenScore}/10
        </span>
      </div>

      {route.permit && (
        <div className="mt-4 rounded-2xl border-l-4 border-brand-gold bg-brand-gold/15 p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-brand-navy">
            <AlertTriangle size={16} aria-hidden /> {t('label.permit')}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-brand-navy/80">{t('label.permitNote')}</p>
        </div>
      )}

      <OrnamentDivider className="my-6" />

      <h2 className="mt-6 text-lg font-bold text-brand-navy">{t('res.title')}</h2>
      <ul className="mt-2 space-y-1.5">
        {route.highlights.map((h, i) => (
          <li key={i} className="flex gap-2 text-sm text-brand-navy/80">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden />
            {h[lang]}
          </li>
        ))}
      </ul>

      <SeasonPreparation routeId={route.id} lang={lang} />

      {/* tariff switch */}
      <div className="mt-8">
        <div className="flex items-center justify-center gap-3">
          <KoshkarMuyuz size={28} color="var(--red)" aria-hidden="true" />
          <h2 className="text-lg font-bold text-brand-navy">{t('pkg.title')}</h2>
          <KoshkarMuyuz size={28} color="var(--red)" className="scale-x-[-1]" aria-hidden="true" />
        </div>
        <p className="text-center text-xs font-medium text-brand-navy/50">{t('btn.changeTariff')}</p>
        <div className="mt-3 grid grid-cols-3 gap-2" role="tablist" aria-label={t('btn.changeTariff')}>
          {TARIFFS.map((tar) => (
            <button
              key={tar}
              type="button"
              role="tab"
              aria-selected={tariff === tar}
              onClick={() => setTariff(tar)}
              className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all active:scale-[0.98] ${
                tariff === tar
                  ? 'bg-brand-red text-white shadow'
                  : 'bg-white/75 text-brand-navy ring-1 ring-brand-navy/10 backdrop-blur-sm hover:ring-brand-navy/25'
              }`}
            >
              {t(`tariff.${tar}` as TKey)}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {packageCards.map(({ icon: PIcon, title, partner, price, includes, rating, phone }) => (
            <div key={title} className="card relative overflow-hidden p-4">
              <div className="absolute bottom-3 right-3 opacity-[0.15]" aria-hidden="true">
                <KoshkarMuyuz size={32} color="var(--red)" className="rotate-90" />
              </div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <PIcon size={20} aria-hidden />
                </span>
                <p className="text-sm font-bold text-brand-navy">{formatSom(price, lang)}</p>
              </div>
              <h3 className="mt-2 text-sm font-bold text-brand-navy">{title}</h3>
              <p className="text-xs text-brand-navy/70">{partner}</p>
              {phone && (
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-brand-navy/50">
                  <Phone size={11} aria-hidden /> {phone}
                </p>
              )}
              <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                <Star size={12} aria-hidden /> {rating.toFixed(1)} <span className="font-normal text-brand-navy/50">{t('route.rating')}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-brand-navy/70">
                <span className="font-semibold">{t('pkg.included')}:</span> {includes}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* itinerary */}
      <OrnamentDivider className="mt-8" />
      <h2 className="mt-6 text-lg font-bold text-brand-navy">{t('route.itinerary')}</h2>
      <ol className="mt-3 space-y-0 border-l-2 border-brand-red/20 pl-5">
        {itineraryItems.map((it, i) => (
          <li key={i} className="relative pb-5 last:pb-0">
            <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-brand-red bg-white/80" aria-hidden />
            <p className="text-xs font-semibold text-brand-red">
              {t('route.day')} {it.day} · {it.time}
            </p>
            <p className="text-sm text-brand-navy/85">{it.title[lang]}</p>
          </li>
        ))}
      </ol>

      {/* map */}
      <h2 className="mt-8 text-lg font-bold text-brand-navy">{t('map.title')}</h2>
      <div className="mt-3">
        <RouteMap route={route} />
      </div>

      {/* cost breakdown */}
      <OrnamentDivider className="mt-8" />
      <h2 className="mt-6 text-lg font-bold text-brand-navy">{t('route.costBreakdown')}</h2>
      <div className="card mt-3 divide-y divide-brand-navy/5 p-0">
        {[
          { label: t('route.transport'), value: prices.transport },
          { label: t('route.stay'), value: prices.stay },
          { label: t('route.guide'), value: prices.guide },
          { label: t('route.fees'), value: prices.fees },
          { label: t('route.service'), value: prices.service },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-brand-navy/70">{row.label}</span>
            <span className="font-semibold text-brand-navy">{formatSom(row.value, lang)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between bg-brand-red/5 px-4 py-3">
          <span className="font-bold text-brand-navy">{t('label.total')}</span>
          <span className="text-lg font-bold text-brand-red">{formatSom(prices.total, lang)}</span>
        </div>
        <div className="px-4 py-2.5 text-xs text-brand-navy/60">
          ≈ {formatSom(Math.ceil(prices.total / people), lang)} {t('label.perPerson')}
        </div>
      </div>

      {/* tips */}
      <OrnamentDivider className="mt-8" />
      <h2 className="mt-6 flex items-center gap-2 text-lg font-bold text-brand-navy">
        <Lightbulb size={20} aria-hidden className="text-brand-gold" /> {t('route.tips')}
      </h2>
      <ul className="mt-3 space-y-2">
        {route.tips.map((tip, i) => (
          <li key={i} className="card flex gap-3 p-3.5 text-sm leading-relaxed text-brand-navy/80">
            <span className="mt-0.5 font-bold text-brand-gold">{i + 1}.</span>
            {tip[lang]}
          </li>
        ))}
      </ul>

      {/* sticky book button */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-navy/10 bg-brand-cream/90 p-3 backdrop-blur no-print">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-1">
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight text-brand-red">{formatSom(prices.total, lang)}</p>
            <p className="truncate text-xs text-brand-navy/60">
              {nights > 0 ? `${nights} ${t('label.days')} · ` : ''}{people} {t('label.peopleShort')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/checkout/${route.id}`, { state: { tariff, total: prices.total } })}
            className="btn-primary flex-1"
          >
            {t('btn.book')}
          </button>
        </div>
      </div>
    </div>
  );
}
