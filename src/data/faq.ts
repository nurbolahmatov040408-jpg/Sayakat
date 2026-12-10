export interface FaqEntry {
  id: string;
  keywords: string[];
  ky: string;
  ru: string;
  en: string;
  actions?: { labelKy: string; labelRu: string; labelEn: string; href: string }[];
}

export const faq: FaqEntry[] = [
  {
    id: 'greeting',
    keywords: ['салам', 'салом', 'привет', 'здравствуй', 'Hello'.toLowerCase(), 'hi', 'salom'],
    ky: 'Салам! Маршрут тандоого, баага же уруксатка жардам берем. Эмне кызыктырат?',
    ru: 'Привет! Помогу с выбором маршрута, ценой и пропусками. Что интересует?',
    en: 'Hello! I can help with routes, prices and permits. What interests you?',
  },
  {
    id: 'thanks',
    keywords: ['рахмет', 'спасибо', 'благодарю', 'thanks', 'thank you', 'mnat'],
    ky: 'Сизге жана жолуңуз болсун! Дагы суроо болсо — жазыңыз.',
    ru: 'Всегда рад помочь! Хорошей поездки — обращайтесь ещё.',
    en: 'Happy to help! Have a great trip — ask anytime.',
  },
  {
    id: 'bye',
    keywords: ['кош болуңуз', 'до свидания', 'прощай', 'goodbye', 'bye'],
    ky: 'Кош болуңуз! Жолуңуз болсун.',
    ru: 'До свидания! Счастливого пути.',
    en: 'Goodbye! Safe travels.',
  },
  {
    id: 'route-recommend',
    keywords: ['маршрут', 'сунушта', 'посоветуй', 'куда', 'кайда', 'жетелем', ' recommend', 'suggest'],
    ky: 'Мастердин 3 кадамын өтсөңүз — тема, убакыт жана бюджет — сизге эң ылайык 3 маршрутту табабыз.',
    ru: 'Пройдите 3 шага мастера — тема, время и бюджет — и мы подберём топ-3 маршрута под вас.',
    en: 'Complete the 3 wizard steps — theme, time and budget — and we will match the top-3 routes for you.',
    actions: [
      { labelKy: 'Мастерди баштоо', labelRu: 'Начать подбор', labelEn: 'Start the wizard', href: '/wizard' },
    ],
  },
  {
    id: 'route-list',
    keywords: ['маршруттар', 'список', 'кандай маршрут', 'какие маршруты', 'барбы', 'list'],
    ky: 'Саякатта 13 маршрут: 4 тема — этно, фото, тарых, треккинг. Ар биринин барагында карта, программа жана баа бар.',
    ru: 'В SAYAKAT 13 маршрутов: 4 темы — этно, фото, история, треккинг. У каждого есть карта, программа и цена.',
    en: 'SAYAKAT has 13 routes across 4 themes: ethno, photo, history and trek. Each with a map, itinerary and price.',
    actions: [
      { labelKy: 'Мастерди баштоо', labelRu: 'Начать подбор', labelEn: 'Start the wizard', href: '/wizard' },
    ],
  },
  {
    id: 'themes',
    keywords: ['тема', 'этно', 'фото', 'тарых', 'история', 'треккинг', 'trek', 'theme'],
    ky: '4 тема бар: Этно (боз үй, кымыз), Фото (панорамалар), Тарых (петроглифтер, кербен сарайлар), Треккинг (көлдөр, ашуулар).',
    ru: '4 темы: Этно (юрты, кымыз), Фото (панорамы), История (петроглифы, каравансараи), Треккинг (озёра, перевалы).',
    en: '4 themes: Ethno (yurts, kumis), Photo (panoramas), History (petroglyphs, caravanserais), Trek (lakes, passes).',
    actions: [
      { labelKy: 'Мастерди баштоо', labelRu: 'Начать подбор', labelEn: 'Start the wizard', href: '/wizard' },
    ],
  },
  {
    id: 'price',
    keywords: ['баа', 'цена', 'сколько', 'канча', 'стоит', 'прайс', 'price', 'стоимость'],
    ky: 'Баа төрт бөлүктөн турат: транспорт (аралык × тариф), турак жай (түнкө), гид (күнө) жана кирүү акысы. Үстүнө 8% тейлөө акысы кошулат. Толук бөлүнүш маар fiberдеги «Баанын бөлүнүшү» дегенде.',
    ru: 'Цена складывается из транспорта (расстояние × тариф), проживания за ночь, гида за день и входных сборов. Сверху — сервисный сбор 8%. Полная разбивка — в разделе «Разбивка цены» на странице маршрута.',
    en: 'The price combines transport (distance × tariff), nightly stay, a day-rate guide and entry fees, plus an 8% service fee. Full breakdown on each route page under "Price breakdown".',
  },
  {
    id: 'tariff',
    keywords: ['тариф', 'эконом', 'стандарт', 'комфорт', 'айырма', 'разница', 'tariff'],
    ky: 'Үч тариф: Үнөмдүү — жөнөкөй авто жана бөлмө; Стандарт — ыңгайлуу авто, душтуу бөлмө, кесипкөй гид; Комфорт — джип 4x4, эң жакшы жай жана эң тажрыйбалуу гид.',
    ru: 'Три тарифа: Экономный — простое авто и комната; Стандарт — комфортное авто, комната с душем, профессиональный гид; Комфорт — джип 4x4, лучшее жильё и самый опытный гид.',
    en: 'Three tariffs: Economy — basic car and room; Standard — comfortable car, room with shower, professional guide; Comfort — 4x4 jeep, best lodging and most experienced guide.',
  },
  {
    id: 'permit',
    keywords: ['уруксат', 'пропуск', 'пограничный', 'чек ара', 'кел-суу', 'kel-suu', 'permit', 'border'],
    ky: 'Кель-Суу чек ара аймагында — алдын ала уруксат керек, 5–7 жумуш күнүнө алынат. Аны өзүңүз аласыз, колдонмо эскертет гана.',
    ru: 'Кель-Суу — погранзона: нужен предварительный пропуск, оформляется за 5–7 рабочих дней. Пропуск вы оформляете сами, приложение только напоминает.',
    en: 'Kel-Suu is a border zone: a permit is required, arranged 5–7 working days in advance. You arrange it yourself — the app only reminds you.',
  },
  {
    id: 'ticket',
    keywords: ['билет', 'qr', 'как пользоваться', 'кантип колдонуу', 'показать', 'көрсөт', 'ticket'],
    ky: 'Билет телефонго түшөт. Аны айдоочуга, конок үйгө жана гидге көрсөтсөңүз жетишет. QR ар бир өнөктөштө текшерилет.',
    ru: 'Билет сохраняется в телефоне. Достаточно показать его водителю, в гостевом доме и гиду. QR проверяется у каждого партнёра.',
    en: 'The ticket lives on your phone. Show it to the driver, at the guest house and to the guide. The QR is checked by each partner.',
  },
  {
    id: 'verify',
    keywords: ['текшер', 'verify', 'проверка', 'подделка', 'жарамдуу'],
    ky: 'Ар бир билеттин өзүнө URL бар. Кароочулар /verify/… дарегин ачып, жашыл белгини көрсө — билет жарактуу.',
    ru: 'У каждого билета свой адрес. Проверяющий открывает /verify/… и видит зелёную отметку — билет действителен.',
    en: 'Every ticket has its own URL. A checker opens /verify/… and sees a green mark — the ticket is valid.',
  },
  {
    id: 'payment',
    keywords: ['төлөм', 'оплата', 'элсом', 'o!деньги', 'mbank', 'карта', 'payment', 'pay'],
    ky: 'Төлөм үчүн Элсом, O!Деньги, MBank же карта бар. Демо режимде акча чын өтпөйт.',
    ru: 'Способы оплаты: Элсом, O!Деньги, MBank или карта. В демо-режиме деньги не списываются.',
    en: 'Payment options: ElSom, O!Money, MBank or card. In demo mode no money is charged.',
  },
  {
    id: 'season',
    keywords: ['мезгил', 'сезон', 'когда ехать', 'качан', 'лето', 'зима', 'season', 'погода'],
    ky: 'Мыкты мезгил маршрутка жараша: Соң-Көл, Кель-Суу — июлдан сентябрга; «Жомок» капчыгайы жана Коңорчек — жаз жана күз. Ар бир баракта мезгил блогу бар.',
    ru: 'Лучший сезон зависит от маршрута: Сон-Куль и Кель-Суу — июль–сентябрь; Каньон «Сказка» и Конорчек — весна и осень. На каждой странице есть блок сезона.',
    en: 'The best season depends on the route: Son-Kul and Kel-Suu — July–September; Skazka Canyon and Konorchek — spring and autumn. Every page has a season block.',
  },
  {
    id: 'safety',
    keywords: ['эмне алуу', 'что взять', 'коопсуздук', 'безопасность', 'бийиктик', 'высота', 'совет', 'advice'],
    ky: 'Тоолорго жылуу катмар, треккинг бут кийим, термос жана накталай акча алыңыз. Бийиктикте акырын жүрүңүз — 3000 мден жогору дем алгыла.',
    ru: 'В горы берите тёплые слои, треккинговую обувь, термос и наличные. На высоте двигайтесь медленно — выше 3000 м давайте себе отдых.',
    en: 'In the mountains bring warm layers, hiking boots, a thermos and cash. Move slowly at altitude — rest above 3,000 m.',
  },
  {
    id: 'contacts',
    keywords: ['байланыш', 'контакт', 'телефон', 'пикир', 'отзыв', 'feedback', 'contact'],
    ky: 'Демо режимде чыныгы уюштуруучулардын байланыштары жок. Пикир калтырсаңыз болот — ошол эле терезеде.',
    ru: 'В демо-режиме реальных контактов организаторов нет. Вы можете оставить отзыв — в этом же окне.',
    en: 'In demo mode there are no real organiser contacts. You can leave feedback in the same window.',
  },
];
