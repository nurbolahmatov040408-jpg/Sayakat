import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, ShieldX, Car, Home, Compass as CompassIcon } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatSom } from '@/lib/format';
import type { TicketSlot } from '@/context/AppContext';
import { KoshkarMuyuz, OrnamentDivider } from '@/components/ornaments';

const slotIcons: Record<TicketSlot['kind'], typeof Car> = {
  driver: Car,
  stay: Home,
  guide: CompassIcon,
};

const slotLabels: Record<TicketSlot['kind'], 'ticket.driver' | 'ticket.stay' | 'ticket.guide'> = {
  driver: 'ticket.driver',
  stay: 'ticket.stay',
  guide: 'ticket.guide',
};

export default function Verify() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const { t, lang, tickets } = useApp();
  const ticket = tickets.find((tk) => tk.id === ticketId);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-md animate-fade-up py-16 text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
          <ShieldX size={40} aria-hidden />
        </span>
        <h1 className="mt-4 text-xl font-bold text-brand-red">{t('verify.invalid')}</h1>
        <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">{t('verify.invalidText')}</p>
        <Link to="/" className="btn-primary mt-6">{t('cta.start')}</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md animate-fade-up">
      <div className="card overflow-hidden p-0 text-center">
        <div className="bg-emerald-50/80 px-5 py-8 backdrop-blur-sm">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <ShieldCheck size={44} aria-hidden />
          </span>
          <h1 className="mt-3 text-xl font-bold text-emerald-700">{t('verify.valid')}</h1>
          <p className="mt-1 font-mono text-sm font-semibold text-brand-navy">{ticket.id}</p>
        </div>

        <div className="space-y-2.5 px-5 py-5 text-left text-sm">
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.route')}</span>
            <span className="max-w-[60%] text-right font-semibold text-brand-navy">{ticket.routeName[lang]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.date')}</span>
            <span className="font-semibold text-brand-navy">{ticket.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('verify.participants')}</span>
            <span className="font-semibold text-brand-navy">{ticket.people}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('label.total')}</span>
            <span className="font-bold text-brand-red">{formatSom(ticket.total, lang)}</span>
          </div>
        </div>

        <div className="border-t border-brand-navy/10 px-5 py-4 text-left">
          <OrnamentDivider className="mb-3" />
          <p className="text-xs font-bold uppercase tracking-wide text-brand-navy/50">{t('verify.partners')}</p>
          <div className="mt-2 space-y-2">
            {ticket.slots.map((slot) => {
              const Icon = slotIcons[slot.kind];
              return (
                <div key={slot.kind} className="flex items-center gap-3 rounded-xl bg-brand-cream/75 p-3 backdrop-blur-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Icon size={17} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-brand-navy">{t(slotLabels[slot.kind])}</p>
                    <p className="truncate text-xs text-brand-navy/70">{slot.partnerName}</p>
                  </div>
                  {slot.checkedAt ? (
                    <span className="shrink-0 text-[11px] font-bold text-emerald-700">
                      {t('ticket.checkedAt')} {slot.checkedAt}
                    </span>
                  ) : (
                    <span className="shrink-0 text-[11px] font-semibold text-brand-navy/40">—</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
