import type { Tour } from './types';
import { cappadociaTours } from './tours-cappadocia';
import { istanbulTours } from './tours-istanbul';
import { photoTours } from './tours-photo';
import { kusadasiTours } from './tours-kusadasi';
import { antalyaTours, pamukkaleTours } from './tours-pamukkale-antalya';
import { d400Tours, turkeyD400Tours } from './tours-d400';
import type { Lang } from '../i18n/languages';

/**
 * PRICES in US dollars (site.currency). The guide-only Istanbul days are WellXplore's rates
 * ($250 per day for up to 6 guests, 2 days $480). Other tours are still PLACEHOLDERS based on
 * 2026 market benchmarks — replace them with your own rates.
 * To add a tour, copy one object below. Its card, detail page and search entry are
 * generated automatically in every language.
 */
export const tours: Tour[] = [
  // ---- Core Istanbul day tours (guide $250/day; private car with driver +$200) ----
  {
    slug: 'istanbul-old-city-private-guide-day',
    featured: true,
    category: 'historical',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 250,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Topkapı closes on Tuesdays and the Grand Bazaar on Sundays.
    departures: { from: '2026-11-28', to: '2027-12-31', weekdays: [1, 3, 4, 5, 6] },
    image: 'istanbul-blue-mosque',
    gallery: ['ozlem-group-hippodrome', 'istanbul-hagia-sophia', 'topkapi'],
    title: { en: 'Istanbul Old City Walking Tour with a Private Guide', zh: '伊斯坦布尔老城徒步一日游 · 私人导游' },
    summary: {
      en: 'The Blue Mosque, the Hippodrome, Hagia Sophia, the Basilica Cistern, the Grand Bazaar and Topkapı Palace — on foot, with your own licensed guide.',
      zh: '蓝色清真寺、古竞技场、圣索菲亚、地下水宫、大巴扎和托普卡帕宫——由专属持证导游带您步行深度游览。',
    },
    overview: {
      en: 'All the great sights of the historic peninsula are within walking distance, so this day is on foot with Mesut or Özlem as your private guide, in English or Chinese. You buy your own tickets (we help you book them online in advance) and choose where to eat. No shopping stops, no group restaurants.',
      zh: '历史半岛的主要景点都在步行范围内，这一天由 Mesut 或 Özlem 担任您的私人导游，中英文讲解，全程步行。门票由您自行购买（我们协助提前在线预订），餐厅自由选择。不进购物店，不吃团餐。',
    },
    highlights: [
      { en: 'Blue Mosque and the ancient Hippodrome', zh: '蓝色清真寺与古竞技场' },
      { en: 'Hagia Sophia and the Basilica Cistern', zh: '圣索菲亚与地下水宫' },
      { en: 'Topkapı Palace, home of the sultans (Harem optional)', zh: '苏丹居所托普卡帕宫（后宫可选）' },
      { en: 'The Grand Bazaar — at your own pace', zh: '大巴扎——按您的节奏逛' },
    ],
    itinerary: [
      {
        title: { en: 'Historic peninsula on foot (about 8 hours)', zh: '历史半岛徒步游（约8小时）' },
        text: {
          en: 'Meet your guide at your hotel or in Sultanahmet around 09:00. Morning: the Blue Mosque (Sultanahmet Mosque), the Hippodrome with its Egyptian obelisk, Hagia Sophia and the Basilica Cistern. Lunch at a local restaurant of your choice. Afternoon: Topkapı Palace and its treasury (Harem optional), ending in the Grand Bazaar around 17:00.',
          zh: '约09:00在酒店或苏丹艾哈迈德区与导游会合。上午：蓝色清真寺（苏丹艾哈迈德清真寺）、竖立着埃及方尖碑的古竞技场、圣索菲亚和地下水宫。午餐自选本地餐厅。下午：托普卡帕宫及珍宝馆（后宫可选），约17:00在大巴扎结束行程。',
        },
      },
    ],
    included: ['guideDay', 'ticketAdvice', 'restaurantTips'],
    excluded: ['entranceTickets', 'mealsExcluded', 'guideTips'],
    important: ['closedTopkapi', 'hagiaSophiaVisit', 'dressCode', 'mosqueClosures', 'bigGroups'],
  },
  {
    slug: 'istanbul-bosphorus-private-car-tour',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Dolmabahçe closes on Mondays.
    departures: { from: '2026-11-28', to: '2027-12-31', weekdays: [2, 3, 4, 5, 6, 7] },
    image: 'dolmabahce',
    gallery: ['ortakoy', 'bosphorus-ferry', 'istanbul-tram'],
    title: { en: 'Bosphorus, Dolmabahçe & Ortaköy — Private Guide and Car', zh: '博斯普鲁斯、多尔玛巴赫切宫与奥塔科伊一日游 · 私人导游+专车' },
    summary: {
      en: 'Dolmabahçe Palace, a Bosphorus cruise between Europe and Asia, lunch in Ortaköy and a walk down İstiklal Street from Taksim — with your own guide and a private car.',
      zh: '多尔玛巴赫切宫、横跨欧亚的博斯普鲁斯游船、奥塔科伊午餐，再从塔克西姆漫步独立大街——专属导游+私人专车。',
    },
    overview: {
      en: 'Istanbul beyond the old city, without the hassle of getting around: a private car and driver take you along the Bosphorus while Mesut or Özlem guides you in English or Chinese. The sultans’ waterside palace, a cruise between two continents, the mosque under the bridge in Ortaköy and the busy heart of modern Istanbul.',
      zh: '老城之外的伊斯坦布尔，交通全程无忧：私人专车沿博斯普鲁斯海峡接送，由 Mesut 或 Özlem 中英文讲解。苏丹的水岸宫殿、横跨两大洲的游船、奥塔科伊大桥下的清真寺，以及现代伊斯坦布尔最热闹的中心。',
    },
    highlights: [
      { en: 'Dolmabahçe Palace and its gardens on the Bosphorus', zh: '博斯普鲁斯海峡畔的多尔玛巴赫切宫及花园' },
      { en: 'Bosphorus cruise between Europe and Asia', zh: '横跨欧亚的博斯普鲁斯游船' },
      { en: 'Ortaköy Mosque under the Bosphorus Bridge', zh: '博斯普鲁斯大桥下的奥塔科伊清真寺' },
      { en: 'Taksim Square and İstiklal Street', zh: '塔克西姆广场与独立大街' },
    ],
    itinerary: [
      {
        title: { en: 'Palace, Bosphorus and modern Istanbul (about 7–8 hours)', zh: '宫殿、海峡与现代伊斯坦布尔（约7–8小时）' },
        text: {
          en: 'Hotel pickup around 09:00. Morning: Dolmabahçe Palace and its gardens, then a Bosphorus cruise past palaces, fortresses and waterside mansions. Lunch in Ortaköy beside the mosque and the bridge, with time for photos and a stroll along the water. Afternoon: drive to Taksim Square and walk down İstiklal Street with its historic tram, arcades and side streets. Drop-off at your hotel around 16:30–17:00.',
          zh: '约09:00酒店接您。上午：参观多尔玛巴赫切宫及花园，随后乘船游览博斯普鲁斯海峡，欣赏沿岸宫殿、城堡和水岸别墅。午餐在奥塔科伊清真寺与大桥旁，留出拍照和海边漫步的时间。下午：驱车前往塔克西姆广场，沿独立大街漫步，看复古电车、老拱廊和小巷。约16:30–17:00送回酒店。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'ticketAdvice', 'restaurantTips'],
    excluded: ['entranceTickets', 'cruiseTicket', 'mealsExcluded', 'guideTips'],
    important: ['closedDolmabahceDay', 'dressCode', 'bigGroups'],
  },
  {
    slug: 'istanbul-express-private-car-tour',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Dolmabahçe closes on Mondays, the Spice Bazaar on Sundays.
    departures: { from: '2026-11-28', to: '2027-12-31', weekdays: [2, 3, 4, 5, 6] },
    image: 'spice-bazaar',
    gallery: ['istanbul-hagia-sophia', 'dolmabahce', 'spice-piles'],
    title: { en: 'Istanbul Express — Highlights in One Day with Private Guide and Car', zh: '伊斯坦布尔精华快线一日游 · 私人导游+专车' },
    summary: {
      en: 'Only one day in Istanbul? Hagia Sophia, the Basilica Cistern, Dolmabahçe Palace, a Bosphorus cruise and the Spice Bazaar — with your own guide and a private car.',
      zh: '只有一天时间？圣索菲亚、地下水宫、多尔玛巴赫切宫、博斯普鲁斯游船和香料市场——专属导游+私人专车，一天看遍精华。',
    },
    overview: {
      en: 'Made for travellers with a single day, a stopover or a cruise-ship visit. Your private car saves time between the old city and the Bosphorus, and Mesut or Özlem plans the order to avoid queues — guiding you in English or Chinese.',
      zh: '专为只有一天、转机停留或邮轮靠港的旅客设计。私人专车在老城与海峡之间节省时间，Mesut 或 Özlem 合理安排顺序避开排队，中英文讲解。',
    },
    highlights: [
      { en: 'Hagia Sophia and the Basilica Cistern', zh: '圣索菲亚与地下水宫' },
      { en: 'Dolmabahçe Palace and a Bosphorus cruise', zh: '多尔玛巴赫切宫与博斯普鲁斯游船' },
      { en: 'The Spice Bazaar — spices, Turkish delight and dried fruit', zh: '香料市场——香料、土耳其软糖与果干' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul’s highlights in one day (about 9 hours)', zh: '一天游遍伊斯坦布尔精华（约9小时）' },
        text: {
          en: 'Hotel pickup around 08:30. Start early at Hagia Sophia and the Basilica Cistern to beat the queues. Drive to Dolmabahçe Palace, then take a Bosphorus cruise between Europe and Asia, with lunch near the water in Beşiktaş. End the day in the Spice Bazaar at Eminönü for spices, Turkish delight and tea, with drop-off at your hotel around 17:30.',
          zh: '约08:30酒店接您。一早参观圣索菲亚和地下水宫，避开排队人潮。驱车前往多尔玛巴赫切宫，随后乘船畅游横跨欧亚的博斯普鲁斯海峡，午餐在贝西克塔什海边。最后逛埃米诺努的香料市场，品尝香料、土耳其软糖和红茶，约17:30送回酒店。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', 'ticketAdvice', 'restaurantTips'],
    excluded: ['entranceTickets', 'cruiseTicket', 'mealsExcluded', 'guideTips'],
    important: [{ en: 'Dolmabahçe Palace is closed on Mondays and the Spice Bazaar on Sundays — this tour runs Tuesday to Saturday.', zh: '多尔玛巴赫切宫周一闭馆，香料市场周日休市——此行程安排在周二至周六。' }, 'expressPace', 'hagiaSophiaVisit', 'dressCode', 'bigGroups'],
  },
  {
    slug: 'istanbul-photo-tour-private-car',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 450,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    departures: { from: '2026-11-28', to: '2027-12-31' },
    image: 'balat',
    gallery: ['ortakoy', 'istanbul-tram', 'arnavutkoy'],
    title: { en: 'Istanbul Photo Tour — Iconic Spots with Private Guide and Car', zh: '伊斯坦布尔摄影之旅 · 打卡经典机位 · 私人导游+专车' },
    summary: {
      en: 'Take as many photos as you like at Istanbul’s most iconic places and collect memories: rooftop views, Ortaköy, the İstiklal tram, Galata, Arnavutköy pier and colourful Balat.',
      zh: '在伊斯坦布尔最具代表性的地方尽情拍照，留下美好回忆：屋顶露台美景、奥塔科伊、独立大街电车、加拉塔、阿尔纳武特柯伊码头和彩色的巴拉特。',
    },
    overview: {
      en: 'A day planned around the camera, not the clock. Your private car takes you from one photo spot to the next and Mesut or Özlem knows the best angles, the best light and the quiet corners — and takes the photos of your whole group, so nobody is left out. Stay as long as you want at each stop. Guided in English or Chinese.',
      zh: '以镜头而非时间为中心安排的一天。私人专车带您从一个机位到下一个机位，Mesut 或 Özlem 熟知最佳角度、最美光线和安静角落——还会为全团拍合影，谁都不落下。每个地方想停多久就停多久。中英文讲解。',
    },
    highlights: [
      { en: 'Rooftop views over Hagia Sophia and the Blue Mosque from Seven Hills Restaurant', zh: '在七丘餐厅（Seven Hills）屋顶远眺圣索菲亚和蓝色清真寺' },
      { en: 'Ortaköy Mosque under the Bosphorus Bridge and the Arnavutköy pier', zh: '大桥下的奥塔科伊清真寺与阿尔纳武特柯伊码头' },
      { en: 'The red tram on İstiklal Street and the Galata Tower', zh: '独立大街的红色电车与加拉塔塔' },
      { en: 'The colourful houses of Balat', zh: '巴拉特的彩色房屋' },
    ],
    stops: [
      { name: { en: 'Seven Hills Restaurant terrace', zh: '七丘餐厅（Seven Hills）露台' }, text: { en: 'The classic rooftop shot: Hagia Sophia and the Blue Mosque side by side, with the sea behind.', zh: '经典屋顶机位：圣索菲亚与蓝色清真寺同框，背景是大海。' }, image: 'istanbul-hagia-sophia' },
      { name: { en: 'Ortaköy', zh: '奥塔科伊' }, text: { en: 'The baroque mosque right on the water, under the Bosphorus Bridge.', zh: '紧邻海水的巴洛克风格清真寺，就在博斯普鲁斯大桥下。' }, image: 'ortakoy' },
      { name: { en: '212 restaurant, Sirkeci', zh: '锡尔凯吉212餐厅' }, text: { en: 'A favourite photo stop in old Sirkeci, near the historic railway station.', zh: '锡尔凯吉老城区的人气拍照点，靠近历史悠久的火车站。' } },
      { name: { en: 'Konak Café', zh: 'Konak咖啡馆' }, text: { en: 'A café stop with Turkish coffee and a photogenic setting.', zh: '来一杯土耳其咖啡，环境很出片。' } },
      { name: { en: 'İstiklal Street tram', zh: '独立大街复古电车' }, text: { en: 'The red nostalgic tram rolling down Istanbul’s busiest street.', zh: '红色复古电车驶过伊斯坦布尔最热闹的街道。' }, image: 'istanbul-tram' },
      { name: { en: 'Galata', zh: '加拉塔' }, text: { en: 'Galata Tower and the steep, characterful streets around it.', zh: '加拉塔塔及周边充满特色的坡道老街。' }, image: 'istanbul-galata' },
      { name: { en: 'Barnathan Hotel', zh: 'Barnathan酒店' }, text: { en: 'A stylish stop for city views and portraits.', zh: '时尚的拍照点，适合拍城市风景和人像。' } },
      { name: { en: 'Arnavutköy pier', zh: '阿尔纳武特柯伊码头' }, text: { en: 'Wooden Ottoman mansions lining the Bosphorus — one of its prettiest villages.', zh: '博斯普鲁斯沿岸的奥斯曼木质宅邸——海峡最美的村落之一。' }, image: 'arnavutkoy' },
      { name: { en: 'Balat', zh: '巴拉特' }, text: { en: 'Steep lanes of colourful houses, old churches and cafés.', zh: '彩色房屋林立的坡道小巷、古老教堂和咖啡馆。' }, image: 'balat' },
    ],
    itinerary: [
      {
        title: { en: 'Nine photo stops (about 8 hours)', zh: '九个拍照点（约8小时）' },
        text: {
          en: 'Hotel pickup in the morning. Your guide sets the order to catch the best light and avoid the crowds: 1) the Seven Hills Restaurant terrace, 2) Ortaköy, 3) 212 restaurant in Sirkeci, 4) Konak Café, 5) the nostalgic tram on İstiklal Street, 6) Galata, 7) the Barnathan Hotel, 8) Arnavutköy pier and 9) Balat. Drop-off at your hotel in the evening.',
          zh: '上午酒店接您。导游会根据光线和人流安排顺序：1）七丘餐厅（Seven Hills）露台，2）奥塔科伊，3）锡尔凯吉212餐厅，4）Konak咖啡馆，5）独立大街复古电车，6）加拉塔，7）Barnathan酒店，8）阿尔纳武特柯伊码头，9）巴拉特。傍晚送回酒店。',
        },
      },
    ],
    included: ['guideDay', 'carDriver', 'hotelPickupDrop', { en: 'Photo help: best angles, and photos of your whole group', zh: '拍照协助：最佳角度，并为全团拍合影' }],
    excluded: [{ en: 'Food and drinks at the cafés, restaurants and terraces', zh: '咖啡馆、餐厅和露台的餐饮费用' }, 'guideTips'],
    important: [
      { en: 'Some terraces and cafés ask guests to order a drink or a meal — we choose a time when they are quiet.', zh: '部分露台和咖啡馆需要点一杯饮品或用餐——我们会选择人少的时段前往。' },
      { en: 'Want a professional photographer as well? Ask us when you inquire.', zh: '还想请专业摄影师跟拍？咨询时告诉我们即可。' },
      'bigGroups',
    ],
  },
  {
    slug: 'istanbul-street-food-tour',
    featured: true,
    category: 'food',
    type: 'group',
    days: 1,
    nights: 0,
    priceFrom: 129,
    maxGroup: 8,
    minTravellers: 3,
    destinations: ['istanbul'],
    departures: { from: '2027-01-15', to: '2027-12-31' },
    image: 'istanbul-street-food-night',
    gallery: ['baklava', 'food-lahmacun', 'food-dondurma'],
    title: { en: 'Istanbul Street Food Experience — Taste Istanbul Like a Local!', zh: '伊斯坦布尔街头美食之旅 · 像本地人一样品尝伊斯坦布尔' },
    summary: {
      en: 'Ten Istanbul tastes in one afternoon walk from Taksim down to Karaköy: simit, wet burger, stuffed mussels, kokoreç, Turkish coffee, Maraş ice cream, stone-oven lahmacun and pide, çiğ köfte and Güllüoğlu’s pistachio baklava.',
      zh: '从塔克西姆一路走到卡拉柯伊，一个下午尝遍伊斯坦布尔十大街头美味：芝麻圈、湿汉堡、米饭酿青口、烤羊肠卷、土耳其咖啡、马拉什拉丝冰淇淋、石窑肉末薄饼与船形披萨、辣味碎麦团，以及 Güllüoğlu 的开心果千层蜜饼。',
    },
    overview: {
      en: 'Istanbul tells its story through food. On this walk Mesut or Özlem takes you from the hilltop at Taksim, along İstiklal Street and through the old fish market, past Galata Tower and down to the Karaköy waterfront — stopping at historic food shops, stone ovens and the street carts locals queue at. Every stop is a small tasting, not a full meal, so you can try ten specialities and still enjoy each one. Your guide explains what is in each dish, how it is made and the story behind it, in Mandarin or English, and helps with photos along the way. The route is all downhill, with two sit-down rests. No shopping stops.',
      zh: '伊斯坦布尔的故事，藏在它的美食里。Mesut 或 Özlem 将带您从山顶的塔克西姆出发，沿独立大街穿过老鱼市，经过加拉塔塔，一路走到卡拉柯伊海边——沿途探访百年老店、石窑烤炉和本地人排队的街头小摊。每一站都是小份品尝而不是正餐，十种美味都能尝到、每一口都能好好享受。导游用中文讲解每道菜的食材、做法和背后的故事，并沿途帮您拍照。全程下坡，中途两次坐下休息，全程无购物店。',
    },
    highlights: [
      { en: '10 tastings: from simit and wet burger to kokoreç, mussels and pistachio baklava', zh: '十道品尝：从芝麻圈、湿汉堡到烤羊肠卷、酿青口和开心果千层蜜饼' },
      { en: 'Turkish coffee in a tiny historic café and stretchy Maraş ice cream', zh: '在百年小咖啡馆品土耳其咖啡，尝能拉丝的马拉什冰淇淋' },
      { en: 'Lahmacun and pide straight from a stone oven', zh: '石窑现烤的肉末薄饼和船形披萨' },
      { en: 'İstiklal Street, the old fish market, Galata Tower and Karaköy — all downhill', zh: '独立大街、老鱼市、加拉塔塔和卡拉柯伊——全程下坡' },
      { en: 'Guided in Mandarin or English, with a Chinese food card to keep', zh: '中文或英文讲解，附赠中文美食卡' },
    ],
    stops: [
      { name: { en: 'Simit & Turkish tea — Taksim Square', zh: '芝麻圈与土耳其红茶 · 塔克西姆广场' }, image: 'food-simit', text: { en: 'Start like an Istanbulite: a warm sesame ring from a red street cart and tea in a tulip glass. About 20 min.', zh: '像本地人一样开始一天：红色小推车上的热芝麻圈，配郁金香杯里的红茶。约20分钟。' } },
      { name: { en: 'Islak hamburger — Kızılkayalar, Taksim', zh: '湿汉堡 · Taksim 的 Kızılkayalar' }, image: 'food-islak', text: { en: 'Istanbul’s famous “wet burger”: a small bun steamed in garlicky tomato sauce, a legend of Taksim nights. About 15 min.', zh: '伊斯坦布尔著名的"湿汉堡"：小面包在蒜香番茄酱里蒸软，是塔克西姆夜生活的传奇。约15分钟。' } },
      { name: { en: 'Roasted chestnuts or street corn — İstiklal Street', zh: '烤栗子或烤玉米 · 独立大街' }, image: 'food-chestnut', text: { en: 'Chestnuts in the cold months, corn in summer — shared from a street cart while the red nostalgic tram passes by.', zh: '冬天吃烤栗子，夏天吃玉米——在街头小推车前分享，看红色复古电车驶过。' } },
      { name: { en: 'Midye dolma — the old fish market', zh: '米饭酿青口 · 老鱼市' }, image: 'food-midye', text: { en: 'Mussels stuffed with spiced rice: use one half of the shell as a spoon and squeeze lemon on top. From a busy shop with fresh stock.', zh: '贻贝里塞满香料米饭：用半片壳当勺子，挤上柠檬一口吃掉。只选新鲜、客流量大的店。' } },
      { name: { en: 'Kokoreç — the old fish market (optional)', zh: '烤羊肠卷 · 老鱼市（可选）' }, image: 'food-kokorec', text: { en: 'Lamb offal grilled slowly over charcoal, chopped with spices into bread — the locals’ favourite late-night snack. Always optional.', zh: '羊杂在炭火上慢烤，加香料剁碎夹进面包——本地人最爱的深夜小吃。可自由选择是否品尝。' } },
      { name: { en: 'Turkish coffee — Mandabatmaz', zh: '土耳其咖啡 · Mandabatmaz' }, image: 'food-coffee', text: { en: 'A tiny café famous for coffee so thick “even a water buffalo wouldn’t sink” — that’s its name. With lokum and a cup-reading story.', zh: '一家小小的老咖啡馆，以"浓到水牛都沉不下去"闻名——这就是它名字的意思。配土耳其软糖，听咖啡渣算命的故事。' } },
      { name: { en: 'Maraş ice cream — MADO', zh: '马拉什拉丝冰淇淋 · MADO' }, image: 'food-dondurma', text: { en: 'Chewy, stretchy ice cream made with salep (orchid root) and mastic, cut with a knife. A sit-down break. About 25 min.', zh: '加了兰花根粉和乳香的冰淇淋，有嚼劲、能拉丝，要用刀切。坐下来休息一下。约25分钟。' } },
      { name: { en: 'Tünel & Galata Tower', zh: '地下缆车站与加拉塔塔' }, image: 'istanbul-galata', text: { en: 'A photo stop: the 1875 Tünel funicular, one of the world’s oldest underground railways, and the medieval Galata Tower.', zh: '拍照时间：1875年开通的地下缆车（世界最古老的地铁之一）和中世纪的加拉塔塔。' } },
      { name: { en: 'Lahmacun — stone oven in Tophane', zh: '肉末薄饼 · 托普哈内石窑' }, image: 'food-lahmacun', text: { en: 'Paper-thin dough with minced meat, peppers and spices, baked in seconds. Roll it with parsley and lemon. Sit-down stop with ayran.', zh: '薄如纸的面饼铺上肉末、辣椒和香料，几秒钟就烤好。卷上欧芹、挤上柠檬吃。坐下来配土耳其咸酸奶。' } },
      { name: { en: 'Pide — fresh from the oven', zh: '船形披萨 · 石窑现烤' }, image: 'food-pide', text: { en: 'Boat-shaped flatbread with cheese or meat, crisp edges and a soft middle, shared for the table.', zh: '船形面饼配奶酪或肉馅，边脆心软，全桌分享。' } },
      { name: { en: 'Çiğ köfte — Karaköy', zh: '辣味碎麦团 · 卡拉柯伊' }, image: 'food-cigkofte', text: { en: 'Spicy bulgur kneaded with pepper paste, wrapped in lettuce with lemon and pomegranate molasses. Meat-free.', zh: '碎小麦与辣椒酱揉制而成，包生菜、挤柠檬、淋石榴糖浆。不含肉。' } },
      { name: { en: 'Pistachio baklava — Karaköy Güllüoğlu', zh: '开心果千层蜜饼 · Karaköy Güllüoğlu' }, image: 'baklava', text: { en: 'The grand finale by the sea: dozens of paper-thin layers and bright green pistachio, with tea or Turkish coffee.', zh: '海边的压轴甜点：几十层薄如纸的酥皮和翠绿开心果，配红茶或土耳其咖啡。' } },
    ],
    itinerary: [
      {
        title: { en: 'Taksim to Karaköy, ten tastings (about 5.5 hours)', zh: '塔克西姆到卡拉柯伊，十道品尝（约5.5小时）' },
        text: {
          en: 'Meet your guide at 11:00 at the Republic Monument on Taksim Square. Simit and tea, then the wet burger at Taksim. Walk down İstiklal Street with chestnuts or corn to the old fish market for stuffed mussels and kokoreç with ayran. Turkish coffee at Mandabatmaz and Maraş ice cream at MADO near Tünel, then photos at Galata Tower. Continue downhill to a stone-oven bakery in Tophane for lahmacun and pide, taste çiğ köfte in Karaköy and finish with pistachio baklava at Karaköy Güllüoğlu around 16:30, a few minutes from the Karaköy tram and ferry piers.',
          zh: '11:00 在塔克西姆广场共和国纪念碑与导游会合。先吃芝麻圈配红茶，再尝塔克西姆的湿汉堡。沿独立大街边走边吃烤栗子或玉米，来到老鱼市品尝酿青口和烤羊肠卷，配土耳其咸酸奶。在 Mandabatmaz 喝土耳其咖啡，在地下缆车站附近的 MADO 吃马拉什冰淇淋，然后在加拉塔塔拍照。继续下坡到托普哈内的石窑老店吃肉末薄饼和船形披萨，在卡拉柯伊尝辣味碎麦团，约16:30 在 Karaköy Güllüoğlu 以开心果千层蜜饼收尾，步行几分钟即到卡拉柯伊电车站和码头。',
        },
        meals: ['L'],
      },
    ],
    included: [
      { en: 'Your licensed guide (Mesut or Özlem) in Mandarin or English, about 5.5 hours', zh: '持证导游（Mesut 或 Özlem）中文或英文讲解，约5.5小时' },
      { en: 'All 10 food tastings listed above (small, shared portions)', zh: '上述全部十道美食品尝（小份、分享式）' },
      { en: 'Drinks with the tastings: Turkish tea, Turkish coffee, ayran and bottled water', zh: '品尝配饮：土耳其红茶、土耳其咖啡、土耳其咸酸奶和瓶装水' },
      { en: 'A Chinese / English food card to keep, with names and allergens', zh: '中英文美食卡（含菜名和过敏原），可带走留念' },
      { en: 'Photo help at the best spots along the way', zh: '沿途最佳机位拍照协助' },
    ],
    excluded: [
      { en: 'Hotel pickup and drop-off (meeting point: Taksim Square)', zh: '酒店接送（集合地点：塔克西姆广场）' },
      { en: 'Extra food, alcoholic drinks and anything you buy for yourself', zh: '额外加点的食物、酒精饮品及个人消费' },
      'guideTips',
    ],
    important: [
      { en: 'Starts 11:00 at Taksim Square, ends about 16:30 in Karaköy. Small group 3–8 guests; private tours from $420 for 2 guests (+$90 per extra guest, up to 6), any start time.', zh: '11:00 在塔克西姆广场出发，约16:30 在卡拉柯伊结束。小团3–8人；私人团2人起420美元（每增加1人加90美元，最多6人），出发时间可自选。' },
      { en: 'Come hungry — have a light breakfast. Portions are small and shared, and you can skip or swap any tasting.', zh: '请空腹前来，早餐少吃一点。每份都是小份分享，任何一道都可以不吃或更换。' },
      { en: 'Allergens on this tour: gluten, pistachio and other nuts, sesame, milk, molluscs (mussels), chilli. Tell us about allergies and diets when you book.', zh: '本行程含以下过敏原：麸质、开心果及其他坚果、芝麻、乳制品、贝类（青口）、辣椒。如有过敏或饮食禁忌，请在预订时告知。' },
      { en: 'Vegetarian? We swap the burger, mussels, kokoreç and lahmacun for cheese pide and other meat-free tastings. No pork is served on this tour.', zh: '素食者：我们会将汉堡、青口、羊肠卷和肉末薄饼换成奶酪船形披萨等素食。本行程不含猪肉。' },
      { en: 'Food safety first: mussels come only from busy shops with fresh, chilled stock, and kokoreç is grilled to order. In hot summer weather your guide may replace the mussels with another tasting.', zh: '食品安全第一：青口只选客流量大、冷藏新鲜的店，羊肠卷现点现烤。夏季高温时，导游可能将青口换成其他美食。' },
      { en: 'About 3 km of walking, all downhill, on cobbles and some steep streets — wear comfortable shoes. Not suitable for wheelchairs. Chestnuts are sold in the cold months, corn in the warm months.', zh: '步行约3公里，全程下坡，有石板路和陡坡，请穿舒适的鞋。不适合轮椅。烤栗子在冬季供应，玉米在夏季供应。' },
      { en: 'Venues can change: if a shop is closed on the day, your guide goes to an equally good one nearby.', zh: '店铺可能有变动：如当天某家店休息，导游会安排附近同样优质的店。' },
    ],
  },
  ...istanbulTours,
  ...photoTours,
  ...kusadasiTours,
  ...pamukkaleTours,
  ...antalyaTours,
  ...d400Tours,
  ...turkeyD400Tours,
  // ---- Cappadocia day tours (run with licensed partner guides based in Cappadocia) ----
  {
    slug: 'cappadocia-red-tour',
    category: 'cultural',
    type: 'group',
    days: 1,
    nights: 0,
    priceFrom: 60,
    maxGroup: 15,
    destinations: ['cappadocia'],
    departures: { from: '2026-12-02', to: '2027-12-31' },
    image: 'goreme-open-air-group',
    gallery: ['cappadocia-balloons', 'cappadocia'],
    ledBy: { en: 'Run daily with our trusted licensed partner guides in Cappadocia.', zh: '每日出发，由我们信赖的卡帕多奇亚当地持证合作导游带领。' },
    title: { en: 'Cappadocia Red Tour (North) — Small-Group Day Tour', zh: '卡帕多奇亚红线一日游（北线）· 小团' },
    summary: {
      en: 'Uçhisar Castle, the Göreme Open-Air Museum, Love Valley, Avanos pottery, Imagination Valley and Paşabağ — the classic first day in Cappadocia.',
      zh: '乌奇希萨城堡、格雷梅露天博物馆、爱情谷、阿瓦诺斯陶艺、想象谷和帕夏巴——卡帕多奇亚经典第一天。',
    },
    overview: {
      en: 'The most popular day tour in Cappadocia: rock-cut churches with Byzantine frescoes, the region’s highest viewpoint and its most famous fairy chimneys, with lunch and entrance fees included. Small groups, a licensed guide and no shopping stops.',
      zh: '卡帕多奇亚最受欢迎的一日游：拜占庭壁画岩洞教堂、区域最高观景点和最著名的精灵烟囱，含午餐和门票。小团出行，持证导游，不进购物店。',
    },
    highlights: [
      { en: 'Uçhisar Castle viewpoint', zh: '乌奇希萨城堡观景台' },
      { en: 'Göreme Open-Air Museum (UNESCO)', zh: '格雷梅露天博物馆（世界遗产）' },
      { en: 'Love Valley, Imagination Valley and Paşabağ fairy chimneys', zh: '爱情谷、想象谷与帕夏巴精灵烟囱' },
      { en: 'Pottery demonstration in Avanos', zh: '阿瓦诺斯陶艺表演' },
    ],
    itinerary: [
      {
        title: { en: 'North Cappadocia (about 7 hours, 09:30–16:30)', zh: '卡帕多奇亚北部（约7小时，09:30–16:30）' },
        text: {
          en: 'Hotel pickup around 09:30. Uçhisar Castle viewpoint, the Göreme Open-Air Museum and its frescoed cave churches, and Love Valley. Lunch at a local restaurant in Avanos, followed by a pottery demonstration. Afternoon: Imagination (Devrent) Valley and Paşabağ (Monks Valley). Back at your hotel around 16:30.',
          zh: '约09:30酒店接您。乌奇希萨城堡观景台、格雷梅露天博物馆及壁画岩洞教堂、爱情谷。在阿瓦诺斯当地餐厅午餐，随后观看陶艺表演。下午游览想象谷（德夫伦特谷）和帕夏巴（修士谷）。约16:30送回酒店。',
        },
        meals: ['L'],
      },
    ],
    included: ['capPickup', 'capGuideGroup', 'transport', 'capEntrances', 'capLunch'],
    excluded: ['drinks', 'tips', 'capBalloonExtra'],
    important: ['capNoShopping', 'walking', 'capSeason'],
  },
  {
    slug: 'cappadocia-green-tour',
    category: 'nature',
    type: 'group',
    days: 1,
    nights: 0,
    priceFrom: 65,
    maxGroup: 15,
    destinations: ['cappadocia'],
    departures: { from: '2026-12-02', to: '2027-12-31' },
    image: 'ihlara-valley-walk',
    gallery: ['goreme', 'cappadocia-balloons'],
    ledBy: { en: 'Run daily with our trusted licensed partner guides in Cappadocia.', zh: '每日出发，由我们信赖的卡帕多奇亚当地持证合作导游带领。' },
    title: { en: 'Cappadocia Green Tour (South) — Underground City & Ihlara Valley', zh: '卡帕多奇亚绿线一日游（南线）· 地下城与厄赫拉热峡谷' },
    summary: {
      en: 'Göreme Panorama, an underground city, a 4 km walk through Ihlara Valley, lunch by the river, Selime Monastery and Pigeon Valley.',
      zh: '格雷梅全景台、地下城、厄赫拉热峡谷4公里徒步、河畔午餐、塞利梅修道院和鸽子谷。',
    },
    overview: {
      en: 'Below and beyond the fairy chimneys: explore an underground city carved eight levels deep, walk the green canyon of Ihlara Valley past rock churches, and visit the vast rock-cut Selime Monastery. Lunch and entrance fees included; no shopping stops.',
      zh: '精灵烟囱之外的卡帕多奇亚：探访深达八层的地下城，沿厄赫拉热绿色峡谷徒步经过岩石教堂，参观宏伟的塞利梅岩凿修道院。含午餐和门票，不进购物店。',
    },
    highlights: [
      { en: 'Derinkuyu or Kaymaklı Underground City', zh: '代林库尤或凯马克利地下城' },
      { en: 'Ihlara Valley walk (about 4 km, easy)', zh: '厄赫拉热峡谷徒步（约4公里，轻松）' },
      { en: 'Selime Monastery', zh: '塞利梅修道院' },
      { en: 'Göreme Panorama and Pigeon Valley', zh: '格雷梅全景台与鸽子谷' },
    ],
    itinerary: [
      {
        title: { en: 'South Cappadocia (about 8 hours, 09:30–17:30)', zh: '卡帕多奇亚南部（约8小时，09:30–17:30）' },
        text: {
          en: 'Hotel pickup around 09:30. Göreme Panorama, then an underground city (Derinkuyu or Kaymaklı). Drive to Ihlara Valley for an easy 4 km walk along the river past rock-cut churches, with lunch by the water in Belisırma. Afternoon: Selime Monastery, then Pigeon Valley on the way back. At your hotel around 17:30.',
          zh: '约09:30酒店接您。先到格雷梅全景台，随后参观地下城（代林库尤或凯马克利）。驱车前往厄赫拉热峡谷，沿河轻松徒步约4公里，途经岩凿教堂，在贝利瑟尔马河边午餐。下午参观塞利梅修道院，返程途经鸽子谷。约17:30回到酒店。',
        },
        meals: ['L'],
      },
    ],
    included: ['capPickup', 'capGuideGroup', 'transport', 'capEntrances', 'capLunch'],
    excluded: ['drinks', 'tips', 'capBalloonExtra'],
    important: ['capNoShopping', 'walking', 'capSeason'],
  },
  {
    slug: 'cappadocia-private-guide-car-day',
    category: 'cultural',
    type: 'private',
    days: 1,
    nights: 0,
    priceFrom: 300,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['cappadocia'],
    departures: { from: '2026-12-02', to: '2027-12-31' },
    image: 'cappadocia-private-van',
    gallery: ['goreme', 'cappadocia'],
    ledBy: { en: 'A licensed partner guide based in Cappadocia; Mesut or Özlem can travel with you from Istanbul on request (travel costs extra).', zh: '由卡帕多奇亚当地持证合作导游带领；如需 Mesut 或 Özlem 从伊斯坦布尔陪同，可另行报价（差旅费另计）。' },
    title: { en: 'Private Cappadocia Day — Your Own Guide and Car', zh: '卡帕多奇亚私人一日游 · 专属导游+专车' },
    summary: {
      en: 'Design your own day: the Red and Green tour highlights, hidden valleys or photo spots — with a private guide and car, just for your party.',
      zh: '自选行程：红线、绿线精华、隐秘山谷或拍照点——专属导游和专车，只为您一行人服务。',
    },
    overview: {
      en: 'For families, couples and photographers who prefer their own pace. Mix the best of the north and south of Cappadocia, add a valley walk or sunset viewpoint, and skip what doesn’t interest you. Your guide speaks English or Chinese.',
      zh: '适合喜欢自己节奏的家庭、情侣和摄影爱好者。自由组合卡帕多奇亚南北精华，加入山谷徒步或日落观景，跳过不感兴趣的景点。导游可讲中文或英语。',
    },
    highlights: [
      { en: 'Your choice of stops and timing', zh: '景点与时间自由安排' },
      { en: 'Private guide and car, up to 6 guests', zh: '专属导游+专车，最多6人' },
      { en: 'Ideal for photos at sunrise or sunset', zh: '适合日出或日落拍照' },
    ],
    itinerary: [
      {
        title: { en: 'Your private day (about 8 hours)', zh: '您的私人行程（约8小时）' },
        text: {
          en: 'Pickup at a time that suits you. A popular plan: Uçhisar Castle, Göreme Open-Air Museum, Paşabağ and Devrent Valley in the morning; lunch; then Kaymaklı Underground City and a sunset viewpoint over Red and Rose valleys. We adapt the route to your interests.',
          zh: '按您方便的时间接您。常见安排：上午乌奇希萨城堡、格雷梅露天博物馆、帕夏巴和德夫伦特谷；午餐后参观凯马克利地下城，傍晚在红谷与玫瑰谷观赏日落。行程可按您的兴趣调整。',
        },
      },
    ],
    included: ['capGuidePrivate', 'privateTransport', 'capPickup'],
    excluded: ['entranceTickets', 'mealsExcluded', 'capBalloonExtra', 'guideTips'],
    important: ['capNoShopping', 'bigGroups'],
  },
  ...cappadociaTours,
  {
    slug: 'istanbul-2-day-private-guide',
    featured: true,
    category: 'cultural',
    type: 'private',
    days: 2,
    nights: 0,
    priceFrom: 480,
    priceUnit: 'group',
    maxGroup: 6,
    destinations: ['istanbul'],
    // Day 1 cannot be Tuesday (Topkapı); day 2 cannot be Sunday (Grand Bazaar) or Monday (Dolmabahçe).
    departures: { from: '2026-11-18', to: '2027-12-30', weekdays: [1, 3, 4, 5] },
    image: 'istanbul-hagia-sophia',
    gallery: ['topkapi', 'bosphorus-ferry', 'istanbul-galata'],
    title: { en: 'Istanbul in 2 Days — Private Guide', zh: '伊斯坦布尔两日游 · 私人中文导游' },
    summary: {
      en: 'Day 1: Topkapı Palace, Hagia Sophia, the Hippodrome, the Blue Mosque and the Basilica Cistern. Day 2: the Grand Bazaar, a Bosphorus boat tour, Dolmabahçe Palace, İstiklal Street and Galata — with your own licensed guide, in English or Chinese.',
      zh: '第一天：托普卡帕宫、圣索菲亚、古竞技场、蓝色清真寺和地下水宫；第二天：大巴扎、博斯普鲁斯海峡游船、多尔玛巴赫切宫、独立大街和加拉塔——专属持证中文导游全程陪同。',
    },
    overview: {
      en: 'The two days most of our guests ask for. Mesut or Özlem guides you privately in English or Chinese, you buy your own tickets (we help you book them in advance) and eat where you like. We move by tram, ferry and on foot — the way locals do — and keep the pace comfortable. $480 for both days instead of $500.',
      zh: '我们的中文客人最常预订的两日行程。Mesut 或 Özlem 全程中文私人讲解，门票自行购买（我们协助提前预订），餐厅自由选择。我们像本地人一样乘电车、渡轮并步行游览，节奏舒适。两天合计480美元（原价500美元）。',
    },
    highlights: [
      { en: 'Topkapı Palace, Hagia Sophia and the Basilica Cistern', zh: '托普卡帕宫、圣索菲亚与地下水宫' },
      { en: 'The Hippodrome and the Blue Mosque', zh: '古竞技场与蓝色清真寺' },
      { en: 'Grand Bazaar and a Bosphorus boat tour', zh: '大巴扎与博斯普鲁斯海峡游船' },
      { en: 'Dolmabahçe Palace, İstiklal Street and Galata Tower', zh: '多尔玛巴赫切宫、独立大街与加拉塔塔' },
    ],
    itinerary: [
      {
        title: { en: 'Day 1: The historic peninsula (about 8 hours)', zh: '第一天：历史半岛（约8小时）' },
        text: {
          en: 'Morning at Topkapı Palace, home of the Ottoman sultans (Harem optional), then Hagia Sophia next door. Lunch at a local restaurant of your choice. Afternoon: the Hippodrome with its Egyptian obelisk, the Blue Mosque (Sultanahmet Mosque) and the underground Basilica Cistern.',
          zh: '上午参观奥斯曼苏丹的居所托普卡帕宫（后宫可选），随后游览近旁的圣索菲亚。午餐自选本地餐厅。下午：竖立着埃及方尖碑的古竞技场、蓝色清真寺（苏丹艾哈迈德清真寺）和地下水宫。',
        },
      },
      {
        title: { en: 'Day 2: Bazaar, Bosphorus and Beyoğlu (about 8 hours)', zh: '第二天：大巴扎、博斯普鲁斯与贝伊奥卢（约8小时）' },
        text: {
          en: 'Morning in the Grand Bazaar, then walk down to Eminönü for a Bosphorus boat tour between Europe and Asia. Afternoon: Dolmabahçe Palace on the water, then up to Taksim and a walk along İstiklal Street with its historic tram, ending at Galata Tower and the old streets of Galata.',
          zh: '上午逛大巴扎，随后步行至埃米诺努乘船游览横跨欧亚的博斯普鲁斯海峡。下午参观水岸的多尔玛巴赫切宫，再前往塔克西姆，沿独立大街漫步看复古电车，最后到达加拉塔塔和加拉塔老街区。',
        },
      },
    ],
    included: ['guide2d', 'ticketAdvice', 'transportGuidance', 'restaurantTips'],
    excluded: ['entranceTickets', 'cruiseTicket', 'mealsExcluded', 'publicTransport', 'guideTips'],
    important: [{ en: 'Topkapı Palace is closed on Tuesdays, the Grand Bazaar on Sundays and Dolmabahçe Palace on Mondays — so this tour starts on a Monday, Wednesday, Thursday or Friday.', zh: '托普卡帕宫周二闭馆，大巴扎周日休市，多尔玛巴赫切宫周一闭馆——因此本行程请于周一、周三、周四或周五出发。' }, 'hagiaSophiaVisit', 'dressCode', 'extraGuests'],
  },
  {
    slug: 'istanbul-highlights-4-days',
    category: 'cultural',
    type: 'group',
    days: 4,
    nights: 3,
    priceFrom: 870,
    maxGroup: 10,
    destinations: ['istanbul'],
    departures: { from: '2026-11-15', to: '2027-12-20' },
    image: 'istanbul-blue-mosque',
    gallery: ['istanbul-hagia-sophia', 'bosphorus', 'grand-bazaar'],
    offer: { discount: 10, validUntil: '2027-02-28' },
    title: { en: 'Istanbul Highlights', zh: '伊斯坦布尔精华游' },
    summary: {
      en: 'Hagia Sophia, Topkapı Palace, a Bosphorus cruise and the bazaars in four relaxed days.',
      zh: '四天轻松游览圣索菲亚大教堂、托普卡帕宫、博斯普鲁斯游船和各大集市。',
    },
    overview: {
      en: 'The perfect first visit to Istanbul. Stay in the heart of the old city and explore its Byzantine and Ottoman landmarks with an expert guide, cruise between Europe and Asia, and keep a free afternoon for the bazaars or a hammam.',
      zh: '初访伊斯坦布尔的理想之选。入住老城中心，在专业导游带领下探访拜占庭与奥斯曼地标，乘船穿行于欧亚之间，并留出一个自由的下午逛集市或体验土耳其浴。',
    },
    highlights: [
      { en: 'Hagia Sophia and the Blue Mosque', zh: '圣索菲亚大教堂与蓝色清真寺' },
      { en: 'Topkapı Palace and Basilica Cistern', zh: '托普卡帕宫与地下水宫' },
      { en: 'Bosphorus cruise between two continents', zh: '横跨两大洲的博斯普鲁斯游船' },
      { en: 'Grand Bazaar and Spice Bazaar', zh: '大巴扎与香料市场' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival in Istanbul', zh: '抵达伊斯坦布尔' },
        text: {
          en: 'Our driver meets you at the airport and takes you to your hotel in the old city. The rest of the day is free — a stroll to the Hippodrome at sunset is a lovely start.',
          zh: '司机在机场迎接并送您前往老城酒店。其余时间自由活动——日落时漫步至竞技场广场是个美好的开始。',
        },
      },
      {
        title: { en: 'Old City: Hagia Sophia, Blue Mosque & Topkapı', zh: '老城：圣索菲亚、蓝色清真寺与托普卡帕宫' },
        text: {
          en: 'A full day with your guide: Hagia Sophia, the Blue Mosque, the Hippodrome, the Basilica Cistern and Topkapı Palace with its treasury. Lunch at a traditional restaurant.',
          zh: '与导游共度一整天：圣索菲亚大教堂、蓝色清真寺、竞技场广场、地下水宫以及托普卡帕宫及其珍宝馆。在传统餐厅享用午餐。',
        },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Bosphorus cruise & Spice Bazaar', zh: '博斯普鲁斯游船与香料市场' },
        text: {
          en: 'Morning visit to the Spice Bazaar and the Süleymaniye Mosque, then a cruise along the Bosphorus past palaces, fortresses and wooden mansions. Free afternoon for the Grand Bazaar.',
          zh: '上午参观香料市场和苏莱曼尼耶清真寺，随后乘船游览博斯普鲁斯海峡，沿途欣赏宫殿、城堡和木制别墅。下午自由逛大巴扎。',
        },
        meals: ['B'],
      },
      {
        title: { en: 'Departure', zh: '离开' },
        text: {
          en: 'Breakfast and free time until your private transfer to the airport.',
          zh: '早餐后自由活动，随后专车送往机场。',
        },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'guide', 'transport', 'entrances', 'cruise', 'support'],
    excluded: ['intlFlights', 'visa', 'tips', 'drinks', 'optional', 'cityTax'],
    hotels: [
      { city: 'istanbul', hotel: { en: 'Boutique 4★ hotel in Sultanahmet, or similar', zh: '苏丹艾哈迈德区四星精品酒店或同级' } },
    ],
    important: ['passport', 'dressCode', 'mosqueClosures', 'priceSeason'],
  },
  {
    slug: 'istanbul-cappadocia-6-days',
    category: 'cultural',
    type: 'group',
    days: 6,
    nights: 5,
    priceFrom: 1530,
    maxGroup: 10,
    destinations: ['istanbul', 'cappadocia'],
    departures: { from: '2026-11-15', to: '2027-12-20', weekdays: [1, 3, 5, 6] },
    image: 'cappadocia-balloons',
    gallery: ['goreme', 'istanbul-galata', 'bosphorus'],
    title: { en: 'Istanbul & Cappadocia', zh: '伊斯坦布尔与卡帕多奇亚' },
    summary: {
      en: 'Three days in Istanbul, a short flight, then fairy chimneys, cave churches and a chance to fly at dawn.',
      zh: '伊斯坦布尔三天，短途飞行后探访精灵烟囱、岩洞教堂，还有机会在黎明乘热气球升空。',
    },
    overview: {
      en: 'Türkiye’s two most-loved destinations in one week. Explore Istanbul’s great monuments, then fly to Cappadocia to stay in a cave hotel and explore valleys, underground cities and rock-cut churches.',
      zh: '一周游遍土耳其最受欢迎的两大目的地。探访伊斯坦布尔的伟大古迹，再飞往卡帕多奇亚入住洞穴酒店，探索山谷、地下城和岩凿教堂。',
    },
    highlights: [
      { en: 'Guided day in Istanbul’s old city', zh: '伊斯坦布尔老城导览一日' },
      { en: 'Two nights in a Cappadocia cave hotel', zh: '入住卡帕多奇亚洞穴酒店两晚' },
      { en: 'Göreme Open-Air Museum & Derinkuyu', zh: '格雷梅露天博物馆与代林库尤地下城' },
      { en: 'Optional sunrise balloon flight', zh: '可选日出热气球飞行' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival in Istanbul', zh: '抵达伊斯坦布尔' },
        text: { en: 'Airport welcome and transfer to your hotel. Free evening.', zh: '机场接机并送往酒店。晚上自由活动。' },
      },
      {
        title: { en: 'Istanbul old city', zh: '伊斯坦布尔老城' },
        text: { en: 'Hagia Sophia, the Blue Mosque, the Hippodrome, the Basilica Cistern and the Grand Bazaar with your guide.', zh: '随导游参观圣索菲亚大教堂、蓝色清真寺、竞技场广场、地下水宫和大巴扎。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Bosphorus & flight to Cappadocia', zh: '博斯普鲁斯海峡并飞往卡帕多奇亚' },
        text: { en: 'Morning Bosphorus cruise and Spice Bazaar. Afternoon flight to Kayseri or Nevşehir and transfer to your cave hotel.', zh: '上午乘博斯普鲁斯游船并逛香料市场。下午飞往开塞利或内夫谢希尔，转车前往洞穴酒店。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Cappadocia valleys', zh: '卡帕多奇亚山谷' },
        text: { en: 'Optional sunrise balloon flight. Then the Göreme Open-Air Museum, Paşabağ fairy chimneys, Avanos pottery workshop and the Uçhisar viewpoint.', zh: '可选日出热气球飞行。随后游览格雷梅露天博物馆、帕夏巴精灵烟囱、阿瓦诺斯陶艺工坊及乌奇希萨观景点。' },
        meals: ['B', 'L', 'D'],
      },
      {
        title: { en: 'Underground city & flight to Istanbul', zh: '地下城并飞回伊斯坦布尔' },
        text: { en: 'Explore Derinkuyu Underground City and Pigeon Valley, then fly back to Istanbul for a final night.', zh: '探索代林库尤地下城和鸽子谷，随后飞回伊斯坦布尔住最后一晚。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Departure', zh: '离开' },
        text: { en: 'Transfer to the airport for your flight home.', zh: '送往机场搭乘返程航班。' },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'domesticFlights', 'guide', 'transport', 'entrances', 'cruise', 'support'],
    excluded: ['intlFlights', 'visa', 'balloon', 'tips', 'drinks', 'optional', 'cityTax'],
    hotels: [
      { city: 'istanbul', hotel: { en: '4★ hotel in the old city, or similar', zh: '老城四星酒店或同级' } },
      { city: 'cappadocia', hotel: { en: 'Cave hotel in Göreme or Uçhisar, or similar', zh: '格雷梅或乌奇希萨洞穴酒店或同级' } },
    ],
    important: ['passport', 'balloonWeather', 'dressCode', 'priceSeason'],
  },
  {
    slug: 'grand-turkiye-11-days',
    category: 'combined',
    type: 'group',
    days: 11,
    nights: 10,
    priceFrom: 2960,
    maxGroup: 12,
    destinations: ['istanbul', 'cappadocia', 'pamukkale', 'ephesus', 'izmir', 'troy', 'gallipoli', 'bursa'],
    departures: { from: '2027-03-01', to: '2027-11-30', weekdays: [1, 6] },
    image: 'cappadocia-balloons-love-valley',
    gallery: ['ephesus', 'cappadocia-balloons', 'troy', 'bursa'],
    offer: { discount: 12, validUntil: '2027-01-31', label: { en: 'Early booking', zh: '早鸟优惠' } },
    title: { en: 'Grand Türkiye', zh: '土耳其全景大环游' },
    summary: {
      en: 'The complete circuit: Istanbul, Cappadocia, Pamukkale, Ephesus, Troy, Gallipoli and Bursa.',
      zh: '完整环线：伊斯坦布尔、卡帕多奇亚、棉花堡、以弗所、特洛伊、加里波利和布尔萨。',
    },
    overview: {
      en: 'Our signature journey through 4,000 years of history. From the domes of Istanbul to the valleys of Cappadocia, the white terraces of Pamukkale, the marble streets of Ephesus and the legends of Troy — all with one guide, comfortable hotels and no long overnight drives.',
      zh: '我们的招牌线路，穿越4000年历史。从伊斯坦布尔的穹顶到卡帕多奇亚的山谷，从棉花堡的白色梯田到以弗所的大理石街道和特洛伊的传说——全程同一位导游，舒适酒店，没有通宵长途车程。',
    },
    highlights: [
      { en: 'Eight destinations in one trip', zh: '一次旅行游遍八大目的地' },
      { en: 'Ephesus and the Terrace Houses', zh: '以弗所与山坡住宅' },
      { en: 'Pamukkale travertines at sunset', zh: '日落时分的棉花堡钙华梯田' },
      { en: 'Troy and the Gallipoli battlefields', zh: '特洛伊与加里波利战场' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival in Istanbul', zh: '抵达伊斯坦布尔' },
        text: { en: 'Airport welcome and transfer to your hotel. Evening welcome briefing with your tour leader.', zh: '机场接机并送往酒店。晚上与领队进行欢迎说明会。' },
      },
      {
        title: { en: 'Istanbul old city', zh: '伊斯坦布尔老城' },
        text: { en: 'Hagia Sophia, the Blue Mosque, the Hippodrome and Topkapı Palace.', zh: '圣索菲亚大教堂、蓝色清真寺、竞技场广场和托普卡帕宫。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Bosphorus & flight to Cappadocia', zh: '博斯普鲁斯海峡并飞往卡帕多奇亚' },
        text: { en: 'Morning Bosphorus cruise, then an afternoon flight to Cappadocia.', zh: '上午乘博斯普鲁斯游船，下午飞往卡帕多奇亚。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Cappadocia', zh: '卡帕多奇亚' },
        text: { en: 'Optional balloon flight at sunrise. Göreme Open-Air Museum, fairy chimneys and an underground city.', zh: '可选日出热气球。游览格雷梅露天博物馆、精灵烟囱和地下城。' },
        meals: ['B', 'L', 'D'],
      },
      {
        title: { en: 'Cappadocia to Pamukkale', zh: '卡帕多奇亚至棉花堡' },
        text: { en: 'Scenic drive via a Seljuk caravanserai to Pamukkale. Evening in a thermal hotel.', zh: '途经塞尔柱商队客栈，风景优美的车程前往棉花堡。晚上入住温泉酒店。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Pamukkale & Hierapolis to Kuşadası', zh: '棉花堡与希拉波利斯至库沙达瑟' },
        text: { en: 'Walk the white terraces and visit Hierapolis, then continue to the Aegean coast.', zh: '漫步白色梯田，参观希拉波利斯，然后前往爱琴海沿岸。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Ephesus', zh: '以弗所' },
        text: { en: 'Full visit of Ephesus including the Terrace Houses, plus the House of the Virgin Mary. Afternoon in Şirince village.', zh: '全面游览以弗所（含山坡住宅）及圣母玛利亚之家。下午游览希林杰村。' },
        meals: ['B', 'L', 'D'],
      },
      {
        title: { en: 'Pergamon & Troy to Çanakkale', zh: '帕加马与特洛伊至恰纳卡莱' },
        text: { en: 'The Asclepion of Pergamon, then ancient Troy and its museum. Overnight in Çanakkale.', zh: '参观帕加马的阿斯克勒庇俄斯神殿，然后游览特洛伊古城及博物馆。夜宿恰纳卡莱。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Gallipoli peninsula', zh: '加里波利半岛' },
        text: { en: 'A guided tour of Anzac Cove, Lone Pine and Chunuk Bair, then on to Bursa.', zh: '导览澳新军团湾、孤松和丘努克拜尔，随后前往布尔萨。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Bursa to Istanbul', zh: '布尔萨至伊斯坦布尔' },
        text: { en: 'The Green Mosque, Koza Han silk market and İskender kebab for lunch, then return to Istanbul.', zh: '参观绿色清真寺、科扎丝绸市场，午餐品尝伊斯坎德尔烤肉，然后返回伊斯坦布尔。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Departure', zh: '离开' },
        text: { en: 'Transfer to the airport.', zh: '送往机场。' },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'domesticFlights', 'guide', 'transport', 'entrances', 'cruise', 'support'],
    excluded: ['intlFlights', 'visa', 'balloon', 'tips', 'drinks', 'optional', 'cityTax'],
    hotels: [
      { city: 'istanbul', hotel: { en: '4★ hotel in the old city, or similar', zh: '老城四星酒店或同级' } },
      { city: 'cappadocia', hotel: { en: 'Cave hotel, or similar', zh: '洞穴酒店或同级' } },
      { city: 'pamukkale', hotel: { en: '4★ thermal hotel, or similar', zh: '四星温泉酒店或同级' } },
      { city: 'ephesus', hotel: { en: '4★ seaside hotel in Kuşadası, or similar', zh: '库沙达瑟四星海滨酒店或同级' } },
      { city: 'gallipoli', hotel: { en: '4★ hotel in Çanakkale, or similar', zh: '恰纳卡莱四星酒店或同级' } },
    ],
    important: ['passport', 'orderMayChange', 'balloonWeather', 'walking', 'childrenPolicy', 'priceSeason'],
  },
  {
    slug: 'aegean-history-7-days',
    category: 'historical',
    type: 'group',
    days: 7,
    nights: 6,
    priceFrom: 1750,
    maxGroup: 10,
    destinations: ['izmir', 'ephesus', 'pamukkale', 'troy', 'gallipoli'],
    departures: { from: '2027-03-15', to: '2027-11-15', weekdays: [7] },
    image: 'ephesus-celsus-library-mazeus-gate',
    gallery: ['izmir', 'troy-ruins', 'gallipoli'],
    title: { en: 'Aegean History Trail', zh: '爱琴海历史之路' },
    summary: {
      en: 'Ephesus, Pamukkale, Pergamon, Troy and Gallipoli — the great sites of the Aegean in one week.',
      zh: '以弗所、棉花堡、帕加马、特洛伊和加里波利——一周览尽爱琴海的伟大遗迹。',
    },
    overview: {
      en: 'Designed for history lovers, this journey starts in Izmir and follows the Aegean coast north. An archaeologist-trained guide brings Greek, Roman and modern history to life.',
      zh: '专为历史爱好者设计，从伊兹密尔出发沿爱琴海岸北上。受过考古训练的导游让希腊、罗马和近代历史鲜活再现。',
    },
    highlights: [
      { en: 'Archaeologist-trained guide', zh: '受过考古训练的导游' },
      { en: 'Ephesus Terrace Houses', zh: '以弗所山坡住宅' },
      { en: 'Hierapolis & Cleopatra’s Pool', zh: '希拉波利斯与埃及艳后温泉池' },
      { en: 'Troy Museum & Gallipoli', zh: '特洛伊博物馆与加里波利' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival in Izmir', zh: '抵达伊兹密尔' },
        text: { en: 'Transfer from Izmir airport to your hotel. Evening walk along the Kordon promenade.', zh: '从伊兹密尔机场送往酒店。晚上漫步科尔东海滨长廊。' },
      },
      {
        title: { en: 'Ephesus & Şirince', zh: '以弗所与希林杰' },
        text: { en: 'A full morning in Ephesus, then lunch and wine tasting in Şirince.', zh: '上午全程游览以弗所，随后在希林杰午餐并品尝葡萄酒。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Pamukkale & Hierapolis', zh: '棉花堡与希拉波利斯' },
        text: { en: 'Drive inland to Pamukkale for the terraces, Hierapolis and a swim in the ancient pool.', zh: '驱车前往内陆的棉花堡，游览梯田、希拉波利斯并在古泳池中游泳。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Aphrodisias to Izmir', zh: '阿佛洛狄西亚至伊兹密尔' },
        text: { en: 'Visit the marble city of Aphrodisias and its stadium, then return to Izmir.', zh: '参观大理石之城阿佛洛狄西亚及其体育场，然后返回伊兹密尔。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Pergamon & Troy', zh: '帕加马与特洛伊' },
        text: { en: 'The hilltop Acropolis of Pergamon, then Troy and the Troy Museum. Overnight in Çanakkale.', zh: '游览山顶上的帕加马卫城，然后参观特洛伊及特洛伊博物馆。夜宿恰纳卡莱。' },
        meals: ['B', 'D'],
      },
      {
        title: { en: 'Gallipoli to Istanbul', zh: '加里波利至伊斯坦布尔' },
        text: { en: 'Morning on the Gallipoli battlefields, then drive to Istanbul.', zh: '上午参观加里波利战场，随后驱车前往伊斯坦布尔。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Departure', zh: '离开' },
        text: { en: 'Transfer to an Istanbul airport.', zh: '送往伊斯坦布尔机场。' },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'guide', 'transport', 'entrances', 'support'],
    excluded: ['intlFlights', 'visa', 'tips', 'drinks', 'optional', 'cityTax'],
    hotels: [
      { city: 'izmir', hotel: { en: '4★ hotel near the seafront, or similar', zh: '海滨附近四星酒店或同级' } },
      { city: 'pamukkale', hotel: { en: '4★ thermal hotel, or similar', zh: '四星温泉酒店或同级' } },
      { city: 'troy', hotel: { en: '4★ hotel in Çanakkale, or similar', zh: '恰纳卡莱四星酒店或同级' } },
    ],
    important: ['passport', 'orderMayChange', 'walking', 'priceSeason'],
  },
  {
    slug: 'cappadocia-escape-3-days',
    category: 'nature',
    type: 'group',
    days: 3,
    nights: 2,
    priceFrom: 460,
    maxGroup: 10,
    destinations: ['cappadocia'],
    departures: { from: '2026-11-15', to: '2027-12-20' },
    image: 'cappadocia-balloons-fairy-chimneys-dawn',
    gallery: ['cappadocia-balloons', 'cappadocia'],
    offer: { discount: 15, validUntil: '2027-03-15', label: { en: 'Winter special', zh: '冬季特惠' } },
    title: { en: 'Cappadocia Escape', zh: '卡帕多奇亚小憩' },
    summary: {
      en: 'Two nights in a cave hotel with guided valley tours — easy to add to any Istanbul stay.',
      zh: '入住洞穴酒店两晚，含导览山谷游——轻松搭配任何伊斯坦布尔行程。',
    },
    overview: {
      en: 'A short break in Cappadocia from Istanbul or any Turkish airport. Two guided days cover the best valleys, rock churches and an underground city, with time for a sunrise balloon flight.',
      zh: '从伊斯坦布尔或土耳其任意机场出发的卡帕多奇亚短假。两天导览游览最美山谷、岩石教堂和地下城，并留有乘坐日出热气球的时间。',
    },
    highlights: [
      { en: 'Cave hotel stay', zh: '入住洞穴酒店' },
      { en: 'Red and Rose valleys at sunset', zh: '日落时的红谷与玫瑰谷' },
      { en: 'Kaymaklı Underground City', zh: '凯马克利地下城' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival & sunset valleys', zh: '抵达与日落山谷' },
        text: { en: 'Airport transfer to your cave hotel. Late-afternoon walk in the Red and Rose valleys.', zh: '机场接送至洞穴酒店。傍晚漫步红谷与玫瑰谷。' },
        meals: ['D'],
      },
      {
        title: { en: 'Göreme & underground city', zh: '格雷梅与地下城' },
        text: { en: 'Optional balloon flight. Göreme Open-Air Museum, Kaymaklı Underground City and the Uçhisar viewpoint.', zh: '可选热气球。格雷梅露天博物馆、凯马克利地下城和乌奇希萨观景点。' },
        meals: ['B', 'L', 'D'],
      },
      {
        title: { en: 'Avanos & departure', zh: '阿瓦诺斯与离开' },
        text: { en: 'Pottery demonstration in Avanos and Paşabağ fairy chimneys, then transfer to the airport.', zh: '在阿瓦诺斯观看陶艺表演，参观帕夏巴精灵烟囱，然后送往机场。' },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'guide', 'transport', 'entrances', 'support'],
    excluded: ['intlFlights', 'domesticFlightsExcluded', 'balloon', 'tips', 'drinks'],
    hotels: [
      { city: 'cappadocia', hotel: { en: 'Cave hotel in Göreme, or similar', zh: '格雷梅洞穴酒店或同级' } },
    ],
    important: ['balloonWeather', 'walking', 'priceSeason'],
  },
  {
    slug: 'antalya-turquoise-coast-5-days',
    category: 'nature',
    type: 'group',
    days: 5,
    nights: 4,
    priceFrom: 1090,
    maxGroup: 10,
    destinations: ['antalya'],
    departures: { from: '2027-04-01', to: '2027-10-31', weekdays: [2, 4, 6] },
    image: 'antalya',
    gallery: ['duden', 'kas-beach', 'rafting'],
    title: { en: 'Antalya & the Turquoise Coast', zh: '安塔利亚与绿松石海岸' },
    summary: {
      en: 'Old town walks, waterfalls, Roman theatres and a day on the D400 coastal road to Kaputaş Beach and Kaş.',
      zh: '漫步老城、观赏瀑布、游览罗马剧场，并沿D400海岸公路前往卡普塔什海滩与卡什一日。',
    },
    overview: {
      en: 'Culture and sea in equal measure. Discover Antalya’s Kaleiçi, the ancient cities of Perge and Aspendos and the Düden Waterfalls, then spend a day on the D400, the cliff road west of the city, with a swim at Kaputaş Beach and an afternoon in Kaş.',
      zh: '文化与海洋并重。探访安塔利亚卡莱伊奇老城、佩尔格与阿斯潘多斯古城以及杜顿瀑布，再用一整天沿城西的D400悬崖公路前往卡普塔什海滩游泳，下午游览卡什。',
    },
    highlights: [
      { en: 'Kaleiçi and Hadrian’s Gate', zh: '卡莱伊奇老城与哈德良门' },
      { en: 'Aspendos Roman theatre', zh: '阿斯潘多斯罗马剧场' },
      { en: 'The D400 coastal road to Kaputaş Beach and Kaş', zh: 'D400海岸公路至卡普塔什海滩与卡什' },
    ],
    itinerary: [
      {
        title: { en: 'Arrival in Antalya', zh: '抵达安塔利亚' },
        text: { en: 'Airport transfer to your hotel near the old town.', zh: '机场接送至老城附近的酒店。' },
      },
      {
        title: { en: 'Kaleiçi & Düden Waterfalls', zh: '卡莱伊奇与杜顿瀑布' },
        text: { en: 'Walking tour of the old town and harbour, the Antalya Museum and the Lower Düden Waterfalls.', zh: '徒步游览老城和港口、安塔利亚博物馆及下杜顿瀑布。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Perge & Aspendos', zh: '佩尔格与阿斯潘多斯' },
        text: { en: 'The colonnaded streets of Perge and the magnificent theatre of Aspendos.', zh: '佩尔格的柱廊街道与阿斯潘多斯宏伟的剧场。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'The D400 coastal road, Kaputaş Beach & Kaş', zh: 'D400最美海岸公路、卡普塔什海滩与卡什' },
        text: { en: 'A day on the famous D400 along the cliffs of the Lycian coast: photo stops, a swim at Kaputaş Beach, lunch and a walk in the harbour town of Kaş, and back to Antalya at sunset.', zh: '沿吕基亚海岸悬崖行驶著名的D400公路：沿途拍照，在卡普塔什网红海滩游泳，在港口小镇卡什午餐并漫步，日落时返回安塔利亚。' },
        meals: ['B', 'L'],
      },
      {
        title: { en: 'Departure', zh: '离开' },
        text: { en: 'Transfer to Antalya airport.', zh: '送往安塔利亚机场。' },
        meals: ['B'],
      },
    ],
    included: ['airportTransfers', 'hotelBreakfast', 'mealsAsListed', 'guide', 'transport', 'entrances', 'cruise', 'support'],
    excluded: ['intlFlights', 'visa', 'tips', 'drinks', 'optional', 'cityTax'],
    hotels: [
      { city: 'antalya', hotel: { en: '4★ boutique hotel in Kaleiçi, or similar', zh: '卡莱伊奇四星精品酒店或同级' } },
    ],
    important: ['passport', 'childrenPolicy', 'priceSeason'],
  },
  {
    slug: 'gallipoli-troy-2-days',
    category: 'historical',
    type: 'group',
    days: 2,
    nights: 1,
    priceFrom: 460,
    maxGroup: 10,
    destinations: ['gallipoli', 'troy'],
    departures: { from: '2026-11-15', to: '2027-12-15', weekdays: [2, 5, 7] },
    image: 'gallipoli',
    gallery: ['troy', 'troy-ruins'],
    title: { en: 'Gallipoli & Troy from Istanbul', zh: '伊斯坦布尔出发：加里波利与特洛伊' },
    summary: {
      en: 'Two days, two great stories: the Gallipoli campaign and the legendary city of Troy.',
      zh: '两天，两段伟大的故事：加里波利战役与传奇之城特洛伊。',
    },
    overview: {
      en: 'Travel from Istanbul to the Dardanelles with an expert guide. Spend an afternoon on the Gallipoli battlefields, stay overnight in Çanakkale, and explore Troy and its museum the next morning.',
      zh: '在专业导游陪同下从伊斯坦布尔前往达达尼尔海峡。下午参观加里波利战场，夜宿恰纳卡莱，次日上午游览特洛伊及其博物馆。',
    },
    highlights: [
      { en: 'Anzac Cove, Lone Pine & Chunuk Bair', zh: '澳新军团湾、孤松与丘努克拜尔' },
      { en: 'Night in Çanakkale on the Dardanelles', zh: '在达达尼尔海峡畔的恰纳卡莱过夜' },
      { en: 'Ancient Troy and the Troy Museum', zh: '特洛伊古城与特洛伊博物馆' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul to Gallipoli', zh: '伊斯坦布尔至加里波利' },
        text: { en: 'Early hotel pickup and drive to the peninsula. Lunch, then a guided afternoon on the battlefields and memorials. Overnight in Çanakkale.', zh: '清晨酒店接送，驱车前往半岛。午餐后，下午在导游带领下参观战场和纪念地。夜宿恰纳卡莱。' },
        meals: ['L', 'D'],
      },
      {
        title: { en: 'Troy & return to Istanbul', zh: '特洛伊并返回伊斯坦布尔' },
        text: { en: 'Morning at ancient Troy and the Troy Museum, then return to Istanbul by early evening.', zh: '上午游览特洛伊古城和特洛伊博物馆，傍晚前返回伊斯坦布尔。' },
        meals: ['B', 'L'],
      },
    ],
    included: ['hotelPickup', 'hotelBreakfast', 'mealsAsListed', 'guide', 'transport', 'entrances', 'support'],
    excluded: ['tips', 'drinks', 'optional'],
    hotels: [
      { city: 'gallipoli', hotel: { en: '4★ hotel in Çanakkale, or similar', zh: '恰纳卡莱四星酒店或同级' } },
    ],
    important: ['passport', 'walking', 'priceSeason'],
  },
  {
    slug: 'bursa-day-trip',
    category: 'cultural',
    type: 'day',
    days: 1,
    nights: 0,
    priceFrom: 210,
    maxGroup: 10,
    destinations: ['bursa'],
    departures: { from: '2026-11-15', to: '2027-12-20', weekdays: [3, 6] },
    image: 'cumalikizik-village-street',
    gallery: ['uludag'],
    title: { en: 'Bursa Day Trip: The First Ottoman Capital', zh: '布尔萨一日游：奥斯曼第一座首都' },
    summary: {
      en: 'Green Mosque, silk bazaar, a timber-house village and İskender kebab where it was invented.',
      zh: '绿色清真寺、丝绸集市、木屋村落，以及在发源地品尝伊斯坎德尔烤肉。',
    },
    overview: {
      en: 'Escape the big city for a day in green, historic Bursa. Cross the Sea of Marmara by bridge, visit early Ottoman masterpieces and the UNESCO village of Cumalıkızık.',
      zh: '离开大都市，到青翠而富有历史的布尔萨度过一天。经大桥跨越马尔马拉海，参观早期奥斯曼杰作和联合国教科文组织世界遗产居马勒克泽克村。',
    },
    highlights: [
      { en: 'Green Mosque and Green Tomb', zh: '绿色清真寺与绿色陵墓' },
      { en: 'Koza Han silk market', zh: '科扎丝绸市场' },
      { en: 'Cumalıkızık village', zh: '居马勒克泽克村' },
    ],
    itinerary: [
      {
        title: { en: 'Istanbul – Bursa – Istanbul', zh: '伊斯坦布尔–布尔萨–伊斯坦布尔' },
        text: {
          en: 'Morning pickup and drive over the Osmangazi Bridge. Visit the Grand Mosque, Koza Han and the Green Mosque, lunch of İskender kebab, then Cumalıkızık village. Back in Istanbul around 19:30.',
          zh: '上午接送，驱车经奥斯曼加齐大桥。参观大清真寺、科扎汉和绿色清真寺，午餐品尝伊斯坎德尔烤肉，随后游览居马勒克泽克村。约19:30返回伊斯坦布尔。',
        },
        meals: ['L'],
      },
    ],
    included: ['hotelPickup', 'guide', 'transport', 'entrances', 'lunch'],
    excluded: ['tips', 'drinks'],
    important: ['dressCode', 'walking'],
  },
];

export const getTour = (slug: string) => tours.find((t) => t.slug === slug);

/** Tours offered in a language (some products are Chinese-only). */
export const toursFor = (lang: Lang) => tours.filter((t) => !t.langs || t.langs.includes(lang));

/** Price after offer discount (rounded to 5). */
export function offerPrice(price: number, discount: number) {
  return Math.round((price * (1 - discount / 100)) / 5) * 5;
}
