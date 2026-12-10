import { HUBS, routes, type RouteItem, type Theme } from '@/data/routes';
import { pricing, type Tariff } from '@/data/pricing';

export interface RoutePrices {
  transport: number;
  stay: number;
  guide: number;
  fees: number;
  service: number;
  total: number;
}

export interface MatchResult {
  route: RouteItem;
  tariff: Tariff;
  hours: number;
  people: number;
  total: number;
  perPerson: number;
  score: number;
  nearTheme: boolean;
  badge: 'economy' | 'optimal' | 'comfort';
  prices: RoutePrices;
}

export interface MatchOutput {
  results: MatchResult[];
  cheapestMissing: { route: RouteItem; total: number; deficit: number } | null;
}

const THEME_NEIGHBORS: Record<Theme, Theme[]> = {
  ethno: ['history', 'photo'],
  photo: ['trek', 'ethno'],
  history: ['ethno', 'photo'],
  trek: ['photo', 'history'],
};

export function haversine(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Round to whole tens so every price line looks clean (7 200 instead of 7 227). */
const round10 = (v: number): number => Math.round(v / 10) * 10;

/** Cost formula. Mock constants live in /src/data/pricing.ts — replace with real partner API later. */
export function calculateRoute(args: {
  distanceKm: number;
  durationHours: number;
  people: number;
  tariff: Tariff;
  entryFeePerPerson: number;
}): RoutePrices {
  const { distanceKm, durationHours, people, tariff, entryFeePerPerson } = args;
  const p = pricing;
  const days = Math.max(1, Math.round(durationHours / 24));
  const shortTour = durationHours <= p.shortTourMaxHours;

  const baseCar = distanceKm * p.roundTripFactor * p.ratePerKm[tariff];
  const waitFee = !shortTour && days > 1 ? (days - 1) * p.driverWaitPerDay : 0;
  let car = baseCar + waitFee;
  if (people > p.carCapacity) car *= p.secondVehicleFactor;

  const stay = shortTour
    ? p.mealForShortTour * people
    : Math.max(1, days - 1) * p.stayPerNight[tariff] * people;

  const guide =
    durationHours >= 4 && durationHours <= 6
      ? p.guideDayRate[tariff] * p.shortGuideFactor
      : p.guideDayRate[tariff] * days;

  const fees = entryFeePerPerson * people;

  const transport = round10(car);
  const stayR = round10(stay);
  const guideR = round10(guide);
  const subtotal = transport + stayR + guideR + fees;
  const service = round10(subtotal * p.serviceFeeRate);
  const total = subtotal + service;

  return {
    transport,
    stay: stayR,
    guide: guideR,
    fees,
    service,
    total,
  };
}

export function distanceForRoute(route: RouteItem): number {
  const hub = HUBS[route.hub];
  return haversine(hub, route.coords) * pricing.roadFactor;
}

/** Pick duration format from route.durations closest to requested, not exceeding it by more than 25%. */
function pickDuration(route: RouteItem, requestedHours: number): number | null {
  let best: number | null = null;
  let bestDiff = Infinity;
  for (const d of route.durations) {
    const diff = Math.abs(d - requestedHours);
    const allowed = d <= requestedHours || d / requestedHours <= 1.25;
    if (allowed && diff < bestDiff) {
      bestDiff = diff;
      best = d;
    }
  }
  if (best === null) {
    // nothing fits even with 25% tolerance: fall back to the smallest format if reasonably close
    const min = Math.min(...route.durations);
    return requestedHours >= min * 0.7 ? min : null;
  }
  return best;
}

function score(args: {
  total: number;
  budget: number;
  hours: number;
  requestedHours: number;
  hiddenScore: number;
  monthOk: boolean;
}): number {
  const { total, budget, hours, requestedHours, hiddenScore, monthOk } = args;
  const ratio = total / budget;
  let budgetScore: number;
  if (ratio >= 0.7 && ratio <= 0.95) budgetScore = 1;
  else if (ratio < 0.7) budgetScore = Math.max(0, ratio / 0.7);
  else budgetScore = Math.max(0, 1 - (ratio - 0.95) * 2);

  const timeScore = Math.min(hours, requestedHours) / Math.max(hours, requestedHours);
  const hidden = hiddenScore / 10;
  const season = monthOk ? 1 : 0;

  return Math.round((0.4 * budgetScore + 0.3 * timeScore + 0.2 * hidden + 0.1 * season) * 100);
}

interface Candidate {
  route: RouteItem;
  hours: number;
  prices: RoutePrices;
  tariff: Tariff;
  nearTheme: boolean;
}

export function matchRoutes(args: {
  theme: Theme;
  hours: number;
  people: number;
  budget: number;
  currentMonth?: number;
}): MatchOutput {
  const { theme, hours, people, budget } = args;
  const currentMonth = args.currentMonth ?? new Date().getMonth() + 1;

  const candidates: Candidate[] = [];
  let cheapestMissing: { route: RouteItem; total: number; deficit: number } | null = null;

  const themesToTry: { theme: Theme; near: boolean }[] = [
    { theme, near: false },
    ...THEME_NEIGHBORS[theme].map((t) => ({ theme: t, near: true })),
  ];

  for (const { theme: candTheme, near } of themesToTry) {
    for (const route of routes.filter((r) => r.theme === candTheme)) {
      const pickedHours = pickDuration(route, hours);
      if (pickedHours === null) continue;
      const distanceKm = distanceForRoute(route);
      const tariffs: Tariff[] = near ? ['standard'] : ['economy', 'standard', 'comfort'];
      let bestFit: Candidate | null = null;
      for (const tariff of tariffs) {
        const prices = calculateRoute({
          distanceKm,
          durationHours: pickedHours,
          people,
          tariff,
          entryFeePerPerson: route.entryFeePerPerson,
        });
        if (prices.total <= budget) {
          // keep the most expensive affordable option for this route (best quality within budget)
          if (!bestFit || prices.total > bestFit.prices.total) {
            bestFit = { route, hours: pickedHours, prices, tariff, nearTheme: near };
          }
        } else {
          const deficit = prices.total - budget;
          const bestOver = !cheapestMissing || deficit < cheapestMissing.deficit;
          if (bestOver) cheapestMissing = { route, total: prices.total, deficit };
        }
      }
      if (bestFit) candidates.push(bestFit);
    }
  }

  if (candidates.length === 0) {
    return { results: [], cheapestMissing };
  }

  const scored = candidates
    .map((c) => ({
      ...c,
      score: score({
        total: c.prices.total,
        budget,
        hours: c.hours,
        requestedHours: hours,
        hiddenScore: c.route.hiddenScore,
        monthOk: c.route.bestMonths.includes(currentMonth),
      }),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // assign badges by relative price among the chosen three
  const byPrice = [...scored].sort((a, b) => a.prices.total - b.prices.total);
  const badgeOf = new Map<string, MatchResult['badge']>();
  byPrice.forEach((c, i) => {
    badgeOf.set(c.route.id, i === 0 ? 'economy' : i === 1 ? 'optimal' : 'comfort');
  });

  const results: MatchResult[] = scored.map((c) => ({
    route: c.route,
    tariff: c.tariff,
    hours: c.hours,
    people,
    total: c.prices.total,
    perPerson: Math.ceil(c.prices.total / people),
    score: c.score,
    nearTheme: c.nearTheme,
    badge: badgeOf.get(c.route.id) ?? 'optimal',
    prices: c.prices,
  }));

  return { results, cheapestMissing };
}
