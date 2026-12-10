import { useState } from 'react';
import { Check, CloudSun, Snowflake, Sun, Wind, type LucideIcon } from 'lucide-react';
import type { LocalizedText } from '@/data/routes';
import type { Lang } from '@/i18n';

type Season = 'winter' | 'spring' | 'summer' | 'autumn';
type RouteZone = 'highland' | 'foothills' | 'valley';

type WeatherData = {
  icon: LucideIcon;
  day: string;
  night: string;
  summary: LocalizedText;
  warning: LocalizedText;
};

type RouteProfile = {
  elevation: number;
  zone: RouteZone;
};

const SEASONS: { key: Season; label: LocalizedText }[] = [
  { key: 'winter', label: { ky: 'Кыш', ru: 'Зима', en: 'Winter' } },
  { key: 'spring', label: { ky: 'Жаз', ru: 'Весна', en: 'Spring' } },
  { key: 'summer', label: { ky: 'Жай', ru: 'Лето', en: 'Summer' } },
  { key: 'autumn', label: { ky: 'Күз', ru: 'Осень', en: 'Autumn' } },
];

const ROUTE_PROFILES: Record<string, RouteProfile> = {
  'skazka-canyon': { elevation: 1650, zone: 'valley' },
  'dzhety-oguz': { elevation: 2200, zone: 'foothills' },
  'son-kul': { elevation: 3016, zone: 'highland' },
  'kel-suu': { elevation: 3500, zone: 'highland' },
  'tash-rabat': { elevation: 3200, zone: 'highland' },
  'saimaluu-tash': { elevation: 2800, zone: 'highland' },
  'ala-kul': { elevation: 3532, zone: 'highland' },
  'salon-bulak': { elevation: 1100, zone: 'valley' },
  barskoon: { elevation: 2450, zone: 'foothills' },
  arslanbob: { elevation: 1600, zone: 'valley' },
  'sary-chelek': { elevation: 1873, zone: 'foothills' },
  konorchek: { elevation: 1500, zone: 'valley' },
  'sulaiman-too': { elevation: 1110, zone: 'valley' },
};

const DAY_LABEL: LocalizedText = { ky: 'Күндүз', ru: 'Днём', en: 'Day' };
const NIGHT_LABEL: LocalizedText = { ky: 'Түнкүсүн', ru: 'Ночью', en: 'Night' };

const WINTER_CHECKLIST: LocalizedText[] = [
  {
    ky: 'Жылуу пуховик жана термокийим',
    ru: 'Тёплый пуховик и термобельё',
    en: 'Warm down jacket & thermal base layer',
  },
  {
    ky: 'Тайгаланбаган кышкы бут кийим',
    ru: 'Нескользящая зимняя треккинговая обувь',
    en: 'Non-slip winter hiking boots',
  },
  {
    ky: 'Баш кийим, кол кап жана шамалдан коргоо',
    ru: 'Шапка, перчатки и ветрозащита',
    en: 'Beanie, gloves & windproof layer',
  },
  {
    ky: 'Ысык чай куюлган термос жана карга каршы көз айнек',
    ru: 'Термос с горячим чаем и солнцезащитные очки от снега',
    en: 'Thermos with hot tea & snow sunglasses',
  },
  {
    ky: 'Накталай сом жана пауэрбанк — суукта батарея тез отурат',
    ru: 'Наличные в сомах и заряженный пауэрбанк — на морозе батарея садится быстрее',
    en: 'Cash in KGS & power bank — batteries drain faster in the cold',
  },
];

function getCurrentSeason(): Season {
  const month = new Date().getMonth();
  if (month === 11 || month <= 1) return 'winter';
  if (month <= 4) return 'spring';
  if (month <= 7) return 'summer';
  return 'autumn';
}

function getRouteProfile(routeId: string): RouteProfile {
  return ROUTE_PROFILES[routeId] ?? { elevation: 2200, zone: 'foothills' };
}

function getWeather(season: Season, profile: RouteProfile): WeatherData {
  if (season === 'winter') {
    if (profile.zone === 'highland') {
      return {
        icon: Snowflake,
        day: '-8...-12°C',
        night: 'до -22°C',
        summary: {
          ky: 'Кар жаап, шамал күчтүү болушу мүмкүн',
          ru: 'Снег и сильный ветер',
          en: 'Snow and strong wind',
        },
        warning: {
          ky: 'Кышкы жабдыкты алыңыз жана жолдун өтүмдүүлүгүн алдын ала тактаңыз',
          ru: 'Нужно зимнее снаряжение; заранее проверьте проходимость дорог',
          en: 'Bring winter gear and check road access before departure',
        },
      };
    }
    if (profile.zone === 'foothills') {
      return {
        icon: Snowflake,
        day: '-3...-7°C',
        night: 'до -14°C',
        summary: {
          ky: 'Карлуу жолдор жана тайгалак жолдор',
          ru: 'Снежные и скользкие тропы',
          en: 'Snowy and slippery trails',
        },
        warning: {
          ky: 'Жылуу катмарларды жана тайгаланбаган бут кийимди тандаңыз',
          ru: 'Выберите тёплые слои и обувь с хорошим сцеплением',
          en: 'Choose warm layers and shoes with reliable grip',
        },
      };
    }
    return {
      icon: Wind,
      day: '0...-4°C',
      night: 'до -10°C',
      summary: {
        ky: 'Кургак, ачык, бирок шамалдуу',
        ru: 'Сухо, ясно, но ветрено',
        en: 'Dry and clear, but windy',
      },
      warning: {
        ky: 'Шамалдан коргой турган катмар жана жылуу суусундук алыңыз',
        ru: 'Возьмите ветрозащитный слой и горячий напиток',
        en: 'Bring a windproof layer and a hot drink',
      },
    };
  }

  if (season === 'summer') {
    const highland = profile.zone === 'highland';
    return {
      icon: Sun,
      day: highland ? '+18...+23°C' : '+21...+26°C',
      night: highland ? '0...+5°C' : '+8...+14°C',
      summary: {
        ky: highland ? 'Күн ачык, бийиктикте салкын' : 'Күн ачык жана жайлуу',
        ru: highland ? 'Солнечно, прохладно на высоте' : 'Солнечно и комфортно',
        en: highland ? 'Sunny, cool at altitude' : 'Sunny and comfortable',
      },
      warning: {
        ky: highland ? 'Бийиктикте түнкүсүн температура 0...+5°Cге түшөт' : 'Күндөн коргонууну жана сууну унутпаңыз',
        ru: highland ? 'На высоте ночью температура опускается до 0...+5°C' : 'Не забудьте защиту от солнца и воду',
        en: highland ? 'At altitude, night temperatures can fall to 0...+5°C' : 'Remember sun protection and enough water',
      },
    };
  }

  return {
    icon: CloudSun,
    day: profile.zone === 'valley' ? '+8...+15°C' : '+5...+15°C',
    night: '-3...+3°C',
    summary: {
      ky: 'Аба ырайы өзгөрмөлүү, жамгыр болушу мүмкүн',
      ru: 'Переменчивая погода, возможен дождь',
      en: 'Changeable weather, rain is possible',
    },
    warning: {
      ky: 'Жаанга жана шамалга даяр болуңуз, катмарлап кийиниңиз',
      ru: 'Готовьтесь к дождю и ветру, одевайтесь слоями',
      en: 'Prepare for rain and wind, and dress in layers',
    },
  };
}

function getChecklist(season: Season, profile: RouteProfile): LocalizedText[] {
  if (season === 'winter') return WINTER_CHECKLIST;

  const warmLayer = profile.zone === 'highland'
    ? {
        ky: 'Бийиктикке ылайык флиска, шамалдан коргоочу катмар',
        ru: 'Флиска и ветрозащитный слой для высоты',
        en: 'Fleece and windproof layer for altitude',
      }
    : {
        ky: 'Флиска жана жеңил шамалдан коргоочу кийим',
        ru: 'Флиска и лёгкая ветровка',
        en: 'Fleece and a light windbreaker',
      };

  return [
    warmLayer,
    {
      ky: 'Треккинг бут кийими',
      ru: 'Треккинговая обувь',
      en: 'Hiking shoes',
    },
    {
      ky: 'Күндөн коргоочу крем',
      ru: 'Крем от солнца',
      en: 'Sunscreen',
    },
    {
      ky: 'Накталай сом',
      ru: 'Наличные сомы',
      en: 'Cash in KGS',
    },
    {
      ky: 'Заряддалган пауэрбанк',
      ru: 'Заряженный пауэрбанк',
      en: 'Charged power bank',
    },
  ];
}

function formatElevation(elevation: number): string {
  return `${elevation.toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} м`;
}

export default function SeasonPreparation({ routeId, lang }: { routeId: string; lang: Lang }) {
  const [season, setSeason] = useState<Season>(() => getCurrentSeason());
  const [checkedBySeason, setCheckedBySeason] = useState<Record<Season, boolean[]>>({
    winter: Array.from({ length: 5 }, () => false),
    spring: Array.from({ length: 5 }, () => false),
    summer: Array.from({ length: 5 }, () => false),
    autumn: Array.from({ length: 5 }, () => false),
  });
  const profile = getRouteProfile(routeId);
  const weather = getWeather(season, profile);
  const checklist = getChecklist(season, profile);
  const checked = checkedBySeason[season];
  const checkedCount = checked.filter(Boolean).length;
  const WeatherIcon = weather.icon;

  const toggleItem = (index: number) => {
    setCheckedBySeason((current) => ({
      ...current,
      [season]: current[season].map((value, itemIndex) => (itemIndex === index ? !value : value)),
    }));
  };

  return (
    <section className="mt-8 rounded-2xl border border-amber-900/10 bg-[#FDF8EE]/85 p-5 backdrop-blur-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-brand-navy">
            {({ ky: 'Мезгил, аба ырайы жана сапарга даярдык', ru: 'Сезон, погода и подготовка к маршруту', en: 'Season, weather & route preparation' } as LocalizedText)[lang]}
          </h2>
          <p className="mt-1 text-xs text-brand-navy/60">
            {({ ky: 'Бийиктик', ru: 'Высота', en: 'Elevation' } as LocalizedText)[lang]} · {formatElevation(profile.elevation)}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={({ ky: 'Мезгилди тандоо', ru: 'Выбор сезона', en: 'Choose a season' } as LocalizedText)[lang]}>
          {SEASONS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setSeason(key)}
              aria-pressed={season === key}
              className={`min-h-[44px] rounded-xl px-3 text-xs font-semibold transition-colors ${
                season === key ? 'bg-brand-red text-white shadow-sm' : 'bg-white/60 text-brand-navy hover:bg-white/85'
              }`}
            >
              {label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-brand-navy/10 bg-white/45 p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold/25 text-brand-navy">
              <WeatherIcon size={21} aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-brand-navy">{weather.summary[lang]}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-brand-navy/55">{DAY_LABEL[lang]}</p>
                  <p className="mt-0.5 font-bold text-brand-navy">{weather.day}</p>
                </div>
                <div>
                  <p className="text-brand-navy/55">{NIGHT_LABEL[lang]}</p>
                  <p className="mt-0.5 font-bold text-brand-navy">{weather.night}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-brand-gold/30 bg-brand-gold/15 p-4">
          <div className="flex items-start gap-2.5">
            <Wind size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden />
            <p className="text-sm leading-relaxed text-brand-navy/80">{weather.warning[lang]}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-brand-navy/10 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-brand-navy">
            {({ ky: 'Сапарга керектүү 5 нерсе', ru: '5 вещей для маршрута', en: '5 essentials for the route' } as LocalizedText)[lang]}
          </h3>
          <span className="rounded-full bg-brand-red/10 px-3 py-1 text-xs font-bold text-brand-red">{checkedCount} / 5</span>
        </div>
        <ul className="mt-3 space-y-2">
          {checklist.map((item, index) => (
            <li key={`${season}-${index}`}>
              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl bg-white/45 px-3 py-2.5 transition-colors hover:bg-white/65">
                <input
                  type="checkbox"
                  checked={checked[index]}
                  onChange={() => toggleItem(index)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brand-red"
                />
                <span className={`text-sm leading-relaxed ${checked[index] ? 'text-brand-navy/50 line-through' : 'text-brand-navy/80'}`}>
                  {item[lang]}
                </span>
                {checked[index] && <Check size={16} className="ml-auto mt-0.5 shrink-0 text-brand-red" aria-hidden />}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
