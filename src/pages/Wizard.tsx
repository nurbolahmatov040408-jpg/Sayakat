import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Wallet, Mountain } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatSom } from '@/lib/format';
import { themeGradient } from '@/data/pricing';
import type { Theme } from '@/data/routes';
import { KoshkarMuyuz, KyrgyzSunIcon, OrnamentBorder, Tumar } from '@/components/ornaments';
import type { TKey } from '@/i18n';

const TIME_OPTIONS = [
  { hours: 4, ky: '4 саат', ru: '4 часа', en: '4 hours' },
  { hours: 6, ky: '6 саат', ru: '6 часов', en: '6 hours' },
  { hours: 8, ky: '8 саат', ru: '8 часов', en: '8 hours' },
  { hours: 24, ky: '1 күн', ru: '1 день', en: '1 day' },
  { hours: 48, ky: '2 күн', ru: '2 дня', en: '2 days' },
  { hours: 72, ky: '3 күн', ru: '3 дня', en: '3 days' },
];

const BUDGET_QUICK = [5000, 10000, 20000, 40000];

const themeOrnament: Record<Theme, 'sun' | 'tumar' | 'koshkar' | 'mountain'> = {
  ethno: 'koshkar',
  photo: 'sun',
  history: 'tumar',
  trek: 'mountain',
};

function ThemeOrnament({ kind, size = 28 }: { kind: 'sun' | 'tumar' | 'koshkar' | 'mountain'; size?: number }) {
  if (kind === 'sun') return <KyrgyzSunIcon size={size} color="var(--yellow)" />;
  if (kind === 'tumar') return <Tumar size={size} color="var(--yellow)" />;
  if (kind === 'mountain') return <Mountain size={size} color="var(--yellow)" strokeWidth={2.5} aria-hidden />;
  return <KoshkarMuyuz size={size} color="var(--yellow)" />;
}

export default function Wizard() {
  const { t, lang, wizard, setWizard } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const themes: Theme[] = ['ethno', 'photo', 'history', 'trek'];
  const steps: TKey[] = ['step.theme', 'step.time', 'step.budget'];
  const themePhotos: Record<Theme, string> = {
    ethno: 'https://images.pexels.com/photos/40506005/pexels-photo-40506005.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    photo: 'https://images.pexels.com/photos/40513816/pexels-photo-40513816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    history: 'https://images.pexels.com/photos/21633187/pexels-photo-21633187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    trek: 'https://images.pexels.com/photos/40505993/pexels-photo-40505993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  };

  const canNext = step === 0 ? !!wizard.theme : true;

  const next = () => {
    if (step < 2) setStep(step + 1);
    else navigate('/results');
  };

  return (
    <div className="animate-fade-up mx-auto max-w-xl">
      {/* progress: diamonds with labels centered under each diamond */}
      <div className="mx-auto mb-6 max-w-md">
        <ol className="flex items-start">
          {steps.map((s, i) => (
            <li key={String(s)} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                <span className={`h-0.5 flex-1 rounded ${i === 0 ? 'invisible' : ''}`} style={{ backgroundColor: i <= step ? 'var(--red)' : 'var(--navy)', opacity: i <= step ? 0.8 : 0.15 }} aria-hidden />
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center text-sm"
                  role="img"
                  aria-label={`${t('step.counter').replace('{n}', String(i + 1)).replace('{total}', String(steps.length))}`}
                >
                  {i < step ? (
                    <svg viewBox="0 0 20 20" width={20} height={20} aria-hidden>
                      <path d="M10 1 L19 10 L10 19 L1 10 Z" fill="var(--red)" />
                    </svg>
                  ) : i === step ? (
                    <svg viewBox="0 0 20 20" width={20} height={20} aria-hidden>
                      <path d="M10 1 L19 10 L10 19 L1 10 Z" fill="none" stroke="var(--red)" strokeWidth={2.5} />
                      <path d="M10 6 L14 10 L10 14 L6 10 Z" fill="var(--red)" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 20 20" width={20} height={20} aria-hidden>
                      <path d="M10 1 L19 10 L10 19 L1 10 Z" fill="none" stroke="var(--navy)" strokeWidth={2} opacity={0.3} />
                    </svg>
                  )}
                </span>
                <span className={`h-0.5 flex-1 rounded ${i === steps.length - 1 ? 'invisible' : ''}`} style={{ backgroundColor: i < step ? 'var(--red)' : 'var(--navy)', opacity: i < step ? 0.8 : 0.15 }} aria-hidden />
              </div>
              <span className={`mt-2 text-center text-xs font-semibold ${i <= step ? 'text-brand-red' : 'text-brand-navy/70'}`}>
                {t(s)}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-1.5 text-center text-xs text-brand-navy/50">
          {t('step.counter').replace('{n}', String(step + 1)).replace('{total}', String(steps.length))}
        </p>
      </div>

      {step === 0 && (
        <section aria-label={t('step.theme')}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {themes.map((th) => {
              const selected = wizard.theme === th;
              return (
                <button
                  key={th}
                  type="button"
                  onClick={() => setWizard({ theme: th })}
                  aria-pressed={selected}
                  className={`group relative min-h-[88px] overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-left shadow-sm transition-all duration-200 active:scale-[0.98] ${
                    themeGradient[th]
                  } ${selected ? 'ring-4 ring-brand-red ring-offset-2 ring-offset-brand-cream' : 'ring-1 ring-black/10'}`}
                >
                  <img
                    src={themePhotos[th]}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-105 object-cover opacity-25 mix-blend-luminosity transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-brand-navy/40" aria-hidden="true" />
                  {selected && <OrnamentBorder height={12} className="absolute inset-x-0 top-0 opacity-[0.2]" />}
                  <span className="relative block">
                    {selected ? (
                      <ThemeOrnament kind={themeOrnament[th]} size={30} />
                    ) : (
                      <span className="block text-white [&_svg]:text-white">
                        <ThemeOrnament kind={themeOrnament[th]} size={30} />
                      </span>
                    )}
                    <span className="mt-2 block text-base font-bold text-white drop-shadow-sm">{t(`theme.${th}` as TKey)}</span>
                    <span className="block text-xs text-white/90">{t(`theme.${th}.desc` as TKey)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {step === 1 && (
        <section aria-label={t('step.time')}>
          <div className="grid grid-cols-3 gap-3">
            {TIME_OPTIONS.map((o) => {
              const selected = wizard.hours === o.hours;
              return (
                <button
                  key={o.hours}
                  type="button"
                  onClick={() => setWizard({ hours: o.hours })}
                  aria-pressed={selected}
                  className={`min-h-[64px] rounded-2xl px-2 text-sm font-semibold transition-all active:scale-[0.98] ${
                    selected ? 'text-white shadow' : 'bg-white/75 text-brand-navy ring-1 ring-brand-navy/10 backdrop-blur-sm hover:ring-brand-navy/25'
                  }`}
                  style={selected ? { backgroundColor: 'var(--red)' } : undefined}
                >
                  {o[lang]}
                </button>
              );
            })}
          </div>
          <div className="card mt-5 flex items-center justify-between p-4">
            <span className="text-sm font-medium text-brand-navy">{t('label.people')}</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="-"
                onClick={() => setWizard({ people: Math.max(1, wizard.people - 1) })}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy active:scale-95"
              >
                <Minus size={18} aria-hidden />
              </button>
              <span className="w-8 text-center text-lg font-bold">{wizard.people}</span>
              <button
                type="button"
                aria-label="+"
                onClick={() => setWizard({ people: Math.min(8, wizard.people + 1) })}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy active:scale-95"
              >
                <Plus size={18} aria-hidden />
              </button>
            </div>
          </div>
        </section>
      )}

      {step === 2 && (
        <section aria-label={t('step.budget')} className="relative isolate overflow-hidden rounded-3xl bg-transparent p-1 sm:p-2">
          <div className="pointer-events-none absolute inset-0 bg-[#FDF8EE]/35" aria-hidden="true" />
          <div className="card relative overflow-hidden p-5">
            <div
              className="pointer-events-none absolute -inset-20 opacity-40"
              aria-hidden="true"
              style={{
                backgroundImage: 'repeating-radial-gradient(ellipse at 0% 100%, transparent 0 14px, rgba(27,42,65,0.1) 15px 16px, transparent 17px 27px), repeating-radial-gradient(ellipse at 100% 0%, transparent 0 18px, rgba(200,16,46,0.08) 19px 20px, transparent 21px 32px)',
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-brand-navy">
                <Wallet size={18} aria-hidden /> {t('label.budget')}
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold" style={{ color: 'var(--red)' }}>{formatSom(wizard.budget, lang)}</p>
            <input
              type="range"
              min={2000}
              max={60000}
              step={500}
              value={wizard.budget}
              onChange={(e) => setWizard({ budget: Number(e.target.value) })}
              className="mt-4 w-full accent-brand-red"
              aria-label={t('label.budget')}
            />
            <div className="mt-2 flex justify-between text-xs text-brand-navy/50">
              <span>{formatSom(2000, lang)}</span>
              <span>{formatSom(60000, lang)}</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {BUDGET_QUICK.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setWizard({ budget: b })}
                  className={`min-h-[44px] rounded-xl text-xs font-semibold transition-all active:scale-[0.98] ${
                    wizard.budget === b ? 'text-white' : 'bg-brand-navy/5 text-brand-navy hover:bg-brand-navy/10'
                  }`}
                  style={wizard.budget === b ? { backgroundColor: 'var(--red)' } : undefined}
                >
                  {b.toLocaleString('ru-RU').replace(/\u00A0/g, ' ')}
                </button>
              ))}
            </div>
              <p className="mt-4 text-sm text-brand-navy/70">
                ≈ {formatSom(Math.ceil(wizard.budget / wizard.people), lang)} {t('label.perPerson')}
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="mt-8 flex items-center gap-3">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary flex-1">
            {t('btn.back')}
          </button>
        )}
        <button type="button" onClick={next} disabled={!canNext} className="btn-primary flex-1">
          {step < 2 ? t('btn.next') : t('btn.find')}
        </button>
      </div>
    </div>
  );
}
