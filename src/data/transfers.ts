import type { TransferRoute, Vehicle } from './types';
import type { L } from '../i18n/languages';

/**
 * Boutique fleet — licensed (D2) tourism vehicles only, no sedans or coaches.
 * `image` is a photo key in src/assets/images (see src/data/images.ts).
 */
export const vehicles: Vehicle[] = [
  {
    id: 'van',
    image: 'vehicle-vito',
    models: 'Mercedes-Benz Vito VIP',
    passengers: 6,
    luggage: 6,
    name: { en: 'VIP Vito', zh: 'VIP 奔驰 Vito' },
    tagline: { en: 'Private transfer', zh: '私人接送' },
    features: [
      { en: 'Leather lounge seats and privacy curtains', zh: '真皮休息座椅与私密窗帘' },
      { en: 'Ideal for couples, families and small groups', zh: '适合情侣、家庭和小团体' },
    ],
  },
  {
    id: 'vip',
    image: 'vehicle-vip-sprinter',
    models: 'Mercedes-Benz Sprinter VIP conversion',
    passengers: 10,
    luggage: 8,
    name: { en: 'VIP Sprinter', zh: 'VIP 奔驰 Sprinter' },
    tagline: { en: 'Lounge-style cabin', zh: '贵宾休息舱' },
    features: [
      { en: 'Quilted leather lounge seats', zh: '菱格真皮休息座椅' },
      { en: 'Privacy blinds, Wi-Fi, USB charging and refreshments', zh: '私密遮光帘、Wi-Fi、USB 充电和茶点' },
    ],
  },
  {
    id: 'minibus',
    image: 'vehicle-sprinter',
    models: 'Mercedes-Benz Sprinter',
    passengers: 14,
    luggage: 14,
    name: { en: 'Mercedes Sprinter', zh: '奔驰 Sprinter' },
    tagline: { en: 'Private group', zh: '私人团体' },
    features: [
      { en: 'Groups and extended families', zh: '适合团体和大家庭' },
      { en: 'Large luggage compartment', zh: '大型行李舱' },
    ],
  },
];

const ist: L = { en: 'Istanbul Airport (IST)', zh: '伊斯坦布尔机场（IST）' };
const saw: L = { en: 'Sabiha Gökçen Airport (SAW)', zh: '萨比哈·格克琴机场（SAW）' };

const sult: L = { en: 'Sultanahmet / Old City hotels', zh: '苏丹艾哈迈德 / 老城酒店' };
const taksim: L = { en: 'Taksim / Beyoğlu hotels', zh: '塔克西姆 / 贝伊奥卢酒店' };
const asr: L = { en: 'Kayseri Airport (ASR)', zh: '开塞利机场（ASR）' };
const nav: L = { en: 'Nevşehir Cappadocia Airport (NAV)', zh: '内夫谢希尔卡帕多奇亚机场（NAV）' };
const capHotels: L = { en: 'Cappadocia hotels', zh: '卡帕多奇亚酒店' };
const capAny: L = { en: 'Cappadocia (any hotel)', zh: '卡帕多奇亚（任意酒店）' };
const ayt: L = { en: 'Antalya Airport (AYT)', zh: '安塔利亚机场（AYT）' };
const antalya: L = { en: 'Antalya city / Kaleiçi hotels', zh: '安塔利亚市区 / 卡莱伊奇酒店' };
const adb: L = { en: 'İzmir Airport (ADB)', zh: '伊兹密尔机场（ADB）' };
const kus: L = { en: 'Kuşadası / Selçuk (Ephesus) hotels', zh: '库沙达斯 / 塞尔丘克（以弗所）酒店' };
const istAny: L = { en: 'Istanbul (any hotel)', zh: '伊斯坦布尔（任意酒店）' };
const kadikoy: L = { en: 'Kadıköy / Üsküdar (Asian side) hotels', zh: '卡德柯伊 / 于斯屈达尔（亚洲区）酒店' };
const levent: L = { en: 'Şişli / Levent / Maslak hotels', zh: '希什利 / 莱文特 / 马斯拉克酒店' };
const besiktas: L = { en: 'Beşiktaş / Ortaköy / Bosphorus hotels', zh: '贝西克塔什 / 奥塔科伊 / 博斯普鲁斯沿岸酒店' };
const galataport: L = { en: 'Galataport cruise terminal', zh: '加拉塔港邮轮码头' };
const sapanca: L = { en: 'Sapanca / Kartepe hotels', zh: '萨潘贾 / 卡尔泰佩酒店' };
const bursaC: L = { en: 'Bursa city centre', zh: '布尔萨市中心' };
const dnz: L = { en: 'Denizli Çardak Airport (DNZ)', zh: '代尼兹利恰尔达克机场（DNZ）' };
const pamHotels: L = { en: 'Pamukkale / Karahayıt hotels', zh: '棉花堡 / 卡拉哈耶特酒店' };
const dnzNote: L = {
  en: 'Denizli Çardak is the closest airport to Pamukkale, with daily flights from Istanbul. We meet every flight and drive you straight to your hotel in Pamukkale or Karahayıt.',
  zh: '代尼兹利恰尔达克机场是离棉花堡最近的机场，每天都有从伊斯坦布尔起飞的航班。我们接送所有航班，直接送您到棉花堡或卡拉哈耶特的酒店。',
};
const aytNote: L = {
  en: 'Antalya Airport serves the whole Turquoise Coast. Your driver tracks your flight and waits in arrivals with a name sign — no shared shuttle stops at other hotels.',
  zh: '安塔利亚机场服务整个绿松石海岸。司机会跟踪您的航班，在到达大厅举牌等候——不像拼车班车那样中途停靠其他酒店。',
};
const meet: L = {
  en: 'Your driver tracks your flight and waits in the arrivals hall with a name sign, with 60 minutes of free waiting after landing.',
  zh: '司机会跟踪您的航班，在到达大厅举牌等候，落地后免费等候60分钟。',
};
const capNote: L = {
  en: 'Most flights from Istanbul land at Kayseri (ASR) or Nevşehir (NAV); we meet every flight, including the early-morning arrivals, and take you straight to your hotel in Göreme, Uçhisar, Ürgüp, Avanos or Ortahisar.',
  zh: '从伊斯坦布尔出发的航班大多降落在开塞利（ASR）或内夫谢希尔（NAV）；我们接送所有航班，包括清晨抵达的航班，直接送您到格雷梅、乌奇希萨、于尔居普、阿瓦诺斯或奥塔希萨尔的酒店。',
};
const capDepNote: L = {
  en: 'We collect you from your hotel in Göreme, Uçhisar, Ürgüp or Avanos in good time for your flight — even after an early balloon flight.',
  zh: '我们会按时从格雷梅、乌奇希萨、于尔居普或阿瓦诺斯的酒店接您前往机场——即使您当天清晨刚乘完热气球也来得及。',
};

/**
 * PRICES ARE PLACEHOLDERS — one-way price per vehicle in site.currency (USD).
 * Every route gets its own page at /transfers/<id>/ and is listed on its destination's page,
 * so keep ids descriptive (they are the page address).
 */
export const routes: TransferRoute[] = [
  // ---- Istanbul ----
  { id: 'istanbul-airport-to-sultanahmet', kind: 'airport', destination: 'istanbul', from: ist, to: sult, durationMin: 50, prices: { van: 70, vip: 100, minibus: 120 }, note: meet },
  { id: 'sultanahmet-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: sult, to: ist, durationMin: 50, prices: { van: 70, vip: 100, minibus: 120 } },
  { id: 'istanbul-airport-to-taksim', kind: 'airport', destination: 'istanbul', from: ist, to: taksim, durationMin: 45, prices: { van: 65, vip: 95, minibus: 115 }, note: meet },
  { id: 'taksim-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: taksim, to: ist, durationMin: 45, prices: { van: 65, vip: 95, minibus: 115 } },
  { id: 'sabiha-gokcen-airport-to-sultanahmet', kind: 'airport', destination: 'istanbul', from: saw, to: sult, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 }, note: meet },
  { id: 'sultanahmet-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: sult, to: saw, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 } },
  { id: 'sabiha-gokcen-airport-to-taksim', kind: 'airport', destination: 'istanbul', from: saw, to: taksim, durationMin: 55, prices: { van: 75, vip: 105, minibus: 130 }, note: meet },
  { id: 'istanbul-airport-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: ist, to: saw, durationMin: 80, prices: { van: 110, vip: 150, minibus: 180 }, note: { en: 'Changing airports? Allow at least 4 hours between flights; traffic across the Bosphorus can be heavy.', zh: '需要转换机场？两段航班之间请至少预留4小时，跨海峡交通可能拥堵。' } },
  { id: 'galataport-cruise-terminal-to-istanbul-hotels', kind: 'city', destination: 'istanbul', from: { en: 'Galataport cruise terminal', zh: '加拉塔港邮轮码头' }, to: { en: 'Any Istanbul hotel', zh: '伊斯坦布尔任意酒店' }, durationMin: 25, prices: { van: 50, vip: 70, minibus: 90 } },
  { id: 'galataport-cruise-terminal-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: { en: 'Galataport cruise terminal', zh: '加拉塔港邮轮码头' }, to: ist, durationMin: 50, prices: { van: 70, vip: 100, minibus: 120 } },
  { id: 'taksim-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: taksim, to: saw, durationMin: 55, prices: { van: 75, vip: 105, minibus: 130 } },
  { id: 'sabiha-gokcen-airport-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: saw, to: ist, durationMin: 80, prices: { van: 110, vip: 150, minibus: 180 }, note: { en: 'Changing airports? Allow at least 4 hours between flights; traffic across the Bosphorus can be heavy.', zh: '需要转换机场？两段航班之间请至少预留4小时，跨海峡交通可能拥堵。' } },
  { id: 'istanbul-airport-to-kadikoy', kind: 'airport', destination: 'istanbul', from: ist, to: kadikoy, durationMin: 70, prices: { van: 85, vip: 115, minibus: 140 }, note: meet },
  { id: 'kadikoy-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: kadikoy, to: ist, durationMin: 70, prices: { van: 85, vip: 115, minibus: 140 } },
  { id: 'sabiha-gokcen-airport-to-kadikoy', kind: 'airport', destination: 'istanbul', from: saw, to: kadikoy, durationMin: 40, prices: { van: 55, vip: 80, minibus: 100 }, note: meet },
  { id: 'kadikoy-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: kadikoy, to: saw, durationMin: 40, prices: { van: 55, vip: 80, minibus: 100 } },
  { id: 'istanbul-airport-to-sisli-levent', kind: 'airport', destination: 'istanbul', from: ist, to: levent, durationMin: 40, prices: { van: 60, vip: 90, minibus: 110 }, note: meet },
  { id: 'sisli-levent-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: levent, to: ist, durationMin: 40, prices: { van: 60, vip: 90, minibus: 110 } },
  { id: 'sabiha-gokcen-airport-to-sisli-levent', kind: 'airport', destination: 'istanbul', from: saw, to: levent, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 }, note: meet },
  { id: 'sisli-levent-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: levent, to: saw, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 } },
  { id: 'istanbul-airport-to-besiktas-ortakoy', kind: 'airport', destination: 'istanbul', from: ist, to: besiktas, durationMin: 50, prices: { van: 65, vip: 95, minibus: 115 }, note: meet },
  { id: 'besiktas-ortakoy-to-istanbul-airport', kind: 'airport', destination: 'istanbul', from: besiktas, to: ist, durationMin: 50, prices: { van: 65, vip: 95, minibus: 115 } },
  { id: 'sabiha-gokcen-airport-to-besiktas-ortakoy', kind: 'airport', destination: 'istanbul', from: saw, to: besiktas, durationMin: 55, prices: { van: 75, vip: 105, minibus: 130 }, note: meet },
  { id: 'istanbul-airport-to-galataport-cruise-terminal', kind: 'airport', destination: 'istanbul', from: ist, to: galataport, durationMin: 50, prices: { van: 70, vip: 100, minibus: 120 }, note: { en: 'Flying in to join your cruise? We wait for delayed flights and take you straight to the ship.', zh: '飞来登船？航班延误我们也会等候，直接送您上船。' } },
  { id: 'sabiha-gokcen-airport-to-galataport-cruise-terminal', kind: 'airport', destination: 'istanbul', from: saw, to: galataport, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 } },
  { id: 'galataport-cruise-terminal-to-sabiha-gokcen-airport', kind: 'airport', destination: 'istanbul', from: galataport, to: saw, durationMin: 60, prices: { van: 75, vip: 105, minibus: 130 } },
  { id: 'istanbul-airport-to-sapanca', kind: 'intercity', destination: 'istanbul', from: ist, to: sapanca, durationMin: 140, prices: { van: 190, vip: 240, minibus: 290 }, note: { en: 'Lake Sapanca and the Kartepe mountains, a favourite green escape about two hours east of Istanbul.', zh: '萨潘贾湖和卡尔泰佩山——伊斯坦布尔以东约两小时车程的热门绿色度假地。' } },
  { id: 'sabiha-gokcen-airport-to-sapanca', kind: 'intercity', destination: 'istanbul', from: saw, to: sapanca, durationMin: 90, prices: { van: 140, vip: 180, minibus: 220 } },
  { id: 'istanbul-airport-to-bursa', kind: 'intercity', destination: 'bursa', from: ist, to: bursaC, durationMin: 170, prices: { van: 230, vip: 290, minibus: 350 } },
  { id: 'sabiha-gokcen-airport-to-bursa', kind: 'intercity', destination: 'bursa', from: saw, to: bursaC, durationMin: 130, prices: { van: 190, vip: 240, minibus: 290 } },
  { id: 'istanbul-to-bursa', kind: 'intercity', destination: 'bursa', from: istAny, to: { en: 'Bursa city centre', zh: '布尔萨市中心' }, durationMin: 150, prices: { van: 210, vip: 265, minibus: 320 } },
  { id: 'istanbul-to-canakkale-gallipoli', kind: 'intercity', destination: 'gallipoli', from: istAny, to: { en: 'Çanakkale / Gallipoli', zh: '恰纳卡莱 / 加里波利' }, durationMin: 270, prices: { van: 340, vip: 420, minibus: 495 } },

  // ---- Cappadocia ----
  { id: 'kayseri-airport-to-cappadocia', kind: 'airport', destination: 'cappadocia', from: asr, to: capHotels, durationMin: 60, prices: { van: 75, vip: 105, minibus: 125 }, note: capNote },
  { id: 'cappadocia-to-kayseri-airport', kind: 'airport', destination: 'cappadocia', from: capHotels, to: asr, durationMin: 60, prices: { van: 75, vip: 105, minibus: 125 }, note: capDepNote },
  { id: 'nevsehir-airport-to-cappadocia', kind: 'airport', destination: 'cappadocia', from: nav, to: capHotels, durationMin: 40, prices: { van: 65, vip: 95, minibus: 115 }, note: capNote },
  { id: 'cappadocia-to-nevsehir-airport', kind: 'airport', destination: 'cappadocia', from: capHotels, to: nav, durationMin: 40, prices: { van: 65, vip: 95, minibus: 115 }, note: capDepNote },
  { id: 'kayseri-airport-to-nevsehir-airport', kind: 'airport', destination: 'cappadocia', from: asr, to: nav, durationMin: 90, prices: { van: 110, vip: 145, minibus: 170 } },
  { id: 'cappadocia-to-erciyes-ski-resort', kind: 'intercity', destination: 'cappadocia', from: capAny, to: { en: 'Mt Erciyes ski resort', zh: '埃尔吉耶斯山滑雪场' }, durationMin: 90, prices: { van: 95, vip: 125, minibus: 150 }, note: { en: 'Return the same day for twice the one-way price, with the driver waiting while you ski.', zh: '当天往返按单程两倍计价，司机在您滑雪时等候。' } },
  { id: 'cappadocia-to-konya', kind: 'intercity', destination: 'cappadocia', from: capAny, to: { en: 'Konya city centre', zh: '科尼亚市中心' }, durationMin: 180, prices: { van: 260, vip: 320, minibus: 380 }, note: { en: 'Stop on the way at the Sultanhanı caravanserai at no extra cost.', zh: '途中可免费停留参观苏丹哈尼商队驿站。' } },
  { id: 'cappadocia-to-ankara', kind: 'intercity', destination: 'cappadocia', from: capAny, to: { en: 'Ankara city centre or Ankara Airport (ESB)', zh: '安卡拉市中心或安卡拉机场（ESB）' }, durationMin: 210, prices: { van: 290, vip: 350, minibus: 420 } },
  { id: 'cappadocia-to-antalya', kind: 'intercity', destination: 'cappadocia', from: capAny, to: { en: 'Antalya hotels', zh: '安塔利亚酒店' }, durationMin: 420, prices: { van: 520, vip: 620, minibus: 720 }, note: { en: 'A full-day drive through the Taurus Mountains, with stops for lunch and photos.', zh: '穿越托罗斯山脉的一整天车程，途中停车午餐和拍照。' } },
  { id: 'cappadocia-to-pamukkale', kind: 'intercity', destination: 'cappadocia', from: capAny, to: { en: 'Pamukkale hotels', zh: '棉花堡酒店' }, durationMin: 480, prices: { van: 560, vip: 660, minibus: 780 }, note: { en: 'Break the drive in Konya to visit the Mevlana Museum.', zh: '可在科尼亚中途停留，参观梅夫拉纳博物馆。' } },

  // ---- Antalya & Aegean ----
  { id: 'antalya-airport-to-antalya-city', kind: 'airport', destination: 'antalya', from: ayt, to: antalya, durationMin: 25, prices: { van: 45, vip: 65, minibus: 80 } },
  { id: 'antalya-city-to-antalya-airport', kind: 'airport', destination: 'antalya', from: antalya, to: ayt, durationMin: 25, prices: { van: 45, vip: 65, minibus: 80 } },
  { id: 'antalya-airport-to-belek', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Belek hotels', zh: '贝莱克酒店' }, durationMin: 35, prices: { van: 55, vip: 75, minibus: 90 }, note: aytNote },
  { id: 'belek-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Belek hotels', zh: '贝莱克酒店' }, to: ayt, durationMin: 35, prices: { van: 55, vip: 75, minibus: 90 } },
  { id: 'antalya-airport-to-side', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Side / Manavgat hotels', zh: '锡德 / 马纳夫加特酒店' }, durationMin: 65, prices: { van: 70, vip: 95, minibus: 115 }, note: aytNote },
  { id: 'side-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Side / Manavgat hotels', zh: '锡德 / 马纳夫加特酒店' }, to: ayt, durationMin: 65, prices: { van: 70, vip: 95, minibus: 115 } },
  { id: 'antalya-airport-to-kemer', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Kemer / Beldibi / Tekirova hotels', zh: '凯梅尔 / 贝尔迪比 / 特基罗瓦酒店' }, durationMin: 60, prices: { van: 65, vip: 90, minibus: 110 }, note: aytNote },
  { id: 'kemer-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Kemer / Beldibi / Tekirova hotels', zh: '凯梅尔 / 贝尔迪比 / 特基罗瓦酒店' }, to: ayt, durationMin: 60, prices: { van: 65, vip: 90, minibus: 110 } },
  { id: 'antalya-airport-to-lara', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Lara / Kundu hotels', zh: '拉拉 / 昆杜酒店' }, durationMin: 20, prices: { van: 40, vip: 60, minibus: 75 }, note: aytNote },
  { id: 'lara-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Lara / Kundu hotels', zh: '拉拉 / 昆杜酒店' }, to: ayt, durationMin: 20, prices: { van: 40, vip: 60, minibus: 75 } },
  { id: 'antalya-airport-to-konyaalti', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Konyaaltı hotels', zh: '科尼亚阿尔特酒店' }, durationMin: 30, prices: { van: 45, vip: 65, minibus: 80 }, note: aytNote },
  { id: 'konyaalti-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Konyaaltı hotels', zh: '科尼亚阿尔特酒店' }, to: ayt, durationMin: 30, prices: { van: 45, vip: 65, minibus: 80 } },
  { id: 'antalya-airport-to-alanya', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Alanya hotels', zh: '阿拉尼亚酒店' }, durationMin: 120, prices: { van: 110, vip: 145, minibus: 175 }, note: aytNote },
  { id: 'alanya-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Alanya hotels', zh: '阿拉尼亚酒店' }, to: ayt, durationMin: 120, prices: { van: 110, vip: 145, minibus: 175 } },
  { id: 'antalya-airport-to-kas', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Kaş hotels', zh: '卡什酒店' }, durationMin: 180, prices: { van: 190, vip: 240, minibus: 290 }, note: aytNote },
  { id: 'kas-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Kaş hotels', zh: '卡什酒店' }, to: ayt, durationMin: 180, prices: { van: 190, vip: 240, minibus: 290 } },
  { id: 'antalya-airport-to-kalkan', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Kalkan hotels', zh: '卡尔坎酒店' }, durationMin: 200, prices: { van: 210, vip: 260, minibus: 310 }, note: aytNote },
  { id: 'kalkan-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Kalkan hotels', zh: '卡尔坎酒店' }, to: ayt, durationMin: 200, prices: { van: 210, vip: 260, minibus: 310 } },
  { id: 'denizli-airport-to-pamukkale', kind: 'airport', destination: 'pamukkale', from: dnz, to: pamHotels, durationMin: 60, prices: { van: 70, vip: 95, minibus: 115 }, note: dnzNote },
  { id: 'pamukkale-to-denizli-airport', kind: 'airport', destination: 'pamukkale', from: pamHotels, to: dnz, durationMin: 60, prices: { van: 70, vip: 95, minibus: 115 } },
  { id: 'denizli-city-to-pamukkale', kind: 'city', destination: 'pamukkale', from: { en: 'Denizli bus or train station', zh: '代尼兹利汽车站或火车站' }, to: pamHotels, durationMin: 25, prices: { van: 35, vip: 50, minibus: 65 } },
  { id: 'pamukkale-to-denizli-city', kind: 'city', destination: 'pamukkale', from: pamHotels, to: { en: 'Denizli bus or train station', zh: '代尼兹利汽车站或火车站' }, durationMin: 25, prices: { van: 35, vip: 50, minibus: 65 } },
  { id: 'izmir-airport-to-pamukkale', kind: 'airport', destination: 'pamukkale', from: adb, to: pamHotels, durationMin: 210, prices: { van: 230, vip: 280, minibus: 330 } },
  { id: 'pamukkale-to-izmir-airport', kind: 'airport', destination: 'pamukkale', from: pamHotels, to: adb, durationMin: 210, prices: { van: 230, vip: 280, minibus: 330 } },
  { id: 'kusadasi-selcuk-to-pamukkale', kind: 'intercity', destination: 'pamukkale', from: kus, to: pamHotels, durationMin: 180, prices: { van: 210, vip: 260, minibus: 310 }, note: { en: 'A stop at Aphrodisias or Laodicea on the way can be added.', zh: '途中可加停阿佛洛狄西亚或老底嘉。' } },
  { id: 'pamukkale-to-kusadasi-selcuk', kind: 'intercity', destination: 'pamukkale', from: pamHotels, to: kus, durationMin: 180, prices: { van: 210, vip: 260, minibus: 310 } },
  { id: 'antalya-to-pamukkale', kind: 'intercity', destination: 'pamukkale', from: { en: 'Antalya hotels or Antalya Airport (AYT)', zh: '安塔利亚酒店或安塔利亚机场（AYT）' }, to: pamHotels, durationMin: 210, prices: { van: 260, vip: 320, minibus: 380 }, note: { en: 'Over the Taurus Mountains, with a stop for lunch and photos.', zh: '翻越托罗斯山脉，途中停车午餐和拍照。' } },
  { id: 'pamukkale-to-antalya', kind: 'intercity', destination: 'pamukkale', from: pamHotels, to: { en: 'Antalya hotels or Antalya Airport (AYT)', zh: '安塔利亚酒店或安塔利亚机场（AYT）' }, durationMin: 210, prices: { van: 260, vip: 320, minibus: 380 } },
  { id: 'antalya-cruise-port-to-antalya-airport', kind: 'airport', destination: 'antalya', from: { en: 'Antalya cruise port (Port Akdeniz)', zh: '安塔利亚邮轮港（阿克德尼兹港）' }, to: ayt, durationMin: 35, prices: { van: 55, vip: 75, minibus: 90 } },
  { id: 'antalya-airport-to-antalya-cruise-port', kind: 'airport', destination: 'antalya', from: ayt, to: { en: 'Antalya cruise port (Port Akdeniz)', zh: '安塔利亚邮轮港（阿克德尼兹港）' }, durationMin: 35, prices: { van: 55, vip: 75, minibus: 90 } },
  { id: 'kusadasi-cruise-port-to-izmir-airport', kind: 'airport', destination: 'ephesus', from: { en: 'Kuşadası cruise port', zh: '库沙达斯邮轮港' }, to: adb, durationMin: 70, prices: { van: 85, vip: 115, minibus: 145 }, note: { en: 'Ending your cruise in Kuşadası? We meet you at the terminal gate with your luggage and drive you straight to İzmir Airport — with an Ephesus stop on the way if your flight is late.', zh: '在库沙达斯结束邮轮之旅？我们在码头出口接您和行李，直接送往伊兹密尔机场——航班较晚的话可顺路停留以弗所。' } },
  { id: 'izmir-airport-to-kusadasi-cruise-port', kind: 'airport', destination: 'ephesus', from: adb, to: { en: 'Kuşadası cruise port', zh: '库沙达斯邮轮港' }, durationMin: 70, prices: { van: 85, vip: 115, minibus: 145 }, note: { en: 'Flying in to join your cruise? We track your flight and wait if it is delayed.', zh: '飞来登船？我们会跟踪航班，延误也会等候。' } },
  { id: 'kusadasi-cruise-port-to-selcuk-ephesus', kind: 'city', destination: 'ephesus', from: { en: 'Kuşadası cruise port', zh: '库沙达斯邮轮港' }, to: { en: 'Ephesus / Selçuk (driver waits, return to port)', zh: '以弗所 / 塞尔丘克（司机等候并送回港口）' }, durationMin: 20, prices: { van: 90, vip: 120, minibus: 150 }, note: { en: 'Car and driver only, for travellers who want to explore Ephesus on their own: the driver waits up to 4 hours and takes you back to the ship.', zh: '仅含车辆和司机，适合想自行游览以弗所的旅客：司机最多等候4小时并送您回船。' } },
  { id: 'izmir-airport-to-kusadasi-selcuk', kind: 'airport', destination: 'ephesus', from: adb, to: kus, durationMin: 60, prices: { van: 80, vip: 110, minibus: 140 } },
  { id: 'kusadasi-selcuk-to-izmir-airport', kind: 'airport', destination: 'ephesus', from: kus, to: adb, durationMin: 60, prices: { van: 80, vip: 110, minibus: 140 } },
];

/** The same route in the other direction, if we list it (matched on the English place names). */
export const reverseOf = (r: TransferRoute) => routes.find((x) => x !== r && x.from.en === r.to.en && x.to.en === r.from.en);
/**
 * One page per route: the direction listed first owns the page and covers both directions;
 * the other direction's URL redirects to it (see astro.config.mjs). Booking still offers both directions.
 */
export const pageRoutes = routes.filter((r) => {
  const rev = reverseOf(r);
  return !rev || routes.indexOf(r) < routes.indexOf(rev);
});
/** Id of the page that shows this route (its own, or the other direction's). */
export const pageIdFor = (r: TransferRoute) => (pageRoutes.includes(r) ? r.id : reverseOf(r)!.id);
/** Old one-direction ids → the page that now covers them. */
export const transferRedirects: Record<string, string> = Object.fromEntries(
  routes.filter((r) => !pageRoutes.includes(r)).map((r) => [r.id, reverseOf(r)!.id]),
);

/** Suggestions offered in the pickup / destination fields. */
export const locationSuggestions: L[] = [
  ist,
  saw,
  { en: 'Sultanahmet / Old City hotel', zh: '苏丹艾哈迈德 / 老城酒店' },
  { en: 'Taksim / Beyoğlu hotel', zh: '塔克西姆 / 贝伊奥卢酒店' },
  { en: 'Galataport cruise terminal', zh: '加拉塔港邮轮码头' },
  { en: 'Kayseri Airport (ASR)', zh: '开塞利机场（ASR）' },
  { en: 'Nevşehir Airport (NAV)', zh: '内夫谢希尔机场（NAV）' },
  { en: 'Göreme hotel (Cappadocia)', zh: '格雷梅酒店（卡帕多奇亚）' },
  { en: 'Antalya Airport (AYT)', zh: '安塔利亚机场（AYT）' },
  { en: 'Antalya city / Kaleiçi hotel', zh: '安塔利亚市区 / 卡莱伊奇酒店' },
  { en: 'Izmir Airport (ADB)', zh: '伊兹密尔机场（ADB）' },
  { en: 'Kuşadası hotel', zh: '库沙达瑟酒店' },
  { en: 'Bursa city centre', zh: '布尔萨市中心' },
  { en: 'Çanakkale city centre', zh: '恰纳卡莱市中心' },
];

export const getVehicle = (id: string) => vehicles.find((v) => v.id === id);
