import type { L } from '../i18n/languages';
import type { Tour } from './types';

/**
 * Extra Istanbul tours and day trips from Istanbul.
 * Guide-led days follow WellXplore's rates where they exist (private guide $250 a day, private car
 * with driver about $200); everything else is a PLACEHOLDER based on 2026 market benchmarks —
 * replace with your real rates. Private tours are priced for the whole party (up to 6) unless
 * flights are included, in which case the price is per person for two travelling together.
 */
const year = { from: '2026-12-08', to: '2027-12-31' };
const flightsIncl: L = { en: 'Domestic flights in economy class, with checked bag', zh: '国内段经济舱机票（含托运行李）' };
const allTransfers: L = { en: 'All airport and hotel transfers', zh: '全程机场及酒店接送' };
const flightTimes: L = {
  en: 'Flight times decide how long each day is; we book the earliest outbound and latest return flights that suit you.',
  zh: '每天的游览时长取决于航班时间；我们会为您预订合适的最早去程和最晚回程航班。',
};
const perPersonTwo: L = {
  en: 'Price per person for two travelling together, with a shared room. Larger groups pay less per person; we confirm the price when you inquire.',
  zh: '价格按两人同行、同住一间房计算的每人价格。人数越多每人越便宜，咨询时确认价格。',
};
const localPartner: L = {
  en: 'Guided by a licensed local partner guide at the destination; Mesut or Özlem can travel with you on request.',
  zh: '由目的地当地持证合作导游带领；如需 Mesut 或 Özlem 全程陪同可另行安排。',
};
const longDrive: L = { en: 'A long day: about 2.5–3 hours’ drive each way in a comfortable private car.', zh: '行程较长：单程车程约2.5–3小时，乘坐舒适的私人专车。' };
const caveHotel: L = { en: 'Cave hotel in Göreme or Uçhisar, or similar', zh: '格雷梅或乌奇希萨洞穴酒店或同级' };
const istHotel: L = { en: 'Boutique hotel in Sultanahmet, or similar', zh: '苏丹艾哈迈德区精品酒店或同级' };
const ephHotel: L = { en: 'Hotel in Selçuk or Kuşadası, or similar', zh: '塞尔丘克或库沙达斯酒店或同级' };

export const istanbulTours: Tour[] = [
  // ---- In Istanbul ----
  {
    slug: 'istanbul-3-days-private-guide',
    category: 'cultural',
    type: 'private',
    days: 3,
    nights: 0,
    priceFrom: 700,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Day 1 cannot be Tuesday (Topkapı); day 2 cannot be Sunday (Grand Bazaar) or Monday (Dolmabahçe).
    departures: { ...year, weekdays: [1, 3, 4, 5] },
    image: 'istanbul-skyline',
    gallery: ['istanbul-hagia-sophia', 'balat', 'bosphorus-ferry'],
    title: { en: 'Best of Istanbul in 3 Days — Private Guided Tour', zh: '伊斯坦布尔精华三日游 · 私人导游' },
    summary: {
      en: 'Three days with Mesut or Özlem: the great monuments of the old city, the Bosphorus and Dolmabahçe, then the colourful streets of Balat, Fener and the Asian side.',
      zh: '由 Mesut 或 Özlem 陪同三天：老城宏伟古迹、博斯普鲁斯海峡与多尔玛巴赫切宫，再到色彩缤纷的巴拉特、费内尔和亚洲区。',
    },
    overview: {
      en: 'Three days is the right length for a first visit to Istanbul. Your own licensed guide plans the days in the best order, helps you book tickets online in advance and takes you by tram, ferry and on foot — the way locals travel. English or Chinese.',
      zh: '第一次来伊斯坦布尔，三天最合适。专属持证导游合理安排每天的顺序，协助您提前在线订票，并带您像当地人一样乘电车、渡轮和步行游览。中英文讲解。',
    },
    highlights: [
      { en: 'Hagia Sophia, the Blue Mosque, Topkapı Palace and the Basilica Cistern', zh: '圣索菲亚、蓝色清真寺、托普卡帕宫和地下水宫' },
      { en: 'A Bosphorus cruise and Dolmabahçe Palace', zh: '博斯普鲁斯游船与多尔玛巴赫切宫' },
      { en: 'Balat and Fener — colourful houses and old churches', zh: '巴拉特与费内尔——彩色房屋与古老教堂' },
      { en: 'Kadıköy market on the Asian side by ferry', zh: '乘渡轮前往亚洲区卡德柯伊市场' },
    ],
    itinerary: [
      {
        title: { en: 'The old city', zh: '老城' },
        text: {
          en: 'The Blue Mosque, the Hippodrome, Hagia Sophia and the Basilica Cistern in the morning; Topkapı Palace in the afternoon, ending in the Grand Bazaar.',
          zh: '上午游览蓝色清真寺、古竞技场、圣索菲亚和地下水宫；下午参观托普卡帕宫，最后到大巴扎。',
        },
      },
      {
        title: { en: 'Bosphorus & modern Istanbul', zh: '博斯普鲁斯与现代伊斯坦布尔' },
        text: {
          en: 'The Spice Bazaar and a Bosphorus cruise between Europe and Asia, then Dolmabahçe Palace. Late afternoon on İstiklal Street and at the Galata Tower.',
          zh: '香料市场和横跨欧亚的博斯普鲁斯游船，随后参观多尔玛巴赫切宫。傍晚漫步独立大街和加拉塔塔。',
        },
      },
      {
        title: { en: 'Balat, Fener & the Asian side', zh: '巴拉特、费内尔与亚洲区' },
        text: {
          en: 'The Süleymaniye Mosque, then the colourful streets of Balat and Fener and the Chora (Kariye) mosaics. Ferry to Kadıköy for its food market and a sunset over the old city from the Asian shore.',
          zh: '苏莱曼尼耶清真寺，随后漫步巴拉特和费内尔的彩色街道，欣赏卡里耶（科拉）马赛克。乘渡轮到卡德柯伊逛美食市场，在亚洲岸边欣赏老城日落。',
        },
      },
    ],
    included: [{ en: 'Your private licensed guide (Mesut or Özlem) in English or Chinese for 3 days, about 8 hours a day', zh: '专属持证导游（Mesut 或 Özlem）三天，每天约8小时，中英文讲解' }, 'ticketAdvice', 'transportGuidance', 'restaurantTips'],
    excluded: ['entranceTickets', 'publicTransport', 'cruiseTicket', 'mealsExcluded', 'guideTips'],
    important: ['closedTopkapi', 'closedDolmabahce', 'hagiaSophiaVisit', 'dressCode', 'bigGroups'],
  },
  {
    slug: 'istanbul-layover-private-tour',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'istanbul-blue-mosque',
    gallery: ['istanbul-hagia-sophia', 'grand-bazaar'],
    title: { en: 'Private Istanbul Layover Tour with Airport Transfers', zh: '伊斯坦布尔转机私人游 · 含机场接送' },
    summary: {
      en: 'A long layover at Istanbul Airport? We pick you up, show you Hagia Sophia, the Blue Mosque and the Grand Bazaar, and drop you back in good time for your flight.',
      zh: '在伊斯坦布尔机场长时间转机？我们接您出机场，游览圣索菲亚、蓝色清真寺和大巴扎，并按时送您回机场。',
    },
    overview: {
      en: 'Turn a long connection into a day in Istanbul. Mesut or Özlem and a private car meet you at arrivals, and we plan the route around your flight times — always returning you at least three hours before departure.',
      zh: '把漫长的转机变成伊斯坦布尔一日游。Mesut 或 Özlem 和私人专车在到达口迎接，我们根据您的航班时间安排路线——保证在起飞前至少三小时送您回机场。',
    },
    highlights: [
      { en: 'Meet and greet at Istanbul Airport (IST) or Sabiha Gökçen (SAW)', zh: '伊斯坦布尔机场（IST）或萨比哈·格克琴机场（SAW）接机' },
      { en: 'Hagia Sophia, the Blue Mosque and the Hippodrome', zh: '圣索菲亚、蓝色清真寺和古竞技场' },
      { en: 'Lunch and the Grand Bazaar or Spice Bazaar', zh: '午餐，逛大巴扎或香料市场' },
      { en: 'Back at the airport with time to spare', zh: '从容返回机场' },
    ],
    itinerary: [
      {
        title: { en: 'Airport – old city – airport (6–9 hours)', zh: '机场—老城—机场（6–9小时）' },
        text: {
          en: 'Meet your guide after passport control and drive about 45 minutes to the old city. Hagia Sophia, the Blue Mosque and the Hippodrome, lunch with a view, then the Grand Bazaar or Spice Bazaar if time allows. Drive back to the airport at least three hours before your flight.',
          zh: '过海关后与导游会合，驱车约45分钟到老城。游览圣索菲亚、蓝色清真寺和古竞技场，在景观餐厅午餐，时间允许时逛大巴扎或香料市场。至少在起飞前三小时返回机场。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', { en: 'Airport pickup and drop-off', zh: '机场接送' }, 'ticketAdvice'],
    excluded: ['entranceTickets', 'mealsExcluded', 'visa', 'guideTips'],
    important: [
      { en: 'You need at least 7 hours between flights, and a visa or e-visa if your nationality requires one to enter Türkiye.', zh: '两段航班之间至少需要7小时；如您的国籍入境土耳其需要签证，请提前办理签证或电子签证。' },
      'hagiaSophiaVisit', 'dressCode',
    ],
  },
  {
    slug: 'istanbul-cruise-shore-excursion-private',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'istanbul-mosque-dusk',
    gallery: ['istanbul-hagia-sophia', 'spice-bazaar'],
    title: { en: 'Private Istanbul Shore Excursion from Galataport — On-Time Return Guaranteed', zh: '伊斯坦布尔邮轮岸上游 · 加拉塔港出发 · 保证准时返船' },
    summary: {
      en: 'In port for the day? Your guide meets you at the Galataport cruise terminal and shows you the old city’s highlights, with a guaranteed return before all-aboard.',
      zh: '邮轮停靠一天？导游在加拉塔港邮轮码头迎接，带您游览老城精华，保证在登船时间前返回。',
    },
    overview: {
      en: 'Better than the ship’s coach tours: just your party, your own guide and a private car, with the route planned around your ship’s times. We track your ship and always have you back at least an hour before all-aboard.',
      zh: '比邮轮的大巴团更好：只有您一行人，专属导游和私人专车，路线根据邮轮时间安排。我们会关注您的船期，保证至少在登船时间前一小时送您回港。',
    },
    highlights: [
      { en: 'Pickup at the Galataport cruise terminal in Karaköy', zh: '卡拉柯伊加拉塔港邮轮码头接您' },
      { en: 'Hagia Sophia, the Blue Mosque and the Basilica Cistern', zh: '圣索菲亚、蓝色清真寺和地下水宫' },
      { en: 'The Grand Bazaar or Spice Bazaar', zh: '大巴扎或香料市场' },
      { en: 'Back on board on time — guaranteed', zh: '保证准时返船' },
    ],
    itinerary: [
      {
        title: { en: 'Port – old city – port (about 7 hours)', zh: '港口—老城—港口（约7小时）' },
        text: {
          en: 'Meet your guide at the Galataport exit and cross the Golden Horn to Sultanahmet. Hagia Sophia, the Blue Mosque, the Hippodrome and the Basilica Cistern, lunch, then the Grand Bazaar or Spice Bazaar before returning to the port.',
          zh: '在加拉塔港出口与导游会合，跨过金角湾前往苏丹艾哈迈德区。游览圣索菲亚、蓝色清真寺、古竞技场和地下水宫，午餐后逛大巴扎或香料市场，然后返回港口。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', { en: 'Pickup and drop-off at the cruise terminal', zh: '邮轮码头接送' }, 'ticketAdvice'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: ['hagiaSophiaVisit', 'dressCode', 'mosqueClosures', 'bigGroups'],
  },
  {
    slug: 'istanbul-asian-side-beylerbeyi-private',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // National palaces close on Mondays.
    departures: { ...year, weekdays: [2, 3, 4, 5, 6, 7] },
    image: 'bosphorus',
    gallery: ['bosphorus-ferry', 'arnavutkoy'],
    title: { en: 'Istanbul Asian Side Private Tour — Beylerbeyi Palace, Çamlıca Hill & Kadıköy', zh: '伊斯坦布尔亚洲区私人一日游 · 贝勒贝伊宫、恰姆勒贾山与卡德柯伊' },
    summary: {
      en: 'Cross to Asia: the Ottoman summer palace of Beylerbeyi, the view from Çamlıca Hill, the waterfront of Üsküdar and the market streets of Kadıköy.',
      zh: '跨越到亚洲：奥斯曼夏宫贝勒贝伊宫、恰姆勒贾山远眺、于斯屈达尔海滨和卡德柯伊市场街。',
    },
    overview: {
      en: 'Most visitors never leave the European side. This day shows you where Istanbul lives: quieter waterfronts, the city’s highest viewpoint and its best food market. With Mesut or Özlem and a private car.',
      zh: '大多数游客从未离开欧洲区。这一天带您看伊斯坦布尔人真正生活的地方：宁静的海滨、全城最高观景点和最好的美食市场。由 Mesut 或 Özlem 陪同，私人专车。',
    },
    highlights: [
      { en: 'Beylerbeyi Palace on the Bosphorus shore', zh: '博斯普鲁斯海岸的贝勒贝伊宫' },
      { en: 'Çamlıca Hill — the whole city at your feet', zh: '恰姆勒贾山——全城尽收眼底' },
      { en: 'Üsküdar waterfront and the Maiden’s Tower view', zh: '于斯屈达尔海滨与少女塔景观' },
      { en: 'Kadıköy food market', zh: '卡德柯伊美食市场' },
    ],
    itinerary: [
      {
        title: { en: 'The Asian shore (about 8 hours)', zh: '亚洲岸（约8小时）' },
        text: {
          en: 'Hotel pickup and drive over the Bosphorus Bridge to Beylerbeyi Palace. Up to Çamlıca Hill for the view, then down to Üsküdar’s mosques and the waterfront facing the Maiden’s Tower. Afternoon in Kadıköy’s market streets, with tastings, before driving back.',
          zh: '酒店接您，驱车经博斯普鲁斯大桥前往贝勒贝伊宫。登上恰姆勒贾山观景，随后到于斯屈达尔的清真寺和面对少女塔的海滨。下午在卡德柯伊市场街品尝美食后返回。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'restaurantTips'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [{ en: 'Beylerbeyi Palace is closed on Mondays — this tour runs Tuesday to Sunday.', zh: '贝勒贝伊宫周一闭馆——此行程安排在周二至周日。' }, 'dressCode', 'bigGroups'],
  },
  {
    slug: 'istanbul-night-tour-private',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 200,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'istanbul-mosque-dusk',
    gallery: ['istanbul-galata', 'istanbul-tram'],
    title: { en: 'Istanbul by Night — Private Tour of the Old City, Galata & İstiklal', zh: '伊斯坦布尔夜游 · 老城、加拉塔与独立大街私人游' },
    summary: {
      en: 'The mosques lit up at dusk, the Galata Bridge at night, the Galata Tower and the bright lights of İstiklal Street — four hours with your own guide.',
      zh: '黄昏时亮灯的清真寺、夜色中的加拉塔大桥、加拉塔塔和独立大街的璀璨灯火——专属导游陪同四小时。',
    },
    overview: {
      en: 'Istanbul changes after dark. Walk Sultanahmet as the domes light up, cross the Galata Bridge past the fishermen, climb to the Galata Tower and end in the buzz of İstiklal Street and Taksim — with dinner tips along the way.',
      zh: '入夜后的伊斯坦布尔别有风情。在穹顶亮灯时漫步苏丹艾哈迈德区，走过渔夫垂钓的加拉塔大桥，登上加拉塔塔，最后融入独立大街和塔克西姆的热闹夜色——沿途推荐晚餐好去处。',
    },
    highlights: [
      { en: 'The Blue Mosque and Hagia Sophia lit up at night', zh: '夜色中亮灯的蓝色清真寺和圣索菲亚' },
      { en: 'Galata Bridge and the Golden Horn', zh: '加拉塔大桥与金角湾' },
      { en: 'Galata Tower and Karaköy', zh: '加拉塔塔与卡拉柯伊' },
      { en: 'İstiklal Street, the historic tram and Taksim', zh: '独立大街、复古电车与塔克西姆' },
    ],
    itinerary: [
      {
        title: { en: 'Evening walk (about 4 hours, from 18:00)', zh: '傍晚漫步（约4小时，18:00起）' },
        text: {
          en: 'Meet in Sultanahmet at dusk for the Blue Mosque and Hagia Sophia lit up. Tram to Eminönü and walk across the Galata Bridge, then up through Karaköy to the Galata Tower. Finish on İstiklal Street and in Taksim Square around 22:00.',
          zh: '黄昏在苏丹艾哈迈德区会合，欣赏亮灯的蓝色清真寺和圣索菲亚。乘电车到埃米诺努，步行走过加拉塔大桥，经卡拉柯伊上坡到加拉塔塔。约22:00在独立大街和塔克西姆广场结束。',
        },
      },
    ],
    included: [{ en: 'Your private licensed guide (Mesut or Özlem) for about 4 hours, in English or Chinese', zh: '专属持证导游（Mesut 或 Özlem）约4小时，中英文讲解' }, 'transportGuidance', 'restaurantTips'],
    excluded: ['publicTransport', 'mealsExcluded', { en: 'Galata Tower ticket (optional)', zh: '加拉塔塔门票（自选）' }, 'guideTips'],
    important: ['walking', 'bigGroups'],
  },
  {
    slug: 'istanbul-christian-heritage-tour',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 250,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: { ...year, weekdays: [1, 2, 3, 4, 5, 6] },
    image: 'balat',
    gallery: ['istanbul-hagia-sophia', 'istanbul-tram'],
    title: { en: 'Christian Istanbul — Private Tour of Churches, Fener & the Chora Mosaics', zh: '基督教伊斯坦布尔 · 教堂、费内尔与卡里耶马赛克私人游' },
    summary: {
      en: 'Byzantine Constantinople and the churches still in use today: the Ecumenical Patriarchate, the Bulgarian Iron Church, St Mary of the Mongols, the Chora mosaics and St Anthony of Padua.',
      zh: '拜占庭君士坦丁堡与至今仍在使用的教堂：普世牧首区、保加利亚铁教堂、蒙古圣母教堂、卡里耶马赛克和圣安东尼教堂。',
    },
    overview: {
      en: 'For Christian travellers, church groups and anyone curious about Byzantium. Your guide explains 1,700 years of Christian history in the city of Constantine, visiting active Orthodox, Catholic and Bulgarian churches — with Sunday services possible on request.',
      zh: '适合基督徒旅客、教会团体以及对拜占庭感兴趣的人。导游为您讲述君士坦丁之城1700年的基督教历史，参观仍在使用的东正教、天主教和保加利亚教堂——可应要求安排参加主日礼拜。',
    },
    highlights: [
      { en: 'The Ecumenical Patriarchate and St George’s Church in Fener', zh: '费内尔普世牧首区与圣乔治教堂' },
      { en: 'St Stephen, the Bulgarian Iron Church', zh: '保加利亚铁教堂（圣斯蒂芬教堂）' },
      { en: 'The Chora (Kariye) Byzantine mosaics', zh: '卡里耶（科拉）拜占庭马赛克' },
      { en: 'Hagia Sophia, once the greatest church in Christendom', zh: '圣索菲亚——曾是基督教世界最宏伟的教堂' },
    ],
    itinerary: [
      {
        title: { en: 'Churches of Constantinople (about 7 hours)', zh: '君士坦丁堡的教堂（约7小时）' },
        text: {
          en: 'Morning at Hagia Sophia, then up the Golden Horn to the Chora mosaics. Walk through Fener and Balat to the Ecumenical Patriarchate, St Mary of the Mongols and the Bulgarian Iron Church. End on İstiklal Street at St Anthony of Padua, the city’s largest Catholic church.',
          zh: '上午参观圣索菲亚，随后沿金角湾前往卡里耶欣赏马赛克。步行穿过费内尔和巴拉特，参观普世牧首区、蒙古圣母教堂和保加利亚铁教堂。最后在独立大街的圣安东尼教堂（全城最大天主教堂）结束。',
        },
      },
    ],
    included: ['guideDay', 'ticketAdvice', 'transportGuidance', 'restaurantTips'],
    excluded: ['entranceTickets', 'publicTransport', 'mealsExcluded', 'guideTips'],
    important: [
      { en: 'Churches may close for services; on Sundays we plan around the liturgy.', zh: '教堂举行礼拜时可能暂停参观；周日会根据礼拜时间调整行程。' },
      'hagiaSophiaVisit', 'dressCode', 'bigGroups',
    ],
  },
  {
    slug: 'istanbul-modern-art-galleries-tour',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 250,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Most museums close on Mondays.
    departures: { ...year, weekdays: [2, 3, 4, 5, 6, 7] },
    image: 'istanbul-galata',
    gallery: ['istanbul-tram', 'arnavutkoy'],
    title: { en: 'Istanbul Modern Art Tour — Galleries, Museums & Creative Districts', zh: '伊斯坦布尔当代艺术游 · 画廊、美术馆与创意街区' },
    summary: {
      en: 'Istanbul Modern on the waterfront, SALT Galata, the Pera Museum and the independent galleries of Karaköy and Galata — contemporary Istanbul with your own guide.',
      zh: '海滨的伊斯坦布尔现代美术馆、SALT加拉塔、佩拉博物馆，以及卡拉柯伊和加拉塔的独立画廊——专属导游带您看当代伊斯坦布尔。',
    },
    overview: {
      en: 'A different side of the city, for art lovers and repeat visitors. Walk between museums and small galleries in Karaköy, Galata and Beyoğlu, with coffee in the cafés where Istanbul’s artists meet.',
      zh: '城市的另一面，适合艺术爱好者和故地重游的旅客。在卡拉柯伊、加拉塔和贝伊奥卢的美术馆与小画廊之间漫步，在伊斯坦布尔艺术家聚集的咖啡馆小坐。',
    },
    highlights: [
      { en: 'Istanbul Modern, in its new Renzo Piano building', zh: '伊斯坦布尔现代美术馆（伦佐·皮亚诺设计的新馆）' },
      { en: 'SALT Galata in a 19th-century bank', zh: '位于19世纪银行旧址的SALT加拉塔' },
      { en: 'The Pera Museum and its Orientalist paintings', zh: '佩拉博物馆及其东方主义画作' },
      { en: 'Independent galleries in Karaköy and Galata', zh: '卡拉柯伊和加拉塔的独立画廊' },
    ],
    itinerary: [
      {
        title: { en: 'Art walk (about 5 hours)', zh: '艺术漫步（约5小时）' },
        text: {
          en: 'Start at Istanbul Modern on the Karaköy waterfront, then SALT Galata and the galleries and design shops around the Galata Tower. Lunch in Beyoğlu, then the Pera Museum and a last gallery on İstiklal Street.',
          zh: '从卡拉柯伊海滨的伊斯坦布尔现代美术馆出发，随后参观SALT加拉塔以及加拉塔塔周边的画廊和设计店。在贝伊奥卢午餐，然后参观佩拉博物馆和独立大街上的画廊。',
        },
      },
    ],
    included: [{ en: 'Your private licensed guide (Mesut or Özlem) for about 5 hours, in English or Chinese', zh: '专属持证导游（Mesut 或 Özlem）约5小时，中英文讲解' }, 'ticketAdvice', 'restaurantTips'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [{ en: 'Most museums are closed on Mondays — this tour runs Tuesday to Sunday.', zh: '大多数博物馆周一闭馆——此行程安排在周二至周日。' }, 'walking', 'bigGroups'],
  },
  {
    slug: 'princes-islands-private-day-trip',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 300,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'bosphorus-ferry',
    gallery: ['arnavutkoy', 'bosphorus'],
    title: { en: 'Private Princes’ Islands Day Trip from Istanbul — Büyükada by Ferry', zh: '从伊斯坦布尔出发 · 王子群岛私人一日游（乘渡轮游布于克岛）' },
    summary: {
      en: 'A ferry across the Sea of Marmara to car-free Büyükada: wooden Ottoman mansions, pine woods, the hilltop monastery of St George and lunch by the sea.',
      zh: '乘渡轮横渡马尔马拉海，前往无汽车的布于克岛：奥斯曼木质宅邸、松林、山顶圣乔治修道院和海边午餐。',
    },
    overview: {
      en: 'Istanbul’s weekend escape: no cars on the islands, just bicycles, electric buggies and the sound of the sea. A relaxed day with Mesut or Özlem, perfect after a few busy days in the old city.',
      zh: '伊斯坦布尔人的周末去处：岛上没有汽车，只有自行车、电动观光车和海浪声。由 Mesut 或 Özlem 陪同的悠闲一天，非常适合在老城忙碌几天后放松。',
    },
    highlights: [
      { en: 'Ferry ride past the old city skyline', zh: '乘渡轮远眺老城天际线' },
      { en: 'Wooden mansions of Büyükada', zh: '布于克岛的木质宅邸' },
      { en: 'Hilltop Monastery of St George (Aya Yorgi)', zh: '山顶圣乔治修道院（阿亚约尔基）' },
      { en: 'Fresh seafood lunch by the water', zh: '海边新鲜海鲜午餐' },
    ],
    itinerary: [
      {
        title: { en: 'Island day (about 7 hours)', zh: '海岛一日（约7小时）' },
        text: {
          en: 'Ferry from Kabataş or Eminönü (about 1.5 hours) past Kınalıada and Heybeliada to Büyükada. Explore the island by electric buggy or bicycle, walk up to the Monastery of St George for the view, and enjoy lunch by the sea before the ferry back.',
          zh: '从卡巴塔什或埃米诺努乘渡轮（约1.5小时），途经克纳勒岛和海贝利岛抵达布于克岛。乘电动观光车或骑自行车环岛，步行登上圣乔治修道院观景，在海边午餐后乘渡轮返回。',
        },
      },
    ],
    included: ['guideDay', 'transportGuidance', 'restaurantTips'],
    excluded: [{ en: 'Ferry tickets and island transport (about $10–20 per person)', zh: '渡轮票及岛上交通（每人约10–20美元）' }, 'mealsExcluded', 'guideTips'],
    important: [{ en: 'Ferries are busy on summer weekends — we suggest a weekday.', zh: '夏季周末渡轮较拥挤——建议选择工作日。' }, 'walking', 'bigGroups'],
  },

  // ---- Day trips from Istanbul by road ----
  {
    slug: 'edirne-day-trip-from-istanbul',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 600,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'istanbul-mosque-dusk',
    gallery: ['istanbul-blue-mosque', 'spice-piles'],
    title: { en: 'Private Edirne Day Trip from Istanbul — Selimiye Mosque & the Old Ottoman Capital', zh: '从伊斯坦布尔出发 · 埃迪尔内私人一日游 · 塞利米耶清真寺与奥斯曼旧都' },
    summary: {
      en: 'Sinan’s masterpiece, the Selimiye Mosque (UNESCO), the Old Mosque, the Bayezid II hospital complex and Edirne’s famous fried liver — the Ottoman capital before Istanbul.',
      zh: '建筑大师锡南的杰作塞利米耶清真寺（世界遗产）、老清真寺、巴耶济德二世医院建筑群和埃迪尔内著名的炸肝——伊斯坦布尔之前的奥斯曼都城。',
    },
    overview: {
      en: 'Edirne was the Ottoman capital for almost a century and is home to what many consider the finest mosque ever built. A full day with Mesut or Özlem and a private car, close to the Greek and Bulgarian borders.',
      zh: '埃迪尔内曾是奥斯曼帝国近一个世纪的都城，拥有被许多人誉为史上最美的清真寺。由 Mesut 或 Özlem 陪同，私人专车，靠近希腊和保加利亚边境的一整天。',
    },
    highlights: [
      { en: 'Selimiye Mosque by Mimar Sinan (UNESCO)', zh: '米马尔·锡南设计的塞利米耶清真寺（世界遗产）' },
      { en: 'The Old Mosque and the Üç Şerefeli Mosque', zh: '老清真寺与三阳台清真寺' },
      { en: 'Bayezid II Complex and its Museum of Health', zh: '巴耶济德二世建筑群及健康博物馆' },
      { en: 'Lunch of Edirne-style fried liver (ciğer)', zh: '午餐品尝埃迪尔内炸肝' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Edirne – Istanbul (about 12 hours)', zh: '伊斯坦布尔—埃迪尔内—伊斯坦布尔（约12小时）' },
        text: {
          en: 'Early pickup and drive about 2.5 hours to Edirne. The Selimiye Mosque and its museum, the Old Mosque and the Üç Şerefeli Mosque, then lunch. Afternoon: the Bayezid II Complex, once a famous Ottoman hospital, and the old bazaar, before driving back to Istanbul.',
          zh: '清晨酒店接您，驱车约2.5小时到埃迪尔内。参观塞利米耶清真寺及其博物馆、老清真寺和三阳台清真寺，然后午餐。下午参观曾是著名奥斯曼医院的巴耶济德二世建筑群，逛老巴扎后返回伊斯坦布尔。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'restaurantTips'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [longDrive, 'dressCode', 'mosqueClosures', 'bigGroups'],
  },
  {
    slug: 'iznik-day-trip-from-istanbul',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 600,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'istanbul-hagia-sophia',
    gallery: ['bursa', 'bosphorus'],
    title: { en: 'Private İznik (Nicaea) Day Trip from Istanbul — Council of Nicaea & Iznik Tiles', zh: '从伊斯坦布尔出发 · 伊兹尼克（尼西亚）私人一日游 · 尼西亚公会议与伊兹尼克瓷砖' },
    summary: {
      en: 'Ancient Nicaea, where the first Church Council met in 325: the Hagia Sophia of İznik, the Roman gates and walls, the lake basilica and the workshops of the famous Iznik tiles.',
      zh: '古城尼西亚——公元325年第一次基督教大公会议召开之地：伊兹尼克圣索菲亚、罗马城门与城墙、湖中大教堂遗址，以及著名伊兹尼克瓷砖的作坊。',
    },
    overview: {
      en: 'A lakeside town with 2,000 years of history, 1,700 years after the Council of Nicaea. Ideal for Christian travellers and anyone who loved the blue tiles of Istanbul’s mosques — they were made here. With Mesut or Özlem and a private car.',
      zh: '拥有两千年历史的湖畔小城，尼西亚公会议已过去1700年。非常适合基督徒旅客，以及喜爱伊斯坦布尔清真寺蓝色瓷砖的人——那些瓷砖正是在这里烧制的。由 Mesut 或 Özlem 陪同，私人专车。',
    },
    highlights: [
      { en: 'Hagia Sophia of İznik', zh: '伊兹尼克圣索菲亚' },
      { en: 'Roman city walls and the İstanbul and Lefke gates', zh: '罗马城墙及伊斯坦布尔门、莱夫凯门' },
      { en: 'The sunken basilica in Lake İznik', zh: '伊兹尼克湖中的水下大教堂' },
      { en: 'A traditional Iznik tile workshop', zh: '传统伊兹尼克瓷砖作坊' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – İznik – Istanbul (about 10 hours)', zh: '伊斯坦布尔—伊兹尼克—伊斯坦布尔（约10小时）' },
        text: {
          en: 'Morning pickup and drive across the Osmangazi Bridge to İznik (about 2.5 hours). The Hagia Sophia, the Roman gates and walls and the Green Mosque, lunch by the lake with a view of the sunken basilica, and a visit to a tile workshop before the drive back.',
          zh: '上午酒店接您，经奥斯曼加齐大桥驱车约2.5小时到伊兹尼克。参观圣索菲亚、罗马城门与城墙和绿色清真寺，在湖边午餐并远眺水下大教堂，参观瓷砖作坊后返回。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'restaurantTips'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: [longDrive, 'dressCode', 'bigGroups'],
  },
  {
    slug: 'gallipoli-day-trip-from-istanbul',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 650,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul', 'gallipoli'],
    departures: year,
    image: 'gallipoli',
    gallery: ['troy', 'bosphorus'],
    title: { en: 'Private Gallipoli Day Trip from Istanbul — ANZAC Cove & Battlefields', zh: '从伊斯坦布尔出发 · 加里波利私人一日游 · 澳新军团湾与战场' },
    summary: {
      en: 'The Gallipoli battlefields in one day: ANZAC Cove, Lone Pine, Chunuk Bair and the Çanakkale Martyrs’ Memorial, with a private guide and car from your Istanbul hotel.',
      zh: '一天走访加里波利战场：澳新军团湾、孤松、丘纳克拜尔和恰纳卡莱烈士纪念碑，专属导游和私人专车从伊斯坦布尔酒店接送。',
    },
    overview: {
      en: 'A long but moving day for Australians, New Zealanders, Britons and Turks alike. We tell the story of the 1915 campaign from both sides, at the cemeteries and memorials where it happened. Want more time? See our 2-day Gallipoli and Troy tour.',
      zh: '对澳大利亚人、新西兰人、英国人和土耳其人来说，这是漫长而动人的一天。我们在当年战斗发生的墓地和纪念碑前，从双方角度讲述1915年战役的故事。想要更充裕的时间？请看我们的加里波利与特洛伊两日游。',
    },
    highlights: [
      { en: 'ANZAC Cove and the Ari Burnu cemetery', zh: '澳新军团湾与阿里布尔努公墓' },
      { en: 'Lone Pine and the Chunuk Bair memorials', zh: '孤松与丘纳克拜尔纪念碑' },
      { en: 'The Turkish 57th Regiment cemetery', zh: '土耳其第57团公墓' },
      { en: 'Çanakkale Martyrs’ Memorial', zh: '恰纳卡莱烈士纪念碑' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Gallipoli – Istanbul (about 14 hours)', zh: '伊斯坦布尔—加里波利—伊斯坦布尔（约14小时）' },
        text: {
          en: 'Pickup around 06:00 and drive about 4.5 hours to the Gallipoli peninsula. ANZAC Cove, the Ari Burnu cemetery, Lone Pine, the 57th Regiment cemetery and Chunuk Bair, lunch on the way, then the Çanakkale Martyrs’ Memorial before driving back to Istanbul in the evening.',
          zh: '约06:00酒店接您，驱车约4.5小时到加里波利半岛。参观澳新军团湾、阿里布尔努公墓、孤松、第57团公墓和丘纳克拜尔，途中午餐，再参观恰纳卡莱烈士纪念碑，傍晚返回伊斯坦布尔。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'water'],
    excluded: ['mealsExcluded', 'guideTips'],
    important: [{ en: 'A very long day — about 9 hours of driving in total. Staying a night makes it far more relaxed.', zh: '行程很长——总车程约9小时。住一晚会轻松得多。' }, 'bigGroups'],
  },

  // ---- Day trips from Istanbul by plane ----
  {
    slug: 'ephesus-day-trip-from-istanbul-by-plane',
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 470,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'ephesus'],
    departures: year,
    image: 'ephesus',
    gallery: ['izmir', 'pamukkale'],
    ledBy: localPartner,
    title: { en: 'Private Ephesus Day Trip from Istanbul by Plane — Flights Included', zh: '从伊斯坦布尔乘飞机 · 以弗所私人一日游（含机票）' },
    summary: {
      en: 'Fly to İzmir in the morning, walk the marble streets of Ephesus, visit the House of the Virgin Mary and fly back to Istanbul the same evening.',
      zh: '早上飞往伊兹密尔，漫步以弗所的大理石街道，参观圣母玛利亚故居，当晚飞回伊斯坦布尔。',
    },
    overview: {
      en: 'The best-preserved Roman city in the eastern Mediterranean is just over an hour’s flight from Istanbul. We book the flights; a private guide and car meet you at İzmir airport.',
      zh: '东地中海保存最完好的罗马古城，距伊斯坦布尔仅一个多小时航程。我们预订机票，专属导游和专车在伊兹密尔机场迎接。',
    },
    highlights: [
      { en: 'Return flights Istanbul–İzmir', zh: '伊斯坦布尔往返伊兹密尔机票' },
      { en: 'Ephesus: the Library of Celsus and the Great Theatre', zh: '以弗所：塞尔苏斯图书馆与大剧场' },
      { en: 'House of the Virgin Mary', zh: '圣母玛利亚故居' },
      { en: 'Temple of Artemis — one of the Seven Wonders', zh: '阿耳忒弥斯神庙——古代世界七大奇迹之一' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Ephesus – Istanbul', zh: '伊斯坦布尔—以弗所—伊斯坦布尔' },
        text: {
          en: 'Early flight to İzmir, where your guide meets you. The House of the Virgin Mary, then ancient Ephesus — the Library of Celsus, the Great Theatre and the Terrace Houses if you wish. Lunch in Selçuk and the site of the Temple of Artemis, then your evening flight back to Istanbul.',
          zh: '清晨飞往伊兹密尔，导游在机场迎接。参观圣母玛利亚故居，随后游览以弗所古城——塞尔苏斯图书馆、大剧场，可选山坡住宅。在塞尔丘克午餐，参观阿耳忒弥斯神庙遗址，然后乘晚班机飞回伊斯坦布尔。',
        },
        meals: ['L'],
      },
    ],
    included: [flightsIncl, 'privateGuide', 'privateTransport', 'lunch', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Terrace Houses ticket (optional)', zh: '山坡住宅门票（自选）' }, { en: 'Transfers to Istanbul airport (we can add them)', zh: '伊斯坦布尔机场接送（可另加）' }],
    important: [flightTimes, perPersonTwo, 'walking'],
  },
  {
    slug: 'konya-day-trip-from-istanbul-by-plane',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 440,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: year,
    image: 'turkish-night',
    gallery: ['istanbul-mosque-dusk', 'spice-piles'],
    ledBy: localPartner,
    title: { en: 'Private Konya Day Trip from Istanbul by Plane — Mevlana Museum & Whirling Dervishes', zh: '从伊斯坦布尔乘飞机 · 科尼亚私人一日游 · 梅夫拉纳博物馆与旋转舞' },
    summary: {
      en: 'Fly to Konya, city of Rumi: the Mevlana Museum, the Seljuk tile and stone museums, the Alaeddin Mosque and the famous etli ekmek for lunch.',
      zh: '飞往鲁米之城科尼亚：梅夫拉纳博物馆、塞尔柱瓷砖与石雕博物馆、阿拉丁清真寺，午餐品尝著名的科尼亚肉饼。',
    },
    overview: {
      en: 'Konya was the Seljuk capital and the home of the poet and mystic Rumi (Mevlana), founder of the whirling dervishes. A spiritual, relaxed day with a private guide — on Saturday evenings you can stay for the sema ceremony and take a later flight.',
      zh: '科尼亚曾是塞尔柱王朝的都城，也是诗人、神秘主义者鲁米（梅夫拉纳）——旋转舞创始人——的故乡。由专属导游陪同的宁静一天；周六晚可留下观看旋转舞仪式，乘晚一班的航班返回。',
    },
    highlights: [
      { en: 'Mevlana Museum and Rumi’s tomb', zh: '梅夫拉纳博物馆与鲁米之墓' },
      { en: 'Karatay Madrasa tile museum and the İnce Minare', zh: '卡拉泰神学院瓷砖博物馆与细尖塔' },
      { en: 'Alaeddin Mosque on its hill', zh: '山丘上的阿拉丁清真寺' },
      { en: 'Sema ceremony on Saturday evenings (optional)', zh: '周六晚旋转舞仪式（自选）' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Konya – Istanbul', zh: '伊斯坦布尔—科尼亚—伊斯坦布尔' },
        text: {
          en: 'Morning flight to Konya. The Mevlana Museum, then the Selimiye Mosque next door and lunch of etli ekmek. Afternoon: the Alaeddin Mosque, the Karatay Madrasa and the İnce Minare Museum, before your flight back to Istanbul.',
          zh: '上午飞往科尼亚。参观梅夫拉纳博物馆和旁边的塞利米耶清真寺，午餐品尝科尼亚肉饼。下午参观阿拉丁清真寺、卡拉泰神学院和细尖塔博物馆，然后飞回伊斯坦布尔。',
        },
        meals: ['L'],
      },
    ],
    included: [flightsIncl, 'privateGuide', 'privateTransport', 'lunch', 'entrances'],
    excluded: ['drinks', 'tips', { en: 'Transfers to Istanbul airport (we can add them)', zh: '伊斯坦布尔机场接送（可另加）' }],
    important: [flightTimes, perPersonTwo, 'dressCode'],
  },

  // ---- Short packages starting in Istanbul ----
  {
    slug: 'istanbul-ephesus-cappadocia-5-days-private',
    category: 'combined',
    type: 'private',
    days: 5,
    nights: 4,
    priceFrom: 1690,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'ephesus', 'cappadocia'],
    departures: { ...year, weekdays: [1, 3, 4, 5, 6] },
    image: 'cappadocia-balloons',
    gallery: ['istanbul-hagia-sophia', 'ephesus'],
    ledBy: { en: 'In Istanbul, Mesut or Özlem guide you in person; licensed local partner guides in Ephesus and Cappadocia.', zh: '伊斯坦布尔段由 Mesut 或 Özlem 亲自带领；以弗所和卡帕多奇亚段由当地持证合作导游带领。' },
    title: { en: '5 Day Istanbul, Ephesus & Cappadocia Private Tour — Flights Included', zh: '伊斯坦布尔、以弗所与卡帕多奇亚私人五日游（含机票）' },
    summary: {
      en: 'Türkiye’s top three in five days: Istanbul’s old city with Mesut or Özlem, a flight to Ephesus, a flight on to Cappadocia and a cave hotel.',
      zh: '五天游遍土耳其三大精华：由 Mesut 或 Özlem 带您游伊斯坦布尔老城，飞往以弗所，再飞往卡帕多奇亚入住洞穴酒店。',
    },
    overview: {
      en: 'The fastest way to see Türkiye’s three most famous places without rushing. You fly between regions — no long bus rides — with a private guide and car in each place and hand-picked hotels.',
      zh: '不赶路地游览土耳其三大名胜的最快方式。地区之间乘飞机——无需长途大巴——每地均有专属导游和专车，精选酒店。',
    },
    highlights: [
      { en: 'Hagia Sophia, the Blue Mosque and Topkapı Palace', zh: '圣索菲亚、蓝色清真寺和托普卡帕宫' },
      { en: 'Ephesus and the House of the Virgin Mary', zh: '以弗所与圣母玛利亚故居' },
      { en: 'Two nights in a Cappadocia cave hotel', zh: '入住卡帕多奇亚洞穴酒店两晚' },
      { en: 'Three domestic flights included', zh: '含三段国内航班' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul old city', zh: '伊斯坦布尔老城' },
        text: {
          en: 'Full day with Mesut or Özlem: the Blue Mosque, the Hippodrome, Hagia Sophia, the Basilica Cistern, Topkapı Palace and the Grand Bazaar.',
          zh: '由 Mesut 或 Özlem 带您游览一整天：蓝色清真寺、古竞技场、圣索菲亚、地下水宫、托普卡帕宫和大巴扎。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Fly to İzmir & Ephesus', zh: '飞往伊兹密尔与以弗所' },
        text: {
          en: 'Morning flight to İzmir. Ancient Ephesus and the House of the Virgin Mary, then a night in Selçuk or Kuşadası.',
          zh: '上午飞往伊兹密尔。游览以弗所古城和圣母玛利亚故居，住塞尔丘克或库沙达斯。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Fly to Cappadocia', zh: '飞往卡帕多奇亚' },
        text: {
          en: 'Morning in Şirince wine village, then fly from İzmir to Kayseri. Sunset over the Red and Rose valleys and a night in a cave hotel.',
          zh: '上午游览希林杰葡萄酒小村，然后从伊兹密尔飞往开塞利。在红谷与玫瑰谷观赏日落，住洞穴酒店。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Cappadocia', zh: '卡帕多奇亚' },
        text: {
          en: 'Optional sunrise balloon flight. The Göreme Open-Air Museum, Uçhisar Castle, Paşabağ and Kaymaklı Underground City.',
          zh: '可选日出热气球。格雷梅露天博物馆、乌奇希萨城堡、帕夏巴和凯马克利地下城。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Fly back to Istanbul', zh: '飞回伊斯坦布尔' },
        text: {
          en: 'A second chance for the balloon flight and a last valley walk, then fly back to Istanbul.',
          zh: '第二次乘热气球的机会，最后一次山谷漫步，然后飞回伊斯坦布尔。',
        },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', 'guideDay', 'privateGuide', 'privateTransport', 'mealsAsListed', 'support'],
    excluded: ['entranceTickets', 'capBalloonExtra', 'drinks', 'tips', 'intlFlights'],
    hotels: [
      { city: 'istanbul', hotel: istHotel },
      { city: 'ephesus', hotel: ephHotel },
      { city: 'cappadocia', hotel: caveHotel },
    ],
    important: ['closedTopkapi', 'balloonWeather', perPersonTwo, 'dressCode'],
  },
  {
    slug: 'istanbul-ephesus-pamukkale-6-days-private',
    category: 'combined',
    type: 'private',
    days: 6,
    nights: 5,
    priceFrom: 1590,
    minTravellers: 2,
    maxGroup: 6,
    destinations: ['istanbul', 'ephesus', 'pamukkale'],
    // Day 2 cannot be Tuesday (Topkapı); day 3 cannot be Sunday or Monday.
    departures: { ...year, weekdays: [1, 2, 3, 7] },
    image: 'pamukkale',
    gallery: ['istanbul-blue-mosque', 'ephesus'],
    ledBy: { en: 'In Istanbul, Mesut or Özlem guide you in person; licensed local partner guides in Ephesus and Pamukkale.', zh: '伊斯坦布尔段由 Mesut 或 Özlem 亲自带领；以弗所和棉花堡段由当地持证合作导游带领。' },
    title: { en: '6 Day Istanbul, Ephesus & Pamukkale Private Tour — Flights Included', zh: '伊斯坦布尔、以弗所与棉花堡私人六日游（含机票）' },
    summary: {
      en: 'Two days in Istanbul with Mesut or Özlem, then fly to the Aegean for Ephesus, Şirince and the white terraces of Pamukkale.',
      zh: '由 Mesut 或 Özlem 带您游伊斯坦布尔两天，然后飞往爱琴海游览以弗所、希林杰和棉花堡白色梯田。',
    },
    overview: {
      en: 'History from the Byzantines and Ottomans to the Romans and Greeks, at an easy pace. Istanbul with your own guide, then the Aegean’s two great sights with a private guide and car, and a thermal hotel in Pamukkale.',
      zh: '从拜占庭、奥斯曼到罗马与古希腊的历史，节奏轻松。伊斯坦布尔由专属导游陪同，随后在爱琴海地区由专属导游和专车游览两大名胜，并入住棉花堡温泉酒店。',
    },
    highlights: [
      { en: 'Two guided days in Istanbul', zh: '伊斯坦布尔两天导览' },
      { en: 'Ephesus, Şirince and the House of the Virgin Mary', zh: '以弗所、希林杰与圣母玛利亚故居' },
      { en: 'Pamukkale terraces and Hierapolis', zh: '棉花堡梯田与希拉波利斯' },
      { en: 'A thermal hotel in Pamukkale', zh: '入住棉花堡温泉酒店' },
    ],
    itinerary: [
      {
        title: { en: 'Arrive in Istanbul', zh: '抵达伊斯坦布尔' },
        text: { en: 'Private airport transfer to your hotel in Sultanahmet. Free evening.', zh: '私人专车接机送往苏丹艾哈迈德区酒店。晚上自由活动。' },
      },
      {
        title: { en: 'Istanbul old city', zh: '伊斯坦布尔老城' },
        text: {
          en: 'With Mesut or Özlem: the Blue Mosque, the Hippodrome, Hagia Sophia, the Basilica Cistern, Topkapı Palace and the Grand Bazaar.',
          zh: '由 Mesut 或 Özlem 陪同：蓝色清真寺、古竞技场、圣索菲亚、地下水宫、托普卡帕宫和大巴扎。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Bosphorus & Dolmabahçe', zh: '博斯普鲁斯与多尔玛巴赫切宫' },
        text: {
          en: 'The Spice Bazaar, a Bosphorus cruise and Dolmabahçe Palace, ending on İstiklal Street and at the Galata Tower.',
          zh: '香料市场、博斯普鲁斯游船和多尔玛巴赫切宫，最后到独立大街和加拉塔塔。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Fly to İzmir & Ephesus', zh: '飞往伊兹密尔与以弗所' },
        text: {
          en: 'Morning flight to İzmir. Ancient Ephesus, the House of the Virgin Mary and Şirince village. Night in Selçuk or Kuşadası.',
          zh: '上午飞往伊兹密尔。游览以弗所古城、圣母玛利亚故居和希林杰村。住塞尔丘克或库沙达斯。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Pamukkale', zh: '棉花堡' },
        text: {
          en: 'Drive about 3 hours to Pamukkale. The travertine terraces, Hierapolis and its theatre, and sunset over the white pools. Night in a thermal hotel.',
          zh: '驱车约3小时到棉花堡。游览钙华梯田、希拉波利斯古城及剧场，在白色水池上观赏日落。住温泉酒店。',
        },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Fly back to Istanbul', zh: '飞回伊斯坦布尔' },
        text: { en: 'Transfer to Denizli airport for your flight to Istanbul and your onward journey.', zh: '送往代尼兹利机场飞回伊斯坦布尔，转乘后续航班。' },
        meals: ['B'],
      },
    ],
    included: [flightsIncl, allTransfers, 'hotelBreakfast', { en: 'Your private licensed guide (Mesut or Özlem) for 2 days in Istanbul', zh: '伊斯坦布尔两天专属持证导游（Mesut 或 Özlem）' }, 'privateGuide', 'privateTransport', 'mealsAsListed', 'support'],
    excluded: ['entranceTickets', 'cruiseTicket', 'drinks', 'tips', 'intlFlights'],
    hotels: [
      { city: 'istanbul', hotel: istHotel },
      { city: 'ephesus', hotel: ephHotel },
      { city: 'pamukkale', hotel: { en: 'Thermal hotel in Pamukkale or Karahayıt, or similar', zh: '棉花堡或卡拉哈耶特温泉酒店或同级' } },
    ],
    important: ['closedTopkapi', 'closedDolmabahce', perPersonTwo, 'dressCode'],
  },
];
