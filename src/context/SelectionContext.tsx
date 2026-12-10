import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  drivers,
  stays,
  guides,
  type Driver,
  type Stay,
  type Guide,
  type Hub,
  type PartnerTier,
} from '@/data/partners';
import { pricing, type Tariff } from '@/data/pricing';
import type { RouteItem } from '@/data/routes';
import { distanceForRoute } from '@/lib/matcher';

export type PartnerCategory = 'driver' | 'stay' | 'guide';

export interface SelectedPartners {
  driverId: string | null;
  stayId: string | null;
  guideId: string | null;
}

export interface RoutePrices {
  transport: number;
  stay: number;
  guide: number;
  fees: number;
  service: number;
  total: number;
}

const TIER_OF_TARIFF: Record<Tariff, PartnerTier> = {
  economy: 'eco',
  standard: 'standard',
  comfort: 'comfort',
};

const roundTo100 = (v: number): number => Math.round(v / 100) * 100;

function loadSelection(routeId: string): SelectedPartners | null {
  try {
    const raw = localStorage.getItem(`sayakat:selection:${routeId}`);
    return raw ? (JSON.parse(raw) as SelectedPartners) : null;
  } catch {
    return null;
  }
}

export function defaultDriverFor(tariff: Tariff, hub: Hub, people: number): Driver | undefined {
  const tier = TIER_OF_TARIFF[tariff];
  const suitable = drivers.filter((d) => d.hubs.includes(hub) && d.seats >= people);
  return suitable.find((d) => d.tier === tier) ?? suitable.slice().sort((a, b) => b.rating - a.rating)[0];
}

export function defaultStayFor(tariff: Tariff, hub: Hub, people: number): Stay | undefined {
  const tier = TIER_OF_TARIFF[tariff];
  const suitable = stays.filter((s) => s.hubs.includes(hub) && s.maxGuests >= people);
  return suitable.find((s) => s.tier === tier) ?? suitable.slice().sort((a, b) => b.rating - a.rating)[0];
}

export function defaultGuideFor(tariff: Tariff, hub: Hub): Guide | undefined {
  const tier = TIER_OF_TARIFF[tariff];
  const suitable = guides.filter((g) => g.hubs.includes(hub));
  return suitable.find((g) => g.tier === tier) ?? suitable.slice().sort((a, b) => b.rating - a.rating)[0];
}

export function computePrices(
  route: RouteItem,
  driver: Driver | undefined,
  stay: Stay | undefined,
  guide: Guide | undefined,
  hours: number,
  people: number,
  tariff: Tariff
): RoutePrices {
  const distanceKm = distanceForRoute(route);
  const days = Math.max(1, Math.round(hours / 24));
  const shortTour = hours <= pricing.shortTourMaxHours;
  const nights = shortTour ? 0 : Math.max(1, days - 1);

  const ratePerKm = driver?.ratePerKm ?? pricing.ratePerKm[tariff];
  const baseCar = distanceKm * pricing.roundTripFactor * ratePerKm;
  const waitFee = !shortTour && days > 1 ? (days - 1) * pricing.driverWaitPerDay : 0;
  let car = baseCar + waitFee;
  if (people > pricing.carCapacity) car *= pricing.secondVehicleFactor;
  const transport = roundTo100(car);

  const stayPerNight = stay?.pricePerPersonNight ?? pricing.stayPerNight[tariff];
  const stayTotal = shortTour ? pricing.mealForShortTour * people : nights * stayPerNight * people;
  const stayR = roundTo100(stayTotal);

  const dayRate = guide?.dayRate ?? pricing.guideDayRate[tariff];
  const guideTotal = hours >= 4 && hours <= 6 ? dayRate * pricing.shortGuideFactor : dayRate * days;
  const guideR = roundTo100(guideTotal);

  const fees = route.entryFeePerPerson * people;
  const subtotal = transport + stayR + guideR + fees;
  const service = roundTo100(subtotal * pricing.serviceFeeRate);
  const total = subtotal + service;

  return { transport, stay: stayR, guide: guideR, fees, service, total };
}

interface SelectionContextValue {
  driver: Driver | undefined;
  stay: Stay | undefined;
  guide: Guide | undefined;
  selection: SelectedPartners;
  prices: RoutePrices;
  select: (category: PartnerCategory, id: string) => void;
  /** On tariff change: drop tariff-default picks; manual picks survive. */
  changeTariff: () => void;
}

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({
  route,
  hours,
  people,
  tariff,
  children,
}: {
  route: RouteItem;
  hours: number;
  people: number;
  tariff: Tariff;
  children: ReactNode;
}) {
  const [selection, setSelection] = useState<SelectedPartners>(
    () => loadSelection(route.id) ?? { driverId: null, stayId: null, guideId: null }
  );
  const [manual, setManual] = useState<Record<PartnerCategory, boolean>>({
    driver: false,
    stay: false,
    guide: false,
  });

  useEffect(() => {
    localStorage.setItem(`sayakat:selection:${route.id}`, JSON.stringify(selection));
  }, [route.id, selection]);

  const select = useCallback((category: PartnerCategory, id: string) => {
    setSelection((prev) => ({ ...prev, [`${category}Id`]: id }));
    setManual((prev) => ({ ...prev, [category]: true }));
  }, []);

  const changeTariff = useCallback(() => {
    setSelection((prev) => ({
      driverId: manual.driver ? prev.driverId : null,
      stayId: manual.stay ? prev.stayId : null,
      guideId: manual.guide ? prev.guideId : null,
    }));
  }, [manual]);

  const driver = selection.driverId
    ? drivers.find((d) => d.id === selection.driverId)
    : defaultDriverFor(tariff, route.hub, people);
  const stay = selection.stayId
    ? stays.find((s) => s.id === selection.stayId)
    : defaultStayFor(tariff, route.hub, people);
  const guide = selection.guideId
    ? guides.find((g) => g.id === selection.guideId)
    : defaultGuideFor(tariff, route.hub);

  const prices = useMemo(
    () => computePrices(route, driver, stay, guide, hours, people, tariff),
    [route, driver, stay, guide, hours, people, tariff]
  );

  const value = useMemo<SelectionContextValue>(
    () => ({ driver, stay, guide, selection, prices, select, changeTariff }),
    [driver, stay, guide, selection, prices, select, changeTariff]
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection(): SelectionContextValue {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error('useSelection must be used within SelectionProvider');
  return ctx;
}
