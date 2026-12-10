import { routes, type RouteItem } from '@/data/routes';
import { matchRoutes, distanceForRoute, calculateRoute } from '@/lib/matcher';
import type { Theme, Hub } from '@/data/routes';
import type { Tariff } from '@/data/pricing';
import { formatSom } from '@/lib/format';
import { faq, type FaqEntry } from '@/data/faq';
import type {
  AssistantReply,
  AssistantContext,
  AssistantProvider,
  ChatMessage,
} from './types';

const LABELS = {
  openRoute: { ky: 'Маршрутту ачуу', ru: 'Открыть маршрут', en: 'Open the route' },
  startWizard: { ky: 'Мастерди баштоо', ru: 'Начать подбор', en: 'Start the wizard' },
  leaveFeedback: { ky: 'Пикир калтыруу', ru: 'Оставить отзыв', en: 'Leave feedback' },
  dontKnow: {
    ky: 'Так билбейм, пикир калтырыңыз.',
    ru: 'Не знаю точно, оставьте отзыв.',
    en: 'I am not sure — please leave feedback.',
  },
};

const THEME_HINTS: Record<Theme, string[]> = {
  ethno: ['этно', 'боз үй', 'юрта', 'кымыз', 'маданият', 'культур', 'этно', 'юрта', 'культур'],
  photo: ['фото', 'сүрөт', 'панорама', 'фотогеничн', 'photo', 'съёмк', 'фотограф'],
  history: ['тарых', 'истор', 'петроглиф', 'кербен', 'жибек', 'шелков', 'юнеско', 'unesco'],
  trek: ['треккинг', 'жөө', 'поход', 'туристич', 'көл', 'озеро', 'ашуу', 'перевал', 'trek', 'hiking'],
};

const HUB_HINTS: Record<Hub, string[]> = {
  bishkek: ['бишкек', 'bishkek'],
  osh: ['ош', 'osh', 'южн'],
  karakol: ['каракол', 'karakol', 'ысsıк-көл', 'ысsık-көл', 'иссык-куль', 'ысык-көл'],
};

function normalize(s: string): string {
  return s.toLowerCase().replace(/[.,!?;:()"«»'’—–-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractNumber(text: string, patterns: RegExp[]): number | null {
  for (const p of patterns) {
    const m = text.match(p);
    if (m) {
      const n = parseInt(m[1].replace(/\s/g, ''), 10);
      if (!Number.isNaN(n)) return n;
    }
  }
  return null;
}

function extractBudget(n: string): number | null {
  return extractNumber(n, [
    /(\d[\d\s]{2,})\s*(сом|kgs|сөм)/,
    /(\d[\d\s]{3,})/,
  ]);
}

function extractPeople(n: string): number | null {
  return extractNumber(n, [
    /(\d{1,2})\s*(адам|человек|киши|турист|перс|чел)/,
  ]);
}

function extractHours(n: string): number | null {
  const days = extractNumber(n, [/(\d{1,2})\s*(күн|дн[еяь]|сутк|day)/]);
  if (days) return days * 24;
  return extractNumber(n, [/(\d{1,2})\s*(саат|час|hour)/]);
}

function detectTheme(n: string): Theme | null {
  for (const theme of Object.keys(THEME_HINTS) as Theme[]) {
    if (THEME_HINTS[theme].some((k) => n.includes(k))) return theme;
  }
  return null;
}

function detectHub(n: string): Hub | null {
  for (const hub of Object.keys(HUB_HINTS) as Hub[]) {
    if (HUB_HINTS[hub].some((k) => n.includes(k))) return hub;
  }
  return null;
}

function routeUrl(route: RouteItem): string {
  return `/route/${route.id}`;
}

function routeCard(
  route: RouteItem,
  ctx: AssistantContext,
  tariff: Tariff,
  people: number
): string {
  const hours = ctx.wizard.hours;
  const prices = calculateRoute({
    distanceKm: distanceForRoute(route),
    durationHours: hours,
    people,
    tariff,
    entryFeePerPerson: route.entryFeePerPerson,
  });
  const name = route.name[ctx.lang];
  return `${name} — ${formatSom(prices.total, ctx.lang)} (${people} ${ctx.lang === 'ky' ? 'адамга' : ctx.lang === 'ru' ? 'чел.' : 'pax'})`;
}

function findFaq(n: string): FaqEntry | null {
  for (const entry of faq) {
    if (entry.keywords.some((k) => n.includes(k))) return entry;
  }
  return null;
}

export class LocalProvider implements AssistantProvider {
  async ask(question: string, ctx: AssistantContext, _history: ChatMessage[]): Promise<AssistantReply> {
    const n = normalize(question);

    if (/пароль|парол|password|карта|карточк|cvv|cvc|номер карты/.test(n)) {
      return {
        text: ctx.lang === 'ru'
          ? 'Никогда не отправляйте пароли и данные карты в чат. Они вам не понадобятся — оплата проходит через защищённую форму.'
          : 'Чатка пароль жана карта маалыматтарын эч качан жөнөтпөңүз. Алар кереги жок — төлөм коопсуз формада өтөт.',
      };
    }

    // Intent: route recommendation with explicit params
    const theme = detectTheme(n);
    const budget = extractBudget(n);
    const hours = extractHours(n);
    const people = extractPeople(n);
    const hub = detectHub(n);

    if ((theme || budget || hours) && !n.includes('кантип') && !n.includes('как считается')) {
      const matchArgs = {
        theme: theme ?? (ctx.wizard.theme as Theme) ?? 'trek',
        hours: hours ?? ctx.wizard.hours,
        people: people ?? ctx.wizard.people,
        budget: budget ?? ctx.wizard.budget,
      };
      const result = matchRoutes(matchArgs);
      if (result.results.length > 0) {
        const tariff: Tariff = ctx.tariff ?? 'standard';
        const lines = result.results.slice(0, 2).map((r) => routeCard(r.route, ctx, tariff, matchArgs.people));
        const text = ctx.lang === 'ru'
          ? `Под ваш запрос подходят:\n${lines.join('\n')}`
          : ctx.lang === 'en'
            ? `Matching your request:\n${lines.join('\n')}`
            : `Суранычыңызга ылайык:\n${lines.join('\n')}`;
        return {
          text,
          actions: result.results.slice(0, 2).map((r) => ({
            label: `${LABELS.openRoute[ctx.lang]} — ${r.route.name[ctx.lang]}`,
            href: routeUrl(r.route),
          })),
        };
      }
      return {
        text: ctx.lang === 'ru'
          ? 'Под такой бюджет маршрутов не нашлось. Попробуйте увеличить бюджет или сократить время.'
          : ctx.lang === 'en'
            ? 'No routes fit that budget. Try raising the budget or shortening the trip.'
            : 'Мындай бюджетке маршрут табылган жок. Бюджетти көбөйтүп же убакытты кыскартып көрүңүз.',
        actions: [{ label: LABELS.startWizard[ctx.lang], href: '/wizard' }],
      };
    }

    // FAQ lookup
    const faqHit = findFaq(n);
    if (faqHit) {
      return {
        text: ctx.lang === 'en' ? faqHit.en : ctx.lang === 'ru' ? faqHit.ru : faqHit.ky,
        actions: faqHit.actions?.map((a) => ({
          label: ctx.lang === 'en' ? a.labelEn : ctx.lang === 'ru' ? a.labelRu : a.labelKy,
          href: a.href,
        })),
      };
    }

    // Season for a named route
    const named = routes.find((r) => n.includes(normalize(r.name[ctx.lang]).slice(0, 6)) && r.name[ctx.lang].length > 3);
    if (named) {
      const months = named.bestMonths;
      const seasonText = ctx.lang === 'ru'
        ? `Лучшие месяцы: ${months.join(', ')}.`
        : ctx.lang === 'en'
          ? `Best months: ${months.join(', ')}.`
          : `Эң жакшы айлар: ${months.join(', ')}.`;
      return {
        text: `${named.name[ctx.lang]} — ${named.summary[ctx.lang]} ${seasonText}`,
        actions: [{ label: LABELS.openRoute[ctx.lang], href: routeUrl(named) }],
      };
    }

    // Off-topic fallback
    return {
      text: LABELS.dontKnow[ctx.lang],
      feedbackPrefill: question,
      actions: [
        {
          label: LABELS.leaveFeedback[ctx.lang],
          href: '#feedback',
        },
      ],
    };
  }
}
