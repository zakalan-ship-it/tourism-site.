import type { L } from '../i18n/languages';
import type { Tour } from './types';

/**
 * Professional photo shoots (旅拍) in Cappadocia and Istanbul — very popular with Chinese travellers.
 * Run with partner photographers; PRICES ARE PLACEHOLDERS for the whole party (up to 4 people in the photos).
 */
const year = { from: '2026-12-08', to: '2027-12-31' };
const photographer: L = {
  en: 'Shot by a professional partner photographer; Mesut or Özlem can join to translate and plan the day.',
  zh: '由专业合作摄影师拍摄；Mesut 或 Özlem 可陪同翻译并安排行程。',
};
const delivery: L = {
  en: 'Edited photos are delivered online within 3–5 days; all unedited originals on request.',
  zh: '精修照片3–5天内在线交付；如需全部原片可提出。',
};
const balloonNote: L = {
  en: 'Balloons fly only in good weather and are confirmed the evening before. If they do not fly, we reshoot the next morning or switch to a valley or sunset shoot.',
  zh: '热气球仅在天气良好时起飞，于前一晚确认。如当天停飞，可改至次日清晨补拍，或改为山谷或日落拍摄。',
};
const outfits: L = {
  en: 'Dress hire: flowing dresses in many colours and sizes, plus men’s outfits',
  zh: '服装租赁：多色多尺码飘逸长裙及男士服装',
};

export const photoTours: Tour[] = [
  {
    slug: 'cappadocia-balloon-photo-shoot-terrace',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 220,
    priceUnit: 'group',
    maxGroup: 4,
    destinations: ['cappadocia'],
    departures: year,
    image: 'cappadocia-rooftop-red-dress',
    gallery: ['cap-balloon-basket', 'cap-rose-valley'],
    ledBy: photographer,
    title: {
      en: 'Cappadocia Balloon Photo Shoot on a Rooftop Terrace — Flying Dress at Sunrise',
      zh: '卡帕多奇亚热气球旅拍 · 日出露台飞裙写真',
    },
    summary: {
      en: 'The famous Cappadocia photo: you on a rooftop terrace in a flowing dress, a hundred balloons rising behind you at sunrise. Photographer, dress hire and edited photos included.',
      zh: '最经典的卡帕多奇亚大片：日出时分站在洞穴酒店露台上，身穿飘逸长裙，身后上百只热气球冉冉升起。含摄影师、服装租赁和精修照片。',
    },
    overview: {
      en: 'We book a terrace with the classic view over the fairy chimneys of Göreme or Uçhisar, choose your dress the day before and pick you up before dawn. Your photographer directs every pose, from the flying-dress shots to quiet portraits with a cup of Turkish tea. Couples, families, friends and solo travellers welcome; makeup and hair can be added.',
      zh: '我们预订能俯瞰格雷梅或乌奇希萨精灵烟囱的经典机位露台，前一天帮您挑好长裙，黎明前到酒店接您。摄影师全程指导姿势，从飞裙大片到手捧土耳其红茶的静谧写真。情侣、家庭、闺蜜和独自旅行都欢迎；可加化妆造型。',
    },
    highlights: [
      { en: 'Rooftop terrace with balloons rising behind you', zh: '露台机位，身后热气球升起' },
      { en: 'Flying-dress shots and portraits', zh: '飞裙大片与人像写真' },
      { en: '40+ edited photos', zh: '40张以上精修照片' },
      { en: 'Chinese- or English-speaking help on the day', zh: '当天可提供中文或英语协助' },
    ],
    itinerary: [
      {
        title: { en: 'Sunrise shoot (about 2–3 hours)', zh: '日出拍摄（约2–3小时）' },
        text: {
          en: 'The day before: choose your dress and colours. On the morning: pickup about an hour before sunrise, dressing at the terrace, then shooting as the balloons inflate and rise over the valleys. Back at your hotel in time for breakfast.',
          zh: '前一天：挑选长裙和颜色。拍摄当天：日出前约一小时接您，在露台换装，热气球充气升空时开拍，背景是层层山谷。拍完回酒店正好赶上早餐。',
        },
      },
    ],
    included: [
      { en: 'Professional photographer for about 2 hours', zh: '专业摄影师约2小时' },
      outfits,
      { en: 'Rooftop terrace with a balloon view', zh: '热气球景观露台' },
      { en: '40+ edited photos, delivered online', zh: '40张以上精修照片，在线交付' },
      'capPickup',
    ],
    excluded: [{ en: 'Makeup and hair (about $60, optional)', zh: '化妆造型（约60美元，自选）' }, { en: 'Balloon flight', zh: '热气球飞行' }, 'guideTips'],
    important: [balloonNote, delivery, { en: 'Price for up to 4 people in the photos; larger families on request.', zh: '价格含最多4人出镜；更多家庭成员价格另询。' }],
  },
  {
    slug: 'cappadocia-valley-photo-tour-with-photographer',
    category: 'nature',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 320,
    priceUnit: 'group',
    maxGroup: 4,
    destinations: ['cappadocia'],
    departures: year,
    image: 'cappadocia-photographer-couple',
    gallery: ['goreme', 'cappadocia'],
    ledBy: photographer,
    title: {
      en: 'Cappadocia Photo Tour with a Professional Photographer — Fairy Chimneys, Valleys & Sunset',
      zh: '卡帕多奇亚摄影师跟拍之旅 · 精灵烟囱、山谷与日落',
    },
    summary: {
      en: 'Half a day with a photographer and a private car at Cappadocia’s best photo spots: Love Valley, Paşabağ, Uçhisar Castle and a sunset over Red and Rose valleys.',
      zh: '专业摄影师和私人专车陪您半天，打卡卡帕多奇亚最佳机位：爱情谷、帕夏巴、乌奇希萨城堡，以及红谷与玫瑰谷日落。',
    },
    overview: {
      en: 'The best way to bring home travel photos of yourself, not only of the scenery. Your photographer knows where the light falls at each hour and plans the route to finish at the golden hour. Change outfits between stops; we carry your bags in the car.',
      zh: '把旅途中的自己带回家，而不只是风景。摄影师熟悉每个时段的光线，路线安排在黄金时刻收尾。景点之间可换装，行李放在车上。',
    },
    highlights: [
      { en: 'Love Valley and Paşabağ fairy chimneys', zh: '爱情谷与帕夏巴精灵烟囱' },
      { en: 'Uçhisar Castle viewpoint', zh: '乌奇希萨城堡观景台' },
      { en: 'Golden-hour sunset over Red and Rose valleys', zh: '红谷与玫瑰谷黄金时刻日落' },
      { en: '60+ edited photos', zh: '60张以上精修照片' },
    ],
    itinerary: [
      {
        title: { en: 'Afternoon to sunset (about 4 hours)', zh: '下午至日落（约4小时）' },
        text: {
          en: 'Hotel pickup in the afternoon. Shoot at Love Valley, Paşabağ and Uçhisar Castle, with outfit changes in between, then finish at a sunset viewpoint over Red and Rose valleys before the drive back.',
          zh: '下午酒店接您。在爱情谷、帕夏巴和乌奇希萨城堡拍摄，中间可换装，最后在红谷与玫瑰谷的日落观景点收尾，然后送回酒店。',
        },
      },
    ],
    included: [
      { en: 'Professional photographer for about 4 hours', zh: '专业摄影师约4小时' },
      'privateTransport',
      'capPickup',
      { en: '60+ edited photos, delivered online', zh: '60张以上精修照片，在线交付' },
    ],
    excluded: [{ en: 'Dress hire (about $40) and makeup (about $60), optional', zh: '服装租赁（约40美元）及化妆（约60美元），自选' }, 'entranceTickets', 'guideTips'],
    important: [delivery, { en: 'A sunrise balloon session can be added the same or next morning.', zh: '可在当天或次日清晨加拍日出热气球场。' }],
  },
  {
    slug: 'istanbul-rooftop-terrace-photo-shoot',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 220,
    priceUnit: 'group',
    maxGroup: 4,
    destinations: ['istanbul'],
    departures: year,
    image: 'rooftop-photo-shoot-red-dress',
    gallery: ['istanbul-blue-mosque', 'istanbul-skyline'],
    ledBy: photographer,
    title: {
      en: 'Istanbul Rooftop Terrace Photo Shoot — Blue Mosque & Hagia Sophia View, Flying Dress',
      zh: '伊斯坦布尔露台旅拍 · 蓝色清真寺与圣索菲亚背景飞裙写真',
    },
    summary: {
      en: 'Your own Istanbul postcard: a rooftop terrace in Sultanahmet with the domes and minarets of the Blue Mosque and Hagia Sophia behind you, at sunrise or sunset.',
      zh: '属于您的伊斯坦布尔明信片：在苏丹艾哈迈德区的屋顶露台上，以蓝色清真寺和圣索菲亚的穹顶与宣礼塔为背景，日出或日落时拍摄。',
    },
    overview: {
      en: 'We book a private rooftop with the classic view of the old city, bring a choice of flowing dresses and a professional photographer, and time the shoot for the softest light. Seagulls, domes and the Sea of Marmara in the background — the photo everyone asks about when you get home.',
      zh: '我们预订拥有经典老城景观的私人屋顶露台，准备多款飘逸长裙，安排专业摄影师，在光线最柔和的时刻拍摄。海鸥、穹顶和马尔马拉海作背景——回国后人人都会问您在哪拍的。',
    },
    highlights: [
      { en: 'Private rooftop with Blue Mosque and Hagia Sophia view', zh: '可看蓝色清真寺和圣索菲亚的私人露台' },
      { en: 'Sunrise or golden-hour sunset session', zh: '日出场或黄金时刻日落场' },
      { en: 'Flying-dress shots and couple portraits', zh: '飞裙大片与情侣写真' },
      { en: '40+ edited photos', zh: '40张以上精修照片' },
    ],
    itinerary: [
      {
        title: { en: 'Rooftop shoot (about 2 hours)', zh: '露台拍摄（约2小时）' },
        text: {
          en: 'Meet at the rooftop in Sultanahmet at sunrise or about 90 minutes before sunset. Change into your dress, then shoot with the mosques behind you as the light turns gold and the city lights come on.',
          zh: '日出时或日落前约90分钟在苏丹艾哈迈德区的露台会合。换上长裙，在金色光线洒落、城市灯火亮起时，以清真寺为背景拍摄。',
        },
      },
    ],
    included: [
      { en: 'Professional photographer for about 2 hours', zh: '专业摄影师约2小时' },
      outfits,
      { en: 'Rooftop terrace fee', zh: '露台场地费' },
      { en: '40+ edited photos, delivered online', zh: '40张以上精修照片，在线交付' },
    ],
    excluded: [{ en: 'Makeup and hair (about $60, optional)', zh: '化妆造型（约60美元，自选）' }, { en: 'Hotel transfer (we can add it)', zh: '酒店接送（可另加）' }, 'guideTips'],
    // VERIFY-PROMISE: free rescheduling in rain not yet confirmed with the photographer. See docs/05-cancellation-policy-draft.md.
    important: [delivery, { en: 'Price for up to 4 people in the photos. In rain we move the shoot to another day at no cost.', zh: '价格含最多4人出镜。如遇下雨可免费改期。' }],
  },
  {
    slug: 'istanbul-photo-shoot-balat-galata-bosphorus',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 380,
    priceUnit: 'group',
    maxGroup: 4,
    destinations: ['istanbul'],
    departures: year,
    image: 'balat-photo-shoot-blue-dress',
    gallery: ['istanbul-galata', 'ortakoy', 'istanbul-tram'],
    ledBy: photographer,
    title: {
      en: 'Istanbul Photo Shoot Tour with a Professional Photographer — Balat, Galata & the Bosphorus',
      zh: '伊斯坦布尔摄影师跟拍一日游 · 巴拉特、加拉塔与博斯普鲁斯',
    },
    summary: {
      en: 'Half a day with a photographer and private car at Istanbul’s favourite photo spots: colourful Balat, the Galata Tower streets, the red İstiklal tram and Ortaköy Mosque by the Bosphorus.',
      zh: '专业摄影师和私人专车陪您半天，打卡伊斯坦布尔最热门机位：彩色巴拉特、加拉塔塔老街、独立大街红色电车和博斯普鲁斯海边的奥塔科伊清真寺。',
    },
    overview: {
      en: 'The photo spots you see on Xiaohongshu, without the stress of finding them. Your photographer plans the route around the light and the crowds; the car carries your outfits so you can change between locations.',
      zh: '小红书上的热门机位，不用再费心寻找。摄影师根据光线和人流安排路线；服装放在车上，各景点之间可随时换装。',
    },
    highlights: [
      { en: 'Colourful houses and steep streets of Balat', zh: '巴拉特的彩色房屋与陡峭街道' },
      { en: 'Galata Tower and the İstiklal tram', zh: '加拉塔塔与独立大街电车' },
      { en: 'Ortaköy Mosque and the Bosphorus Bridge', zh: '奥塔科伊清真寺与博斯普鲁斯大桥' },
      { en: '60+ edited photos', zh: '60张以上精修照片' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul photo spots (about 4 hours)', zh: '伊斯坦布尔热门机位（约4小时）' },
        text: {
          en: 'Morning pickup and start in Balat while the streets are quiet. Continue to the Galata Tower and the İstiklal tram, then finish at Ortaköy Mosque by the Bosphorus, with time for a simit and tea between shots.',
          zh: '上午酒店接您，趁街道清静时从巴拉特开拍。随后到加拉塔塔和独立大街电车，最后在博斯普鲁斯海边的奥塔科伊清真寺收尾，中途可吃芝麻圈、喝红茶。',
        },
      },
    ],
    included: [
      { en: 'Professional photographer for about 4 hours', zh: '专业摄影师约4小时' },
      'carDriver',
      'hotelPickupDrop',
      { en: '60+ edited photos, delivered online', zh: '60张以上精修照片，在线交付' },
    ],
    excluded: [{ en: 'Dress hire (about $40) and makeup (about $60), optional', zh: '服装租赁（约40美元）及化妆（约60美元），自选' }, 'mealsExcluded', 'guideTips'],
    important: [delivery, { en: 'Add the rooftop terrace shoot at sunset to make a full photo day.', zh: '可加拍日落露台场，组成完整的旅拍一日。' }],
  },
];
