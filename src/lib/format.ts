import type { Lang } from '@/i18n';

export function formatSom(value: number, lang: Lang = 'ky'): string {
  const locale = lang === 'en' ? 'en-US' : 'ru-RU';
  const suffix = lang === 'en' ? ' KGS' : ' сом';
  return `${Math.round(value).toLocaleString(locale).replace(/\u00A0/g, ' ')}${suffix}`;
}

export function formatDuration(hours: number, t: (k: 'time.hours' | 'time.days' | 'label.hours' | 'label.days') => string): string {
  if (hours < 24) return `${hours} ${t('label.hours')}`;
  const days = hours / 24;
  return `${days} ${t('label.days')}`;
}

export function formatDurationLabel(hours: number, lang: Lang): string {
  const units = lang === 'ky'
    ? { h: 'саат', d: 'күн' }
    : lang === 'ru'
      ? { h: 'часов', d: 'дней' }
      : { h: 'hours', d: 'days' };
  if (hours < 24) return `${hours} ${units.h}`;
  return `${hours / 24} ${units.d}`;
}

export function generateTicketId(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const block = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `SYK-${block()}-${block()}`;
}
