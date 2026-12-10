import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { routes } from '@/data/routes';
import { KoshkarMuyuz, KyrgyzSunIcon, OrnamentBorder, OrnamentDivider, Tumar } from '@/components/ornaments';
import type { TKey } from '@/i18n';

const themeMotifs = {
  adv1: 'tumar',
  adv2: 'koshkar',
  adv3: 'sun',
} as const;

const DEMO_PRESETS: { routeId: string; hours: number; people: number; budget: number; label: { ky: string; ru: string; en: string } }[] = [
  {
    routeId: 'skazka-canyon',
    hours: 6,
    people: 2,
    budget: 15000,
    label: { ky: '«Жомок» капчыгайы · 1 күн · Стандарт', ru: 'Каньон «Сказка» · 1 день · Стандарт', en: 'Skazka Canyon · 1 day · Standard' },
  },
  {
    routeId: 'dzhety-oguz',
    hours: 48,
    people: 2,
    budget: 30000,
    label: { ky: 'Жети-Өгүз · 2 күн · Этно жана боз үй', ru: 'Джеты-Огуз · 2 дня · Этно и юрты', en: 'Jeti-Oguz · 2 days · Ethno and yurts' },
  },
  {
    routeId: 'son-kul',
    hours: 48,
    people: 2,
    budget: 40000,
    label: { ky: 'Соң-Көл · 2 күн · Треккинг жана аттар', ru: 'Сон-Куль · 2 дня · Трекинг и лошади', en: 'Son-Kul · 2 days · Trekking and horses' },
  },
];

export default function Landing() {
  const { t, lang, setWizard } = useApp();
  const navigate = useNavigate();

  const advantages: { title: TKey; text: TKey; motif: 'tumar' | 'koshkar' | 'sun'; photo: string }[] = [
    {
      title: 'adv.1.title',
      text: 'adv.1.text',
      motif: themeMotifs.adv1,
      photo: 'https://images.pexels.com/photos/27245447/pexels-photo-27245447.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      title: 'adv.2.title',
      text: 'adv.2.text',
      motif: themeMotifs.adv2,
      photo: 'https://images.pexels.com/photos/12365962/pexels-photo-12365962.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      title: 'adv.3.title',
      text: 'adv.3.text',
      motif: themeMotifs.adv3,
      photo: 'https://images.pexels.com/photos/8322781/pexels-photo-8322781.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
  ];

  const themes = ['ethno', 'photo', 'history', 'trek'] as const;

  const motifEl = (m: 'tumar' | 'koshkar' | 'sun') =>
    m === 'tumar' ? <Tumar size={24} /> : m === 'koshkar' ? <KoshkarMuyuz size={24} /> : <KyrgyzSunIcon size={24} />;

  return (
    <div className="animate-fade-up">
      <section
        className="relative isolate overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat px-5 py-12 text-center ring-1 ring-brand-navy/10"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/30 via-brand-cream/16 to-brand-cream/55" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,248,231,0.1),rgba(255,248,231,0.02)_58%,rgba(255,248,231,0.18))]" aria-hidden="true" />
        <OrnamentBorder height={12} className="absolute inset-x-0 top-0 z-20" />
        <div className="relative z-10 mx-auto max-w-xl">
          <h1 className="mt-0 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
            {t('app.tagline')}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-navy/70 sm:text-base">{t('app.heroSub')}</p>
          <OrnamentDivider className="my-5" />
          <Link to="/wizard" className="btn-primary w-full sm:w-auto sm:px-10">
            {t('cta.start')} <ArrowRight size={18} aria-hidden />
          </Link>
          <div className="mt-6">
            <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-navy/50">
              <Zap size={13} aria-hidden className="text-brand-gold" /> {t('demo.quick')}
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {DEMO_PRESETS.map((p) => (
                <button
                  key={p.routeId}
                  type="button"
                  onClick={() => {
                    setWizard({ theme: null, hours: p.hours, people: p.people, budget: p.budget });
                    navigate(`/route/${p.routeId}`);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 border-brand-navy/15 bg-white/80 px-3 backdrop-blur-sm text-xs font-semibold text-brand-navy transition-all duration-200 hover:border-brand-red/40 hover:text-brand-red active:scale-[0.98]"
                >
                  {p.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {advantages.map(({ title, text, motif, photo }) => (
          <div key={title} className="card group relative overflow-hidden p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <img
              src={photo}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cream/90 via-brand-cream/75 to-brand-cream/90" aria-hidden="true" />
            <div className="relative z-10">
              <div className="absolute right-0 top-0 opacity-20" aria-hidden="true">
                <KoshkarMuyuz size={36} color="var(--red)" className="rotate-90" />
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl text-brand-red" style={{ backgroundColor: 'rgba(200,16,46,0.1)' }}>
                {motifEl(motif)}
              </span>
              <h2 className="mt-3 text-base font-semibold text-brand-navy">{t(title)}</h2>
              <p className="mt-1 text-sm leading-relaxed text-brand-navy/70">{t(text)}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {themes.map((th) => {
            const count = routes.filter((r) => r.theme === th).length;
            return (
              <div key={th} className="card flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gold/20 text-brand-navy">
                  {th === 'photo' ? <KyrgyzSunIcon size={26} /> : th === 'history' ? <Tumar size={26} /> : <KoshkarMuyuz size={26} />}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-navy">{t(`theme.${th}` as TKey)}</p>
                  <p className="text-xs text-brand-navy/60">{count} {t('stats.routeCount')}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-center text-sm font-medium text-brand-navy/60">
          {routes.length} {t('stats.routes')} · 4 {t('stats.themes')}
        </p>
      </section>
    </div>
  );
}
