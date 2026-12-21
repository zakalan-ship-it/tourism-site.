import type { L } from '../i18n/languages';
import type { Tour } from './types';

/**
 * D400 coastal road tours (Antalya – Kaş – Kalkan – Fethiye), very popular with Chinese travellers
 * as “土耳其最美海岸公路” and the “网红海滩” Kaputaş. Private car (包车) with a driver-guide.
 * PRICES ARE PLACEHOLDERS for the whole car (up to 6), unless the tour says per person.
 */
const year = { from: '2026-12-08', to: '2027-12-31' };
const ledBy: L = {
  en: 'Run with our trusted partner drivers and licensed guides on the Antalya coast, chosen and briefed by Mesut and Özlem. Chinese-speaking guides on request.',
  zh: '由我们在安塔利亚海岸信赖的合作司机与持证导游执行，由Mesut和Özlem亲自挑选并交代行程。可按需安排中文导游。',
};
const d400: L = {
  en: 'About the D400: the road between Antalya and Fethiye runs along cliffs above the sea for more than 200 km and is often called one of the most beautiful coastal drives in the world. We stop wherever you want a photo — that is the point of a private car.',
  zh: '关于D400：安塔利亚至费特希耶的公路沿海崖延伸200多公里，常被誉为世界上最美的海岸公路之一。想在哪里拍照就在哪里停车——这正是包车的意义。',
};
const swim: L = { en: 'Bring swimwear, a towel and sunscreen from May to October; the sea is warm enough to swim until early November.', zh: '5月至10月请携带泳衣、毛巾和防晒霜；海水温暖，直到11月初都可以游泳。' };
const steps: L = { en: 'Kaputaş Beach is reached by about 180 steps down from the road.', zh: '从公路下到卡普塔什海滩需走约180级台阶。' };
const resortPickup: L = { en: 'Pickup from hotels in Antalya, Lara, Konyaaltı, Kemer or Antalya Airport', zh: '安塔利亚、拉拉、科尼亚阿尔特、凯梅尔酒店或安塔利亚机场接送' };
const fethiyePickup: L = { en: 'Pickup from hotels in Fethiye, Ölüdeniz, Hisarönü, Kalkan or Kaş', zh: '费特希耶、厄吕代尼兹、希萨尔约尼、卡尔坎或卡什酒店接送' };
const fuel: L = { en: 'Fuel, tolls and parking', zh: '油费、过路费与停车费' };

type Day = { t: L; x: L; meals?: ('B' | 'L' | 'D')[] };
const it = (days: Day[]) => days.map((d) => ({ title: d.t, text: d.x, meals: d.meals }));

export const d400Tours: Tour[] = [
  {
    slug: 'd400-coastal-road-private-tour-antalya-kaputas-kas',
    featured: true,
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 380,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'd400-kaputas',
    gallery: ['kas-beach', 'd400-kaputas-bay', 'kekova'],
    ledBy,
    title: {
      en: 'D400 Coastal Road Private Day Tour: Antalya – Kaputaş Beach – Kaş',
      zh: '土耳其D400最美海岸公路包车一日游：安塔利亚—卡普塔什网红海滩—卡什',
    },
    summary: {
      en: 'Drive the famous D400 along the cliffs of the Lycian coast in a private car, swim at the turquoise Kaputaş Beach and spend the afternoon in the pretty harbour town of Kaş.',
      zh: '乘专车行驶在吕基亚海岸悬崖上的著名D400公路，在碧蓝的卡普塔什网红海滩游泳，下午漫步美丽的港口小镇卡什。',
    },
    overview: {
      en: 'This is the day everyone has seen on social media: the road hanging above an unreal blue sea, the little beach at the mouth of a gorge, and the white houses of Kaş. With a private car you leave early, beat the tour buses to Kaputaş, and stop at every viewpoint you like. Return the same way, or end the day in Kaş or Fethiye.',
      zh: '这就是大家在社交媒体上看到的那一天：悬在梦幻蓝色大海上方的公路、峡谷口的小海滩，以及卡什的白色房屋。包车可以早出发，赶在旅游大巴之前到达卡普塔什，每个观景点都可以随心停车。可原路返回，也可在卡什或费特希耶结束行程。',
    },
    highlights: [
      { en: 'The most photogenic stretch of the D400, with stops at every viewpoint', zh: 'D400最上镜的路段，每个观景点都可停车' },
      { en: 'Swim at Kaputaş, the “viral beach” in its canyon', zh: '在峡谷中的卡普塔什网红海滩游泳' },
      { en: 'Kaş: bougainvillea lanes, the harbour and the antique theatre', zh: '卡什：九重葛小巷、港口与古剧场' },
      { en: 'Lunch with a sea view in Kaş or Kalkan', zh: '在卡什或卡尔坎享用海景午餐' },
    ],
    itinerary: it([
      {
        t: { en: 'Antalya – D400 – Kaputaş – Kaş – Antalya (about 11–12 hours)', zh: '安塔利亚—D400—卡普塔什—卡什—安塔利亚（约11–12小时）' },
        x: {
          en: 'Pickup at 7 am and drive west past Kemer and the mountains to Finike and Demre, where the road reaches the sea. Photo stops along the cliffs, then on to Kaputaş Beach for a swim before the crowds. Continue to Kaş for lunch at the harbour, a walk through the old town to the Lycian sarcophagus and the Hellenistic theatre facing the Greek island of Meis, and coffee with a view. Drive back to Antalya at sunset.',
          zh: '早上7点接您，向西经过凯梅尔和群山到达菲尼凯和德姆雷，公路从这里开始贴着大海延伸。沿悬崖停车拍照，然后赶在人潮前到卡普塔什海滩游泳。继续前往卡什港口午餐，漫步老城到吕基亚石棺和面朝希腊梅伊斯岛的希腊化时期剧场，喝杯海景咖啡。日落时驱车返回安塔利亚。',
        },
      },
    ]),
    included: ['carDriver', resortPickup, fuel, 'water'],
    excluded: ['mealsExcluded', { en: 'Guide (a licensed English- or Chinese-speaking guide can be added)', zh: '导游（可加选英语或中文持证导游）' }, 'tips'],
    important: [d400, steps, swim],
  },
  {
    slug: 'd400-antalya-to-fethiye-one-way-private-tour',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 420,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'kas-beach',
    gallery: ['d400-kaputas', 'kekova'],
    ledBy,
    title: {
      en: 'D400 One-Way Private Tour from Antalya to Fethiye (or Fethiye to Antalya) via Kaş & Kaputaş',
      zh: 'D400单程包车观光：安塔利亚至费特希耶（或反向），途经卡什与卡普塔什',
    },
    summary: {
      en: 'Turn your transfer into the best day of your trip: drive the whole D400 from Antalya to Fethiye or Ölüdeniz with your luggage, stopping at Kaputaş, Kaş and Kalkan.',
      zh: '把接送变成旅途中最美的一天：带着行李走完整条D400，从安塔利亚到费特希耶或厄吕代尼兹，途经卡普塔什、卡什和卡尔坎。',
    },
    overview: {
      en: 'Most travellers on a Türkiye road trip fly into Antalya and out of Dalaman (or the other way round). Instead of taking the fast inland road, we drive you along the coast: Phaselis or Olympos on request, St Nicholas in Demre, Kaş, Kaputaş Beach and Kalkan, and drop you at your hotel in Fethiye, Ölüdeniz or at Dalaman Airport in the evening. Works in both directions.',
      zh: '大多数土耳其自驾或包车行程是飞抵安塔利亚、从达拉曼离开（或反之）。我们不走内陆快速路，而是沿海岸开：可按需加游法塞利斯或奥林波斯，参观德姆雷的圣尼古拉斯教堂，游览卡什、卡普塔什海滩和卡尔坎，傍晚送您到费特希耶、厄吕代尼兹的酒店或达拉曼机场。两个方向均可。',
    },
    highlights: [
      { en: 'The full D400 coastal road with your luggage on board', zh: '带着行李走完整条D400海岸公路' },
      { en: 'Kaputaş Beach, Kaş and Kalkan', zh: '卡普塔什海滩、卡什与卡尔坎' },
      { en: 'Optional St Nicholas Church in Demre', zh: '可选德姆雷圣尼古拉斯教堂' },
      { en: 'Drop-off in Fethiye, Ölüdeniz or Dalaman Airport', zh: '在费特希耶、厄吕代尼兹或达拉曼机场下车' },
    ],
    itinerary: it([
      {
        t: { en: 'Antalya – Demre – Kaş – Kaputaş – Kalkan – Fethiye (about 10–11 hours)', zh: '安塔利亚—德姆雷—卡什—卡普塔什—卡尔坎—费特希耶（约10–11小时）' },
        x: {
          en: 'Morning pickup with your luggage. Drive along the coast with photo stops; a short visit to St Nicholas Church in Demre on request. Lunch and a walk in Kaş, a swim at Kaputaş, a coffee stop in Kalkan above its bay, then on to Fethiye or Ölüdeniz for sunset.',
          zh: '早上带着行李接您。沿海岸行驶，沿途停车拍照；可按需短暂参观德姆雷圣尼古拉斯教堂。在卡什午餐并漫步，在卡普塔什游泳，在卡尔坎海湾上方喝杯咖啡，傍晚抵达费特希耶或厄吕代尼兹看日落。',
        },
      },
    ]),
    included: ['carDriver', { en: 'Pickup in Antalya and drop-off in Fethiye, Ölüdeniz or Dalaman Airport (or the reverse)', zh: '安塔利亚接、费特希耶/厄吕代尼兹/达拉曼机场送（或反向）' }, fuel, 'water'],
    excluded: ['mealsExcluded', 'entrancesExcluded', 'tips'],
    important: [d400, steps, { en: 'Room in the car for 6 travellers with normal luggage; for more, we send a minibus.', zh: '车内可容纳6位旅客及常规行李；人数更多时安排小巴。' }],
  },
  {
    slug: 'd400-day-tour-from-fethiye-kalkan-kaputas-kas-patara',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 290,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'd400-kaputas-bay',
    gallery: ['kas-beach', 'd400-kaputas'],
    ledBy,
    title: {
      en: 'D400 Private Day Tour from Fethiye: Kalkan, Kaputaş Beach, Kaş & Patara',
      zh: '从费特希耶出发D400包车一日游：卡尔坎、卡普塔什海滩、卡什与帕塔拉',
    },
    summary: {
      en: 'From Fethiye or Ölüdeniz along the most beautiful part of the D400: Kalkan, Kaputaş Beach, Kaş, and the 18 km sand beach and ruins of Patara on the way back.',
      zh: '从费特希耶或厄吕代尼兹出发，行驶D400最美的一段：卡尔坎、卡普塔什海滩、卡什，回程游览18公里的帕塔拉沙滩与古城遗址。',
    },
    overview: {
      en: 'Staying in Fethiye, Ölüdeniz or Hisarönü? The cliffs between Kalkan and Kaş are only about 1.5 hours away. We drive you there with stops above the bays, give you time to swim at Kaputaş and explore Kaş, and on the way back stop at Patara, birthplace of St Nicholas, with its Lycian parliament and one of the longest beaches in Türkiye.',
      zh: '住在费特希耶、厄吕代尼兹或希萨尔约尼？卡尔坎至卡什之间的悬崖公路仅约1.5小时车程。我们带您前往，在海湾上方停车拍照，在卡普塔什游泳并游览卡什，回程停留帕塔拉——圣尼古拉斯的出生地，有吕基亚议会厅和土耳其最长的海滩之一。',
    },
    highlights: [
      { en: 'Kalkan and the cliff road to Kaş', zh: '卡尔坎与通往卡什的悬崖公路' },
      { en: 'Kaputaş Beach', zh: '卡普塔什海滩' },
      { en: 'Kaş old town and harbour', zh: '卡什老城与港口' },
      { en: 'Patara beach and the Lycian parliament', zh: '帕塔拉海滩与吕基亚议会厅' },
    ],
    itinerary: it([
      {
        t: { en: 'Fethiye – Kalkan – Kaputaş – Kaş – Patara – Fethiye (about 9 hours)', zh: '费特希耶—卡尔坎—卡普塔什—卡什—帕塔拉—费特希耶（约9小时）' },
        x: {
          en: 'Pickup and drive to Kalkan for a coffee above the bay. Photo stops on the cliff road, a swim at Kaputaş, lunch and free time in Kaş. On the way back, the ruins and the dunes of Patara beach, then back to your hotel.',
          zh: '接您后前往卡尔坎，在海湾上方喝杯咖啡。在悬崖公路上停车拍照，在卡普塔什游泳，在卡什午餐和自由活动。回程游览帕塔拉古城遗址和沙丘海滩，然后送回酒店。',
        },
      },
    ]),
    included: ['carDriver', fethiyePickup, fuel, 'water'],
    excluded: ['mealsExcluded', { en: 'Patara entrance ticket, paid on site', zh: '帕塔拉门票，现场支付' }, 'tips'],
    important: [steps, swim],
  },
  {
    slug: 'd400-photo-tour-with-photographer-kaputas-kas',
    featured: true,
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 560,
    priceUnit: 'group',
    maxGroup: 4,
    destinations: ['antalya'],
    departures: year,
    image: 'd400-kaputas',
    gallery: ['d400-kaputas-bay', 'kas-beach'],
    ledBy,
    title: {
      en: 'D400 Photo Tour with a Professional Photographer: Kaputaş & Kaş',
      zh: 'D400旅拍包车：专业摄影师跟拍卡普塔什与卡什',
    },
    summary: {
      en: 'Private car and a professional photographer for the whole D400 day: the cliff-road viewpoints, Kaputaş Beach from above, the lanes of Kaş and sunset — with edited photos delivered in a few days.',
      zh: '整天的D400包车加专业摄影师跟拍：悬崖公路观景点、俯拍卡普塔什海滩、卡什小巷与日落——数天内交付精修照片。',
    },
    overview: {
      en: 'The D400 is made for photos, and our photographer knows where the light is best at each hour: the Kaputaş bridge and viewpoint in the morning, the bougainvillea lanes of Kaş at midday and the cliffs at golden hour. Bring a flowing dress or two outfits — we plan the stops around your shots. Drone shots where it is allowed.',
      zh: 'D400天生适合拍照，我们的摄影师清楚每个时段哪里光线最好：上午拍卡普塔什桥和观景点，中午拍卡什的九重葛小巷，黄金时刻拍悬崖。带上一条飘逸长裙或两套服装——我们围绕您的拍摄安排停车点。在允许的地方可航拍。',
    },
    highlights: [
      { en: 'Professional photographer for the whole day', zh: '专业摄影师全天跟拍' },
      { en: 'Kaputaş from the viewpoint and on the beach', zh: '卡普塔什观景点俯拍与海滩拍摄' },
      { en: 'Kaş lanes, harbour and sunset on the cliffs', zh: '卡什小巷、港口与悬崖日落' },
      { en: 'At least 60 edited photos', zh: '至少60张精修照片' },
    ],
    itinerary: it([
      {
        t: { en: 'A day of photos on the D400 (about 11 hours)', zh: 'D400拍摄一日（约11小时）' },
        x: {
          en: 'Early pickup in Antalya (or a shorter day from Kaş, Kalkan or Fethiye). Morning shoot at the Kaputaş viewpoint and beach, lunch and a midday shoot in Kaş, a swim, then golden-hour photos on the cliffs before the drive back.',
          zh: '清早从安塔利亚接您（也可从卡什、卡尔坎或费特希耶出发，时间更短）。上午在卡普塔什观景点和海滩拍摄，在卡什午餐并拍摄，游泳，黄金时刻在悬崖拍摄后驱车返回。',
        },
      },
    ]),
    included: ['carDriver', { en: 'Professional photographer for the day', zh: '专业摄影师全天跟拍' }, { en: 'At least 60 edited photos, delivered online within 5 days', zh: '至少60张精修照片，5天内在线交付' }, resortPickup, fuel],
    excluded: ['mealsExcluded', { en: 'Dress rental and make-up (can be arranged)', zh: '服装租赁与化妆（可代为安排）' }, 'tips'],
    important: [steps, { en: 'Drones are not allowed everywhere; the photographer flies only where it is permitted.', zh: '并非所有地方都允许无人机，摄影师仅在允许的地方航拍。' }],
  },
  {
    slug: 'd400-car-with-driver-full-day-charter',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 290,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'kas-beach',
    ledBy,
    title: {
      en: 'D400 Car with Driver: Full-Day Private Charter on the Turquoise Coast',
      zh: 'D400包车自由行：绿松石海岸全天司机包车',
    },
    summary: {
      en: 'A comfortable car or minivan and a local driver for up to 12 hours — you choose the stops on the D400: beaches, viewpoints, Kaş, Kalkan, Demre, Olympos or Kekova.',
      zh: '舒适轿车或商务车加本地司机，最长12小时——D400沿线停哪里由您决定：海滩、观景点、卡什、卡尔坎、德姆雷、奥林波斯或凯科瓦。',
    },
    overview: {
      en: 'Not everyone wants a guided tour. This is simply a private car and a driver who knows the coast, for travellers who prefer not to drive the mountain roads themselves. Tell us the places you want to see and we suggest a route and times; change it on the day as you like.',
      zh: '不是每个人都想跟团游览。这就是一辆专车和一位熟悉海岸的司机，适合不想自己开山路的旅客。告诉我们您想去的地方，我们建议路线和时间，当天也可随意调整。',
    },
    highlights: [
      { en: 'Up to 12 hours with car and driver', zh: '最长12小时专车与司机' },
      { en: 'Your own route on the D400', zh: 'D400路线由您自定' },
      { en: 'Pickup in Antalya, Kemer, Kaş, Kalkan or Fethiye', zh: '安塔利亚、凯梅尔、卡什、卡尔坎或费特希耶接送' },
    ],
    itinerary: it([
      {
        t: { en: 'Your D400 day (up to 12 hours)', zh: '您的D400一日（最长12小时）' },
        x: {
          en: 'We agree the route with you in advance, for example Antalya – Olympos – Demre – Kaş – Kaputaş and back, or Kaş – Kalkan – Patara – Saklıkent. The driver suggests viewpoints and restaurants on the way.',
          zh: '我们提前与您确定路线，例如安塔利亚—奥林波斯—德姆雷—卡什—卡普塔什往返，或卡什—卡尔坎—帕塔拉—萨克勒肯特。司机会沿途推荐观景点和餐厅。',
        },
      },
    ]),
    included: ['carDriver', fuel, 'water'],
    excluded: ['mealsExcluded', 'entrancesExcluded', { en: 'A guide (can be added)', zh: '导游（可加选）' }, 'tips'],
    important: [d400, { en: 'Drivers speak basic English; for Chinese, add a Chinese-speaking guide or use the translation app in the car.', zh: '司机会说基础英语；如需中文，可加选中文导游或使用车上的翻译软件。' }],
  },
  {
    slug: 'd400-2-day-road-trip-antalya-kekova-kas',
    category: 'combined',
    type: 'private',
    days: 2,
    nights: 1,
    priceFrom: 890,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'd400-kaputas',
    gallery: ['kekova', 'kas-beach', 'd400-kaputas-bay'],
    ledBy,
    title: {
      en: 'D400 2-Day Road Trip: Antalya, Demre, Kekova Sunken City, Kaş & Kaputaş',
      zh: 'D400两日包车之旅：安塔利亚、德姆雷、凯科瓦沉没之城、卡什与卡普塔什',
    },
    summary: {
      en: 'The D400 without the rush: St Nicholas Church and the sunken city of Kekova on day one, a night in Kaş, then Kaputaş, Kalkan and Patara on day two.',
      zh: '不赶时间的D400：第一天游览圣尼古拉斯教堂和凯科瓦沉没之城，夜宿卡什，第二天游览卡普塔什、卡尔坎和帕塔拉。',
    },
    overview: {
      en: 'Two days lets you see the coast properly and spend the evening in Kaş, one of the loveliest small towns in Türkiye. End back in Antalya or continue to Fethiye, Ölüdeniz or Dalaman Airport.',
      zh: '两天时间可以好好游览海岸，并在土耳其最可爱的小镇之一卡什度过一个夜晚。可返回安塔利亚，也可继续前往费特希耶、厄吕代尼兹或达拉曼机场。',
    },
    highlights: [
      { en: 'St Nicholas Church and the rock tombs of Myra', zh: '圣尼古拉斯教堂与米拉岩墓' },
      { en: 'Boat over the sunken city of Kekova', zh: '乘船游览凯科瓦沉没之城' },
      { en: 'An evening and night in Kaş', zh: '在卡什过夜' },
      { en: 'Kaputaş Beach, Kalkan and Patara', zh: '卡普塔什海滩、卡尔坎与帕塔拉' },
    ],
    itinerary: it([
      {
        t: { en: 'Day 1 — Antalya to Kaş via Demre and Kekova', zh: '第1天 — 安塔利亚经德姆雷、凯科瓦至卡什' },
        x: {
          en: 'Morning pickup and the coast road to Demre for St Nicholas Church and the rock tombs of Myra. Boat from Üçağız over the sunken city to the castle of Simena, with lunch on board. Evening drive into Kaş; dinner by the harbour.',
          zh: '早上接您，沿海岸公路前往德姆雷参观圣尼古拉斯教堂和米拉岩墓。从于恰厄兹乘船驶过沉没之城到西美纳城堡，船上午餐。傍晚抵达卡什，在港口边晚餐。',
        },
        meals: ['L'],
      },
      {
        t: { en: 'Day 2 — Kaputaş, Kalkan and Patara', zh: '第2天 — 卡普塔什、卡尔坎与帕塔拉' },
        x: {
          en: 'Morning swim at Kaputaş before the crowds, the cliff road to Kalkan, and Patara’s ruins and beach. Drive back to Antalya along the D400, or on to Fethiye, Ölüdeniz or Dalaman Airport.',
          zh: '上午赶在人潮前到卡普塔什游泳，沿悬崖公路到卡尔坎，游览帕塔拉古城和海滩。沿D400返回安塔利亚，或继续前往费特希耶、厄吕代尼兹或达拉曼机场。',
        },
        meals: ['B'],
      },
    ]),
    included: ['carDriver', 'privateGuide', resortPickup, 'hotelBreakfast', { en: 'Kekova boat trip with lunch', zh: '凯科瓦游船（含午餐）' }, fuel],
    excluded: ['entrancesExcluded', 'dinner', 'tips'],
    hotels: [{ city: 'antalya', hotel: { en: 'Boutique hotel in Kaş with sea view (4★)', zh: '卡什海景精品酒店（4星）' } }],
    important: [d400, steps, swim],
  },
  {
    slug: 'd400-3-day-turquoise-coast-road-trip-antalya-to-fethiye',
    featured: true,
    category: 'combined',
    type: 'private',
    days: 3,
    nights: 2,
    priceFrom: 1390,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['antalya'],
    departures: year,
    image: 'd400-kaputas-bay',
    gallery: ['d400-kaputas', 'kekova', 'kas-beach'],
    ledBy,
    title: {
      en: 'D400 3-Day Turquoise Coast Road Trip: Antalya to Fethiye & Ölüdeniz',
      zh: 'D400三日绿松石海岸包车之旅：安塔利亚至费特希耶与厄吕代尼兹',
    },
    summary: {
      en: 'The whole D400 from Antalya to Fethiye in three days: Olympos, Demre and Kekova, Kaş and Kaputaş, Patara and Saklıkent Gorge, and the Blue Lagoon of Ölüdeniz.',
      zh: '三天走完从安塔利亚到费特希耶的整条D400：奥林波斯、德姆雷与凯科瓦、卡什与卡普塔什、帕塔拉与萨克勒肯特峡谷，以及厄吕代尼兹蓝色泻湖。',
    },
    overview: {
      en: 'Our favourite road trip in Türkiye, with a private car and guide the whole way. Ancient Lycian cities, a boat over sunken ruins, the most famous beach on the coast, a canyon walk, and the Blue Lagoon where paragliders land from Babadağ. Starts at Antalya Airport or hotel; ends at Dalaman Airport or your hotel in Fethiye.',
      zh: '我们最爱的土耳其公路之旅，全程专车和导游陪同。吕基亚古城、乘船游览水下遗迹、海岸最著名的海滩、峡谷徒步，以及滑翔伞从巴巴山飞落的蓝色泻湖。从安塔利亚机场或酒店出发，在达拉曼机场或费特希耶酒店结束。',
    },
    highlights: [
      { en: 'Olympos and the Chimaera flames (on request)', zh: '奥林波斯与喀迈拉火焰（可选）' },
      { en: 'St Nicholas Church and the Kekova boat trip', zh: '圣尼古拉斯教堂与凯科瓦游船' },
      { en: 'Kaş, Kaputaş Beach and Kalkan', zh: '卡什、卡普塔什海滩与卡尔坎' },
      { en: 'Saklıkent Gorge and the Blue Lagoon of Ölüdeniz', zh: '萨克勒肯特峡谷与厄吕代尼兹蓝色泻湖' },
    ],
    itinerary: it([
      {
        t: { en: 'Day 1 — Antalya, Demre and Kekova to Kaş', zh: '第1天 — 安塔利亚、德姆雷、凯科瓦至卡什' },
        x: {
          en: 'Pickup and the coast road past Kemer to Demre for St Nicholas Church and Myra. Boat trip over the Kekova sunken city with lunch. Evening in Kaş.',
          zh: '接您后沿海岸公路经凯梅尔前往德姆雷，参观圣尼古拉斯教堂和米拉。乘船游览凯科瓦沉没之城，船上午餐。晚上在卡什。',
        },
        meals: ['L'],
      },
      {
        t: { en: 'Day 2 — Kaputaş, Patara and Saklıkent to Fethiye', zh: '第2天 — 卡普塔什、帕塔拉、萨克勒肯特至费特希耶' },
        x: {
          en: 'Swim at Kaputaş, then Kalkan, Patara and a trout lunch at Saklıkent Gorge with a walk into the canyon. Evening arrival in Fethiye or Ölüdeniz.',
          zh: '在卡普塔什游泳，随后游览卡尔坎、帕塔拉，在萨克勒肯特峡谷享用鳟鱼午餐并徒步进入峡谷。傍晚抵达费特希耶或厄吕代尼兹。',
        },
        meals: ['B', 'L'],
      },
      {
        t: { en: 'Day 3 — Ölüdeniz and departure', zh: '第3天 — 厄吕代尼兹，离开' },
        x: {
          en: 'Morning at the Blue Lagoon of Ölüdeniz, with optional tandem paragliding from Babadağ (1,960 m). Drop-off at Dalaman Airport or your hotel in the afternoon.',
          zh: '上午游览厄吕代尼兹蓝色泻湖，可选从巴巴山（1960米）乘双人滑翔伞。下午送往达拉曼机场或酒店。',
        },
        meals: ['B'],
      },
    ]),
    included: ['carDriver', 'privateGuide', 'hotelBreakfast', 'mealsAsListed', { en: 'Kekova boat trip', zh: '凯科瓦游船' }, fuel],
    excluded: ['entrancesExcluded', { en: 'Paragliding at Ölüdeniz (optional, about €100–150)', zh: '厄吕代尼兹滑翔伞（自选，约100–150欧元）' }, 'dinner', 'tips'],
    hotels: [
      { city: 'antalya', hotel: { en: 'Boutique hotel in Kaş with sea view (4★)', zh: '卡什海景精品酒店（4星）' } },
      { city: 'antalya', hotel: { en: 'Hotel in Fethiye or Ölüdeniz (4★)', zh: '费特希耶或厄吕代尼兹酒店（4星）' } },
    ],
    important: [d400, steps, swim],
  },
];

/** Multi-destination Türkiye tours that include the D400 coastal road. */
export const turkeyD400Tours: Tour[] = [
  {
    slug: 'turkey-8-day-istanbul-cappadocia-pamukkale-d400',
    featured: true,
    category: 'combined',
    type: 'private',
    days: 8,
    nights: 7,
    priceFrom: 1690,
    priceUnit: 'person',
    minTravellers: 2,
    destinations: ['istanbul', 'cappadocia', 'pamukkale', 'antalya'],
    departures: year,
    image: 'd400-kaputas',
    gallery: ['istanbul-skyline', 'cappadocia-balloons', 'pamukkale', 'kas-beach'],
    ledBy: {
      en: 'Istanbul: Mesut or Özlem depending on their availability, otherwise a licensed WellXplore guide; Cappadocia, Pamukkale and the D400 with our licensed partner guides.',
      zh: '伊斯坦布尔视档期由 Mesut 或 Özlem 亲自带领，否则由 WellXplore 持证导游带领；卡帕多奇亚、棉花堡和D400由我们的持证合作导游带领。',
    },
    title: {
      en: 'Türkiye in 8 Days: Istanbul, Cappadocia, Pamukkale & the D400 Coastal Road',
      zh: '土耳其8天私人游：伊斯坦布尔、卡帕多奇亚、棉花堡与D400最美海岸公路',
    },
    summary: {
      en: 'The four places everyone wants to see in Türkiye: Istanbul, the balloons of Cappadocia, the white terraces of Pamukkale and the D400 to Kaputaş Beach and Kaş.',
      zh: '土耳其四大必去：伊斯坦布尔、卡帕多奇亚热气球、棉花堡白色梯田，以及D400公路到卡普塔什网红海滩和卡什。',
    },
    overview: {
      en: 'A private tour built around the most photographed places in Türkiye, with domestic flights to save time. Two days in Istanbul, two in Cappadocia with an optional balloon flight, Pamukkale, then over the mountains to the Mediterranean for the D400 coastal road and a night in Kaş. Fly home from Antalya.',
      zh: '围绕土耳其最上镜的地方设计的私人行程，乘国内航班节省时间。伊斯坦布尔两天，卡帕多奇亚两天（可选热气球），棉花堡，然后翻山到地中海行驶D400海岸公路，夜宿卡什。从安塔利亚飞离。',
    },
    highlights: [
      { en: 'Hagia Sophia, the Blue Mosque and a Bosphorus cruise', zh: '圣索菲亚、蓝色清真寺与博斯普鲁斯游船' },
      { en: 'Cappadocia cave hotel and optional balloon flight', zh: '卡帕多奇亚洞穴酒店与可选热气球' },
      { en: 'Pamukkale and Hierapolis', zh: '棉花堡与希拉波利斯' },
      { en: 'The D400, Kaputaş Beach and a night in Kaş', zh: 'D400、卡普塔什海滩与夜宿卡什' },
    ],
    itinerary: it([
      { t: { en: 'Day 1 — Arrival in Istanbul', zh: '第1天 — 抵达伊斯坦布尔' }, x: { en: 'Private airport transfer to your hotel in the old city. Evening walk to Sultanahmet Square.', zh: '专车接机送往老城酒店。傍晚漫步苏丹艾哈迈德广场。' } },
      { t: { en: 'Day 2 — Istanbul old city and the Bosphorus', zh: '第2天 — 伊斯坦布尔老城与博斯普鲁斯' }, x: { en: 'Hagia Sophia, the Blue Mosque, the Basilica Cistern and the Grand Bazaar with your guide; Bosphorus cruise in the late afternoon.', zh: '由导游带领参观圣索菲亚、蓝色清真寺、地下水宫和大巴扎；傍晚乘博斯普鲁斯游船。' }, meals: ['B'] },
      { t: { en: 'Day 3 — Fly to Cappadocia', zh: '第3天 — 飞往卡帕多奇亚' }, x: { en: 'Morning flight to Kayseri or Nevşehir. Afternoon in Göreme and Uçhisar, sunset over the valleys. Night in a cave hotel.', zh: '早班机飞往开塞利或内夫谢希尔。下午游览格雷梅和乌奇希萨，在山谷看日落。入住洞穴酒店。' }, meals: ['B'] },
      { t: { en: 'Day 4 — Cappadocia', zh: '第4天 — 卡帕多奇亚' }, x: { en: 'Optional sunrise balloon flight. Göreme Open-Air Museum, an underground city and the fairy chimneys of Paşabağ.', zh: '可选日出热气球。参观格雷梅露天博物馆、地下城和帕夏巴格仙女烟囱。' }, meals: ['B', 'L'] },
      { t: { en: 'Day 5 — Fly to Pamukkale', zh: '第5天 — 飞往棉花堡' }, x: { en: 'Flight to Denizli via Istanbul, or a full-day drive through Konya. Sunset on the travertines. Night in a thermal hotel.', zh: '经伊斯坦布尔飞往代尼兹利，或经科尼亚全天驱车前往。在钙华梯田看日落。入住温泉酒店。' }, meals: ['B', 'D'] },
      { t: { en: 'Day 6 — Pamukkale to the coast', zh: '第6天 — 棉花堡至海岸' }, x: { en: 'Morning in Hierapolis and on the terraces, then over the Taurus Mountains to Kaş. Evening by the harbour.', zh: '上午游览希拉波利斯和梯田，随后翻越托罗斯山脉前往卡什。傍晚在港口边。' }, meals: ['B'] },
      { t: { en: 'Day 7 — The D400 to Antalya', zh: '第7天 — 沿D400前往安塔利亚' }, x: { en: 'Swim at Kaputaş, then the D400 east with photo stops, St Nicholas Church in Demre and the coast past Kemer to Antalya. Night in Kaleiçi.', zh: '在卡普塔什游泳，随后沿D400向东行驶，沿途拍照，参观德姆雷圣尼古拉斯教堂，经凯梅尔海岸抵达安塔利亚。入住卡莱伊奇。' }, meals: ['B'] },
      { t: { en: 'Day 8 — Departure from Antalya', zh: '第8天 — 从安塔利亚离开' }, x: { en: 'Free morning in the old town and transfer to Antalya Airport.', zh: '上午在老城自由活动，送往安塔利亚机场。' }, meals: ['B'] },
    ]),
    included: ['airportTransfers', 'domesticFlights', 'privateGuide', 'privateTransport', 'hotelBreakfast', 'mealsAsListed'],
    excluded: ['intlFlights', 'entrancesExcluded', 'balloon', 'drinks', 'tips'],
    hotels: [
      { city: 'istanbul', hotel: { en: 'Boutique 4★ hotel in Sultanahmet, or similar', zh: '苏丹艾哈迈德区四星精品酒店或同级' } },
      { city: 'cappadocia', hotel: { en: 'Cave hotel in Göreme or Uçhisar', zh: '格雷梅或乌奇希萨洞穴酒店' } },
      { city: 'pamukkale', hotel: { en: 'Thermal spa hotel in Karahayıt (4★)', zh: '卡拉哈耶特温泉酒店（4星）' } },
      { city: 'antalya', hotel: { en: 'Boutique hotels in Kaş and Kaleiçi (4★)', zh: '卡什与卡莱伊奇精品酒店（4星）' } },
    ],
    important: [d400, 'balloonWeather', 'orderMayChange'],
  },
  {
    slug: 'turkey-12-day-grand-tour-with-d400-coastal-road',
    category: 'combined',
    type: 'private',
    days: 12,
    nights: 11,
    priceFrom: 2590,
    priceUnit: 'person',
    minTravellers: 2,
    destinations: ['istanbul', 'cappadocia', 'ephesus', 'pamukkale', 'antalya'],
    departures: year,
    image: 'd400-kaputas-bay',
    gallery: ['istanbul-skyline', 'cappadocia-balloons', 'ephesus', 'pamukkale', 'kekova'],
    ledBy: {
      en: 'Istanbul: Mesut or Özlem depending on their availability, otherwise a licensed WellXplore guide; the rest of the country with our licensed partner guides.',
      zh: '伊斯坦布尔视档期由 Mesut 或 Özlem 亲自带领，否则由 WellXplore 持证导游带领；其他地区由我们的持证合作导游带领。',
    },
    title: {
      en: 'Grand Türkiye 12 Days with the D400: Istanbul, Cappadocia, Ephesus, Pamukkale, Kaş & Antalya',
      zh: '土耳其12天全景私人游（含D400）：伊斯坦布尔、卡帕多奇亚、以弗所、棉花堡、卡什与安塔利亚',
    },
    summary: {
      en: 'The complete Türkiye: Istanbul, Cappadocia, Ephesus, Pamukkale, then the whole D400 coastal road from Fethiye to Antalya with Kaputaş, Kaş and Kekova.',
      zh: '完整的土耳其：伊斯坦布尔、卡帕多奇亚、以弗所、棉花堡，再从费特希耶到安塔利亚走完整条D400，途经卡普塔什、卡什和凯科瓦。',
    },
    overview: {
      en: 'Twelve days, private all the way. After Istanbul and Cappadocia you fly to the Aegean for Ephesus and the House of the Virgin Mary, continue to Pamukkale, and then drive down to Fethiye and along the full length of the D400, with nights in Ölüdeniz, Kaş and Antalya.',
      zh: '12天全程私人定制。游览伊斯坦布尔和卡帕多奇亚后飞往爱琴海，参观以弗所和圣母玛利亚故居，继续前往棉花堡，然后南下费特希耶，走完整条D400，分别在厄吕代尼兹、卡什和安塔利亚过夜。',
    },
    highlights: [
      { en: 'Istanbul and a Bosphorus cruise', zh: '伊斯坦布尔与博斯普鲁斯游船' },
      { en: 'Cappadocia, with an optional balloon flight', zh: '卡帕多奇亚（可选热气球）' },
      { en: 'Ephesus and Pamukkale', zh: '以弗所与棉花堡' },
      { en: 'Ölüdeniz, Kaputaş, Kaş, Kekova and Antalya on the D400', zh: 'D400沿线的厄吕代尼兹、卡普塔什、卡什、凯科瓦与安塔利亚' },
    ],
    itinerary: it([
      { t: { en: 'Days 1–3 — Istanbul', zh: '第1–3天 — 伊斯坦布尔' }, x: { en: 'Arrival, the old city with your guide, the Bosphorus and Galata.', zh: '抵达，由导游带领游览老城、博斯普鲁斯海峡和加拉塔。' }, meals: ['B'] },
      { t: { en: 'Days 4–5 — Cappadocia', zh: '第4–5天 — 卡帕多奇亚' }, x: { en: 'Fly to Cappadocia: valleys, the Göreme Open-Air Museum, an underground city, an optional balloon flight and a cave hotel.', zh: '飞往卡帕多奇亚：山谷、格雷梅露天博物馆、地下城、可选热气球与洞穴酒店。' }, meals: ['B', 'L'] },
      { t: { en: 'Day 6 — Ephesus', zh: '第6天 — 以弗所' }, x: { en: 'Fly to İzmir. The House of the Virgin Mary, ancient Ephesus and the Basilica of St John. Night in Şirince or Selçuk.', zh: '飞往伊兹密尔。参观圣母玛利亚故居、以弗所古城和圣约翰大教堂。入住希林杰或塞尔丘克。' }, meals: ['B', 'L'] },
      { t: { en: 'Day 7 — Pamukkale', zh: '第7天 — 棉花堡' }, x: { en: 'Drive to Pamukkale for Hierapolis and the travertines at sunset. Night in a thermal hotel.', zh: '驱车前往棉花堡，傍晚游览希拉波利斯和钙华梯田。入住温泉酒店。' }, meals: ['B', 'D'] },
      { t: { en: 'Day 8 — Saklıkent to Ölüdeniz', zh: '第8天 — 萨克勒肯特至厄吕代尼兹' }, x: { en: 'South to the coast, Saklıkent Gorge and lunch by the river, and the Blue Lagoon of Ölüdeniz.', zh: '南下海岸，游览萨克勒肯特峡谷并在河边午餐，前往厄吕代尼兹蓝色泻湖。' }, meals: ['B', 'L'] },
      { t: { en: 'Day 9 — The D400 to Kaş', zh: '第9天 — 沿D400到卡什' }, x: { en: 'Optional paragliding, then Patara, Kalkan and Kaputaş Beach on the D400. Evening in Kaş.', zh: '可选滑翔伞，随后沿D400游览帕塔拉、卡尔坎和卡普塔什海滩。晚上在卡什。' }, meals: ['B'] },
      { t: { en: 'Day 10 — Kekova and Demre to Antalya', zh: '第10天 — 凯科瓦、德姆雷至安塔利亚' }, x: { en: 'Boat over the Kekova sunken city, St Nicholas Church in Demre, and the coast road to Antalya.', zh: '乘船游览凯科瓦沉没之城，参观德姆雷圣尼古拉斯教堂，沿海岸公路前往安塔利亚。' }, meals: ['B', 'L'] },
      { t: { en: 'Day 11 — Antalya', zh: '第11天 — 安塔利亚' }, x: { en: 'Kaleiçi, Aspendos and Perge, or a free beach day.', zh: '游览卡莱伊奇、阿斯潘多斯和佩尔格，或海滩自由日。' }, meals: ['B'] },
      { t: { en: 'Day 12 — Departure', zh: '第12天 — 离开' }, x: { en: 'Transfer to Antalya Airport.', zh: '送往安塔利亚机场。' }, meals: ['B'] },
    ]),
    included: ['airportTransfers', 'domesticFlights', 'privateGuide', 'privateTransport', 'hotelBreakfast', 'mealsAsListed', { en: 'Kekova boat trip', zh: '凯科瓦游船' }],
    excluded: ['intlFlights', 'entrancesExcluded', 'balloon', 'drinks', 'tips'],
    hotels: [
      { city: 'istanbul', hotel: { en: 'Boutique 4★ hotel in Sultanahmet, or similar', zh: '苏丹艾哈迈德区四星精品酒店或同级' } },
      { city: 'cappadocia', hotel: { en: 'Cave hotel in Göreme or Uçhisar', zh: '格雷梅或乌奇希萨洞穴酒店' } },
      { city: 'ephesus', hotel: { en: 'Boutique hotel in Şirince or Selçuk', zh: '希林杰或塞尔丘克精品酒店' } },
      { city: 'pamukkale', hotel: { en: 'Thermal spa hotel in Karahayıt (4★)', zh: '卡拉哈耶特温泉酒店（4星）' } },
      { city: 'antalya', hotel: { en: 'Boutique hotels in Ölüdeniz, Kaş and Kaleiçi (4★)', zh: '厄吕代尼兹、卡什与卡莱伊奇精品酒店（4星）' } },
    ],
    important: [d400, 'balloonWeather', 'orderMayChange'],
  },
];
