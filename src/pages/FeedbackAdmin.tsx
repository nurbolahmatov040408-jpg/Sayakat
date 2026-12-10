import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Trash2, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { loadFeedback, clearFeedback, exportFeedbackCsv } from '@/lib/feedback';
import type { FeedbackItem } from '@/types/feedback';
import { KoshkarMuyuz, OrnamentDivider } from '@/components/ornaments';
import type { TKey } from '@/i18n';

export default function FeedbackAdmin() {
  const { t, lang } = useApp();
  const [items, setItems] = useState<FeedbackItem[]>(() => loadFeedback());

  const average = useMemo(
    () => (items.length > 0 ? items.reduce((s, f) => s + f.rating, 0) / items.length : 0),
    [items]
  );

  const download = () => {
    const blob = new Blob([`\uFEFF${exportFeedbackCsv(items)}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sayakat-feedback.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const kindLabel = (k: FeedbackItem['kind']): string =>
    t(({
      suggestion: 'fb.type.suggestion',
      bug: 'fb.type.bug',
      question: 'fb.type.question',
      thanks: 'fb.type.thanks',
    } as const)[k] as TKey);

  return (
    <div className="mx-auto max-w-4xl animate-fade-up pb-8">
      <h1 className="text-xl font-bold text-brand-navy">{t('admin.title')}</h1>

      <div className="card mt-4 flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <p className="text-xs text-brand-navy/60">{t('admin.average')}</p>
          <p className="flex items-center gap-1 text-lg font-bold text-brand-navy">
            <Star size={18} className="text-amber-500" fill="currentColor" aria-hidden />
            {average > 0 ? average.toFixed(1) : '—'}
            <span className="text-sm font-normal text-brand-navy/50">({items.length})</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={download}
            disabled={items.length === 0}
            className="btn-secondary min-h-[44px] text-xs disabled:opacity-40"
          >
            <Download size={16} aria-hidden /> {t('admin.export')}
          </button>
          <button
            type="button"
            onClick={() => {
              clearFeedback();
              setItems([]);
            }}
            disabled={items.length === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-red/10 px-4 text-xs font-bold text-brand-red hover:bg-brand-red/20 disabled:opacity-40"
          >
            <Trash2 size={16} aria-hidden /> {t('admin.clear')}
          </button>
        </div>
      </div>

      <OrnamentDivider className="my-5" />

      {items.length === 0 ? (
        <div className="py-14 text-center">
          <KoshkarMuyuz size={44} color="var(--red)" className="mx-auto opacity-40" />
          <p className="mt-3 text-sm text-brand-navy/50">{t('admin.empty')}</p>
        </div>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-navy/10 text-xs uppercase tracking-wide text-brand-navy/50">
                <th className="px-4 py-3 font-semibold">{t('ticket.date')}</th>
                <th className="px-4 py-3 font-semibold">★</th>
                <th className="px-4 py-3 font-semibold">{t('fb.type')}</th>
                <th className="px-4 py-3 font-semibold">{t('fb.message')}</th>
                <th className="px-4 py-3 font-semibold">{t('fb.contact')}</th>
                <th className="px-4 py-3 font-semibold">{t('map.start')}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((f) => (
                <tr key={f.id} className="border-b border-brand-navy/5 last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-brand-navy/60">
                    {new Date(f.createdAt).toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU')}
                  </td>
                  <td className="px-4 py-3 font-bold text-amber-600">{f.rating}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-brand-navy/80">{kindLabel(f.kind)}</td>
                  <td className="max-w-[280px] px-4 py-3 text-xs text-brand-navy/80">{f.message}</td>
                  <td className="px-4 py-3 text-xs text-brand-navy/60">{f.contact || '—'}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-brand-navy/50">{f.page}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link to="/" className="mt-6 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-navy/60 hover:text-brand-red">
        ← SAYAKAT
      </Link>
    </div>
  );
}
