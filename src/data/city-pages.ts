import type { L } from '../i18n/languages';
import type { ImageKey } from './types';

/**
 * City landing pages for experiences and transfers, so every menu entry and listing names its city.
 *   /<lang>/activities/<dest>-experiences/
 *   /<lang>/transfers/<path>-transfers/   (e.g. istanbul-airport-transfers)
 * Items on each page come from the activity and transfer data, so new ones appear automatically.
 */
export interface CityPage {
  dest: string;
  /** URL part before the suffix. */
  path: string;
  name: L;
  title: L;
  description: L;
  intro: L;
  image: ImageKey;
}

export const experiencePages: CityPage[] = [
  {
    dest: 'istanbul',
    path: 'istanbul',
    name: { en: 'Istanbul experiences', zh: '伊斯坦布尔特色体验' },
    title: { en: 'Istanbul Experiences: Bosphorus Cruises, Food Tours and Hammams', zh: '伊斯坦布尔特色体验：海峡游船、美食之旅与土耳其浴' },
    description: {
      en: '{n} Istanbul experiences from {price}: Bosphorus cruises, Old City walks, food tours, the Grand Bazaar and a hammam, with local guides.',
      zh: '{n}项伊斯坦布尔特色体验，{price}起：博斯普鲁斯游船、老城徒步、美食之旅、大巴扎与土耳其浴，当地导游带领。',
    },
    intro: {
      en: 'Shorter experiences to add to your days in Istanbul: a sunset cruise on the Bosphorus, a food walk across two continents, a hammam or a private guide by the hour.',
      zh: '为伊斯坦布尔之行锦上添花的短时体验：博斯普鲁斯日落游船、横跨两大洲的美食漫步、土耳其浴，或按小时预约私人导游。',
    },
    image: 'istanbul-skyline',
  },
  {
    dest: 'cappadocia',
    path: 'cappadocia',
    name: { en: 'Cappadocia experiences', zh: '卡帕多奇亚特色体验' },
    title: { en: 'Cappadocia Experiences: Balloon Flights, ATV, Horse Riding and More', zh: '卡帕多奇亚特色体验：热气球、全地形车、骑马等' },
    description: {
      en: '{n} Cappadocia experiences from {price}: hot air balloon flights, ATV and jeep safaris, horse riding, pottery and Turkish nights.',
      zh: '{n}项卡帕多奇亚特色体验，{price}起：热气球、全地形车与吉普越野、骑马、陶艺和土耳其之夜。',
    },
    intro: {
      en: 'Balloons at sunrise, ATVs and horses at sunset, and pottery, cooking and whirling dervishes in between. All run with licensed local partners.',
      zh: '日出乘热气球，日落骑全地形车或骑马，其间还有陶艺、烹饪和旋转舞。全部由持证的当地合作伙伴运营。',
    },
    image: 'cappadocia-balloons',
  },
  {
    dest: 'antalya',
    path: 'antalya',
    name: { en: 'Antalya experiences', zh: '安塔利亚特色体验' },
    title: { en: 'Antalya Experiences: Boat Trips, Rafting, Cable Car and Diving', zh: '安塔利亚特色体验：游船、漂流、缆车与潜水' },
    description: {
      en: '{n} Antalya experiences from {price}: boat trips to Suluada and the Düden Waterfall, Köprülü Canyon rafting, the Tahtalı cable car and diving.',
      zh: '{n}项安塔利亚特色体验，{price}起：苏鲁阿达岛与杜顿瀑布游船、科普鲁吕峡谷漂流、塔赫塔勒缆车和潜水。',
    },
    intro: {
      en: 'Boats, canyons and mountains along the Turquoise Coast, with hotel pickup from Kemer to Side.',
      zh: '绿松石海岸的游船、峡谷与高山体验，可从凯梅尔到锡德各地酒店接送。',
    },
    image: 'kas-beach',
  },
];

export const transferPages: CityPage[] = [
  {
    dest: 'istanbul',
    path: 'istanbul-airport',
    name: { en: 'Istanbul airport transfers', zh: '伊斯坦布尔机场接送' },
    title: { en: 'Istanbul Airport Transfers: IST and SAW Private Car Prices', zh: '伊斯坦布尔机场接送：IST 与 SAW 私人专车价格' },
    description: {
      en: 'Private transfers from Istanbul Airport (IST) and Sabiha Gökçen (SAW) to every district, from {price} per car. {n} fixed-price routes.',
      zh: '伊斯坦布尔机场（IST）与萨比哈·格克琴机场（SAW）至各城区私人接送，每车{price}起。{n}条固定价格线路。',
    },
    intro: {
      en: 'Fixed prices per car, not per person, from both Istanbul airports and the Galataport cruise terminal. Your driver meets you at arrivals with a name sign.',
      zh: '按车计价、非按人计价，覆盖伊斯坦布尔两座机场和加拉塔港邮轮码头。司机举牌在到达口迎接。',
    },
    image: 'istanbul-skyline',
  },
  {
    dest: 'cappadocia',
    path: 'cappadocia-airport',
    name: { en: 'Cappadocia airport transfers', zh: '卡帕多奇亚机场接送' },
    title: { en: 'Cappadocia Airport Transfers: Kayseri and Nevşehir Private Car', zh: '卡帕多奇亚机场接送：开塞利与内夫谢希尔私人专车' },
    description: {
      en: 'Private transfers from Kayseri (ASR) and Nevşehir (NAV) airports to your Cappadocia hotel, from {price} per car. {n} fixed-price routes.',
      zh: '开塞利（ASR）与内夫谢希尔（NAV）机场至卡帕多奇亚酒店的私人接送，每车{price}起，共{n}条线路。',
    },
    intro: {
      en: 'Your driver tracks your flight into Kayseri or Nevşehir and takes you straight to your cave hotel in Göreme, Uçhisar or Ürgüp. Long-distance cars to Konya, Ankara, Antalya and Pamukkale too.',
      zh: '司机实时跟踪您飞抵开塞利或内夫谢希尔的航班，直接送您到格雷梅、乌奇希萨或于尔居普的洞穴酒店。也提供前往科尼亚、安卡拉、安塔利亚和棉花堡的长途专车。',
    },
    image: 'goreme',
  },
  {
    dest: 'antalya',
    path: 'antalya-airport',
    name: { en: 'Antalya airport transfers', zh: '安塔利亚机场接送' },
    title: { en: 'Antalya Airport Transfers to Belek, Side, Kemer, Lara and Kaş', zh: '安塔利亚机场接送：贝莱克、锡德、凯梅尔、拉拉与卡什' },
    description: {
      en: 'Private transfers from Antalya Airport (AYT) to Lara, Belek, Side, Kemer, Alanya, Kaş and Kalkan, from {price} per car. {n} fixed-price routes.',
      zh: '安塔利亚机场（AYT）至拉拉、贝莱克、锡德、凯梅尔、阿拉尼亚、卡什和卡尔坎的私人接送，每车{price}起。{n}条固定价格线路。',
    },
    intro: {
      en: 'Fixed prices per car from Antalya Airport and the cruise port to every resort on the coast, from Lara next door to Kaş on the D400.',
      zh: '从安塔利亚机场和邮轮港前往沿海各度假区的按车固定价格接送，近至拉拉，远至 D400 上的卡什。',
    },
    image: 'antalya',
  },
  {
    dest: 'ephesus',
    path: 'izmir-airport-kusadasi',
    name: { en: 'Izmir airport and Kuşadası transfers', zh: '伊兹密尔机场与库沙达瑟接送' },
    title: { en: 'Izmir Airport and Kuşadası Transfers: Port, Selçuk and Ephesus', zh: '伊兹密尔机场与库沙达瑟接送：邮轮港、塞尔丘克与以弗所' },
    description: {
      en: 'Private transfers between Izmir Airport (ADB), Kuşadası cruise port, Selçuk and Ephesus, from {price} per car. {n} fixed-price routes.',
      zh: '伊兹密尔机场（ADB）、库沙达瑟邮轮港、塞尔丘克与以弗所之间的私人接送，每车{price}起。{n}条固定价格线路。',
    },
    intro: {
      en: 'From Izmir Airport to Kuşadası and Selçuk, and from the cruise port to Ephesus or the airport, with the driver waiting at the port gate.',
      zh: '从伊兹密尔机场到库沙达瑟和塞尔丘克，以及从邮轮港到以弗所或机场，司机在港口大门等候。',
    },
    image: 'ephesus',
  },
  {
    dest: 'pamukkale',
    path: 'denizli-airport-pamukkale',
    name: { en: 'Denizli airport and Pamukkale transfers', zh: '代尼兹利机场与棉花堡接送' },
    title: { en: 'Pamukkale Transfers: Denizli Airport, Kuşadası, Izmir and Antalya', zh: '棉花堡接送：代尼兹利机场、库沙达瑟、伊兹密尔与安塔利亚' },
    description: {
      en: 'Private transfers to Pamukkale from Denizli Airport (DNZ), Denizli city, Kuşadası, Izmir Airport and Antalya, from {price} per car.',
      zh: '从代尼兹利机场（DNZ）、代尼兹利市区、库沙达瑟、伊兹密尔机场和安塔利亚前往棉花堡的私人接送，每车{price}起。',
    },
    intro: {
      en: 'Denizli Airport and the city bus station to your Pamukkale hotel, and the long drives that link Pamukkale with the coast.',
      zh: '从代尼兹利机场和市区汽车站到棉花堡酒店，以及连接棉花堡与海岸的长途线路。',
    },
    image: 'pamukkale',
  },
];

export const experiencePageFor = (dest: string) => experiencePages.find((p) => p.dest === dest);
export const transferPageFor = (dest: string) => transferPages.find((p) => p.dest === dest);
