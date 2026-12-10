import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  CircleCheck as CheckCircle2,
  Car,
  Chrome as Home,
  Compass as CompassIcon,
  Copy,
  ChevronLeft,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatSom } from '@/lib/format';
import type { TicketSlot } from '@/context/AppContext';
import { OrnamentBorder, OrnamentDivider } from '@/components/ornaments';
import type { TKey } from '@/i18n';

const SLOT_META: Record<TicketSlot['kind'], { icon: typeof Car; labelKey: TKey }> = {
  driver: { icon: Car, labelKey: 'ticket.driver' },
  stay: { icon: Home, labelKey: 'ticket.stay' },
  guide: { icon: CompassIcon, labelKey: 'ticket.guide' },
};

export default function Ticket() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const { t, lang, tickets } = useApp();
  const ticket = tickets.find((tk) => tk.id === ticketId);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-lg font-bold text-brand-navy">{t('verify.invalid')}</p>
        <Link to="/" className="btn-primary mt-4">{t('cta.start')}</Link>
      </div>
    );
  }

  const verifyUrl = `${window.location.origin}/verify/${ticket.id}`;
  const tariffLabel = t(`tariff.${ticket.tariff}` as TKey);

  const copyTicketId = async () => {
    await navigator.clipboard.writeText(ticket.id).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const confirmations: { key: TKey }[] = [
    { key: 'ticket.driverOk' },
    { key: 'ticket.stayOk' },
    { key: 'ticket.guideOk' },
  ];

  return (
    <div className="mx-auto max-w-md animate-fade-up">
      <h1 className="mb-4 text-center text-xl font-bold text-brand-navy">{t('ticket.pageTitle')}</h1>

      <OrnamentBorder height={12} className="rounded-t-3xl" />
      <div ref={cardRef} className="ticket-perf relative overflow-hidden border border-brand-navy/10 bg-white/90 shadow-lg backdrop-blur-sm">
        <div className="bg-gradient-to-br from-brand-navy to-[#2A3D5C] px-5 py-6 text-center text-white">
          <img
            src="/logo-emblem.png"
            alt="SAYAKAT"
            className="mx-auto mb-3 h-16 w-16 object-contain"
          />
          <h2 className="mt-1 text-lg font-bold">{ticket.routeName[lang]}</h2>
          <p className="text-xs text-white/70">{ticket.region[lang]}</p>
        </div>

        <div className="relative flex justify-center border-b border-dashed border-brand-navy/20 py-6">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-brand-navy/10">
            <QRCodeSVG value={verifyUrl} size={220} aria-label={`QR ${ticket.id}`} />
          </div>
          <p className="absolute bottom-2 right-3 font-mono text-xs font-bold text-brand-navy">
            #{ticket.id}
          </p>
        </div>

        <div className="space-y-2.5 px-5 py-4 text-sm">
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.bookingNo')}</span>
            <span className="font-mono font-bold text-brand-navy">#{ticket.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.route')}</span>
            <span className="font-semibold text-brand-navy">{ticket.routeName[lang]}</span>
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
            <span className="text-brand-navy/60">{t('ticket.tariff')}</span>
            <span className="font-semibold text-brand-navy">{tariffLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('label.total')}</span>
            <span className="font-bold text-brand-red">{formatSom(ticket.total, lang)}</span>
          </div>
        </div>

        <div className="px-5 py-4">
          <OrnamentDivider className="mb-3" />
          <p className="text-xs font-bold uppercase tracking-wide text-brand-navy/50">{t('ticket.slots')}</p>
          <div className="mt-3 space-y-2">
            {confirmations.map(({ key }) => (
              <div
                key={key}
                className="flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700"
              >
                <CheckCircle2 size={15} aria-hidden />
                {t(key)}
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 pb-5">
          <OrnamentDivider className="mb-3" />
          <p className="text-xs font-bold uppercase tracking-wide text-brand-navy/50">{t('ticket.slots')}</p>
          <div className="mt-3 space-y-2.5">
            {ticket.slots.map((slot) => {
              const Icon = SLOT_META[slot.kind].icon;
              return (
                <div key={slot.kind} className="flex items-center gap-3 rounded-xl bg-brand-cream/75 p-3 backdrop-blur-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Icon size={17} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-brand-navy">{t(SLOT_META[slot.kind].labelKey)}</p>
                    <p className="truncate text-xs text-brand-navy/70">{slot.partnerName}</p>
                    <p className="text-[11px] text-brand-navy/50">{slot.partnerPhone}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 size={12} aria-hidden />
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-brand-navy/50">{t('ticket.show')}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 no-print">
        <button type="button" onClick={copyTicketId} className="btn-secondary">
          <Copy size={17} aria-hidden /> {t('btn.copyTicket')}
        </button>
        <Link to="/" className="btn-primary">
          <Home size={17} aria-hidden /> {t('btn.home')}
        </Link>
      </div>
      {copied && (
        <p className="mt-2 text-center text-xs font-semibold text-emerald-700">
          <CheckCircle2 size={12} className="mr-1 inline" aria-hidden /> {t('ticket.idCopied')}
        </p>
      )}

      <Link to="/results" className="mt-6 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand-navy/70 hover:text-brand-red no-print">
        <ChevronLeft size={18} aria-hidden /> {t('res.title')}
      </Link>
    </div>
  );
}
