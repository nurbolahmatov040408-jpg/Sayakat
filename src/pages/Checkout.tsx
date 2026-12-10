import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CreditCard, Loader2, ChevronLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { routes } from '@/data/routes';
import { calculateRoute, distanceForRoute } from '@/lib/matcher';
import { formatSom, generateTicketId } from '@/lib/format';
import { getPartner } from '@/data/partners';
import type { Tariff } from '@/data/pricing';
import type { Ticket } from '@/context/AppContext';
import type { TKey } from '@/i18n';
import { KoshkarMuyuz, OrnamentDivider } from '@/components/ornaments';

const PAYMENTS = [
  { id: 'elsom', label: { ky: 'Элсом', ru: 'Элсом', en: 'ElSom' } },
  { id: 'odengi', label: { ky: 'O!Деньги', ru: 'O!Деньги', en: 'O!Money' } },
  { id: 'mbank', label: { ky: 'MBank', ru: 'MBank', en: 'MBank' } },
  { id: 'card', label: { ky: 'Карта', ru: 'Карта', en: 'Card' } },
];

export default function Checkout() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, lang, wizard, addTicket } = useApp();

  const route = routes.find((r) => r.id === id);
  const state = location.state as { tariff?: Tariff; total?: number } | null;
  const tariff: Tariff = state?.tariff ?? 'standard';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  });
  const [people, setPeople] = useState(wizard.people);
  const [payment, setPayment] = useState('mbank');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = useMemo(() => {
    if (!route) return 0;
    return calculateRoute({
      distanceKm: distanceForRoute(route),
      durationHours: wizard.hours,
      people,
      tariff,
      entryFeePerPerson: route.entryFeePerPerson,
    }).total;
  }, [route, people, tariff, wizard.hours]);

  if (!route) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <button type="button" onClick={() => navigate('/')} className="btn-primary">
          {t('cta.start')}
        </button>
      </div>
    );
  }

  const formatPhone = (value: string): string => {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('996')) digits = digits.slice(3);
    digits = digits.slice(0, 9);
    const parts = [
      digits.slice(0, 3),
      digits.slice(3, 6),
      digits.slice(6, 9),
    ].filter(Boolean);
    return `+996 ${parts.join(' ')}`.trim();
  };

  const submit = () => {
    if (name.trim().length < 2) {
      setError(t('checkout.invalidName'));
      return;
    }
    if (phone.replace(/\D/g, '').length < 12) {
      setError(t('checkout.invalidPhone'));
      return;
    }
    setError(null);
    setProcessing(true);
    setTimeout(() => {
      // Mock payment — replace with real payment gateway API integration.
      const ticketId = generateTicketId();
      const ticket: Ticket = {
        id: ticketId,
        routeId: route.id,
        routeName: route.name,
        region: route.region,
        date,
        people,
        buyerName: name.trim(),
        buyerPhone: phone,
        total,
        tariff,
        createdAt: new Date().toISOString(),
        slots: [
          { kind: 'driver', partnerName: getPartner('driver', route.id, tariff).name, partnerPhone: getPartner('driver', route.id, tariff).phone, checkedAt: null },
          { kind: 'stay', partnerName: getPartner('stay', route.id, tariff).name, partnerPhone: getPartner('stay', route.id, tariff).phone, checkedAt: null },
          { kind: 'guide', partnerName: getPartner('guide', route.id, tariff).name, partnerPhone: getPartner('guide', route.id, tariff).phone, checkedAt: null },
        ],
      };
      addTicket(ticket);
      navigate(`/ticket/${ticketId}`, { replace: true });
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-xl animate-fade-up pb-8">
      <button
        type="button"
        onClick={() => navigate(`/route/${route.id}`)}
        className="mb-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand-navy/70 hover:text-brand-red"
      >
        <ChevronLeft size={18} aria-hidden /> {t('btn.back')}
      </button>

      <h1 className="flex items-center gap-2.5 text-2xl font-bold text-brand-navy">
        <KoshkarMuyuz size={30} color="var(--red)" aria-hidden="true" />
        {t('checkout.title')}
      </h1>
      <p className="mt-1 text-sm text-brand-navy/60">{route.name[lang]}</p>
      <OrnamentDivider className="my-4" />

      <div className="card mt-5 space-y-4 p-5">
        <label className="block">
          <span className="text-sm font-medium text-brand-navy">{t('checkout.name')}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('checkout.namePlaceholder')}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-brand-navy/10 bg-white/75 px-4 backdrop-blur-sm text-sm outline-none transition-colors focus:border-brand-red"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-brand-navy">{t('checkout.phone')}</span>
          <input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-brand-navy/10 bg-white/75 px-4 backdrop-blur-sm text-sm outline-none transition-colors focus:border-brand-red"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm font-medium text-brand-navy">{t('checkout.date')}</span>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-brand-navy/10 bg-white/75 px-3 backdrop-blur-sm text-sm outline-none transition-colors focus:border-brand-red"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-brand-navy">{t('checkout.people')}</span>
            <input
              type="number"
              min={1}
              max={8}
              value={people}
              onChange={(e) => setPeople(Math.min(8, Math.max(1, Number(e.target.value) || 1)))}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-brand-navy/10 bg-white/75 px-3 backdrop-blur-sm text-sm outline-none transition-colors focus:border-brand-red"
            />
          </label>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-brand-navy">{t('checkout.payment')}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PAYMENTS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={payment === p.id}
                onClick={() => setPayment(p.id)}
                className={`min-h-[44px] rounded-xl text-sm font-semibold transition-all active:scale-[0.98] ${
                  payment === p.id
                    ? 'bg-brand-red text-white shadow'
                    : 'bg-brand-navy/5 text-brand-navy hover:bg-brand-navy/10'
                }`}
              >
                {p.label[lang]}
              </button>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="rounded-xl bg-brand-red/10 px-4 py-2.5 text-sm font-medium text-brand-red">
            {error}
          </p>
        )}

        <div className="flex items-center justify-between border-t border-brand-navy/10 pt-4">
          <span className="text-sm font-medium text-brand-navy/70">{t('label.total')}</span>
          <span className="text-xl font-bold text-brand-red">{formatSom(total, lang)}</span>
        </div>

        <button type="button" onClick={submit} disabled={processing} className="btn-primary w-full">
          {processing ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden /> {t('checkout.processing')}
            </>
          ) : (
            <>
              <CreditCard size={18} aria-hidden /> {t('btn.pay')} · {formatSom(total, lang)}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
