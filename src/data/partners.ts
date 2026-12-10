// Mock partner data for hackathon demo purposes — replace with real partner API later.
import type { Tariff } from './pricing';
import type { Theme } from './routes';

export type Hub = 'bishkek' | 'osh' | 'karakol';
export type PartnerLang = 'ky' | 'ru' | 'en';
export type PartnerTier = 'eco' | 'standard' | 'comfort';

interface BasePartner {
  id: string;
  name: { ky: string; ru: string };
  rating: number;
  reviews: number;
  phone: string;
  hubs: Hub[];
  tier: PartnerTier;
}

export interface Driver extends BasePartner {
  vehicle: { ky: string; ru: string };
  vehicleClass: 'sedan' | 'suv' | 'minivan';
  seats: number;
  ratePerKm: number;
  languages: PartnerLang[];
  yearsExp: number;
  perks: { ky: string; ru: string }[];
}

export interface Stay extends BasePartner {
  type: 'guesthouse' | 'yurt' | 'homestay';
  pricePerPersonNight: number;
  amenities: { ky: string; ru: string }[];
  distanceToSiteKm: number;
  maxGuests: number;
}

export interface Guide extends BasePartner {
  dayRate: number;
  languages: PartnerLang[];
  themes: Theme[];
  certified: boolean;
  yearsExp: number;
  bio: { ky: string; ru: string };
}

export const drivers: Driver[] = [
  {
    id: 'drv-viktor',
    name: { ky: 'Виктор Пан', ru: 'Виктор Пан' },
    rating: 4.6,
    reviews: 76,
    phone: '+996 553 90-12-34',
    hubs: ['bishkek', 'karakol'],
    tier: 'eco',
    vehicle: { ky: 'Toyota Corolla', ru: 'Toyota Corolla' },
    vehicleClass: 'sedan',
    seats: 4,
    ratePerKm: 22,
    languages: ['ky', 'ru', 'en'],
    yearsExp: 5,
    perks: [{ ky: 'Тамыркы мунат жыйын — кономия', ru: 'Экономичный расход топлива' }],
  },
  {
    id: 'drv-ulan',
    name: { ky: 'Улан Абаев', ru: 'Улан Абаев' },
    rating: 4.7,
    reviews: 98,
    phone: '+996 705 45-67-89',
    hubs: ['bishkek', 'osh'],
    tier: 'standard',
    vehicle: { ky: 'Toyota Hilux', ru: 'Toyota Hilux' },
    vehicleClass: 'suv',
    seats: 4,
    ratePerKm: 32,
    languages: ['ky', 'ru'],
    yearsExp: 8,
    perks: [
      { ky: 'Джип 4x4, дождевиктер', ru: 'Джип 4x4, дождевики' },
      { ky: 'Жүк жайга жер', ru: 'Место для багажа' },
    ],
  },
  {
    id: 'drv-bekzhan',
    name: { ky: 'Бекжан Осмонов', ru: 'Бекжан Осмонов' },
    rating: 4.8,
    reviews: 64,
    phone: '+996 772 33-44-55',
    hubs: ['osh'],
    tier: 'standard',
    vehicle: { ky: 'Mercedes Sprinter', ru: 'Mercedes Sprinter' },
    vehicleClass: 'minivan',
    seats: 8,
    ratePerKm: 28,
    languages: ['ky', 'ru'],
    yearsExp: 9,
    perks: [
      { ky: 'Кең салыс — 8 адамга чейин', ru: 'Просторный салон — до 8 человек' },
      { ky: 'Кондиционер', ru: 'Кондиционер' },
    ],
  },
  {
    id: 'drv-azamat',
    name: { ky: 'Азамат Токтогулов', ru: 'Азамат Токтогулов' },
    rating: 4.9,
    reviews: 132,
    phone: '+996 555 12-34-56',
    hubs: ['bishkek', 'karakol'],
    tier: 'comfort',
    vehicle: { ky: 'Toyota Land Cruiser 200', ru: 'Toyota Land Cruiser 200' },
    vehicleClass: 'suv',
    seats: 6,
    ratePerKm: 40,
    languages: ['ky', 'ru', 'en'],
    yearsExp: 12,
    perks: [
      { ky: 'Кондиционер, суу', ru: 'Кондиционер, вода' },
      { ky: 'Балдар үчүн кресло', ru: 'Детское кресло' },
    ],
  },
  {
    id: 'drv-nurlan',
    name: { ky: 'Нурлан Шериев', ru: 'Нурлан Шериев' },
    rating: 4.9,
    reviews: 145,
    phone: '+996 998 55-66-77',
    hubs: ['bishkek', 'osh', 'karakol'],
    tier: 'comfort',
    vehicle: { ky: 'Toyota 4Runner', ru: 'Toyota 4Runner' },
    vehicleClass: 'suv',
    seats: 5,
    ratePerKm: 45,
    languages: ['ky', 'ru', 'en'],
    yearsExp: 15,
    perks: [
      { ky: 'Wi-Fi маршрутта', ru: 'Wi-Fi в машине' },
      { ky: 'Фото тохтоочтор', ru: 'Фотостановки по маршруту' },
    ],
  },
];

export const stays: Stay[] = [
  {
    id: 'stay-apazov',
    name: { ky: 'Апазовдордун үй-бүлөлүк үйү', ru: 'Семейный дом Апазовых' },
    rating: 4.7,
    reviews: 54,
    phone: '+996 772 66-77-88',
    hubs: ['osh'],
    tier: 'eco',
    type: 'homestay',
    pricePerPersonNight: 1500,
    amenities: [
      { ky: 'Үй тамагы', ru: 'Домашняя еда' },
      { ky: 'Ысык душ', ru: 'Горячий душ' },
    ],
    distanceToSiteKm: 1,
    maxGuests: 6,
  },
  {
    id: 'stay-aya',
    name: { ky: '«Ая» боз үй кэмпи', ru: 'Юрточный стан «Ая»' },
    rating: 4.6,
    reviews: 41,
    phone: '+996 998 11-22-33',
    hubs: ['karakol'],
    tier: 'eco',
    type: 'yurt',
    pricePerPersonNight: 1800,
    amenities: [
      { ky: 'Боз үй, камин', ru: 'Юрта, камин' },
      { ky: 'Эртеңки тамак', ru: 'Завтрак' },
    ],
    distanceToSiteKm: 2,
    maxGuests: 12,
  },
  {
    id: 'stay-jeruy',
    name: { ky: '«Жер-Үй» конок үйү', ru: 'Гостевой дом «Джер-Уй»' },
    rating: 4.8,
    reviews: 112,
    phone: '+996 555 77-88-99',
    hubs: ['bishkek', 'karakol'],
    tier: 'standard',
    type: 'guesthouse',
    pricePerPersonNight: 2200,
    amenities: [
      { ky: 'Душ, отопление', ru: 'Душ, отопление' },
      { ky: 'Wi-Fi, кухня', ru: 'Wi-Fi, кухня' },
    ],
    distanceToSiteKm: 3,
    maxGuests: 10,
  },
  {
    id: 'stay-tuz',
    name: { ky: '«Туз» боз үй кэмпи', ru: 'Юрточный лагерь «Туз»' },
    rating: 4.9,
    reviews: 87,
    phone: '+996 705 22-33-44',
    hubs: ['bishkek'],
    tier: 'standard',
    type: 'yurt',
    pricePerPersonNight: 2500,
    amenities: [
      { ky: 'Төшөк, одеяло', ru: 'Постель, одеяло' },
      { ky: 'Аш-суу, баня', ru: 'Питание, баня' },
    ],
    distanceToSiteKm: 0.5,
    maxGuests: 8,
  },
  {
    id: 'stay-kylyuu',
    name: { ky: '«Көлүү» мейман үйү', ru: 'Отель-дом «Кёлюу»' },
    rating: 4.9,
    reviews: 73,
    phone: '+996 553 44-55-66',
    hubs: ['bishkek', 'osh'],
    tier: 'comfort',
    type: 'guesthouse',
    pricePerPersonNight: 4000,
    amenities: [
      { ky: 'Душ, Wi-Fi, сауна', ru: 'Душ, Wi-Fi, сауна' },
      { ky: 'Ашкана, кызмат', ru: 'Ресторан, обслуживание' },
    ],
    distanceToSiteKm: 5,
    maxGuests: 8,
  },
];

export const guides: Guide[] = [
  {
    id: 'gid-aibek',
    name: { ky: 'Айбек Рыскулов', ru: 'Айбек Рыскулов' },
    rating: 4.6,
    reviews: 58,
    phone: '+996 998 40-50-60',
    hubs: ['bishkek', 'karakol'],
    tier: 'eco',
    dayRate: 2500,
    languages: ['ky', 'ru'],
    themes: ['trek', 'photo'],
    certified: false,
    yearsExp: 3,
    bio: {
      ky: 'Жаш жөө жүрүш гид — ашууларды жакшы билет.',
      ru: 'Молодой гид по треккингу — хорошо знает перевалы.',
    },
  },
  {
    id: 'gid-marat',
    name: { ky: 'Марат Кадыров', ru: 'Марат Кадыров' },
    rating: 4.7,
    reviews: 95,
    phone: '+996 555 33-22-11',
    hubs: ['bishkek'],
    tier: 'standard',
    dayRate: 3500,
    languages: ['ky', 'ru'],
    themes: ['history', 'ethno'],
    certified: true,
    yearsExp: 7,
    bio: {
      ky: 'Тарыхчы-гид — Жибек жолунун изинде 7 жыл.',
      ru: 'Гид-историк — 7 лет водит по следам Шёлкового пути.',
    },
  },
  {
    id: 'gid-janna',
    name: { ky: 'Жанна Сыдыкова', ru: 'Жанна Сыдыкова' },
    rating: 4.8,
    reviews: 82,
    phone: '+996 772 10-20-30',
    hubs: ['osh'],
    tier: 'standard',
    dayRate: 3500,
    languages: ['ky', 'ru', 'en'],
    themes: ['ethno', 'history', 'photo'],
    certified: false,
    yearsExp: 6,
    bio: {
      ky: 'Оштун түштүк өмүрүнүн адиси — базар, тамак-аш, этно.',
      ru: 'Знаток южной жизни Оша — базар, кухня, этно.',
    },
  },
  {
    id: 'gid-aigul',
    name: { ky: 'Айгүл Сулайманова', ru: 'Айгүл Сулайманова' },
    rating: 4.9,
    reviews: 124,
    phone: '+996 705 88-99-00',
    hubs: ['bishkek', 'karakol'],
    tier: 'comfort',
    dayRate: 5000,
    languages: ['ky', 'ru', 'en'],
    themes: ['ethno', 'photo', 'history', 'trek'],
    certified: true,
    yearsExp: 10,
    bio: {
      ky: 'Сертификатталган гид — тарых жана фото-сунуштар.',
      ru: 'Сертифицированный гид — история и фотосоветы.',
    },
  },
  {
    id: 'gid-kanibek',
    name: { ky: 'Каныбек Дуйшов', ru: 'Каныбек Дуйшов' },
    rating: 4.9,
    reviews: 139,
    phone: '+996 553 60-70-80',
    hubs: ['bishkek', 'osh', 'karakol'],
    tier: 'comfort',
    dayRate: 6000,
    languages: ['ky', 'ru', 'en'],
    themes: ['trek', 'ethno', 'photo', 'history'],
    certified: true,
    yearsExp: 14,
    bio: {
      ky: 'Альпинизм инструктору — 14 жыл тоо жолдорунда.',
      ru: 'Инструктор альпинизма — 14 лет в горах.',
    },
  },
];

export type PartnerCategory = 'driver' | 'stay' | 'guide';
export type AnyPartner = Driver | Stay | Guide;

export function isDriver(p: AnyPartner): p is Driver {
  return 'vehicle' in p;
}
export function isStay(p: AnyPartner): p is Stay {
  return 'type' in p;
}
export function isGuide(p: AnyPartner): p is Guide {
  return 'dayRate' in p;
}

export function listByCategory(category: PartnerCategory): AnyPartner[] {
  if (category === 'driver') return drivers;
  if (category === 'stay') return stays;
  return guides;
}

export function findPartnerById(category: PartnerCategory, id: string): AnyPartner | undefined {
  return listByCategory(category).find((p) => p.id === id);
}

// --- legacy API kept for pages not yet migrated to SelectionContext ---

export interface Partner {
  name: string;
  rating: number;
  phone: string;
}

const legacyDrivers = ['Виктор Пан', 'Улан Абаев', 'Бекжан Осмонов', 'Азамат Токтогулов', 'Нурлан Шериев'];
const legacyStays = ['Гостевой дом «Джер-Уй»', 'Юрточный лагерь «Туз»', 'Семейный дом Апазовых', 'Юрточный стан «Ая»', 'Отель-дом «Кёлюу»'];
const legacyGuides = ['Айбек Рыскулов', 'Марат Кадыров', 'Жанна Сыдыкова', 'Айгүл Сулайманова', 'Каныбек Дуйшов'];

/** Legacy auto-pick — kept so pages without a selection still render a partner. */
export function getPartner(
  category: 'driver' | 'stay' | 'guide',
  routeId: string,
  tariff: Tariff
): Partner {
  let seed = 0;
  for (let i = 0; i < routeId.length; i++) seed += routeId.charCodeAt(i) * (i + 1);
  const tierIdx = tariff === 'economy' ? 0 : tariff === 'standard' ? 1 : 2;
  const list = category === 'driver' ? legacyDrivers : category === 'stay' ? legacyStays : legacyGuides;
  const name = list[Math.abs(seed + tierIdx * 3) % list.length] ?? list[0] ?? '';
  const rating = Math.round((4.3 + ((seed + tierIdx * 7) % 7) * 0.1) * 10) / 10;
  const phoneCode = 500 + ((seed + tierIdx * 13) % 300);
  const phoneTail = 10000 + ((seed * 3 + tierIdx * 17) % 89999);
  const phone = `+996 ${phoneCode} ${Math.floor(phoneTail / 1000)} ${phoneTail % 1000}`;
  return { name, rating, phone };
}

export type PartnerCopy = { ky: string; ru: string; en: string };

export const driverIncludes: Record<Tariff, PartnerCopy> = {
  economy: { ky: 'Жөнөкөй жеңил авто, күйүүчү май кирет', ru: 'Обычное легковое авто, топливо включено', en: 'Standard car with fuel included' },
  standard: { ky: 'Ыңгайлуу жеңил авто, күйүүчү май жана суу кирет', ru: 'Комфортное авто, топливо и вода включены', en: 'Comfortable car with fuel and water included' },
  comfort: { ky: 'Джип 4x4, күйүүчү май, суу, жамгыр курт кирет', ru: 'Джип 4x4, топливо, вода, дождевики включены', en: '4x4 jeep with fuel, water and rain ponchos included' },
};
export const stayIncludes: Record<Tariff, PartnerCopy> = {
  economy: { ky: 'Жөнөкөй бөлмө, кече жана эртең мененки тамак', ru: 'Простая комната, ужин и завтрак', en: 'Simple room with dinner and breakfast' },
  standard: { ky: 'Ыңгайлуу бөлмө, кече жана эртең мененки тамак, душ', ru: 'Уютная комната, ужин и завтрак, душ', en: 'Comfortable room with dinner, breakfast and a shower' },
  comfort: { ky: 'Эң жакшы үй/боз үй, кече, эртең мененки тамак, душ', ru: 'Лучший дом/юрта, ужин, завтрак, душ', en: 'Best available house or yurt with dinner, breakfast and a shower' },
};
export const guideIncludes: Record<Tariff, PartnerCopy> = {
  economy: { ky: 'Жаш гид, жол көрсөтөт', ru: 'Молодой гид, показывает маршрут', en: 'Local guide to lead the route' },
  standard: { ky: 'Профессионалдык гид, тарых жана маданият жөнүндө айтып берет', ru: 'Профессиональный гид, рассказывает историю и культуру', en: 'Professional guide sharing local history and culture' },
  comfort: { ky: 'Эң тажрыйбалуу гид, фото-нусклуу жана тамак-аш сунуштар', ru: 'Самый опытный гид, фото-советы и рекомендации по еде', en: 'Our most experienced guide with photo and food recommendations' },
};
export const ticketIncludes: PartnerCopy = {
  ky: 'Телефондогу бир билет: айдоочуга, конок үйгө жана гидге көрсөтсөңүз жетиштүү',
  ru: 'Один билет в телефоне: достаточно показать водителю, в гостевом доме и гиду',
  en: 'One ticket on your phone — simply show it to the driver, host and guide',
};
