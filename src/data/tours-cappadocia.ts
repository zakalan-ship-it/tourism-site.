import type { L } from '../i18n/languages';
import type { Tour } from './types';

/**
 * Extra Cappadocia tours: private versions of the day tours, special-interest days, trips from
 * Istanbul by plane and combinations with Ephesus, Pamukkale and Mt Erciyes.
 * PRICES ARE PLACEHOLDERS based on 2026 market benchmarks — replace them with your real rates.
 * Private day tours are priced for the whole party (up to 6); trips with flights are per person
 * based on two travelling together.
 */
const partner: L = {
  en: 'Run with our trusted licensed partner guides based in Cappadocia.',
  zh: '由我们信赖的卡帕多奇亚当地持证合作导游带领。',
};
const partnerFromIstanbul: L = {
  en: 'Cappadocia days with our licensed partner guides; in Istanbul, Mesut or Özlem depending on their availability, otherwise a licensed WellXplore guide.',
  zh: '卡帕多奇亚段由当地持证合作导游带领；伊斯坦布尔段视档期由 Mesut 或 Özlem 亲自带领，否则由 WellXplore 持证导游带领。',
};
const year = { from: '2026-12-08', to: '2027-12-31' };

const flightsIncl: L = { en: 'Domestic flights in economy class, with checked bag', zh: '国内段经济舱机票（含托运行李）' };
const caveHotel: L = { en: 'Cave hotel in Göreme or Uçhisar, or similar', zh: '格雷梅或乌奇希萨洞穴酒店或同级' };
const allTransfers: L = { en: 'All airport and hotel transfers', zh: '全程机场及酒店接送' };
const flightTimes: L = {
  en: 'Flight times decide how long each day is; we book the earliest outbound and latest return flights that suit you.',
  zh: '每天的游览时长取决于航班时间；我们会为您预订合适的最早去程和最晚回程航班。',
};
const perPersonTwo: L = {
  en: 'Price per person for two travelling together, with a shared room. Larger groups pay less per person; we confirm the price when you inquire.',
  zh: '价格按两人同行、同住一间房计算的每人价格。人数越多每人越便宜，咨询时确认价格。',
};

export const cappadociaTours: Tour[] = [
  // ---- Private day tours from your Cappadocia hotel ----
  {
    slug: 'private-cappadocia-red-tour',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 260,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'pasabag-fairy-chimneys',
    gallery: ['cappadocia', 'cappadocia-balloons'],
    ledBy: partner,
    title: {
      en: 'Private Cappadocia Red Tour (North) — Göreme Open-Air Museum & Fairy Chimneys',
      zh: '卡帕多奇亚私人红线一日游（北线）· 格雷梅露天博物馆与精灵烟囱',
    },
    summary: {
      en: 'The classic north Cappadocia day — Uçhisar Castle, the Göreme Open-Air Museum, Paşabağ, Devrent Valley and Avanos — with your own guide and car.',
      zh: '经典北线一日游——乌奇希萨城堡、格雷梅露天博物馆、帕夏巴、德夫伦特谷和阿瓦诺斯，专属导游+专车。',
    },
    overview: {
      en: 'The same sights as the popular Red Tour, without the group: you start when you like, stay longer where you want and skip what doesn’t interest you. Your guide speaks English or Chinese. Entrance tickets are paid on the day, so you only pay for what you visit.',
      zh: '与热门红线相同的景点，但没有大团：出发时间由您决定，喜欢的地方多停留，不感兴趣的可以跳过。导游讲中文或英语。门票当天现场购买，只为您参观的景点付费。',
    },
    highlights: [
      { en: 'Göreme Open-Air Museum — frescoed rock-cut churches (UNESCO)', zh: '格雷梅露天博物馆——拜占庭壁画岩洞教堂（世界遗产）' },
      { en: 'Uçhisar Castle, the highest viewpoint in Cappadocia', zh: '乌奇希萨城堡——卡帕多奇亚最高观景点' },
      { en: 'Paşabağ (Monks Valley) and Devrent (Imagination) Valley', zh: '帕夏巴（修士谷）与德夫伦特谷（想象谷）' },
      { en: 'Avanos, the pottery town on the Red River', zh: '红河畔的陶艺小镇阿瓦诺斯' },
    ],
    itinerary: [
      {
        title: { en: 'North Cappadocia at your pace (about 7 hours)', zh: '按您的节奏游北线（约7小时）' },
        text: {
          en: 'Pickup from your hotel at a time you choose. Uçhisar Castle viewpoint, then the Göreme Open-Air Museum and its frescoed churches. Love Valley viewpoint and lunch in Avanos, with a visit to a family pottery workshop. Afternoon: the fairy chimneys of Paşabağ and the rock shapes of Devrent Valley, then back to your hotel.',
          zh: '在您选择的时间从酒店出发。先到乌奇希萨城堡观景台，再参观格雷梅露天博物馆及壁画教堂。爱情谷观景台，在阿瓦诺斯午餐并参观家庭陶艺作坊。下午游览帕夏巴的精灵烟囱和德夫伦特谷的奇岩，然后送回酒店。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['entranceTickets', 'mealsExcluded', 'capBalloonExtra', 'guideTips'],
    important: ['capNoShopping', 'walking', 'bigGroups'],
  },
  {
    slug: 'private-cappadocia-green-tour',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 290,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'selime-monastery',
    gallery: ['cap-hiking', 'goreme'],
    ledBy: partner,
    title: {
      en: 'Private Cappadocia Green Tour (South) — Derinkuyu Underground City, Ihlara Valley & Selime',
      zh: '卡帕多奇亚私人绿线一日游（南线）· 代林库尤地下城、厄赫拉热峡谷与塞利梅',
    },
    summary: {
      en: 'An underground city, a riverside walk through Ihlara Valley and the rock-cut Selime Monastery — the south of Cappadocia with your own guide and car.',
      zh: '地下城、厄赫拉热峡谷河畔徒步和岩凿塞利梅修道院——专属导游+专车游南线。',
    },
    overview: {
      en: 'A long day made easy: a private car means no waiting for other guests, and you choose how far to walk in Ihlara Valley — the full 4 km or a short loop. Your guide speaks English or Chinese.',
      zh: '路程较长的一天也能轻松游：专车出行无需等待其他游客，厄赫拉热峡谷可走完整4公里，也可只走一小段。导游讲中文或英语。',
    },
    highlights: [
      { en: 'Derinkuyu Underground City, eight levels deep', zh: '深达八层的代林库尤地下城' },
      { en: 'Ihlara Valley walk past cave churches (1–4 km, your choice)', zh: '厄赫拉热峡谷徒步，途经岩洞教堂（1–4公里自选）' },
      { en: 'Selime Monastery, the largest rock-cut monastery in the region', zh: '塞利梅修道院——区域最大的岩凿修道院' },
      { en: 'Pigeon Valley viewpoint on the way back', zh: '返程途经鸽子谷观景台' },
    ],
    itinerary: [
      {
        title: { en: 'South Cappadocia (about 8 hours)', zh: '卡帕多奇亚南部（约8小时）' },
        text: {
          en: 'Hotel pickup and drive to Derinkuyu Underground City. Continue to Ihlara Valley and walk along the river past rock-cut churches, with lunch by the water in Belisırma. Afternoon at Selime Monastery, then Pigeon Valley on the way back to your hotel.',
          zh: '酒店接您，前往代林库尤地下城。随后到厄赫拉热峡谷，沿河徒步经过岩凿教堂，在贝利瑟尔马河边午餐。下午参观塞利梅修道院，返回酒店途中游览鸽子谷。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['entranceTickets', 'mealsExcluded', 'capBalloonExtra', 'guideTips'],
    important: ['capNoShopping', 'walking', 'bigGroups'],
  },
  {
    slug: 'private-hidden-cappadocia-soganli-tour',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 320,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'soganli-village',
    gallery: ['cappadocia', 'goreme'],
    ledBy: partner,
    title: {
      en: 'Private Hidden Cappadocia Tour — Soğanlı Valley, Mustafapaşa & Derinkuyu',
      zh: '隐秘卡帕多奇亚私人一日游 · 索安勒山谷、穆斯塔法帕夏村与代林库尤',
    },
    summary: {
      en: 'Quiet valleys most visitors never see: the old Greek village of Mustafapaşa, the cave churches and doll makers of Soğanlı, and Derinkuyu Underground City.',
      zh: '大多数游客从未到过的宁静山谷：古希腊村落穆斯塔法帕夏、索安勒山谷的岩洞教堂与布偶手艺人，以及代林库尤地下城。',
    },
    overview: {
      en: 'For a second or third day in Cappadocia, or for anyone who prefers villages to crowds. Soğanlı is an hour south of Göreme, a green valley of Byzantine churches cut into the cliffs, where village women sell handmade dolls. Your guide speaks English or Chinese.',
      zh: '适合在卡帕多奇亚的第二或第三天，或喜欢村庄胜过人潮的旅客。索安勒山谷位于格雷梅以南约一小时车程，峭壁上凿有拜占庭教堂，村里的妇女售卖手工布偶。导游讲中文或英语。',
    },
    highlights: [
      { en: 'Mustafapaşa (Sinasos), an old Greek village of stone mansions', zh: '穆斯塔法帕夏村（锡纳索斯）——石砌宅邸的古希腊村落' },
      { en: 'Soğanlı Valley cave churches and handmade dolls', zh: '索安勒山谷岩洞教堂与手工布偶' },
      { en: 'Keşlik Monastery', zh: '凯什利克修道院' },
      { en: 'Derinkuyu Underground City', zh: '代林库尤地下城' },
    ],
    itinerary: [
      {
        title: { en: 'Villages and valleys of the south (about 8 hours)', zh: '南部村落与山谷（约8小时）' },
        text: {
          en: 'Hotel pickup and a walk through Mustafapaşa’s stone mansions and churches. Continue to Keşlik Monastery, then Soğanlı Valley for its cave churches and lunch in the village. Afternoon: Derinkuyu Underground City, then back to your hotel.',
          zh: '酒店接您，漫步穆斯塔法帕夏村的石砌宅邸和教堂。随后参观凯什利克修道院，再前往索安勒山谷游览岩洞教堂并在村中午餐。下午参观代林库尤地下城，然后送回酒店。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: ['capNoShopping', 'walking', 'bigGroups'],
  },
  {
    slug: 'private-cappadocia-valley-hiking-day',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 240,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'cappadocia-valley-hikers',
    gallery: ['cap-rose-valley', 'cappadocia-balloons'],
    ledBy: partner,
    title: {
      en: 'Private Cappadocia Hiking Day — Rose, Red, Love & Pigeon Valleys',
      zh: '卡帕多奇亚私人徒步一日游 · 玫瑰谷、红谷、爱情谷与鸽子谷',
    },
    summary: {
      en: 'A full day on foot through the most beautiful valleys around Göreme, with hidden cave churches, viewpoints and a sunset finish — your own guide, your own pace.',
      zh: '一整天徒步穿越格雷梅周边最美山谷，探访隐秘岩洞教堂与观景点，以日落收尾——专属导游，按您的节奏。',
    },
    overview: {
      en: 'Cappadocia is best seen on foot. Your guide takes you on easy-to-moderate trails, about 10–12 km in total, and a car meets you between valleys so you never walk back the same way. Shorter routes for families on request.',
      zh: '徒步是欣赏卡帕多奇亚的最佳方式。导游带您走轻松至中等难度的步道，全程约10–12公里，山谷之间有车接应，无需原路返回。可为家庭安排更短路线。',
    },
    highlights: [
      { en: 'Rose and Red valleys with hidden cave churches', zh: '玫瑰谷与红谷的隐秘岩洞教堂' },
      { en: 'Love Valley’s tall fairy chimneys', zh: '爱情谷高耸的精灵烟囱' },
      { en: 'Pigeon Valley walk to Uçhisar', zh: '鸽子谷徒步至乌奇希萨' },
      { en: 'Sunset viewpoint to finish', zh: '以日落观景点收尾' },
    ],
    itinerary: [
      {
        title: { en: 'Valley trails (about 7 hours, 10–12 km)', zh: '山谷步道（约7小时，10–12公里）' },
        text: {
          en: 'Morning in Love Valley, then a walk through Rose and Red valleys with their rock-cut churches, stopping for lunch at a village café. Afternoon: Pigeon Valley up to Uçhisar, then a sunset viewpoint before the drive back to your hotel.',
          zh: '上午游览爱情谷，随后徒步穿越玫瑰谷和红谷，参观岩凿教堂，在乡村咖啡馆午餐。下午沿鸽子谷步行至乌奇希萨，在日落观景点欣赏日落后驱车送回酒店。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['mealsExcluded', 'guideTips'],
    important: ['walking', { en: 'Moderate fitness needed; wear hiking shoes and bring a hat in summer.', zh: '需要中等体力；请穿徒步鞋，夏季请带帽子。' }, 'bigGroups'],
  },
  {
    slug: 'private-salt-lake-kayasehir-tour',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 350,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'salt-lake-tuz-golu',
    gallery: ['goreme', 'cap-rose-valley'],
    ledBy: partner,
    title: {
      en: 'Private Salt Lake (Tuz Gölü) & Kayaşehir Underground City Day Tour from Cappadocia',
      zh: '从卡帕多奇亚出发 · 盐湖（图兹湖）与卡亚谢希尔地下城私人一日游',
    },
    summary: {
      en: 'Walk on the white crust of Türkiye’s great salt lake, explore the Kayaşehir underground city and stop at the Seljuk caravanserai of Ağzıkarahan.',
      zh: '漫步土耳其大盐湖洁白的盐壳，探访卡亚谢希尔地下城，并参观塞尔柱时代的阿兹卡拉汗商队驿站。',
    },
    overview: {
      en: 'Tuz Gölü is Türkiye’s second-largest lake and one of the saltiest in the world: in summer the water dries to a dazzling white surface, perfect for photos. On the way you visit one of the largest underground cities, under the centre of Nevşehir, and a 13th-century Silk Road caravanserai.',
      zh: '图兹湖是土耳其第二大湖，也是世界上含盐量最高的湖泊之一：夏季湖水干涸，形成耀眼的白色盐面，非常适合拍照。途中参观位于内夫谢希尔市中心下方的大型地下城之一，以及13世纪丝绸之路商队驿站。',
    },
    highlights: [
      { en: 'Salt Lake (Tuz Gölü) — mirror reflections and white salt flats', zh: '盐湖（图兹湖）——天空之镜与白色盐滩' },
      { en: 'Kayaşehir Underground City in Nevşehir', zh: '内夫谢希尔卡亚谢希尔地下城' },
      { en: 'Ağzıkarahan Seljuk caravanserai', zh: '阿兹卡拉汗塞尔柱商队驿站' },
    ],
    itinerary: [
      {
        title: { en: 'To the Salt Lake and back (about 9 hours)', zh: '往返盐湖（约9小时）' },
        text: {
          en: 'Hotel pickup and a visit to Kayaşehir Underground City. Drive west past Aksaray, stopping at the Ağzıkarahan caravanserai, to the shore of Tuz Gölü (about 2 hours from Göreme) to walk on the salt and take photos. Lunch on the way, and back at your hotel in the early evening.',
          zh: '酒店接您，参观卡亚谢希尔地下城。向西经阿克萨赖，途经阿兹卡拉汗商队驿站，抵达图兹湖畔（距格雷梅约2小时车程），在盐面上漫步拍照。途中午餐，傍晚送回酒店。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [
      { en: 'The lake is whitest from July to September; in spring it is often shallow water with mirror reflections.', zh: '7–9月盐湖最白；春季湖面常有浅水，倒影如镜。' },
      { en: 'Bring sunglasses and shoes you don’t mind getting salty.', zh: '请带墨镜，并穿不怕沾盐的鞋。' },
      'bigGroups',
    ],
  },

  // ---- From Istanbul by plane ----
  {
    slug: 'cappadocia-day-trip-from-istanbul-by-plane',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 490,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia'],
    departures: year,
    image: 'cappadocia-balloons',
    gallery: ['goreme', 'cappadocia'],
    ledBy: partner,
    title: {
      en: 'Private Cappadocia Day Trip from Istanbul by Plane — Flights Included',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚私人一日游（含机票）',
    },
    summary: {
      en: 'Fly from Istanbul in the morning, see the Göreme Open-Air Museum, Uçhisar, Paşabağ and an underground city with your own guide, and fly back the same evening.',
      zh: '早上从伊斯坦布尔起飞，由专属导游带您游览格雷梅露天博物馆、乌奇希萨、帕夏巴和地下城，当晚飞回。',
    },
    overview: {
      en: 'Short on time? Cappadocia is just over an hour’s flight from Istanbul. We book your flights, a private guide and car meet you at the airport, and you see the highlights of the north and an underground city before flying back to Istanbul the same night.',
      zh: '时间紧张？从伊斯坦布尔飞往卡帕多奇亚仅需一个多小时。我们为您预订机票，专属导游和专车在机场迎接，游览北线精华和地下城后，当晚飞回伊斯坦布尔。',
    },
    highlights: [
      { en: 'Return flights Istanbul–Kayseri or Nevşehir', zh: '伊斯坦布尔往返开塞利或内夫谢希尔机票' },
      { en: 'Göreme Open-Air Museum and Uçhisar Castle', zh: '格雷梅露天博物馆与乌奇希萨城堡' },
      { en: 'Paşabağ fairy chimneys and Kaymaklı Underground City', zh: '帕夏巴精灵烟囱与凯马克利地下城' },
      { en: 'Private guide and car all day', zh: '全天专属导游+专车' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Cappadocia – Istanbul', zh: '伊斯坦布尔—卡帕多奇亚—伊斯坦布尔' },
        text: {
          en: 'Early flight from Istanbul (IST or SAW) to Kayseri or Nevşehir, where your guide meets you. Uçhisar Castle, the Göreme Open-Air Museum and Paşabağ, then lunch in Avanos. Afternoon: Kaymaklı Underground City and a last viewpoint before your evening flight back to Istanbul.',
          zh: '清晨从伊斯坦布尔（IST 或 SAW）飞往开塞利或内夫谢希尔，导游在机场迎接。游览乌奇希萨城堡、格雷梅露天博物馆和帕夏巴，在阿瓦诺斯午餐。下午参观凯马克利地下城，在最后一个观景点停留后，乘晚班机飞回伊斯坦布尔。',
        },
        meals: ['L'],
      },
    ],
    included: [flightsIncl, 'capGuidePrivate', 'privateTransport', 'lunch', 'capEntrances'],
    excluded: ['drinks', 'capBalloonExtra', 'tips', { en: 'Transfers to Istanbul airport (we can add them)', zh: '伊斯坦布尔机场接送（可另加）' }],
    important: [flightTimes, perPersonTwo, 'passport'],
  },
  {
    slug: 'cappadocia-2-days-from-istanbul-small-group',
    category: 'cultural',
    type: 'group',
    days: 2,
    nights: 1,
    priceFrom: 520,
    maxGroup: 15,
    destinations: ['istanbul', 'cappadocia'],
    departures: year,
    image: 'cappadocia-balloons',
    gallery: ['goreme', 'cappadocia'],
    ledBy: partner,
    title: {
      en: '2 Day Cappadocia Tour from Istanbul by Plane — Small Group, Optional Balloon Flight',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚两日游 · 小团（可选热气球）',
    },
    summary: {
      en: 'Flights, a night in a cave hotel, the Red Tour and the Green Tour with lunch and entrance fees — and a morning for a sunrise balloon flight.',
      zh: '含机票、洞穴酒店一晚、红线与绿线一日游（含午餐和门票），还有一个早晨可乘日出热气球。',
    },
    overview: {
      en: 'Everything arranged from Istanbul: you fly in the morning, join a small-group Red Tour of the north, sleep in a cave hotel, and the next day join the Green Tour of the south before flying back. The balloon flight on the second morning is optional.',
      zh: '从伊斯坦布尔出发一切安排妥当：早上飞抵，参加北线小团红线游，入住洞穴酒店；第二天参加南线绿线游后飞回。第二天清晨的热气球为自选项目。',
    },
    highlights: [
      { en: 'Return flights and airport transfers', zh: '往返机票及机场接送' },
      { en: 'A night in a cave hotel', zh: '入住洞穴酒店一晚' },
      { en: 'Red Tour (north) and Green Tour (south)', zh: '红线（北线）与绿线（南线）' },
      { en: 'Optional sunrise balloon flight', zh: '可选日出热气球' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia & Red Tour', zh: '飞往卡帕多奇亚与红线游' },
        text: {
          en: 'Morning flight from Istanbul to Kayseri or Nevşehir and transfer to join the Red Tour: Uçhisar Castle, the Göreme Open-Air Museum, Love Valley, Avanos and Paşabağ. Check in to your cave hotel.',
          zh: '上午从伊斯坦布尔飞往开塞利或内夫谢希尔，接机后加入红线游：乌奇希萨城堡、格雷梅露天博物馆、爱情谷、阿瓦诺斯和帕夏巴。入住洞穴酒店。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Balloons & Green Tour, fly back', zh: '热气球与绿线游，飞回' },
        text: {
          en: 'Optional sunrise balloon flight. Green Tour: an underground city, the Ihlara Valley walk, lunch by the river and Selime Monastery. Transfer to the airport for your evening flight to Istanbul.',
          zh: '可选日出热气球。绿线游：地下城、厄赫拉热峡谷徒步、河边午餐和塞利梅修道院。送往机场乘晚班机飞回伊斯坦布尔。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'capGuideGroup', 'capLunch', 'capEntrances'],
    excluded: ['capBalloonExtra', 'drinks', 'dinner', 'tips'],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: ['balloonWeather', flightTimes, 'capNoShopping', 'capSeason'],
  },
  {
    slug: 'cappadocia-2-days-from-istanbul-private',
    category: 'cultural',
    type: 'private',
    days: 2,
    nights: 1,
    priceFrom: 690,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia'],
    departures: year,
    image: 'cappadocia-balloon-couple',
    gallery: ['goreme', 'cap-rose-valley'],
    ledBy: partner,
    title: {
      en: '2 Day Private Cappadocia Tour from Istanbul by Plane — Optional Balloon Flight',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚私人两日游（可选热气球）',
    },
    summary: {
      en: 'Flights, a cave hotel and two days with your own guide and car: the north on day one, the underground city and valleys on day two.',
      zh: '含机票、洞穴酒店及两天专属导游+专车：第一天游北线，第二天游地下城和山谷。',
    },
    overview: {
      en: 'The private version of our two-day trip from Istanbul. No group timetable: your guide plans both days around your flights, the light for photos and your interests — and around the balloon flight if you take one.',
      zh: '伊斯坦布尔出发两日游的私人版本。没有团队时间表：导游会根据您的航班、拍照光线和兴趣安排两天行程，如乘坐热气球也会一并安排。',
    },
    highlights: [
      { en: 'Return flights and private transfers', zh: '往返机票及私人接送' },
      { en: 'A night in a cave hotel', zh: '入住洞穴酒店一晚' },
      { en: 'Private guide and car on both days', zh: '两天专属导游+专车' },
      { en: 'Optional sunrise balloon flight', zh: '可选日出热气球' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia & the north', zh: '飞往卡帕多奇亚与北线' },
        text: {
          en: 'Morning flight to Kayseri or Nevşehir, where your guide meets you. Uçhisar Castle, the Göreme Open-Air Museum, Avanos and Paşabağ, ending at a sunset viewpoint. Check in to your cave hotel.',
          zh: '上午飞往开塞利或内夫谢希尔，导游在机场迎接。游览乌奇希萨城堡、格雷梅露天博物馆、阿瓦诺斯和帕夏巴，在日落观景点结束。入住洞穴酒店。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Balloons, underground city & valleys', zh: '热气球、地下城与山谷' },
        text: {
          en: 'Optional sunrise balloon flight. Kaymaklı or Derinkuyu Underground City, a short walk in Pigeon or Rose Valley and lunch, then transfer to the airport for your flight back to Istanbul.',
          zh: '可选日出热气球。参观凯马克利或代林库尤地下城，在鸽子谷或玫瑰谷短途徒步并午餐，然后送往机场飞回伊斯坦布尔。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'capGuidePrivate', 'privateTransport', 'lunch', 'capEntrances'],
    excluded: ['capBalloonExtra', 'drinks', 'dinner', 'tips'],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: ['balloonWeather', flightTimes, perPersonTwo],
  },
  {
    slug: 'cappadocia-3-days-from-istanbul-small-group',
    category: 'cultural',
    type: 'group',
    days: 3,
    nights: 2,
    priceFrom: 640,
    maxGroup: 15,
    destinations: ['istanbul', 'cappadocia'],
    departures: year,
    image: 'cappadocia-group-balloons-walk',
    gallery: ['cappadocia-balloons', 'cap-rose-valley'],
    ledBy: partner,
    title: {
      en: '3 Day Cappadocia Tour from Istanbul by Plane — Small Group, Optional Balloon Flight',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚三日游 · 小团（可选热气球）',
    },
    summary: {
      en: 'Flights, two nights in a cave hotel, the Red and Green tours and a free morning — two chances at the sunrise balloon flight.',
      zh: '含机票、洞穴酒店两晚、红线与绿线一日游及一个自由上午——有两次机会乘坐日出热气球。',
    },
    overview: {
      en: 'Three days is the right length for Cappadocia: two full guided days and two sunrises, which doubles your chance of a balloon flight if the weather closes one morning. Flights from Istanbul, transfers, hotel, lunches and entrances are included.',
      zh: '三天是游卡帕多奇亚最合适的时长：两个完整导览日和两个日出，如果某天早上天气不佳停飞，还有第二次机会乘坐热气球。含伊斯坦布尔往返机票、接送、酒店、午餐和门票。',
    },
    highlights: [
      { en: 'Two nights in a cave hotel', zh: '入住洞穴酒店两晚' },
      { en: 'Red Tour and Green Tour, lunches and entrances included', zh: '红线与绿线，含午餐和门票' },
      { en: 'Two sunrises for the balloon flight', zh: '两个日出可乘热气球' },
      { en: 'Free time for hammam, ATV or a sunset walk', zh: '自由时间可选土耳其浴、ATV或日落徒步' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia', zh: '飞往卡帕多奇亚' },
        text: {
          en: 'Flight from Istanbul to Kayseri or Nevşehir and transfer to your cave hotel. Free afternoon — we suggest a sunset walk in Rose Valley or an ATV ride.',
          zh: '从伊斯坦布尔飞往开塞利或内夫谢希尔，送往洞穴酒店。下午自由活动——推荐玫瑰谷日落徒步或骑ATV。',
        },
      },
      {
        title: { en: 'Red Tour', zh: '红线游' },
        text: {
          en: 'Optional sunrise balloon flight. Red Tour of the north: Uçhisar Castle, the Göreme Open-Air Museum, Love Valley, Avanos, Devrent Valley and Paşabağ.',
          zh: '可选日出热气球。北线红线游：乌奇希萨城堡、格雷梅露天博物馆、爱情谷、阿瓦诺斯、德夫伦特谷和帕夏巴。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Green Tour & fly back', zh: '绿线游与飞回' },
        text: {
          en: 'Second chance for the balloon flight. Green Tour of the south: an underground city, the Ihlara Valley walk and Selime Monastery, then transfer to the airport for your evening flight.',
          zh: '第二次乘热气球的机会。南线绿线游：地下城、厄赫拉热峡谷徒步和塞利梅修道院，然后送往机场乘晚班机。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'capGuideGroup', 'capLunch', 'capEntrances'],
    excluded: ['capBalloonExtra', 'drinks', 'dinner', 'tips'],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: ['balloonWeather', flightTimes, 'capNoShopping', 'capSeason'],
  },
  {
    slug: 'cappadocia-3-days-from-istanbul-private',
    category: 'cultural',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 860,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia'],
    departures: year,
    image: 'cap-rose-valley',
    gallery: ['cap-balloon-basket', 'goreme'],
    ledBy: partner,
    title: {
      en: '3 Day Private Cappadocia Tour from Istanbul by Plane — Cave Hotel & Optional Balloon Flight',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚私人三日游 · 洞穴酒店（可选热气球）',
    },
    summary: {
      en: 'Flights, two nights in a cave hotel and two full days with your own guide and car — the north, the south and the hidden valleys, at your pace.',
      zh: '含机票、洞穴酒店两晚及两个完整日专属导游+专车——北线、南线和隐秘山谷，按您的节奏。',
    },
    overview: {
      en: 'Our most complete Cappadocia trip from Istanbul. Your guide plans two full days around your interests — history, photography, hiking or a slower pace for families — with two sunrises for the balloon flight.',
      zh: '我们从伊斯坦布尔出发最完整的卡帕多奇亚行程。导游根据您的兴趣安排两个完整日——历史、摄影、徒步，或为家庭放慢节奏——并有两个日出可乘热气球。',
    },
    highlights: [
      { en: 'Two nights in a cave hotel', zh: '入住洞穴酒店两晚' },
      { en: 'Private guide and car on both touring days', zh: '两个游览日专属导游+专车' },
      { en: 'Göreme, Uçhisar, Derinkuyu, Ihlara and hidden valleys', zh: '格雷梅、乌奇希萨、代林库尤、厄赫拉热和隐秘山谷' },
      { en: 'Two sunrises for the balloon flight', zh: '两个日出可乘热气球' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia & sunset', zh: '飞往卡帕多奇亚与日落' },
        text: {
          en: 'Flight to Kayseri or Nevşehir, private transfer to your cave hotel. Late afternoon with your guide at a sunset viewpoint over Red and Rose valleys.',
          zh: '飞往开塞利或内夫谢希尔，私人专车送往洞穴酒店。傍晚由导游带您到红谷与玫瑰谷观赏日落。',
        },
      },
      {
        title: { en: 'North Cappadocia', zh: '卡帕多奇亚北部' },
        text: {
          en: 'Optional sunrise balloon flight. Uçhisar Castle, the Göreme Open-Air Museum, Love Valley, Avanos and Paşabağ with your private guide.',
          zh: '可选日出热气球。专属导游带您游览乌奇希萨城堡、格雷梅露天博物馆、爱情谷、阿瓦诺斯和帕夏巴。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'South Cappadocia & fly back', zh: '卡帕多奇亚南部与飞回' },
        text: {
          en: 'Second chance for the balloon flight. Derinkuyu Underground City and a walk in Ihlara Valley — or Soğanlı Valley if you prefer quiet villages — then transfer to the airport.',
          zh: '第二次乘热气球的机会。参观代林库尤地下城并在厄赫拉热峡谷徒步——喜欢宁静村庄的话也可改去索安勒山谷——然后送往机场。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'capGuidePrivate', 'privateTransport', 'lunch', 'capEntrances'],
    excluded: ['capBalloonExtra', 'drinks', 'dinner', 'tips'],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: ['balloonWeather', flightTimes, perPersonTwo],
  },
  {
    slug: 'istanbul-cappadocia-4-days-private',
    category: 'combined',
    type: 'private',
    days: 4,
    nights: 3,
    priceFrom: 1150,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia'],
    departures: { ...year, weekdays: [1, 3, 4, 5, 6] },
    image: 'istanbul-hagia-sophia',
    gallery: ['cappadocia-balloons', 'goreme'],
    ledBy: partnerFromIstanbul,
    title: {
      en: '4 Day Istanbul & Cappadocia Private Tour — Flights Included',
      zh: '伊斯坦布尔与卡帕多奇亚私人四日游（含机票）',
    },
    summary: {
      en: 'Istanbul’s old city with your guide, then fly to Cappadocia for two days of valleys, underground cities and a cave hotel.',
      zh: '由导游带您游伊斯坦布尔老城，然后飞往卡帕多奇亚，两天游览山谷、地下城并入住洞穴酒店。',
    },
    overview: {
      en: 'Türkiye’s two favourites in four days. In Istanbul you have a private guide in English or Chinese; in Cappadocia a licensed local partner guide and private car take over. Hotels, flights and transfers are all arranged.',
      zh: '四天游览土耳其最受欢迎的两个目的地。伊斯坦布尔由专属导游陪同（中文或英语）；卡帕多奇亚由当地持证合作导游和私人专车接待。酒店、机票和接送全部安排妥当。',
    },
    highlights: [
      { en: 'Hagia Sophia, the Blue Mosque, Topkapı and the Grand Bazaar', zh: '圣索菲亚、蓝色清真寺、托普卡帕宫和大巴扎' },
      { en: 'Flight to Cappadocia and two nights in a cave hotel', zh: '飞往卡帕多奇亚，入住洞穴酒店两晚' },
      { en: 'Göreme Open-Air Museum, Uçhisar and an underground city', zh: '格雷梅露天博物馆、乌奇希萨和地下城' },
      { en: 'Private guides and cars throughout', zh: '全程专属导游和专车' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul old city', zh: '伊斯坦布尔老城' },
        text: {
          en: 'Full day on foot with your guide: the Blue Mosque, the Hippodrome, Hagia Sophia, the Basilica Cistern, Topkapı Palace and the Grand Bazaar. Night in Istanbul.',
          zh: '由导游带您步行游览一整天：蓝色清真寺、古竞技场、圣索菲亚、地下水宫、托普卡帕宫和大巴扎。住伊斯坦布尔。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Fly to Cappadocia', zh: '飞往卡帕多奇亚' },
        text: {
          en: 'Morning flight to Kayseri or Nevşehir. Afternoon with your Cappadocia guide: Uçhisar Castle, Pigeon Valley and a sunset viewpoint. Night in a cave hotel.',
          zh: '上午飞往开塞利或内夫谢希尔。下午由卡帕多奇亚导游带您游览乌奇希萨城堡、鸽子谷和日落观景点。住洞穴酒店。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Cappadocia', zh: '卡帕多奇亚' },
        text: {
          en: 'Optional sunrise balloon flight. The Göreme Open-Air Museum, Paşabağ, Avanos and Kaymaklı Underground City. Night in a cave hotel.',
          zh: '可选日出热气球。格雷梅露天博物馆、帕夏巴、阿瓦诺斯和凯马克利地下城。住洞穴酒店。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Fly back to Istanbul', zh: '飞回伊斯坦布尔' },
        text: {
          en: 'A last morning in the valleys or a second chance for the balloon flight, then transfer to the airport for your flight to Istanbul.',
          zh: '最后一个上午在山谷中漫步，或第二次乘热气球的机会，然后送往机场飞回伊斯坦布尔。',
        },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'guideDay', 'capGuidePrivate', 'privateTransport', 'support'],
    excluded: ['entranceTickets', 'capBalloonExtra', 'mealsExcluded', 'tips'],
    hotels: [
      { city: 'istanbul', hotel: { en: 'Boutique hotel in Sultanahmet, or similar', zh: '苏丹艾哈迈德区精品酒店或同级' } },
      { city: 'cappadocia', hotel: caveHotel },
    ],
    important: ['closedTopkapi', 'balloonWeather', perPersonTwo, 'dressCode'],
  },
  {
    slug: 'cappadocia-ephesus-3-days-from-istanbul',
    category: 'combined',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 1040,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia', 'ephesus'],
    departures: year,
    image: 'ephesus',
    gallery: ['cappadocia-balloons', 'goreme'],
    ledBy: partner,
    title: {
      en: '3 Day Cappadocia & Ephesus Private Tour from Istanbul by Plane',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚与以弗所私人三日游',
    },
    summary: {
      en: 'Fly to Cappadocia for fairy chimneys and a cave hotel, fly on to İzmir for ancient Ephesus, and fly back to Istanbul — three flights, three days.',
      zh: '飞往卡帕多奇亚看精灵烟囱、住洞穴酒店，再飞伊兹密尔游以弗所古城，最后飞回伊斯坦布尔——三段航班，三天行程。',
    },
    overview: {
      en: 'Two of Türkiye’s greatest sights without long drives: Cappadocia’s valleys and underground city, then the marble streets of Ephesus. Private guides and cars in both regions; flights and hotels are booked for you.',
      zh: '无需长途驾车即可游览土耳其两大景点：卡帕多奇亚的山谷与地下城，以及以弗所的大理石街道。两地均有专属导游和专车；机票和酒店由我们预订。',
    },
    highlights: [
      { en: 'Göreme Open-Air Museum, Uçhisar and Kaymaklı', zh: '格雷梅露天博物馆、乌奇希萨和凯马克利' },
      { en: 'A night in a Cappadocia cave hotel', zh: '入住卡帕多奇亚洞穴酒店一晚' },
      { en: 'Ephesus: the Library of Celsus and the Great Theatre', zh: '以弗所：塞尔苏斯图书馆与大剧场' },
      { en: 'House of the Virgin Mary', zh: '圣母玛利亚故居' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia', zh: '飞往卡帕多奇亚' },
        text: {
          en: 'Morning flight to Kayseri or Nevşehir. Uçhisar Castle, the Göreme Open-Air Museum, Paşabağ and Kaymaklı Underground City with your private guide. Night in a cave hotel.',
          zh: '上午飞往开塞利或内夫谢希尔。专属导游带您游览乌奇希萨城堡、格雷梅露天博物馆、帕夏巴和凯马克利地下城。住洞穴酒店。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Balloons & fly to İzmir', zh: '热气球与飞往伊兹密尔' },
        text: {
          en: 'Optional sunrise balloon flight and a morning valley walk, then fly from Kayseri to İzmir. Transfer to Selçuk or Kuşadası for the night.',
          zh: '可选日出热气球，上午山谷漫步，然后从开塞利飞往伊兹密尔。送往塞尔丘克或库沙达斯过夜。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Ephesus & fly back to Istanbul', zh: '以弗所与飞回伊斯坦布尔' },
        text: {
          en: 'Ancient Ephesus with your private guide — the Library of Celsus, the Great Theatre and the Terrace Houses — and the House of the Virgin Mary. Evening flight from İzmir to Istanbul.',
          zh: '专属导游带您游览以弗所古城——塞尔苏斯图书馆、大剧场和山坡住宅——以及圣母玛利亚故居。晚上从伊兹密尔飞回伊斯坦布尔。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'privateGuide', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['capBalloonExtra', 'drinks', 'tips', { en: 'Terrace Houses ticket at Ephesus (optional)', zh: '以弗所山坡住宅门票（自选）' }],
    hotels: [
      { city: 'cappadocia', hotel: caveHotel },
      { city: 'ephesus', hotel: { en: 'Hotel in Selçuk or Kuşadası, or similar', zh: '塞尔丘克或库沙达斯酒店或同级' } },
    ],
    important: ['balloonWeather', flightTimes, perPersonTwo, 'walking'],
  },
  {
    slug: 'cappadocia-ephesus-pamukkale-4-days-from-istanbul',
    category: 'combined',
    type: 'private',
    days: 4,
    nights: 3,
    priceFrom: 1450,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia', 'ephesus', 'pamukkale'],
    departures: year,
    image: 'pamukkale-travertine-pools-valley',
    gallery: ['cappadocia-balloons', 'ephesus'],
    ledBy: partner,
    title: {
      en: '4 Day Cappadocia, Ephesus & Pamukkale Private Tour from Istanbul by Plane',
      zh: '从伊斯坦布尔乘飞机 · 卡帕多奇亚、以弗所与棉花堡私人四日游',
    },
    summary: {
      en: 'Fairy chimneys, ancient Ephesus and the white travertine terraces of Pamukkale in four days — with flights, hotels and private guides.',
      zh: '四天游览精灵烟囱、以弗所古城和棉花堡白色钙华梯田——含机票、酒店和专属导游。',
    },
    overview: {
      en: 'Türkiye’s three most famous landscapes in one short trip. You fly between regions and drive only the scenic stretch from Ephesus to Pamukkale, with a private guide and car in each place.',
      zh: '一次短途旅行游遍土耳其最著名的三处风景。地区之间乘飞机，只在以弗所至棉花堡的风景路段驾车，每地均有专属导游和专车。',
    },
    highlights: [
      { en: 'Cappadocia: Göreme, Uçhisar and an underground city', zh: '卡帕多奇亚：格雷梅、乌奇希萨和地下城' },
      { en: 'Ephesus and the House of the Virgin Mary', zh: '以弗所与圣母玛利亚故居' },
      { en: 'Pamukkale terraces and Hierapolis (UNESCO)', zh: '棉花堡钙华梯田与希拉波利斯（世界遗产）' },
      { en: 'Four flights, three hotels, no long overnight drives', zh: '四段航班，三晚酒店，无夜间长途车' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Cappadocia', zh: '飞往卡帕多奇亚' },
        text: {
          en: 'Morning flight to Kayseri or Nevşehir. Uçhisar Castle, the Göreme Open-Air Museum, Paşabağ and Kaymaklı Underground City. Night in a cave hotel.',
          zh: '上午飞往开塞利或内夫谢希尔。游览乌奇希萨城堡、格雷梅露天博物馆、帕夏巴和凯马克利地下城。住洞穴酒店。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Balloons & fly to İzmir', zh: '热气球与飞往伊兹密尔' },
        text: {
          en: 'Optional sunrise balloon flight, then fly from Kayseri to İzmir. Afternoon in Şirince, a hillside wine village. Night in Selçuk or Kuşadası.',
          zh: '可选日出热气球，然后从开塞利飞往伊兹密尔。下午游览山坡葡萄酒小村希林杰。住塞尔丘克或库沙达斯。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Ephesus to Pamukkale', zh: '以弗所至棉花堡' },
        text: {
          en: 'Ancient Ephesus and the House of the Virgin Mary, then a scenic drive (about 3 hours) to Pamukkale for sunset on the terraces. Night in Pamukkale.',
          zh: '游览以弗所古城和圣母玛利亚故居，然后沿风景路线驾车约3小时到棉花堡，在梯田上观赏日落。住棉花堡。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Pamukkale & fly back to Istanbul', zh: '棉花堡与飞回伊斯坦布尔' },
        text: {
          en: 'Morning on the travertine terraces and in Hierapolis, with time for Cleopatra’s Pool, then transfer to Denizli airport for your flight to Istanbul.',
          zh: '上午游览钙华梯田和希拉波利斯古城，可在“埃及艳后温泉池”游泳，然后送往代尼兹利机场飞回伊斯坦布尔。',
        },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'privateGuide', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['capBalloonExtra', 'drinks', 'tips', { en: 'Cleopatra’s Pool ticket (optional)', zh: '埃及艳后温泉池门票（自选）' }],
    hotels: [
      { city: 'cappadocia', hotel: caveHotel },
      { city: 'ephesus', hotel: { en: 'Hotel in Selçuk or Kuşadası, or similar', zh: '塞尔丘克或库沙达斯酒店或同级' } },
      { city: 'pamukkale', hotel: { en: 'Thermal hotel in Pamukkale or Karahayıt, or similar', zh: '棉花堡或卡拉哈耶特温泉酒店或同级' } },
    ],
    important: ['balloonWeather', flightTimes, perPersonTwo, 'walking'],
  },
  {
    slug: 'cappadocia-erciyes-ski-3-days-from-istanbul',
    category: 'nature',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 890,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'cappadocia'],
    departures: { from: '2026-12-15', to: '2027-03-31' },
    image: 'erciyes-ski',
    gallery: ['cappadocia-balloons', 'goreme'],
    ledBy: partner,
    title: {
      en: '3 Day Cappadocia & Mt Erciyes Ski Tour from Istanbul — Flights Included',
      zh: '从伊斯坦布尔出发 · 卡帕多奇亚与埃尔吉耶斯山滑雪三日游（含机票）',
    },
    summary: {
      en: 'A winter break with a difference: a day skiing on Mt Erciyes, an extinct volcano above Kayseri, and a day among Cappadocia’s snow-dusted fairy chimneys.',
      zh: '与众不同的冬季假期：在开塞利上方的死火山埃尔吉耶斯山滑雪一天，再在白雪覆盖的卡帕多奇亚精灵烟囱间游览一天。',
    },
    overview: {
      en: 'Erciyes is one of Türkiye’s best ski resorts, with modern lifts and long runs, about an hour from Kayseri airport. Combine a day on the slopes with the cave churches and valleys of Cappadocia — beautiful under snow. Beginners welcome: we can arrange an instructor.',
      zh: '埃尔吉耶斯是土耳其最好的滑雪场之一，缆车现代、雪道绵长，距开塞利机场约一小时车程。将滑雪与卡帕多奇亚的岩洞教堂和山谷结合——雪景格外美丽。欢迎初学者：可安排教练。',
    },
    highlights: [
      { en: 'A full day skiing or snowboarding on Mt Erciyes', zh: '在埃尔吉耶斯山滑雪或单板一整天' },
      { en: 'Cappadocia’s valleys and fairy chimneys under snow', zh: '雪中的卡帕多奇亚山谷与精灵烟囱' },
      { en: 'Two nights in a cave hotel', zh: '入住洞穴酒店两晚' },
      { en: 'Winter balloon flights — clear, cold mornings', zh: '冬季热气球——晴朗寒冷的清晨' },
    ],
    itinerary: [
      {
        title: { en: 'Fly to Kayseri & Cappadocia', zh: '飞往开塞利与卡帕多奇亚' },
        text: {
          en: 'Morning flight to Kayseri. Afternoon tour: Uçhisar Castle, the Göreme Open-Air Museum and Paşabağ. Night in a cave hotel.',
          zh: '上午飞往开塞利。下午游览乌奇希萨城堡、格雷梅露天博物馆和帕夏巴。住洞穴酒店。',
        },
      },
      {
        title: { en: 'Ski day on Mt Erciyes', zh: '埃尔吉耶斯山滑雪日' },
        text: {
          en: 'Optional sunrise balloon flight. Private transfer to Erciyes (about 1.5 hours) for a full day on the slopes, with ski hire and lessons available. Back to your cave hotel in the evening.',
          zh: '可选日出热气球。私人专车前往埃尔吉耶斯（约1.5小时），在雪场滑雪一整天，可租赁雪具和预约教练。傍晚返回洞穴酒店。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Underground city & fly back', zh: '地下城与飞回' },
        text: {
          en: 'Kaymaklı Underground City and a winter walk in Pigeon Valley, then transfer to Kayseri airport for your flight to Istanbul.',
          zh: '参观凯马克利地下城，在鸽子谷冬日漫步，然后送往开塞利机场飞回伊斯坦布尔。',
        },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'capGuidePrivate', 'privateTransport'],
    excluded: [
      { en: 'Ski pass, equipment hire and instructor (about $60–120 per person a day)', zh: '滑雪通票、雪具租赁及教练（每人每天约60–120美元）' },
      'entranceTickets', 'capBalloonExtra', 'mealsExcluded', 'tips',
    ],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: [
      { en: 'Ski season runs from about mid-December to March, depending on snow.', zh: '滑雪季约为12月中旬至3月，视降雪情况而定。' },
      'balloonWeather', perPersonTwo,
    ],
  },

  // ---- Onward from Cappadocia ----
  {
    slug: 'ephesus-pamukkale-3-days-from-cappadocia',
    category: 'historical',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 940,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['cappadocia', 'ephesus', 'pamukkale'],
    departures: year,
    image: 'ephesus',
    gallery: ['pamukkale', 'cappadocia'],
    ledBy: partner,
    title: {
      en: '3 Day Ephesus & Pamukkale Private Tour from Cappadocia by Plane',
      zh: '从卡帕多奇亚乘飞机 · 以弗所与棉花堡私人三日游',
    },
    summary: {
      en: 'Already in Cappadocia? Fly to İzmir for Ephesus and Şirince, drive to the travertines of Pamukkale, and fly on to Istanbul.',
      zh: '已经在卡帕多奇亚？飞往伊兹密尔游以弗所和希林杰，驾车前往棉花堡钙华梯田，再飞往伊斯坦布尔。',
    },
    overview: {
      en: 'The easy way to continue your trip west: a direct flight from Kayseri to İzmir, private guides and cars at Ephesus and Pamukkale, and a flight from Denizli to Istanbul at the end. No 10-hour bus rides.',
      zh: '轻松向西继续旅程：从开塞利直飞伊兹密尔，以弗所和棉花堡均有专属导游和专车，最后从代尼兹利飞往伊斯坦布尔。无需10小时长途大巴。',
    },
    highlights: [
      { en: 'Ephesus: the Library of Celsus and the Great Theatre', zh: '以弗所：塞尔苏斯图书馆与大剧场' },
      { en: 'Şirince wine village and the House of the Virgin Mary', zh: '希林杰葡萄酒小村与圣母玛利亚故居' },
      { en: 'Pamukkale terraces and Hierapolis', zh: '棉花堡钙华梯田与希拉波利斯' },
    ],
    itinerary: [
      {
        title: { en: 'Cappadocia to İzmir', zh: '卡帕多奇亚至伊兹密尔' },
        text: {
          en: 'Transfer from your Cappadocia hotel to Kayseri airport and fly to İzmir. Afternoon in Şirince, then a night in Selçuk or Kuşadası.',
          zh: '从卡帕多奇亚酒店送往开塞利机场，飞往伊兹密尔。下午游览希林杰，住塞尔丘克或库沙达斯。',
        },
      },
      {
        title: { en: 'Ephesus to Pamukkale', zh: '以弗所至棉花堡' },
        text: {
          en: 'Ancient Ephesus and the House of the Virgin Mary with your private guide, then drive about 3 hours to Pamukkale. Night in Pamukkale.',
          zh: '专属导游带您游览以弗所古城和圣母玛利亚故居，然后驾车约3小时到棉花堡。住棉花堡。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Pamukkale & fly to Istanbul', zh: '棉花堡与飞往伊斯坦布尔' },
        text: {
          en: 'Morning on the travertine terraces and in Hierapolis, then transfer to Denizli airport for your flight to Istanbul.',
          zh: '上午游览钙华梯田和希拉波利斯古城，然后送往代尼兹利机场飞往伊斯坦布尔。',
        },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'privateGuide', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Cleopatra’s Pool ticket (optional)', zh: '埃及艳后温泉池门票（自选）' }],
    hotels: [
      { city: 'ephesus', hotel: { en: 'Hotel in Selçuk or Kuşadası, or similar', zh: '塞尔丘克或库沙达斯酒店或同级' } },
      { city: 'pamukkale', hotel: { en: 'Thermal hotel in Pamukkale or Karahayıt, or similar', zh: '棉花堡或卡拉哈耶特温泉酒店或同级' } },
    ],
    important: [flightTimes, perPersonTwo, 'walking'],
  },
  // ---- More from Cappadocia ----
  {
    slug: 'cappadocia-balloon-and-red-tour-day',
    category: 'cultural',
    type: 'group',
    days: 1,
    nights: 0,
    priceFrom: 220,
    maxGroup: 15,
    destinations: ['cappadocia'],
    departures: year,
    image: 'cappadocia-sunrise-balloons',
    gallery: ['cappadocia-balloons', 'goreme'],
    ledBy: partner,
    title: {
      en: 'Cappadocia Balloon Flight & Red Tour Combo — Sunrise Flight plus Full-Day Tour',
      zh: '卡帕多奇亚热气球+红线一日游套餐 · 日出飞行与全天游览',
    },
    summary: {
      en: 'The best of Cappadocia in one day: a sunrise balloon flight, breakfast, then the small-group Red Tour with lunch and entrance fees.',
      zh: '一天体验卡帕多奇亚精华：日出热气球、早餐，随后参加小团红线游，含午餐和门票。',
    },
    overview: {
      // VERIFY-BALLOON-REFUND: refund/rebooking promise not yet confirmed with balloon suppliers. Do not copy or extend; see docs/05-cancellation-policy-draft.md.
      en: 'One booking for the two things everyone comes to Cappadocia for. After your flight you have time for breakfast at the hotel before the Red Tour picks you up. If the balloons cannot fly, you receive a full refund for the flight and still enjoy the tour.',
      zh: '一次预订，搞定来卡帕多奇亚必做的两件事。飞行结束后有时间回酒店吃早餐，然后红线游接您出发。如热气球停飞，飞行费用全额退款，一日游照常进行。',
    },
    highlights: [
      { en: 'Sunrise hot air balloon flight (about 1 hour)', zh: '日出热气球飞行（约1小时）' },
      { en: 'Göreme Open-Air Museum and Uçhisar Castle', zh: '格雷梅露天博物馆与乌奇希萨城堡' },
      { en: 'Paşabağ, Devrent Valley and Avanos', zh: '帕夏巴、德夫伦特谷与阿瓦诺斯' },
      { en: 'Lunch and entrance fees included', zh: '含午餐与门票' },
    ],
    itinerary: [
      {
        title: { en: 'Balloons at dawn, valleys by day', zh: '黎明热气球，白天游山谷' },
        text: {
          en: 'Pickup about an hour before sunrise for your balloon flight, with a celebration drink on landing. Back to your hotel for breakfast, then the Red Tour from about 09:30: Uçhisar Castle, the Göreme Open-Air Museum, Love Valley, lunch in Avanos, Devrent Valley and Paşabağ. Back at your hotel around 16:30.',
          zh: '日出前约一小时接您乘热气球，降落后享用庆祝饮品。回酒店吃早餐，约09:30开始红线游：乌奇希萨城堡、格雷梅露天博物馆、爱情谷、阿瓦诺斯午餐、德夫伦特谷和帕夏巴。约16:30送回酒店。',
        },
        meals: ['L'],
      },
    ],
    included: [{ en: 'Hot air balloon flight with certificate and insurance', zh: '热气球飞行（含证书和保险）' }, 'capPickup', 'capGuideGroup', 'transport', 'capEntrances', 'capLunch'],
    excluded: ['drinks', 'tips'],
    important: ['balloonWeather', 'capNoShopping', 'capSeason'],
  },
  {
    slug: 'cappadocia-2-days-small-group-with-airport-transfers',
    category: 'cultural',
    type: 'group',
    days: 2,
    nights: 1,
    priceFrom: 290,
    maxGroup: 15,
    destinations: ['cappadocia'],
    departures: year,
    image: 'goreme-dark-church-frescoes',
    gallery: ['cappadocia', 'cap-rose-valley'],
    ledBy: partner,
    title: {
      en: '2 Day Cappadocia Small Group Tour with Private Airport Transfers — Kayseri or Nevşehir',
      zh: '卡帕多奇亚两日小团游 · 含开塞利或内夫谢希尔机场私人接送',
    },
    summary: {
      en: 'Already booked your flights? We meet you at Kayseri or Nevşehir airport, book your cave hotel and include the Red and Green tours.',
      zh: '已经订好机票？我们在开塞利或内夫谢希尔机场迎接，为您预订洞穴酒店，并包含红线和绿线一日游。',
    },
    overview: {
      en: 'The land-only version of our two-day trip, for travellers coming from anywhere in Türkiye. Private transfers from and to the airport, a night in a cave hotel and two small-group day tours with lunch and entrances.',
      zh: '两日游的地接版本，适合从土耳其任何地方前来的旅客。机场往返私人接送、洞穴酒店一晚，以及两天小团一日游（含午餐和门票）。',
    },
    highlights: [
      { en: 'Private airport transfers (ASR or NAV)', zh: '机场私人接送（ASR 或 NAV）' },
      { en: 'A night in a cave hotel', zh: '入住洞穴酒店一晚' },
      { en: 'Red Tour and Green Tour', zh: '红线与绿线一日游' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival & Red Tour', zh: '抵达与红线游' },
        text: {
          en: 'Private pickup at Kayseri or Nevşehir airport. Join the Red Tour (morning arrivals) or relax and walk to a sunset viewpoint (later arrivals). Night in a cave hotel.',
          zh: '开塞利或内夫谢希尔机场私人接机。上午抵达可加入红线游；较晚抵达可休息后步行前往日落观景点。住洞穴酒店。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Green Tour & departure', zh: '绿线游与离开' },
        text: {
          en: 'Optional sunrise balloon flight. Green Tour: an underground city, the Ihlara Valley walk and Selime Monastery, then a private transfer to the airport.',
          zh: '可选日出热气球。绿线游：地下城、厄赫拉热峡谷徒步和塞利梅修道院，然后私人专车送往机场。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: [{ en: 'Private airport transfers', zh: '机场私人接送' }, 'hotelBreakfast', 'capGuideGroup', 'capLunch', 'capEntrances'],
    excluded: ['domesticFlightsExcluded', 'capBalloonExtra', 'drinks', 'dinner', 'tips'],
    hotels: [{ city: 'cappadocia', hotel: caveHotel }],
    important: ['balloonWeather', 'capNoShopping', 'capSeason'],
  },
  {
    slug: 'konya-day-trip-from-cappadocia',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 420,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'sema-ceremony-konya',
    gallery: ['cappadocia', 'goreme'],
    ledBy: partner,
    title: {
      en: 'Private Konya Day Trip from Cappadocia — Mevlana Museum & Sultanhanı Caravanserai',
      zh: '从卡帕多奇亚出发 · 科尼亚私人一日游 · 梅夫拉纳博物馆与苏丹哈尼商队驿站',
    },
    summary: {
      en: 'Drive the old Silk Road to Konya, city of Rumi: the Sultanhanı caravanserai, the Mevlana Museum and the Seljuk monuments of the old capital.',
      zh: '沿古丝绸之路驱车前往鲁米之城科尼亚：苏丹哈尼商队驿站、梅夫拉纳博物馆和塞尔柱旧都的古迹。',
    },
    overview: {
      en: 'A full day west of Cappadocia along the Seljuk caravan route. Sultanhanı is the largest caravanserai in Anatolia; Konya is home to the tomb of Rumi, founder of the whirling dervishes. Private guide and car.',
      zh: '沿塞尔柱商队路线向西游览一整天。苏丹哈尼是安纳托利亚最大的商队驿站；科尼亚则有旋转舞创始人鲁米的陵墓。专属导游+专车。',
    },
    highlights: [
      { en: 'Sultanhanı, the largest Seljuk caravanserai', zh: '苏丹哈尼——最大的塞尔柱商队驿站' },
      { en: 'Mevlana Museum and Rumi’s tomb', zh: '梅夫拉纳博物馆与鲁米之墓' },
      { en: 'Karatay Madrasa tile museum', zh: '卡拉泰神学院瓷砖博物馆' },
      { en: 'Lunch of Konya etli ekmek', zh: '午餐品尝科尼亚肉饼' },
    ],
    itinerary: [
      {
        title: { en: 'Cappadocia – Konya – Cappadocia (about 11 hours)', zh: '卡帕多奇亚—科尼亚—卡帕多奇亚（约11小时）' },
        text: {
          en: 'Early pickup and drive west past Aksaray to the Sultanhanı caravanserai. Continue to Konya (about 3 hours in total) for the Mevlana Museum, lunch, the Alaeddin Mosque and the Karatay Madrasa, before driving back to Cappadocia.',
          zh: '清晨接您，向西经阿克萨赖到苏丹哈尼商队驿站。继续前往科尼亚（总车程约3小时），参观梅夫拉纳博物馆、午餐、阿拉丁清真寺和卡拉泰神学院，然后返回卡帕多奇亚。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup', 'water'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [{ en: 'You can end the day in Konya instead and continue to Pamukkale or Antalya.', zh: '也可在科尼亚结束行程，继续前往棉花堡或安塔利亚。' }, 'dressCode', 'bigGroups'],
  },
  {
    slug: 'ankara-hattusa-2-days-from-cappadocia',
    category: 'historical',
    type: 'private',
    days: 2,
    nights: 1,
    priceFrom: 560,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: { ...year, weekdays: [1, 2, 3, 4, 5, 6] },
    image: 'hattusa-lion-gate',
    gallery: ['cappadocia', 'istanbul-mosque-dusk'],
    ledBy: partner,
    title: {
      en: '2 Day Hattusa & Ankara Private Tour from Cappadocia — Hittite Capital & Museum of Anatolian Civilizations',
      zh: '从卡帕多奇亚出发 · 哈图沙与安卡拉私人两日游 · 赫梯古都与安纳托利亚文明博物馆',
    },
    summary: {
      en: 'Hattusa, the 3,000-year-old capital of the Hittites (UNESCO), the rock reliefs of Yazılıkaya, then Ankara’s Museum of Anatolian Civilizations and Atatürk’s mausoleum.',
      zh: '三千年前的赫梯帝国都城哈图沙（世界遗产）、亚泽勒卡亚岩刻，再到安卡拉的安纳托利亚文明博物馆和阿塔图尔克陵。',
    },
    overview: {
      en: 'For history lovers: the great Bronze Age empire that rivalled Egypt, and the museum that holds its treasures. Ends in Ankara, with an easy flight or fast train onward to Istanbul.',
      zh: '历史爱好者的首选：曾与古埃及分庭抗礼的青铜时代大帝国，以及珍藏其宝藏的博物馆。在安卡拉结束，可乘飞机或高铁轻松前往伊斯坦布尔。',
    },
    highlights: [
      { en: 'Hattusa: the Lion Gate and the Great Temple', zh: '哈图沙：狮子门与大神庙' },
      { en: 'Yazılıkaya rock sanctuary', zh: '亚泽勒卡亚岩石圣所' },
      { en: 'Museum of Anatolian Civilizations, Ankara', zh: '安卡拉安纳托利亚文明博物馆' },
      { en: 'Anıtkabir, Atatürk’s mausoleum', zh: '阿塔图尔克陵（Anıtkabir）' },
    ],
    itinerary: [
      {
        title: { en: 'Cappadocia to Hattusa', zh: '卡帕多奇亚至哈图沙' },
        text: {
          en: 'Drive north (about 3 hours) to Hattusa: the city walls, the Lion Gate, the King’s Gate and the Great Temple, then the rock reliefs of Yazılıkaya. Night in Boğazkale or Ankara.',
          zh: '向北驱车约3小时到哈图沙：城墙、狮子门、国王门和大神庙，随后参观亚泽勒卡亚岩刻。住博阿兹卡莱或安卡拉。',
        },
        meals: ['L'],
      },
      {
        title: { en: 'Ankara', zh: '安卡拉' },
        text: {
          en: 'The Museum of Anatolian Civilizations, Ankara Castle and Anıtkabir. Drop-off at Ankara airport, the fast-train station or back in Cappadocia.',
          zh: '参观安纳托利亚文明博物馆、安卡拉城堡和阿塔图尔克陵。送往安卡拉机场、高铁站或返回卡帕多奇亚。',
        },
        meals: ['B'],
      },
    ],
    included: ['hotelBreakfast', 'capGuidePrivate', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Flight or train from Ankara (we can book it)', zh: '安卡拉出发的机票或火车票（可代订）' }],
    hotels: [{ city: 'cappadocia', hotel: { en: 'Hotel in Boğazkale or Ankara, or similar', zh: '博阿兹卡莱或安卡拉酒店或同级' } }],
    important: [{ en: 'Most museums are closed on Mondays, so day 2 cannot be a Monday.', zh: '大多数博物馆周一闭馆，第二天不能是周一。' }, perPersonTwo, 'walking'],
  },
  {
    slug: 'gobeklitepe-2-days-from-cappadocia',
    category: 'historical',
    type: 'private',
    days: 2,
    nights: 1,
    priceFrom: 720,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: year,
    image: 'gobeklitepe-enclosures',
    gallery: ['cappadocia', 'spice-piles'],
    ledBy: partner,
    title: {
      en: '2 Day Göbeklitepe, Karahantepe & Şanlıurfa Private Tour from Cappadocia',
      zh: '从卡帕多奇亚出发 · 哥贝克力石阵、卡拉罕石阵与尚勒乌尔法私人两日游',
    },
    summary: {
      en: 'The world’s oldest temples: Göbeklitepe (UNESCO) and Karahantepe, about 11,000 years old, plus the sacred fish pools and bazaar of Şanlıurfa.',
      zh: '世界最古老的神庙：约一万一千年前的哥贝克力石阵（世界遗产）和卡拉罕石阵，以及尚勒乌尔法的圣鱼池和老巴扎。',
    },
    overview: {
      en: 'Göbeklitepe changed what we know about human history — it is older than Stonehenge and the pyramids by thousands of years. A private car takes you south-east from Cappadocia; the trip ends with a flight from Şanlıurfa to Istanbul, or the drive back.',
      zh: '哥贝克力石阵改写了人类历史——它比巨石阵和金字塔早数千年。私人专车从卡帕多奇亚出发前往东南部；行程最后可从尚勒乌尔法飞往伊斯坦布尔，或驾车返回。',
    },
    highlights: [
      { en: 'Göbeklitepe, the oldest known temple (UNESCO)', zh: '哥贝克力石阵——已知最古老的神庙（世界遗产）' },
      { en: 'Karahantepe and its carved stone heads', zh: '卡拉罕石阵及其石雕人头' },
      { en: 'Balıklıgöl sacred fish pools, Şanlıurfa', zh: '尚勒乌尔法圣鱼池' },
      { en: 'Şanlıurfa Archaeology Museum', zh: '尚勒乌尔法考古博物馆' },
    ],
    itinerary: [
      {
        title: { en: 'Cappadocia to Şanlıurfa', zh: '卡帕多奇亚至尚勒乌尔法' },
        text: {
          en: 'Early start for the long drive south-east (about 7 hours with stops). Evening walk around Balıklıgöl’s sacred fish pools and the old bazaar, with dinner of Urfa kebab. Night in Şanlıurfa.',
          zh: '清晨出发，向东南长途驾车（含停留约7小时）。傍晚漫步圣鱼池和老巴扎，晚餐品尝乌尔法烤肉。住尚勒乌尔法。',
        },
        meals: ['D'],
      },
      {
        title: { en: 'Göbeklitepe & Karahantepe', zh: '哥贝克力与卡拉罕石阵' },
        text: {
          en: 'Morning at Göbeklitepe, then Karahantepe and the Şanlıurfa Archaeology Museum. Transfer to Şanlıurfa airport (GNY) for your flight, or drive back to Cappadocia.',
          zh: '上午参观哥贝克力石阵，随后游览卡拉罕石阵和尚勒乌尔法考古博物馆。送往尚勒乌尔法机场（GNY）乘机，或驾车返回卡帕多奇亚。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: ['hotelBreakfast', 'capGuidePrivate', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Flight from Şanlıurfa (we can book it)', zh: '尚勒乌尔法出发的机票（可代订）' }],
    hotels: [{ city: 'cappadocia', hotel: { en: 'Boutique hotel in Şanlıurfa, or similar', zh: '尚勒乌尔法精品酒店或同级' } }],
    important: [{ en: 'A long drive on day 1; flying back from Şanlıurfa saves a day.', zh: '第一天车程较长；从尚勒乌尔法乘飞机返回可节省一天。' }, perPersonTwo, 'walking'],
  },
  {
    slug: 'mount-nemrut-gobeklitepe-3-days-from-cappadocia',
    category: 'historical',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 990,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: { from: '2027-04-15', to: '2027-10-31' },
    image: 'mount-nemrut-heads-sunset',
    gallery: ['cappadocia-balloons', 'spice-piles'],
    ledBy: partner,
    title: {
      en: '3 Day Mount Nemrut & Göbeklitepe Private Tour from Cappadocia — Sunset Among the Giant Statues',
      zh: '从卡帕多奇亚出发 · 内姆鲁特山与哥贝克力石阵私人三日游 · 巨像间的日落',
    },
    summary: {
      en: 'Sunset on Mount Nemrut among the stone heads of King Antiochus (UNESCO), the Roman bridge at Cendere, then Göbeklitepe, Karahantepe and Şanlıurfa.',
      zh: '在内姆鲁特山安条克国王巨石头像（世界遗产）间观赏日落，参观森德雷罗马古桥，随后游览哥贝克力、卡拉罕石阵和尚勒乌尔法。',
    },
    overview: {
      en: 'Two of the most extraordinary sites on earth in one trip. The summit of Mount Nemrut (2,134 m) is crowned by giant statues of gods and kings; Göbeklitepe is the oldest temple ever found. Private guide and car throughout; the trip ends with a flight from Şanlıurfa.',
      zh: '一次旅行看遍世上两处最非凡的遗址。内姆鲁特山顶（海拔2134米）矗立着众神与国王的巨像；哥贝克力石阵则是迄今发现最古老的神庙。全程专属导游和专车；最后从尚勒乌尔法乘机离开。',
    },
    highlights: [
      { en: 'Sunset or sunrise on Mount Nemrut (UNESCO)', zh: '内姆鲁特山日落或日出（世界遗产）' },
      { en: 'Arsameia and the Roman Cendere Bridge', zh: '阿萨米亚与森德雷罗马古桥' },
      { en: 'Göbeklitepe and Karahantepe', zh: '哥贝克力与卡拉罕石阵' },
      { en: 'Şanlıurfa’s sacred fish pools and bazaar', zh: '尚勒乌尔法圣鱼池与老巴扎' },
    ],
    itinerary: [
      {
        title: { en: 'Cappadocia to Mount Nemrut', zh: '卡帕多奇亚至内姆鲁特山' },
        text: {
          en: 'Early start and a scenic drive south-east (about 7 hours with stops) to the Kahta area. Late afternoon up to the summit of Mount Nemrut for sunset among the statues. Night near the mountain.',
          zh: '清晨出发，沿风景路线向东南驾车（含停留约7小时）到卡赫塔地区。傍晚登上内姆鲁特山顶，在巨像间观赏日落。住山脚附近。',
        },
        meals: ['D'],
      },
      {
        title: { en: 'Arsameia to Şanlıurfa', zh: '阿萨米亚至尚勒乌尔法' },
        text: {
          en: 'Arsameia, the Cendere Bridge and the Karakuş tumulus, then drive to Şanlıurfa (about 3 hours). Evening at Balıklıgöl and the bazaar. Night in Şanlıurfa.',
          zh: '参观阿萨米亚、森德雷古桥和卡拉库什古冢，然后驾车约3小时到尚勒乌尔法。傍晚游览圣鱼池和老巴扎。住尚勒乌尔法。',
        },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Göbeklitepe & fly', zh: '哥贝克力与乘机' },
        text: {
          en: 'Göbeklitepe, Karahantepe and the Şanlıurfa Archaeology Museum, then transfer to Şanlıurfa airport (GNY) for your flight to Istanbul.',
          zh: '游览哥贝克力石阵、卡拉罕石阵和尚勒乌尔法考古博物馆，然后送往尚勒乌尔法机场（GNY）飞往伊斯坦布尔。',
        },
        meals: ['B', 'L'],
      },
    ],
    included: ['hotelBreakfast', 'capGuidePrivate', 'privateTransport', 'mealsAsListed', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Flight from Şanlıurfa (we can book it)', zh: '尚勒乌尔法出发的机票（可代订）' }],
    hotels: [{ city: 'cappadocia', hotel: { en: 'Hotel near Mount Nemrut and a boutique hotel in Şanlıurfa, or similar', zh: '内姆鲁特山附近酒店及尚勒乌尔法精品酒店或同级' } }],
    important: [{ en: 'The summit road is open from about mid-April to October; it is cold at the top even in summer — bring a jacket.', zh: '山顶道路约4月中旬至10月开放；即使夏季山顶也很冷——请带外套。' }, perPersonTwo, 'walking'],
  },
];
