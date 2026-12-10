import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Loader2, Star, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { routes } from '@/data/routes';
import { submitFeedback } from '@/lib/feedback';
import type { FeedbackItem, FeedbackKind } from '@/types/feedback';
import { Tunduk } from '@/components/ornaments';
import { OrnamentBorder } from '@/components/ornaments';
import type { TKey } from '@/i18n';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  initialKind?: FeedbackKind | null;
  initialMessage?: string;
}

const KINDS: { key: FeedbackKind; labelKey: TKey }[] = [
  { key: 'suggestion', labelKey: 'fb.type.suggestion' },
  { key: 'bug', labelKey: 'fb.type.bug' },
  { key: 'question', labelKey: 'fb.type.question' },
  { key: 'thanks', labelKey: 'fb.type.thanks' },
];

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const RESEND_COOLDOWN_MS = 30_000;

function loadLastSentAt(): number {
  try {
    return Number(localStorage.getItem('sayakat:feedback:last') ?? 0);
  } catch {
    return 0;
  }
}

export default function FeedbackModal({ open, onClose, initialKind, initialMessage }: FeedbackModalProps) {
  const { t, lang } = useApp();
  const location = useLocation();
  const [rating, setRating] = useState(0);
  const [kind, setKind] = useState<FeedbackKind | null>(initialKind ?? null);
  const [message, setMessage] = useState(initialMessage ?? '');
  const [contact, setContact] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;
    if (initialKind) setKind(initialKind);
    if (initialMessage) setMessage(initialMessage);
    const node = dialogRef.current;
    const first = node?.querySelector<HTMLElement>('button, input, textarea, [tabindex]');
    first?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'Tab' && node) {
        const list = Array.from(
          node.querySelectorAll<HTMLElement>(
            'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled'));
        if (list.length === 0) return;
        const firstEl = list[0];
        const lastEl = list[list.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, initialKind, initialMessage]);

  if (!open) return null;

  const contactOk =
    contact.trim() === '' ||
    /^\+996\s?\d{3}\s?\d{3}\s?\d{3}$/.test(contact.trim()) ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
  const canSend = rating > 0 && message.trim().length >= MESSAGE_MIN && contactOk && !cooldown && !sending;

  const onRatingKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setRating((r) => Math.min(5, r + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setRating((r) => Math.max(1, r - 1));
    }
  };

  const submit = () => {
    if (!canSend) return;
    setSending(true);
    setError(false);
    setTimeout(() => {
      try {
        const routeId = location.pathname.startsWith('/route/')
          ? (location.pathname.split('/')[2] ?? null)
          : null;
        const validRoute = routes.some((r) => r.id === routeId) ? routeId : null;
        const item: FeedbackItem = {
          id: `fb-${Date.now()}`,
          createdAt: new Date().toISOString(),
          rating,
          kind: kind ?? 'question',
          message: message.trim(),
          contact: contact.trim(),
          page: location.pathname,
          lang,
          routeId: validRoute,
        };
        submitFeedback(item);
        localStorage.setItem('sayakat:feedback:last', String(Date.now()));
        setSending(false);
        setSent(true);
        setCooldown(true);
        setTimeout(() => setCooldown(false), RESEND_COOLDOWN_MS);
      } catch {
        setSending(false);
        setError(true);
      }
    }, 1000);
  };

  const closeAndReset = () => {
    onClose();
    setTimeout(() => {
      setSent(false);
      setError(false);
      setRating(0);
      setKind(null);
      setMessage('');
      setContact('');
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="presentation">
      <button
        type="button"
        aria-label={t('fb.close')}
        onClick={closeAndReset}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-brand-navy/50 backdrop-blur-sm motion-safe:animate-[fadeIn_200ms_ease-out]"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
        className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-3xl bg-[#FDF8EE]/95 shadow-2xl backdrop-blur-md motion-safe:animate-[slideUp_250ms_ease-out] sm:max-w-lg sm:rounded-3xl"
      >
        <OrnamentBorder height={10} />
        <div className="flex items-center justify-between border-b border-brand-navy/10 px-5 py-3">
          <h2 id="feedback-title" className="text-base font-bold text-brand-navy">
            {t('fb.title')}
          </h2>
          <button
            type="button"
            onClick={closeAndReset}
            aria-label={t('fb.close')}
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand-navy/70 hover:bg-brand-navy/5 hover:text-brand-navy"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        {sent ? (
          <div className="px-5 py-10 text-center">
            <CheckCircle2 size={56} className="mx-auto text-emerald-600" aria-hidden />
            <p className="mt-4 text-base font-bold text-brand-navy">{t('fb.sent')}</p>
            <button type="button" onClick={closeAndReset} className="btn-primary mt-5 min-w-[160px]">
              {t('fb.close')}
            </button>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
            <div>
              <span className="text-sm font-medium text-brand-navy">{t('fb.rating')}</span>
              <div
                role="radiogroup"
                aria-label={t('fb.rating')}
                tabIndex={0}
                onKeyDown={onRatingKey}
                className="mt-2 flex gap-1.5"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n}`}
                    onClick={() => setRating(n)}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      n <= rating ? 'bg-brand-gold/30 text-amber-600' : 'bg-white/70 text-brand-navy/25 hover:bg-white'
                    }`}
                  >
                    <Star size={22} fill={n <= rating ? 'currentColor' : 'none'} aria-hidden />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-sm font-medium text-brand-navy">{t('fb.type')}</span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {KINDS.map(({ key, labelKey }) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={kind === key}
                    onClick={() => setKind(key)}
                    className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors ${
                      kind === key
                        ? 'bg-brand-navy text-white'
                        : 'bg-white/70 text-brand-navy ring-1 ring-brand-navy/10 hover:bg-white'
                    }`}
                  >
                    {t(labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="text-sm font-medium text-brand-navy">{t('fb.message')}</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MESSAGE_MAX))}
                rows={4}
                className="mt-1.5 w-full resize-none rounded-xl border-2 border-brand-navy/10 bg-white/90 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-red"
              />
              <span className="mt-0.5 block text-right text-[11px] text-brand-navy/40">
                {message.length} / {MESSAGE_MAX}
              </span>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-brand-navy">{t('fb.contact')}</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className={`mt-1.5 min-h-[44px] w-full rounded-xl border-2 bg-white/90 px-3 text-sm outline-none transition-colors focus:border-brand-red ${
                  contactOk ? 'border-brand-navy/10' : 'border-brand-red'
                }`}
              />
              {!contactOk && (
                <span className="mt-1 block text-xs font-medium text-brand-red">{t('fb.contactInvalid')}</span>
              )}
            </label>

            {error && (
              <p role="alert" className="rounded-xl bg-brand-red/10 px-4 py-2.5 text-sm font-medium text-brand-red">
                {t('fb.error')}
              </p>
            )}

            <div className="flex gap-2 pb-2">
              <button type="button" onClick={closeAndReset} className="btn-secondary min-h-[44px] flex-1">
                {t('fb.close')}
              </button>
              <button type="button" onClick={submit} disabled={!canSend} className="btn-primary min-h-[44px] flex-1 disabled:opacity-40">
                {sending ? (
                  <>
                    <Loader2 size={17} className="animate-spin" aria-hidden /> {t('fb.sending')}
                  </>
                ) : (
                  t('fb.send')
                )}
              </button>
            </div>
            {sending && (
              <div className="flex justify-center pb-2" aria-hidden="true">
                <span className="animate-spin" style={{ animationDuration: '1.2s' }}>
                  <Tunduk size={28} color="var(--red)" />
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
