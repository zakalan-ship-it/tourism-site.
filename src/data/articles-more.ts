import type { Article } from './articles';

const d = { published: '2026-12-21', updated: '2026-12-21' };

export const moreArticles: Article[] = [
  {
    slug: 'things-to-do-in-cappadocia',
    destination: 'cappadocia',
    image: 'cappadocia-balloons-fairy-chimneys-dawn',
    ...d,
    title: { en: '15 Best Things to Do in Cappadocia', zh: '卡帕多奇亚15件必做的事' },
    metaTitle: { en: '15 Best Things to Do in Cappadocia (by Local Guides)', zh: '卡帕多奇亚必去景点与必做的15件事（导游推荐）' },
    description: {
      en: 'The 15 best things to do in Cappadocia: a sunrise balloon flight, Göreme Open-Air Museum, underground cities, valley hikes, fairy chimneys, Ihlara Valley and a cave hotel night.',
      zh: '卡帕多奇亚15件必做的事：日出热气球、格雷梅露天博物馆、地下城、山谷徒步、精灵烟囱、伊赫拉拉山谷和洞穴酒店。',
    },
    lead: {
      en: 'The best things to do in Cappadocia are a sunrise hot air balloon flight, the rock-cut churches of Göreme Open-Air Museum, an underground city such as Derinkuyu or Kaymaklı, the fairy chimneys of Paşabağ, a sunset walk in the Rose and Red Valleys, the Ihlara Valley, and a night in a cave hotel. Plan two to three nights.',
      zh: '卡帕多奇亚最值得做的事：乘坐日出热气球，参观格雷梅露天博物馆的岩洞教堂，探访代林库尤或凯马克勒等地下城，看帕夏巴的精灵烟囱，在玫瑰谷和红谷看日落，徒步伊赫拉拉山谷，再住一晚洞穴酒店。建议安排两到三晚。',
    },
    sections: [
      {
        h: { en: 'Top 15 things to do in Cappadocia', zh: '卡帕多奇亚必做的15件事' },
        ordered: true,
        items: [
          { name: { en: 'Hot air balloon flight at sunrise', zh: '日出热气球' }, text: { en: 'Float over fairy chimneys and valleys as the sun comes up — the experience Cappadocia is famous for.', zh: '在日出时分飘过精灵烟囱和山谷，这是卡帕多奇亚最著名的体验。' } },
          { name: { en: 'Göreme Open-Air Museum', zh: '格雷梅露天博物馆' }, text: { en: 'A UNESCO-listed valley of rock-cut churches with Byzantine frescoes.', zh: '联合国教科文组织世界遗产，山谷里遍布带有拜占庭壁画的岩洞教堂。' } },
          { name: { en: 'Underground city', zh: '地下城' }, text: { en: 'Derinkuyu and Kaymaklı go several floors underground, with stables, kitchens and rolling stone doors.', zh: '代林库尤和凯马克勒深入地下好几层，有马厩、厨房和滚石门。' } },
          { name: { en: 'Paşabağ (Monks Valley)', zh: '帕夏巴（修士谷）' }, text: { en: 'The classic mushroom-shaped fairy chimneys.', zh: '最经典的蘑菇形精灵烟囱。' } },
          { name: { en: 'Uçhisar Castle', zh: '乌奇希萨城堡' }, text: { en: 'The highest point in the area, a rock fortress full of old rooms, with views over everything.', zh: '当地最高点，布满古老洞室的岩石城堡，可俯瞰全景。' } },
          { name: { en: 'Rose and Red Valleys at sunset', zh: '玫瑰谷和红谷日落' }, text: { en: 'An easy walk to watch the rock turn pink and red.', zh: '轻松徒步，看岩石被夕阳染成粉色和红色。' } },
          { name: { en: 'Love Valley', zh: '爱之谷' }, text: { en: 'Tall, smooth rock pillars — beautiful from above at sunrise.', zh: '高耸光滑的石柱，日出时从高处俯瞰尤为壮观。' } },
          { name: { en: 'Devrent (Imagination) Valley', zh: '德夫伦特（想象谷）' }, text: { en: 'Rocks shaped like animals — see if you can find the camel.', zh: '形似各种动物的岩石，看看您能不能找到“骆驼”。' } },
          { name: { en: 'Ihlara Valley', zh: '伊赫拉拉山谷' }, text: { en: 'A green canyon walk along a river, with churches cut into the cliffs.', zh: '沿河而行的绿色峡谷，悬崖上凿有教堂。' } },
          { name: { en: 'Selime Monastery', zh: '塞利梅修道院' }, text: { en: 'A huge rock-cut monastery at the end of the Ihlara Valley.', zh: '伊赫拉拉山谷尽头的巨大岩凿修道院。' } },
          { name: { en: 'Avanos pottery', zh: '阿瓦诺斯陶艺' }, text: { en: 'A riverside town with a long pottery tradition — try the wheel yourself.', zh: '河畔小镇，有悠久的制陶传统，可以亲手体验拉坯。' } },
          { name: { en: 'ATV or horse ride through the valleys', zh: '骑全地形车或骑马游山谷' }, text: { en: 'Cappadocia is often called the “land of beautiful horses”.', zh: '卡帕多奇亚常被称为“美丽骏马之乡”。' } },
          { name: { en: 'Turkish night', zh: '土耳其之夜' }, text: { en: 'Dinner with folk dances and music in a cave restaurant.', zh: '在洞穴餐厅享用晚餐，欣赏民族舞蹈和音乐。' } },
          { name: { en: 'Soğanlı Valley', zh: '索安勒山谷' }, text: { en: 'Quiet villages and churches, far from the crowds.', zh: '远离人群的宁静村庄和教堂。' } },
          { name: { en: 'Sleep in a cave hotel', zh: '入住洞穴酒店' }, text: { en: 'Rooms carved into the rock, and breakfast on a terrace with balloons overhead.', zh: '房间凿在岩石里，在露台上一边吃早餐一边看头顶的热气球。' } },
        ],
      },
      {
        h: { en: 'Red Tour or Green Tour?', zh: '红线还是绿线？' },
        p: [{
          en: 'Most visitors do both. The Red Tour covers the north — Göreme, Uçhisar, Paşabağ, Devrent and Avanos. The Green Tour covers the south — an underground city, the Ihlara Valley walk and Selime Monastery. If you only have one day, choose the Red Tour.',
          zh: '大多数游客两条都会参加。红线游览北部：格雷梅、乌奇希萨、帕夏巴、德夫伦特和阿瓦诺斯；绿线游览南部：地下城、伊赫拉拉山谷徒步和塞利梅修道院。如果只有一天，选红线。',
        }],
      },
    ],
    faq: [
      { q: { en: 'How many days do you need in Cappadocia?', zh: '卡帕多奇亚需要玩几天？' }, a: { en: 'Two nights is the minimum for a balloon flight and both the Red and Green Tours; three nights gives you a spare morning in case the balloons cannot fly.', zh: '至少两晚才能安排热气球和红线、绿线；三晚则多出一个备用清晨，以防热气球停飞。' } },
      { q: { en: 'What is Cappadocia famous for?', zh: '卡帕多奇亚以什么闻名？' }, a: { en: 'Hot air balloons at sunrise, fairy chimneys, rock-cut churches, underground cities and cave hotels.', zh: '日出热气球、精灵烟囱、岩洞教堂、地下城和洞穴酒店。' } },
      { q: { en: 'How do I get to Cappadocia from Istanbul?', zh: '从伊斯坦布尔怎么去卡帕多奇亚？' }, a: { en: 'Fly to Kayseri or Nevşehir airport — the flight takes about an hour and a half — then a transfer of about an hour to Göreme or Uçhisar.', zh: '飞往开塞利或内夫谢希尔机场，航程约一个半小时，再乘车约一小时到格雷梅或乌奇希萨。' } },
    ],
    related: ['tours/cappadocia-red-tour', 'tours/cappadocia-green-tour', 'activities/cappadocia-hot-air-balloon', 'tours/cappadocia-private-guide-car-day'],
  },
  {
    slug: 'best-time-for-cappadocia-balloon-ride',
    destination: 'cappadocia',
    image: 'cappadocia-sunrise-balloons',
    ...d,
    title: { en: 'Best Time for a Hot Air Balloon Ride in Cappadocia', zh: '卡帕多奇亚热气球什么时候坐最好？' },
    description: {
      en: 'The best months and time of day for a Cappadocia balloon flight, how weather cancellations work, what to wear and how to plan your nights — from local guides.',
      zh: '卡帕多奇亚热气球最佳月份和时段、天气取消怎么办、穿什么、如何安排住宿，当地导游告诉您。',
    },
    lead: {
      en: 'The best time for a hot air balloon ride in Cappadocia is from April to June and from September to October, when winds are calm and mornings are mild. Balloons fly at sunrise, all year round, but winter has more cancellations because of wind and snow. Book your flight for your first morning so you have a spare day.',
      zh: '卡帕多奇亚乘热气球的最佳时间是4月至6月和9月至10月，此时风小、清晨气温舒适。热气球全年都在日出时起飞，但冬季因风雪取消的次数较多。建议把飞行订在到达后的第一个清晨，以便留出备用日。',
    },
    sections: [
      {
        h: { en: 'Cappadocia balloon season by month', zh: '各月份热气球情况' },
        items: [
          { name: { en: 'April to June', zh: '4月至6月' }, text: { en: 'Calm mornings, green valleys and pleasant temperatures. One of the best periods.', zh: '清晨风小，山谷青翠，气温宜人，是最好的时段之一。' } },
          { name: { en: 'July and August', zh: '7月和8月' }, text: { en: 'Good flying weather and very early sunrises; hot afternoons and the busiest time of year.', zh: '飞行条件好，日出很早；午后炎热，是全年最繁忙的时候。' } },
          { name: { en: 'September and October', zh: '9月和10月' }, text: { en: 'Stable weather, golden light and fewer crowds than summer.', zh: '天气稳定，光线金黄，游客比夏季少。' } },
          { name: { en: 'November to March', zh: '11月至3月' }, text: { en: 'Magical with snow on the fairy chimneys, but cold, and flights are cancelled more often.', zh: '雪覆精灵烟囱，景色梦幻，但天气寒冷，航班取消更频繁。' } },
        ],
      },
      {
        h: { en: 'How a balloon morning works', zh: '热气球的一个早晨' },
        ordered: true,
        items: [
          { name: { en: 'The evening before', zh: '前一天晚上' }, text: { en: 'The flight is confirmed, depending on the weather forecast and the civil aviation authority.', zh: '根据天气预报和民航局的批准，确认是否起飞。' } },
          { name: { en: 'Before dawn', zh: '天亮前' }, text: { en: 'Hotel pick-up, a light breakfast and the balloons being inflated.', zh: '酒店接送，享用简单早餐，观看热气球充气。' } },
          { name: { en: 'Sunrise', zh: '日出' }, text: { en: 'About an hour in the air over the valleys.', zh: '在山谷上空飞行约一小时。' } },
          { name: { en: 'Landing', zh: '降落' }, text: { en: 'A traditional celebration drink and your flight certificate, then back to the hotel.', zh: '传统的庆祝饮品和飞行证书，然后返回酒店。' } },
        ],
      },
      {
        h: { en: 'If the balloons cannot fly', zh: '如果热气球停飞' },
        p: [{
          en: 'Safety comes first, and the civil aviation authority decides each morning. With WellXplore, if your flight is cancelled because of the weather you receive a full refund, and you can cancel free of charge up to 48 hours before the flight. This is why we recommend at least two nights in Cappadocia.',
          zh: '安全第一，每天早晨由民航局决定是否起飞。通过 WellXplore 预订，如因天气原因取消飞行，将全额退款；起飞前 48 小时以上也可免费取消。因此我们建议在卡帕多奇亚至少住两晚。',
        }],
      },
      {
        h: { en: 'What to wear', zh: '穿什么' },
        p: [{
          en: 'Layers and comfortable closed shoes. Mornings are cool even in summer, and cold in spring, autumn and winter; it is warmer in the basket next to the burner.',
          zh: '多穿几层，穿舒适的包脚鞋。即使夏天清晨也有凉意，春秋冬季更冷；吊篮里靠近燃烧器会暖和一些。',
        }],
      },
    ],
    faq: [
      { q: { en: 'What month is best for balloons in Cappadocia?', zh: '哪个月去卡帕多奇亚坐热气球最好？' }, a: { en: 'April to June and September to October usually have the calmest weather and the most pleasant temperatures.', zh: '4月至6月和9月至10月通常风最小、气温最舒适。' } },
      { q: { en: 'Do Cappadocia balloons fly every day?', zh: '卡帕多奇亚热气球每天都飞吗？' }, a: { en: 'They fly whenever the weather allows, all year round. Wind, rain, snow or fog can cancel flights, more often in winter.', zh: '全年只要天气允许就会起飞。大风、雨雪或大雾可能导致停飞，冬季更为常见。' } },
      { q: { en: 'What happens if my balloon flight is cancelled?', zh: '热气球停飞怎么办？' }, a: { en: 'If your flight is cancelled because of the weather, you receive a full refund. If you are staying another night, you can try again the next morning, depending on availability.', zh: '如因天气原因取消飞行，将全额退款。如果您还会多住一晚，可视空位情况改到第二天清晨再试。' } },
      { q: { en: 'How long is a balloon flight in Cappadocia?', zh: '卡帕多奇亚热气球飞多久？' }, a: { en: 'A standard flight is about an hour in the air; the whole morning, with pick-up and landing, takes three to four hours.', zh: '标准飞行约一小时；连同接送和降落，整个早晨约需三到四小时。' } },
    ],
    related: ['activities/cappadocia-hot-air-balloon', 'activities/cappadocia-balloon-flight-comfort', 'activities/cappadocia-private-balloon-flight', 'tours/cappadocia-escape-3-days'],
  },
  {
    slug: 'turkey-itinerary-7-days',
    destination: 'turkiye',
    image: 'istanbul-blue-mosque',
    ...d,
    title: { en: 'Türkiye in 7 Days: The Perfect First-Time Itinerary', zh: '土耳其7日游：首次出行完美行程' },
    description: {
      en: 'A 7-day Türkiye itinerary for first-time visitors — Istanbul, Cappadocia and Ephesus or Pamukkale — with day-by-day plans, flights and tips from licensed guides.',
      zh: '首次去土耳其的7日行程：伊斯坦布尔、卡帕多奇亚，再加以弗所或棉花堡，含每日安排、航班和持证导游建议。',
    },
    lead: {
      en: 'For a first week in Türkiye, spend three days in Istanbul and two or three days in Cappadocia, connected by a short domestic flight. With a seventh day, add Ephesus or Pamukkale, or slow down. Fly into Istanbul and out from Istanbul or Izmir to avoid backtracking.',
      zh: '第一次在土耳其玩一周，建议伊斯坦布尔三天、卡帕多奇亚两到三天，两地之间乘国内航班即可。如有第七天，可以加上以弗所或棉花堡，或者放慢节奏。从伊斯坦布尔入境，从伊斯坦布尔或伊兹密尔离境，避免走回头路。',
    },
    sections: [
      {
        h: { en: '7-day itinerary', zh: '7日行程' },
        ordered: true,
        items: [
          { name: { en: 'Day 1 — Arrive in Istanbul', zh: '第1天：抵达伊斯坦布尔' }, text: { en: 'Airport transfer, an evening walk and dinner in Sultanahmet or Karaköy.', zh: '机场接机，傍晚散步，在苏丹艾哈迈德区或卡拉柯伊用晚餐。' } },
          { name: { en: 'Day 2 — Old city', zh: '第2天：老城' }, text: { en: 'Hagia Sophia, the Blue Mosque, the Basilica Cistern and Topkapı Palace.', zh: '圣索菲亚、蓝色清真寺、地下水宫和托普卡帕宫。' } },
          { name: { en: 'Day 3 — Bazaars and the Bosphorus', zh: '第3天：巴扎与海峡' }, text: { en: 'Grand Bazaar, Spice Bazaar, a Bosphorus cruise and Galata.', zh: '大巴扎、香料市场、海峡游船和加拉塔。' } },
          { name: { en: 'Day 4 — Fly to Cappadocia', zh: '第4天：飞往卡帕多奇亚' }, text: { en: 'A morning flight, then the Red Tour: Göreme, Uçhisar and Paşabağ. Sunset in the Rose Valley.', zh: '上午航班，下午参加红线：格雷梅、乌奇希萨和帕夏巴，傍晚在玫瑰谷看日落。' } },
          { name: { en: 'Day 5 — Balloon and Green Tour', zh: '第5天：热气球与绿线' }, text: { en: 'A sunrise balloon flight, then an underground city and the Ihlara Valley.', zh: '日出热气球，然后游览地下城和伊赫拉拉山谷。' } },
          { name: { en: 'Day 6 — Spare morning, fly west', zh: '第6天：备用清晨，飞往西部' }, text: { en: 'A spare balloon morning if needed, then fly to Izmir for Ephesus, or back to Istanbul.', zh: '如需要可作为热气球备用清晨，然后飞往伊兹密尔去以弗所，或返回伊斯坦布尔。' } },
          { name: { en: 'Day 7 — Ephesus or Istanbul', zh: '第7天：以弗所或伊斯坦布尔' }, text: { en: 'The ancient city of Ephesus and the House of the Virgin Mary — or a last day in Istanbul — before your flight home.', zh: '游览以弗所古城和圣母玛利亚故居，或在伊斯坦布尔再玩一天，然后返程。' } },
        ],
      },
      {
        h: { en: 'Tips for planning', zh: '规划小贴士' },
        items: [
          { name: { en: 'Domestic flights', zh: '国内航班' }, text: { en: 'Istanbul to Cappadocia (Kayseri or Nevşehir) is about an hour and a half; we plan the connections to Izmir for you.', zh: '伊斯坦布尔飞卡帕多奇亚（开塞利或内夫谢希尔）约一个半小时；前往伊兹密尔的航班衔接由我们为您安排。' } },
          { name: { en: 'Best seasons', zh: '最佳季节' }, text: { en: 'April to June and September to October are the most comfortable for all three regions.', zh: '4月至6月和9月至10月，三个地区都最舒适。' } },
          { name: { en: 'Book Cappadocia first', zh: '先订卡帕多奇亚' }, text: { en: 'Cave hotels and balloon flights fill up early in high season.', zh: '旺季时洞穴酒店和热气球很早就会订满。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Is 7 days enough for Türkiye?', zh: '土耳其玩7天够吗？' }, a: { en: 'Seven days is enough for Istanbul and Cappadocia at a good pace, or Istanbul, Cappadocia and Ephesus if you keep moving. With 10–14 days you can add Pamukkale and the coast.', zh: '7天可以从容游览伊斯坦布尔和卡帕多奇亚；如果节奏紧一些，还能加上以弗所。10至14天则可以再加上棉花堡和海岸线。' } },
      { q: { en: 'Should I visit Istanbul or Cappadocia first?', zh: '先去伊斯坦布尔还是卡帕多奇亚？' }, a: { en: 'Usually Istanbul first, since most international flights arrive there. Put Cappadocia in the middle so a cancelled balloon flight can be moved.', zh: '通常先去伊斯坦布尔，因为大多数国际航班在那里降落。把卡帕多奇亚安排在中间，热气球停飞时也方便改期。' } },
      { q: { en: 'Can you plan a private 7-day trip?', zh: '可以定制7天私人行程吗？' }, a: { en: 'Yes. Mesut and Özlem design every itinerary; tell us your dates and interests and we send a quote with hotels, flights and guides.', zh: '可以。所有行程均由 Özlem 和 Mesut 亲自设计；告诉我们您的日期和兴趣，我们会发送包含酒店、航班和导游的报价。' } },
    ],
    related: ['tours/istanbul-cappadocia-6-days', 'tours/istanbul-ephesus-cappadocia-5-days-private', 'tours/aegean-history-7-days', 'tours/grand-turkiye-11-days'],
  },
  {
    slug: 'is-turkey-safe-to-travel',
    destination: 'turkiye',
    image: 'istanbul-tram',
    ...d,
    title: { en: 'Is Türkiye Safe to Travel? Practical Safety Tips', zh: '去土耳其旅游安全吗？实用安全贴士' },
    metaTitle: { en: 'Is Turkey Safe to Travel? Tips from Local Guides', zh: '土耳其旅游安全吗？当地导游的实用建议' },
    description: {
      en: 'Is Türkiye safe for tourists? Practical advice from licensed local guides on Istanbul and Cappadocia, common scams, taxis, women travelling, earthquakes and emergency numbers.',
      zh: '土耳其对游客安全吗？当地持证导游分享伊斯坦布尔和卡帕多奇亚的安全建议、常见骗局、出租车、女性出行、地震常识和紧急电话。',
    },
    lead: {
      en: 'Türkiye’s main tourist areas — Istanbul, Cappadocia, Ephesus, Pamukkale and the Antalya coast — welcome millions of visitors every year, and most trips go smoothly. As in any big destination, the usual risks are pickpocketing in crowds, taxi overcharging and tourist scams. Before you travel, always check your own government’s official travel advice, which also covers areas to avoid.',
      zh: '土耳其的主要旅游地区——伊斯坦布尔、卡帕多奇亚、以弗所、棉花堡和安塔利亚海岸——每年接待数以百万计的游客，绝大多数行程都很顺利。和其他热门目的地一样，常见风险是人群中的扒窃、出租车多收费和针对游客的骗局。出行前请务必查看本国政府发布的官方旅行建议，其中也会说明需要避开的地区。',
    },
    sections: [
      {
        h: { en: 'Common scams and how to avoid them', zh: '常见骗局及防范方法' },
        ordered: true,
        items: [
          { name: { en: 'Taxi overcharging', zh: '出租车多收费' }, text: { en: 'Make sure the meter is on, use a taxi app or book a transfer in advance, and keep small notes for the fare.', zh: '确认打表计价，使用打车软件或提前预约接送，准备好零钱付车费。' } },
          { name: { en: 'The friendly bar invitation', zh: '“热情”邀请去酒吧' }, text: { en: 'Be careful if a stranger invites you to a bar or club, especially around Taksim — the bill can be huge. Choose places yourself.', zh: '如果陌生人邀请您去酒吧或夜店，尤其在塔克西姆一带，要格外小心——账单可能高得离谱。请自己选择去处。' } },
          { name: { en: 'The dropped shoe brush', zh: '掉落的擦鞋刷' }, text: { en: 'A shoe shiner drops his brush, you pick it up, and he offers a “free” shine — then asks for money. Just walk on.', zh: '擦鞋匠故意掉下刷子，您帮忙捡起后，他会提出“免费”擦鞋，然后向您要钱。直接走开即可。' } },
          { name: { en: 'Unofficial guides', zh: '非正规导游' }, text: { en: 'People who approach you at the big sights offering to “show you around” are often not licensed. Licensed guides carry an official badge.', zh: '在大景点主动上前提出“带您参观”的人往往没有执照。持证导游都佩戴官方导游证。' } },
          { name: { en: 'Currency confusion', zh: '货币混淆' }, text: { en: 'Check prices are in Turkish lira, count your change, and pay by card where possible.', zh: '确认价格以土耳其里拉计算，核对找零，尽量刷卡支付。' } },
        ],
      },
      {
        h: { en: 'Everyday safety tips', zh: '日常安全建议' },
        items: [
          { name: { en: 'Crowds', zh: '人多的地方' }, text: { en: 'Keep bags closed and phones in front pockets in bazaars, trams and ferries.', zh: '在巴扎、电车和轮渡上，拉好包，手机放在前面的口袋里。' } },
          { name: { en: 'Traffic', zh: '交通' }, text: { en: 'Cars do not always stop at crossings — cross carefully.', zh: '车辆在人行横道前不一定会停车，过马路要小心。' } },
          { name: { en: 'Women travelling', zh: '女性出行' }, text: { en: 'Many women travel in Türkiye on their own. Dress a little more modestly outside the big cities and beach resorts, and ignore unwanted attention.', zh: '很多女性独自在土耳其旅行。在大城市和海滨度假区以外，着装稍微保守一些；遇到骚扰直接不予理会。' } },
          { name: { en: 'Earthquakes', zh: '地震' }, text: { en: 'Türkiye is in an earthquake zone. Note your hotel’s emergency exits and follow the instructions of local authorities if anything happens.', zh: '土耳其位于地震带。请留意酒店的紧急出口，如遇情况请听从当地政府的指示。' } },
          { name: { en: 'Water and food', zh: '饮水与饮食' }, text: { en: 'Drink bottled water and choose busy restaurants.', zh: '饮用瓶装水，选择客流多的餐厅。' } },
        ],
      },
      {
        h: { en: 'Emergency numbers', zh: '紧急电话' },
        p: [{
          en: 'The general emergency number in Türkiye is 112 (ambulance, police and fire). Save your hotel’s phone number and your embassy’s contact details before you travel. Travelling with WellXplore, you can reach our team on WhatsApp or WeChat throughout your trip.',
          zh: '土耳其的统一紧急电话是 112（急救、报警和火警）。出行前请保存酒店电话和本国使领馆的联系方式。通过 WellXplore 出行，整个行程中都可以通过 WhatsApp 或微信联系我们的团队。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Is Istanbul safe for tourists?', zh: '伊斯坦布尔对游客安全吗？' }, a: { en: 'The main tourist areas of Istanbul are busy and well policed. The most common problems are pickpocketing, taxi overcharging and bar scams, which you can avoid with the tips above.', zh: '伊斯坦布尔的主要旅游区人流密集，警力充足。最常见的问题是扒窃、出租车多收费和酒吧骗局，按照上述建议可以避免。' } },
      { q: { en: 'Is Cappadocia safe?', zh: '卡帕多奇亚安全吗？' }, a: { en: 'Cappadocia is a quiet, rural area popular with families and couples. Balloon flights only go ahead when the civil aviation authority approves the weather each morning.', zh: '卡帕多奇亚是一个宁静的乡村地区，深受家庭和情侣游客欢迎。热气球只有在民航局每天早晨批准天气条件后才会起飞。' } },
      { q: { en: 'Where should I check official travel advice?', zh: '在哪里查看官方旅行建议？' }, a: { en: 'Check your own government’s travel advice for Türkiye before you book and again before you leave — for example your foreign ministry’s website.', zh: '预订前和出发前，请查看本国政府发布的土耳其旅行建议，例如外交部网站。' } },
    ],
    related: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-cappadocia-6-days', 'activities/private-guide-istanbul'],
  },
  {
    slug: 'turkey-travel-tips-for-chinese-visitors',
    destination: 'turkiye',
    image: 'istanbul-galata',
    ...d,
    title: { en: 'Türkiye Travel Tips for Visitors from China', zh: '中国游客土耳其旅行实用指南' },
    description: {
      en: 'Practical Türkiye travel tips for visitors from China: visas, money and payments, phones and apps, food, tipping, safety and Chinese-speaking guides.',
      zh: '中国游客去土耳其的实用贴士：签证、货币与支付、手机与应用、饮食、小费、安全，以及中文导游。',
    },
    lead: {
      en: 'Before travelling to Türkiye from China, check the visa rules on the official e-Visa website, bring a bank card that works abroad plus some cash in Turkish lira, set up a local SIM or eSIM so you can use maps and messaging apps, and book a Chinese-speaking guide for the big sights.',
      zh: '从中国去土耳其前，请先在官方电子签证网站查看签证要求；带一张可在境外使用的银行卡，并准备一些土耳其里拉现金；办好当地电话卡或 eSIM，方便使用地图和通讯软件；游览主要景点时可预约中文导游。',
    },
    sections: [
      {
        h: { en: 'Before you go', zh: '出发前' },
        ordered: true,
        items: [
          { name: { en: 'Visa', zh: '签证' }, text: { en: 'Rules depend on your passport and change from time to time. Check the official Turkish e-Visa website (evisa.gov.tr) before you book.', zh: '签证规定因护照类型而异，且会不时调整。预订前请在土耳其官方电子签证网站（evisa.gov.tr）确认。' } },
          { name: { en: 'Travel insurance', zh: '旅行保险' }, text: { en: 'Choose a policy that covers medical care abroad and activities such as balloon flights.', zh: '选择涵盖境外医疗以及热气球等活动的保险。' } },
          { name: { en: 'Flights', zh: '航班' }, text: { en: 'Most visitors arrive at Istanbul Airport (IST), then use domestic flights to Cappadocia, Izmir or Antalya.', zh: '大多数游客从伊斯坦布尔机场（IST）入境，再乘国内航班前往卡帕多奇亚、伊兹密尔或安塔利亚。' } },
        ],
      },
      {
        h: { en: 'Money and payments', zh: '货币与支付' },
        items: [
          { name: { en: 'Currency', zh: '货币' }, text: { en: 'The Turkish lira (TRY). Prices in shops and restaurants are in lira.', zh: '土耳其里拉（TRY）。商店和餐厅以里拉标价。' } },
          { name: { en: 'Cards', zh: '银行卡' }, text: { en: 'Visa and Mastercard are widely accepted in cities. Check with your bank whether your card works in Türkiye before you leave.', zh: '城市里普遍接受 Visa 和 Mastercard。出发前请向银行确认您的卡能否在土耳其使用。' } },
          { name: { en: 'Cash', zh: '现金' }, text: { en: 'Useful for markets, small cafés, tips and taxis. Exchange offices in the city usually give better rates than the airport.', zh: '逛市场、小咖啡馆、付小费和打车时很有用。市区兑换点的汇率通常比机场好。' } },
          { name: { en: 'Tipping', zh: '小费' }, text: { en: 'Around 5–10% in restaurants is common; round up for taxis.', zh: '餐厅一般给5%至10%；出租车可凑整。' } },
        ],
      },
      {
        h: { en: 'Phones and apps', zh: '手机与应用' },
        p: [{
          en: 'Buy a local SIM or an eSIM data plan so you can use maps, translation and messaging. Google Maps works well for walking and public transport; WhatsApp is the most common messaging app in Türkiye. Our team answers on WhatsApp and WeChat.',
          zh: '购买当地电话卡或 eSIM 流量套餐，方便使用地图、翻译和通讯软件。谷歌地图在步行和公共交通导航方面很好用；土耳其最常用的通讯软件是 WhatsApp。我们的团队可通过 WhatsApp 和微信为您服务。',
        }],
      },
      {
        h: { en: 'Food, culture and safety', zh: '饮食、文化与安全' },
        items: [
          { name: { en: 'Food', zh: '饮食' }, text: { en: 'Turkish food is varied and not spicy unless you ask. Bread comes with every meal. Drink bottled water.', zh: '土耳其菜种类丰富，除非特别要求，一般不辣。每餐都配面包。建议饮用瓶装水。' } },
          { name: { en: 'Mosques', zh: '清真寺' }, text: { en: 'Cover shoulders and knees; women cover their hair. Avoid prayer times.', zh: '遮住肩膀和膝盖；女士遮住头发。避开礼拜时间。' } },
          { name: { en: 'Safety', zh: '安全' }, text: { en: 'Türkiye’s tourist areas are generally safe. Watch your bag in crowded places and use official taxis or a pre-booked transfer.', zh: '土耳其旅游区总体安全。在人多的地方看好随身物品，乘坐正规出租车或提前预约接送。' } },
        ],
      },
      {
        h: { en: 'Chinese-speaking guides', zh: '中文导游' },
        p: [{
          en: 'WellXplore was founded by two licensed tour guides who guide in both Chinese and English. Mesut and Özlem design every itinerary, and depending on their availability they guide guests themselves; otherwise a licensed WellXplore guide who also speaks Chinese leads your tour.',
          zh: 'WellXplore 由两位持证导游创立，他们都能用中文和英语讲解。所有行程均由 Özlem 和 Mesut 亲自设计；视档期而定，他们会亲自带团，否则由同样会说中文的 WellXplore 持证导游带领。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Do Chinese citizens need a visa for Türkiye?', zh: '中国公民去土耳其需要签证吗？' }, a: { en: 'Visa rules depend on the type of passport and can change. Always check the official e-Visa website (evisa.gov.tr) or the Turkish embassy before you travel.', zh: '签证要求取决于护照类型，并可能调整。出行前请务必在官方电子签证网站（evisa.gov.tr）或土耳其使领馆确认。' } },
      { q: { en: 'Can I pay with Chinese payment apps in Türkiye?', zh: '在土耳其可以用国内的支付软件吗？' }, a: { en: 'Some shops in tourist areas accept them, but not most. Bring an international bank card and some Turkish lira in cash.', zh: '部分旅游区商店可以使用，但大多数不行。请携带国际银行卡和一些土耳其里拉现金。' } },
      { q: { en: 'Are there Chinese-speaking guides in Türkiye?', zh: '土耳其有中文导游吗？' }, a: { en: 'Yes. All WellXplore guides speak Chinese and English, and we tell you your guide’s name the day before your tour.', zh: '有。WellXplore 的导游都能说中文和英语，我们会在行程前一天告知您导游的姓名。' } },
    ],
    related: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-cappadocia-6-days', 'activities/private-guide-istanbul'],
  },
];
