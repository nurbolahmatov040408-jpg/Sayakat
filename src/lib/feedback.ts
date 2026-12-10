import type { FeedbackItem } from '@/types/feedback';

// Demo storage — replace with a POST to Supabase / Formspree / email.
const KEY = 'sayakat:feedback';

export function loadFeedback(): FeedbackItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FeedbackItem[]) : [];
  } catch {
    return [];
  }
}

function saveAll(items: FeedbackItem[]): void {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function submitFeedback(item: FeedbackItem): void {
  saveAll([item, ...loadFeedback()]);
}

export function clearFeedback(): void {
  localStorage.removeItem(KEY);
}

export function exportFeedbackCsv(items: FeedbackItem[]): string {
  const header = 'id;createdAt;rating;kind;message;contact;page;lang;routeId';
  const rows = items.map((f) =>
    [f.id, f.createdAt, f.rating, f.kind, f.message.replace(/[\n;]+/g, ' '), f.contact, f.page, f.lang, f.routeId ?? ''].join(';')
  );
  return [header, ...rows].join('\n');
}
