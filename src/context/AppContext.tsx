import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dictionaries, type Lang, type TKey, type Translate } from '@/i18n';

interface WizardState {
  theme: string | null;
  hours: number;
  people: number;
  budget: number;
}

export interface TicketSlot {
  kind: 'driver' | 'stay' | 'guide';
  partnerName: string;
  partnerPhone: string;
  checkedAt: string | null;
}

export interface Ticket {
  id: string;
  routeId: string;
  routeName: { ky: string; ru: string; en: string };
  region: { ky: string; ru: string; en: string };
  date: string;
  people: number;
  buyerName: string;
  buyerPhone: string;
  total: number;
  tariff: string;
  slots: TicketSlot[];
  createdAt: string;
}

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translate;
  wizard: WizardState;
  setWizard: (w: Partial<WizardState>) => void;
  tickets: Ticket[];
  addTicket: (t: Ticket) => void;
}

const defaultWizard: WizardState = { theme: null, hours: 24, people: 2, budget: 20000 };

const AppContext = createContext<AppState | null>(null);

const LANGS: Lang[] = ['ky', 'ru', 'en'];

function loadLang(): Lang {
  try {
    const raw = localStorage.getItem('sayakat.lang');
    if (!raw) return 'ky';
    const parsed: unknown = JSON.parse(raw);
    return LANGS.includes(parsed as Lang) ? (parsed as Lang) : 'ky';
  } catch {
    return 'ky';
  }
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang);
  const [wizard, setWizardState] = useState<WizardState>(() => load<WizardState>('sayakat.wizard', defaultWizard));
  const [tickets, setTickets] = useState<Ticket[]>(() => load<Ticket[]>('sayakat.tickets', []));

  useEffect(() => {
    localStorage.setItem('sayakat.lang', JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    localStorage.setItem('sayakat.wizard', JSON.stringify(wizard));
  }, [wizard]);
  useEffect(() => {
    localStorage.setItem('sayakat.tickets', JSON.stringify(tickets));
  }, [tickets]);

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang: setLangState,
      t: (key) => dictionaries[lang][key] ?? key,
      wizard,
      setWizard: (w) => setWizardState((prev) => ({ ...prev, ...w })),
      tickets,
      addTicket: (ticket) => setTickets((prev) => [ticket, ...prev]),
    }),
    [lang, wizard, tickets]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useT(): Translate {
  return useApp().t;
}
