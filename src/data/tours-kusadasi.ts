import type { L } from '../i18n/languages';
import type { Tour } from './types';

/**
 * Shore excursions for cruise passengers at Kuşadası port (and İzmir port), run with licensed
 * partner guides in Ephesus. PRICES ARE PLACEHOLDERS for the whole private party (up to 6),
 * based on 2026 market rates — entrance tickets are paid on site unless stated.
 */
const year = { from: '2026-12-08', to: '2027-12-31' };
const ledBy: L = {
  en: 'Guided by our licensed partner guides in Ephesus, who meet every ship at Kuşadası port.',
  zh: '由我们在以弗所的持证合作导游带领，在库沙达斯港迎接每一艘邮轮。',
};
const portPickup: L = { en: 'Pickup and drop-off at the Kuşadası cruise terminal gate', zh: '库沙达斯邮轮码头出口接送' };
const onTime: L = {
  en: 'On-time return guaranteed: we follow your ship’s schedule and have you back at the port at least 45 minutes before all-aboard.',
  zh: '保证准时返船：我们按您邮轮的时间表安排，至少在登船时间前45分钟送您回港。',
};
const tickets: L = {
  en: 'Entrance tickets, paid on site (Ephesus about €40, House of the Virgin Mary about €13, Terrace Houses about €15)',
  zh: '景点门票，现场支付（以弗所约40欧元，圣母玛利亚故居约13欧元，山坡住宅约15欧元）',
};
const shipTimes: L = {
  en: 'Tell us your ship’s name and arrival and all-aboard times when you inquire — we plan the route around them.',
  zh: '咨询时请告知邮轮名称及抵港和登船时间——我们会据此安排路线。',
};
const topDown: L = {
  en: 'We walk Ephesus top-down, from the upper gate to the lower gate, so the route is all downhill on marble streets.',
  zh: '以弗所从上门走到下门，全程大理石路面下坡，轻松省力。',
};

export const kusadasiTours: Tour[] = [
  {
    slug: 'kusadasi-shore-excursion-ephesus-virgin-mary-st-john',
    featured: true,
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 280,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'selcuk-st-john-basilica-castle',
    gallery: ['ephesus-virgin-mary-house', 'selcuk-st-john-basilica'],
    ledBy,
    title: {
      en: 'Kuşadası Shore Excursion: Private Ephesus, House of the Virgin Mary & Basilica of St John',
      zh: '库沙达斯邮轮岸上游：以弗所、圣母玛利亚故居与圣约翰大教堂私人游',
    },
    summary: {
      en: 'The classic cruise day from Kuşadası port: ancient Ephesus, the House of the Virgin Mary, the Basilica of St John and the Temple of Artemis — private guide and car, on-time return guaranteed.',
      zh: '库沙达斯港最经典的邮轮岸上游：以弗所古城、圣母玛利亚故居、圣约翰大教堂和阿耳忒弥斯神庙——专属导游+专车，保证准时返船。',
    },
    overview: {
      en: 'Ephesus is just 20 minutes from the cruise terminal. Your guide meets you at the port gate with a sign, drives you first to the House of the Virgin Mary on the hill, then walks you down through Ephesus to the Library of Celsus and the Great Theatre, before the Basilica of St John and the Temple of Artemis in Selçuk. Smaller and more flexible than the ship’s coach tours, and usually cheaper for two or more people.',
      zh: '以弗所距邮轮码头仅20分钟车程。导游举牌在港口出口迎接，先驱车到山上的圣母玛利亚故居，再带您步行穿越以弗所到塞尔苏斯图书馆和大剧场，然后参观塞尔丘克的圣约翰大教堂和阿耳忒弥斯神庙。比邮轮的大巴团更小更灵活，两人以上通常也更便宜。',
    },
    highlights: [
      { en: 'Ancient Ephesus: the Library of Celsus, the Great Theatre and Curetes Street', zh: '以弗所古城：塞尔苏斯图书馆、大剧场与库雷特斯大道' },
      { en: 'The House of the Virgin Mary, a place of pilgrimage for Christians and Muslims', zh: '圣母玛利亚故居——基督徒与穆斯林共同的朝圣地' },
      { en: 'The Basilica of St John, built over the tomb of the Apostle', zh: '建于使徒约翰墓上的圣约翰大教堂' },
      { en: 'The Temple of Artemis, one of the Seven Wonders', zh: '古代世界七大奇迹之一的阿耳忒弥斯神庙' },
    ],
    itinerary: [
      {
        title: { en: 'Port – Ephesus – port (about 6 hours)', zh: '港口—以弗所—港口（约6小时）' },
        text: {
          en: 'Meet your guide at the Kuşadası cruise terminal gate. Drive up Mount Koressos to the House of the Virgin Mary, then enter Ephesus at the upper gate and walk down past the Odeon, Curetes Street and the Temple of Hadrian to the Library of Celsus and the Great Theatre. Short drive to Selçuk for the Basilica of St John and the site of the Temple of Artemis. Lunch is optional, and you are back at the ship in good time.',
          zh: '在库沙达斯邮轮码头出口与导游会合。驱车上科雷索斯山参观圣母玛利亚故居，随后从以弗所上门进入，沿途经过音乐厅、库雷特斯大道和哈德良神庙，步行下山到塞尔苏斯图书馆和大剧场。短途驱车到塞尔丘克参观圣约翰大教堂和阿耳忒弥斯神庙遗址。午餐自选，按时送您返回邮轮。',
        },
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'water'],
    excluded: [tickets, 'mealsExcluded', 'tips'],
    important: [onTime, shipTimes, topDown, 'walking'],
  },
  {
    slug: 'kusadasi-shore-excursion-ephesus-terrace-houses',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 240,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'ephesus-curetes-street',
    gallery: ['selcuk-st-john-basilica', 'izmir'],
    ledBy,
    title: {
      en: 'Ephesus & Terrace Houses Private Shore Excursion from Kuşadası Port — Half Day',
      zh: '库沙达斯港出发 · 以弗所与山坡住宅半日私人岸上游',
    },
    summary: {
      en: 'Short time in port? Four hours for Ephesus at its best, including the Terrace Houses — the mosaics and frescoes of the city’s richest Roman families.',
      zh: '停港时间短？四小时深度游览以弗所精华，包括山坡住宅——城中最富有罗马家族的马赛克与壁画。',
    },
    overview: {
      en: 'Perfect for half-day port calls or anyone who wants Ephesus without the rush. Most visitors skip the Terrace Houses; your guide takes you inside to see the best-preserved Roman homes in the world, then back to the ship with time to spare.',
      zh: '非常适合半天停港或想从容游览以弗所的旅客。大多数游客错过了山坡住宅；导游会带您进去参观世界上保存最完好的罗马住宅，然后从容返回邮轮。',
    },
    highlights: [
      { en: 'The Terrace Houses and their mosaics', zh: '山坡住宅及其马赛克' },
      { en: 'The Library of Celsus and the Great Theatre', zh: '塞尔苏斯图书馆与大剧场' },
      { en: 'Back at the ship in about 4 hours', zh: '约4小时返回邮轮' },
    ],
    itinerary: [
      {
        title: { en: 'Ephesus in depth (about 4 hours)', zh: '深度游以弗所（约4小时）' },
        text: {
          en: 'Pickup at the cruise terminal and a 20-minute drive to Ephesus. Walk down from the upper gate, with time inside the Terrace Houses, then the Library of Celsus, the Marble Street and the Great Theatre. Drive back to the port.',
          zh: '邮轮码头接您，驱车20分钟到以弗所。从上门步行下山，进入山坡住宅参观，再到塞尔苏斯图书馆、大理石街和大剧场。然后驱车返回港口。',
        },
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'water'],
    excluded: [tickets, 'mealsExcluded', 'tips'],
    important: [onTime, shipTimes, topDown],
  },
  {
    slug: 'biblical-ephesus-shore-excursion-kusadasi',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 320,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'house-of-virgin-mary',
    gallery: ['ephesus-virgin-mary-house', 'ephesus'],
    ledBy,
    title: {
      en: 'Biblical Ephesus Shore Excursion from Kuşadası — St Paul, St John & the Virgin Mary',
      zh: '库沙达斯港出发 · 圣经以弗所岸上游 · 圣保罗、圣约翰与圣母玛利亚',
    },
    summary: {
      en: 'Ephesus through the New Testament: the theatre where St Paul was challenged, the Church of Mary of the Council of 431, the House of the Virgin Mary and the tomb of St John.',
      zh: '从新约视角游以弗所：圣保罗曾遭遇骚乱的大剧场、公元431年大公会议所在的圣母玛利亚教堂、圣母玛利亚故居和圣约翰之墓。',
    },
    overview: {
      en: 'For church groups, pilgrims and Bible readers. Your guide connects each site with the Acts of the Apostles, the Letter to the Ephesians and the Book of Revelation, and there is time for prayer or a reading at the House of the Virgin Mary. Mass at the House can be arranged on request.',
      zh: '适合教会团体、朝圣者和读经者。导游将每个景点与《使徒行传》、《以弗所书》和《启示录》联系起来，并在圣母玛利亚故居留出祷告或读经时间。可应要求安排在故居参加弥撒。',
    },
    highlights: [
      { en: 'The Great Theatre of Acts 19', zh: '《使徒行传》第19章中的大剧场' },
      { en: 'The Church of Mary, seat of the Council of Ephesus (431)', zh: '圣母玛利亚教堂——以弗所大公会议（431年）所在地' },
      { en: 'The House of the Virgin Mary', zh: '圣母玛利亚故居' },
      { en: 'The Basilica and tomb of St John', zh: '圣约翰大教堂及其墓' },
    ],
    itinerary: [
      {
        title: { en: 'In the footsteps of the apostles (about 7 hours)', zh: '追随使徒的足迹（约7小时）' },
        text: {
          en: 'Pickup at the port and the House of the Virgin Mary first, before the crowds. Ephesus from the upper gate down to the Great Theatre and the Harbour Street, with a stop at the Church of Mary. Lunch in Selçuk, then the Basilica of St John and the Ephesus Museum if time allows. Back to the ship.',
          zh: '港口接您，先在人潮到来前参观圣母玛利亚故居。随后从上门游览以弗所至大剧场和港口大道，并参观圣母玛利亚教堂。在塞尔丘克午餐，然后参观圣约翰大教堂，时间允许可参观以弗所博物馆。返回邮轮。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'lunch'],
    excluded: [tickets, 'drinks', 'tips'],
    important: [onTime, shipTimes, 'walking'],
  },
  {
    slug: 'ephesus-sirince-shore-excursion-kusadasi',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 320,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'sirince-wine-tasting',
    gallery: ['ephesus', 'ephesus-virgin-mary-house'],
    ledBy,
    title: {
      en: 'Ephesus & Şirince Village Shore Excursion from Kuşadası — with Wine Tasting',
      zh: '库沙达斯港出发 · 以弗所与希林杰村岸上游（含品酒）',
    },
    summary: {
      en: 'Ancient Ephesus in the morning, then the hillside village of Şirince for lunch, a wander through its stone houses and a tasting of its famous fruit wines.',
      zh: '上午游览以弗所古城，然后前往山坡小村希林杰午餐，漫步石头老屋，品尝著名的果酒。',
    },
    overview: {
      en: 'The most relaxed way to spend a port day. After Ephesus, drive 15 minutes into the hills to Şirince, an old Greek village of white houses, olive oil shops and wine cellars, with lunch on a terrace overlooking the valley.',
      zh: '度过停港日最悠闲的方式。游览以弗所后，驱车15分钟上山到希林杰——一座白色房屋、橄榄油店和酒窖林立的古希腊村落，在俯瞰山谷的露台上享用午餐。',
    },
    highlights: [
      { en: 'Ephesus and the Library of Celsus', zh: '以弗所与塞尔苏斯图书馆' },
      { en: 'Şirince village and its old church', zh: '希林杰村及其老教堂' },
      { en: 'Tasting of local fruit wines', zh: '品尝当地果酒' },
      { en: 'Village lunch with a view', zh: '景观乡村午餐' },
    ],
    itinerary: [
      {
        title: { en: 'Ephesus and the hills (about 6.5 hours)', zh: '以弗所与山间小村（约6.5小时）' },
        text: {
          en: 'Port pickup and Ephesus, walking down from the upper gate to the Library of Celsus and the Great Theatre. Drive up to Şirince for lunch, free time in the lanes and a wine tasting, then back to the port.',
          zh: '港口接您游览以弗所，从上门步行下山到塞尔苏斯图书馆和大剧场。驱车上山到希林杰午餐，在小巷自由漫步并品酒，然后返回港口。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'lunch', { en: 'Wine tasting in Şirince', zh: '希林杰品酒' }],
    excluded: [tickets, 'tips'],
    important: [onTime, shipTimes, { en: 'Wine tasting from age 18; fruit juices for others.', zh: '品酒须年满18岁；其他人提供果汁。' }],
  },
  {
    slug: 'ephesus-shore-excursion-limited-mobility-kusadasi',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 300,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'kusadasi-port-van',
    gallery: ['ephesus-virgin-mary-house', 'selcuk-st-john-basilica'],
    ledBy,
    title: {
      en: 'Easy Ephesus Shore Excursion from Kuşadası — For Limited Mobility & Seniors',
      zh: '库沙达斯港出发 · 轻松版以弗所岸上游 · 适合行动不便者与长者',
    },
    summary: {
      en: 'Ephesus at a gentle pace: downhill only, with the car waiting at both gates, short walks, plenty of rest stops and a wheelchair-friendly route where possible.',
      zh: '以轻松节奏游以弗所：全程只走下坡，车辆在两个出入口等候，步行距离短，休息充足，尽可能选择适合轮椅的路线。',
    },
    overview: {
      en: 'Ephesus has uneven marble streets, but with the right plan almost everyone can enjoy it. The car drops you at the upper gate and waits at the lower gate; your guide chooses the smoothest paths and the House of the Virgin Mary has an accessible path to the chapel. Tell us your needs and we adapt the day.',
      zh: '以弗所的大理石路面不平，但只要规划得当，几乎人人都能畅游。车辆在上门送您下车、在下门等候；导游选择最平整的路线，圣母玛利亚故居也有通往礼拜堂的无障碍小路。请告诉我们您的需求，我们会相应调整行程。',
    },
    highlights: [
      { en: 'Downhill-only route through Ephesus', zh: '以弗所全程下坡路线' },
      { en: 'Car waiting at both entrances', zh: '车辆在两个出入口等候' },
      { en: 'House of the Virgin Mary and the Temple of Artemis', zh: '圣母玛利亚故居与阿耳忒弥斯神庙' },
      { en: 'Wheelchair-friendly vehicle on request', zh: '可应要求安排方便轮椅的车辆' },
    ],
    itinerary: [
      {
        title: { en: 'Ephesus, gently (about 5 hours)', zh: '轻松游以弗所（约5小时）' },
        text: {
          en: 'Port pickup and the House of the Virgin Mary. Drop-off at the upper gate of Ephesus and a slow walk down to the Library of Celsus, with benches and shade along the way. The car meets you at the lower gate; short stop at the Temple of Artemis and back to the ship.',
          zh: '港口接您，参观圣母玛利亚故居。在以弗所上门下车，慢慢步行下山到塞尔苏斯图书馆，沿途有长椅和树荫。车辆在下门迎接；短暂停留阿耳忒弥斯神庙后返回邮轮。',
        },
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'water'],
    excluded: [tickets, 'mealsExcluded', 'tips', { en: 'Wheelchair hire (can be arranged)', zh: '轮椅租赁（可安排）' }],
    important: [onTime, shipTimes, { en: 'Parts of Ephesus have steps and uneven stones; full wheelchair access is not possible everywhere.', zh: '以弗所部分区域有台阶和不平的石路，并非所有地方都能使用轮椅。' }],
  },
  {
    slug: 'ephesus-small-group-shore-excursion-kusadasi',
    category: 'historical',
    type: 'group',
    days: 1,
    nights: 0,
    priceFrom: 65,
    maxGroup: 15,
    destinations: ['ephesus'],
    departures: year,
    image: 'ephesus-celsus-library-visitors',
    gallery: ['ephesus-virgin-mary-house'],
    ledBy,
    title: {
      en: 'Ephesus Small-Group Shore Excursion from Kuşadası Port — House of the Virgin Mary Included',
      zh: '库沙达斯港出发 · 以弗所小团岸上游（含圣母玛利亚故居）',
    },
    summary: {
      en: 'Join a small group of up to 15 from the port: Ephesus and the House of the Virgin Mary with a licensed guide, at a fraction of the cruise-line price.',
      zh: '从港口加入最多15人的小团：持证导游带您游览以弗所和圣母玛利亚故居，价格远低于邮轮公司的岸上游。',
    },
    overview: {
      en: 'For solo travellers and couples who want a guided Ephesus without the cost of a private tour. Departures are timed to the ships in port each day, with the same on-time return guarantee.',
      zh: '适合想参加导览、又不想负担私人游费用的独行旅客和情侣。每天的出发时间根据当日停港邮轮安排，同样保证准时返船。',
    },
    highlights: [
      { en: 'Small group, maximum 15', zh: '小团，最多15人' },
      { en: 'Ephesus and the House of the Virgin Mary', zh: '以弗所与圣母玛利亚故居' },
      { en: 'Entrance fees included', zh: '含门票' },
    ],
    itinerary: [
      {
        title: { en: 'Port – Ephesus – port (about 5 hours)', zh: '港口—以弗所—港口（约5小时）' },
        text: {
          en: 'Meet your guide at the terminal gate. The House of the Virgin Mary, then Ephesus from the upper gate down to the Library of Celsus and the Great Theatre, and back to the port.',
          zh: '在码头出口与导游会合。参观圣母玛利亚故居，随后从上门游览以弗所至塞尔苏斯图书馆和大剧场，然后返回港口。',
        },
      },
    ],
    included: ['guide', 'transport', portPickup, 'entrances'],
    excluded: [{ en: 'Terrace Houses ticket (optional)', zh: '山坡住宅门票（自选）' }, 'mealsExcluded', 'tips'],
    important: [onTime, shipTimes, 'capSeason'],
  },
  {
    slug: 'pamukkale-shore-excursion-from-kusadasi',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 480,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus', 'pamukkale'],
    departures: year,
    image: 'pamukkale-terraces-visitors',
    gallery: ['ephesus'],
    ledBy,
    title: {
      en: 'Pamukkale & Hierapolis Private Shore Excursion from Kuşadası Port',
      zh: '库沙达斯港出发 · 棉花堡与希拉波利斯私人岸上游',
    },
    summary: {
      en: 'Already seen Ephesus? Spend your port day at the white travertine terraces of Pamukkale and the Roman spa city of Hierapolis — for long port calls only.',
      zh: '已经去过以弗所？把停港日留给棉花堡的白色钙华梯田和罗马温泉古城希拉波利斯——仅适合长时间停港。',
    },
    overview: {
      en: 'Pamukkale is about three hours from Kuşadası, so this trip is for ships in port for 10 hours or more. A comfortable private car, a guide and lunch by the terraces, with the on-time return guaranteed.',
      zh: '棉花堡距库沙达斯约三小时车程，因此此行程仅适合停港10小时以上的邮轮。舒适的私人专车、导游和梯田旁的午餐，同样保证准时返船。',
    },
    highlights: [
      { en: 'Walk barefoot on the travertine terraces', zh: '赤脚漫步钙华梯田' },
      { en: 'Hierapolis theatre and necropolis', zh: '希拉波利斯剧场与古墓区' },
      { en: 'Swim in Cleopatra’s Pool (optional)', zh: '在“埃及艳后温泉池”游泳（自选）' },
    ],
    itinerary: [
      {
        title: { en: 'Port – Pamukkale – port (about 10 hours)', zh: '港口—棉花堡—港口（约10小时）' },
        text: {
          en: 'Early pickup at the terminal and a scenic three-hour drive inland. Walk the travertine terraces and explore Hierapolis, with lunch nearby and time for Cleopatra’s Pool, then drive back to the ship.',
          zh: '清晨码头接您，沿风景路线驱车约三小时进入内陆。漫步钙华梯田，游览希拉波利斯古城，在附近午餐，可在“埃及艳后温泉池”游泳，然后返回邮轮。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'lunch', 'water'],
    excluded: [{ en: 'Entrance ticket (about €30) and Cleopatra’s Pool (optional)', zh: '门票（约30欧元）及埃及艳后温泉池（自选）' }, 'drinks', 'tips'],
    important: [onTime, { en: 'Only for port calls of 10 hours or more.', zh: '仅适合停港10小时以上的邮轮。' }, shipTimes],
  },
  {
    slug: 'priene-miletus-didyma-shore-excursion-kusadasi',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 380,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus'],
    departures: year,
    image: 'didyma-temple-apollo',
    gallery: ['priene', 'ephesus'],
    ledBy,
    title: {
      en: 'Priene, Miletus & Didyma Private Shore Excursion from Kuşadası — Beyond Ephesus',
      zh: '库沙达斯港出发 · 普里耶内、米利都与迪迪马私人岸上游 · 以弗所之外',
    },
    summary: {
      en: 'Three great Ionian cities without the crowds: the hillside grid town of Priene, the theatre of Miletus and the colossal Temple of Apollo at Didyma.',
      zh: '三座伟大的爱奥尼亚古城，没有人潮：依山而建的棋盘式小城普里耶内、米利都大剧场，以及迪迪马宏伟的阿波罗神庙。',
    },
    overview: {
      en: 'For repeat visitors and history lovers. South of Kuşadası lie some of the best ancient sites in Türkiye, rarely visited by cruise groups: Priene above the plain, Miletus where philosophy began, and Didyma, one of the largest temples of the ancient world.',
      zh: '适合故地重游的旅客和历史爱好者。库沙达斯以南有土耳其最好的一些古迹，邮轮团很少前往：俯瞰平原的普里耶内、哲学诞生地米利都，以及古代世界最大的神庙之一迪迪马。',
    },
    highlights: [
      { en: 'Priene and its Temple of Athena', zh: '普里耶内及雅典娜神庙' },
      { en: 'The great theatre of Miletus', zh: '米利都大剧场' },
      { en: 'The Temple of Apollo at Didyma', zh: '迪迪马阿波罗神庙' },
      { en: 'Fish lunch by the sea', zh: '海边鲜鱼午餐' },
    ],
    itinerary: [
      {
        title: { en: 'Three Ionian cities (about 8 hours)', zh: '三座爱奥尼亚古城（约8小时）' },
        text: {
          en: 'Port pickup and a 40-minute drive to Priene. Continue to Miletus and its theatre, then Didyma and the Temple of Apollo. Fish lunch on the coast at Altınkum, then back to the ship.',
          zh: '港口接您，驱车约40分钟到普里耶内。随后参观米利都及其剧场，再到迪迪马阿波罗神庙。在阿尔腾库姆海边吃鲜鱼午餐，然后返回邮轮。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'lunch', 'water'],
    excluded: [{ en: 'Entrance tickets (about €10–15 per site)', zh: '门票（每处约10–15欧元）' }, 'drinks', 'tips'],
    important: [onTime, shipTimes, 'walking'],
  },
  {
    slug: 'pergamon-shore-excursion-from-kusadasi',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 520,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['ephesus', 'izmir'],
    departures: year,
    image: 'pergamon-theatre',
    gallery: ['troy-ruins', 'ephesus'],
    ledBy,
    title: {
      en: 'Pergamon Acropolis & Asclepion Private Shore Excursion from Kuşadası Port',
      zh: '库沙达斯港出发 · 帕加马卫城与阿斯克勒庇俄斯神殿私人岸上游',
    },
    summary: {
      en: 'The steepest theatre of the ancient world, the Temple of Trajan on the acropolis and the Asclepion, the healing centre of Galen — for long port calls.',
      zh: '古代世界最陡峭的剧场、卫城上的图拉真神庙，以及名医盖伦的医疗中心阿斯克勒庇俄斯神殿——适合长时间停港。',
    },
    overview: {
      en: 'Pergamon (Bergama) is one of the Seven Churches of Revelation and a UNESCO site, about 2.5 hours north of Kuşadası. A cable car takes you up to the acropolis; your guide brings the Hellenistic kingdom to life.',
      zh: '帕加马（贝尔加马）是《启示录》七教会之一，也是世界遗产，位于库沙达斯以北约2.5小时车程。乘缆车登上卫城；导游为您生动讲述希腊化王国的历史。',
    },
    highlights: [
      { en: 'The acropolis and the Temple of Trajan', zh: '卫城与图拉真神庙' },
      { en: 'The 10,000-seat hillside theatre', zh: '可容纳一万人的山坡剧场' },
      { en: 'The Asclepion, ancient centre of medicine', zh: '古代医学中心阿斯克勒庇俄斯神殿' },
      { en: 'One of the Seven Churches of Revelation', zh: '《启示录》七教会之一' },
    ],
    itinerary: [
      {
        title: { en: 'Port – Pergamon – port (about 9 hours)', zh: '港口—帕加马—港口（约9小时）' },
        text: {
          en: 'Early pickup and drive north past İzmir. Cable car up to the acropolis, the theatre and the Temple of Trajan, then lunch in Bergama and the Asclepion. Drive back to the ship.',
          zh: '清晨接您，向北经伊兹密尔驱车前往。乘缆车登上卫城，参观剧场和图拉真神庙，在贝尔加马午餐后参观阿斯克勒庇俄斯神殿。然后返回邮轮。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', portPickup, 'lunch', 'water'],
    excluded: [{ en: 'Entrance tickets and cable car (about €35)', zh: '门票及缆车（约35欧元）' }, 'drinks', 'tips'],
    important: [onTime, { en: 'Only for port calls of 9 hours or more.', zh: '仅适合停港9小时以上的邮轮。' }, shipTimes],
  },
  {
    slug: 'ephesus-shore-excursion-from-izmir-port',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 340,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['izmir', 'ephesus'],
    departures: year,
    image: 'ephesus-celsus-library-night',
    gallery: ['ephesus-virgin-mary-house', 'izmir'],
    ledBy,
    title: {
      en: 'Ephesus Private Shore Excursion from İzmir Cruise Port — Virgin Mary & St John',
      zh: '伊兹密尔邮轮港出发 · 以弗所私人岸上游 · 圣母玛利亚与圣约翰',
    },
    summary: {
      en: 'Ship docking in İzmir instead of Kuşadası? We pick you up at Alsancak cruise port for Ephesus, the House of the Virgin Mary and the Basilica of St John.',
      zh: '邮轮停靠伊兹密尔而非库沙达斯？我们在阿尔桑贾克邮轮港接您，游览以弗所、圣母玛利亚故居和圣约翰大教堂。',
    },
    overview: {
      en: 'Ephesus is about an hour’s drive from İzmir’s cruise port. Same classic route as our Kuşadası shore excursion, with the extra driving time built in and the same on-time return guarantee.',
      zh: '以弗所距伊兹密尔邮轮港约一小时车程。与库沙达斯岸上游相同的经典路线，已预留额外车程，同样保证准时返船。',
    },
    highlights: [
      { en: 'Pickup at İzmir (Alsancak) cruise port', zh: '伊兹密尔（阿尔桑贾克）邮轮港接送' },
      { en: 'Ephesus and the Library of Celsus', zh: '以弗所与塞尔苏斯图书馆' },
      { en: 'House of the Virgin Mary and the Basilica of St John', zh: '圣母玛利亚故居与圣约翰大教堂' },
    ],
    itinerary: [
      {
        title: { en: 'Port – Ephesus – port (about 8 hours)', zh: '港口—以弗所—港口（约8小时）' },
        text: {
          en: 'Meet your guide at the İzmir cruise terminal and drive south (about 1 hour). The House of the Virgin Mary, Ephesus from the upper gate down to the Great Theatre, lunch in Selçuk and the Basilica of St John, then back to İzmir port.',
          zh: '在伊兹密尔邮轮码头与导游会合，向南驱车约1小时。参观圣母玛利亚故居，从上门游览以弗所至大剧场，在塞尔丘克午餐并参观圣约翰大教堂，然后返回伊兹密尔港。',
        },
        meals: ['L'],
      },
    ],
    included: ['privateGuide', 'privateTransport', { en: 'Pickup and drop-off at İzmir cruise port', zh: '伊兹密尔邮轮港接送' }, 'lunch'],
    excluded: [tickets, 'drinks', 'tips'],
    important: [onTime, shipTimes, topDown],
  },
];
