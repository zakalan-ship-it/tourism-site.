import type { L } from '../i18n/languages';

/**
 * Destination hub content (SEO Phase 2). Each hub answers the broad "<place>" search:
 * what it is, the top 10, how many days, where to stay, getting there, when to go,
 * local tips and FAQs, and links down to every tour, experience and transfer.
 *
 * Links: `link` / `tours` take a path under /<lang>/ such as 'tours/<slug>' or 'activities/<slug>';
 * `route` takes a transfer route id. The page shows the route's own time and price, so no
 * numbers are repeated here. A wrong slug or id fails the build.
 *
 * TO REVIEW: Mesut and Özlem should read each hub and add what they tell guests in their own words.
 */
export interface HubItem {
  title: L;
  text: L;
  /** Tours or activities that fit this option. */
  tours?: string[];
  /** Transfer route id: its time and price are shown. */
  route?: string;
}

export interface Hub {
  /** <title> tag (the layout adds the brand when it fits). */
  title: L;
  /** Meta description: the answer plus one proof point, under 155 characters. */
  description: L;
  overview: L[];
  top: { name: L; text: L; link?: string }[];
  days: HubItem[];
  stay: HubItem[];
  arrive: HubItem[];
  when: L[];
  tips: L[];
  faq: { q: L; a: L }[];
}

export const hubs: Record<string, Hub> = {
  istanbul: {
    title: { en: 'Istanbul Travel Guide: Things to Do, Tours and Tips', zh: '伊斯坦布尔旅游攻略：必游景点、行程天数与当地团' },
    description: {
      en: 'The top 10 sights, how many days you need, airports and when to go, from licensed guides who live in Istanbul. Private tours in English and Mandarin.',
      zh: '伊斯坦布尔十大景点、建议天数、机场与最佳季节，由常驻伊斯坦布尔的持证导游整理。提供中文与英文私人导游。',
    },
    overview: [
      {
        en: 'Istanbul was the capital of the Roman, Byzantine and Ottoman empires, and it still feels like three cities in one. The Old City on the historic peninsula holds Hagia Sophia, the Blue Mosque and Topkapı Palace within a short walk of each other. Across the Golden Horn, Galata and Karaköy are the city of cafés, galleries and the cruise port. Across the Bosphorus, the Asian side is where most Istanbulites actually live.',
        zh: '伊斯坦布尔曾是罗马、拜占庭和奥斯曼三大帝国的都城，至今仍像三座城市合而为一。历史半岛上的老城集中了圣索菲亚、蓝色清真寺和托普卡帕宫，步行即可相互往来。金角湾对岸的加拉塔和卡拉柯伊是咖啡馆、画廊和邮轮港所在地；博斯普鲁斯海峡对岸的亚洲区，则是大多数伊斯坦布尔人真正生活的地方。',
      },
      {
        en: 'Our founders Mesut and Özlem live and guide here, in English and Mandarin. This page sums up what we tell our own guests before they arrive: what to see first, how long to stay, which airport to use and which days the big sights close.',
        zh: '我们的创始人 Mesut 和 Özlem 就住在这里，用中文和英文带团。本页汇总了我们在客人到达前会告诉他们的内容：先看什么、待几天、选哪个机场，以及各大景点哪天闭馆。',
      },
    ],
    top: [
      { name: { en: 'Hagia Sophia', zh: '圣索菲亚大清真寺' }, text: { en: 'Justinian’s church of 537, now a mosque. Foreign visitors buy a ticket and see it from the upper galleries; it closes to visitors at prayer times.', zh: '查士丁尼于537年建成的教堂，现为清真寺。外国游客需购票，从楼上回廊参观；礼拜时间不对游客开放。' }, link: 'activities/hagia-sophia-blue-mosque-walking-tour' },
      { name: { en: 'Blue Mosque', zh: '蓝色清真寺' }, text: { en: 'Six minarets and more than 20,000 İznik tiles. Entry is free; dress modestly and avoid prayer times.', zh: '六座宣礼塔与两万多块伊兹尼克瓷砖。免费参观；请着装得体并避开礼拜时间。' }, link: 'activities/hagia-sophia-blue-mosque-walking-tour' },
      { name: { en: 'Topkapı Palace and Harem', zh: '托普卡帕宫与后宫' }, text: { en: 'The Ottoman sultans’ palace, with the treasury, the Harem and terraces over the Bosphorus. Closed on Tuesdays.', zh: '奥斯曼苏丹的宫殿，有珍宝馆、后宫和俯瞰博斯普鲁斯海峡的露台。周二闭馆。' }, link: 'tours/topkapi-palace-harem-private-tour' },
      { name: { en: 'Basilica Cistern', zh: '地下水宫' }, text: { en: 'A 6th-century underground reservoir with 336 columns and two Medusa heads, lit low and quiet.', zh: '六世纪的地下蓄水池，336根石柱和两个美杜莎头像，灯光幽暗静谧。' }, link: 'activities/topkapi-palace-basilica-cistern' },
      { name: { en: 'Grand Bazaar and Spice Bazaar', zh: '大巴扎与香料市场' }, text: { en: 'Covered streets of carpets, lamps, ceramics and spices. The Grand Bazaar is closed on Sundays.', zh: '有顶街道里满是地毯、灯具、陶瓷和香料。大巴扎周日休市。' }, link: 'activities/grand-bazaar-shopping-tour' },
      { name: { en: 'Süleymaniye Mosque', zh: '苏莱曼尼耶清真寺' }, text: { en: 'Mimar Sinan’s masterpiece on the third hill, with the best free view over the Golden Horn.', zh: '建筑大师希南在第三座山丘上的杰作，可免费俯瞰金角湾的最佳景色。' }, link: 'tours/istanbul-mosques-tour-private' },
      { name: { en: 'A Bosphorus cruise', zh: '博斯普鲁斯海峡游船' }, text: { en: 'Palaces, fortresses and wooden waterside mansions between Europe and Asia. Sunset is the best hour.', zh: '欧亚之间的宫殿、城堡与木制水畔别墅。日落时分最美。' }, link: 'activities/bosphorus-sunset-cruise' },
      { name: { en: 'Dolmabahçe Palace', zh: '多尔玛巴赫切宫' }, text: { en: 'The 19th-century palace on the water, all crystal and gold. Closed on Mondays.', zh: '十九世纪的水畔宫殿，满是水晶与金饰。周一闭馆。' }, link: 'tours/istanbul-ottoman-palaces-tour' },
      { name: { en: 'Balat and Fener', zh: '巴拉特与费内尔' }, text: { en: 'Colourful houses, Greek, Armenian and Jewish heritage, and the city’s best street photography.', zh: '彩色房屋、希腊、亚美尼亚与犹太文化遗迹，也是全城最适合街拍的地方。' }, link: 'tours/istanbul-balat-fener-walking-tour' },
      { name: { en: 'Kadıköy and the Asian side', zh: '卡德柯伊与亚洲区' }, text: { en: 'Take the ferry across for the food market, Moda’s seafront and Beylerbeyi Palace.', zh: '乘渡轮过海，逛美食市场、莫达海滨和贝勒贝伊宫。' }, link: 'tours/istanbul-asian-side-beylerbeyi-private' },
    ],
    days: [
      { title: { en: '1 day or a layover', zh: '1天或转机' }, text: { en: 'Enough for the Old City: Hagia Sophia, the Blue Mosque, the Hippodrome and the Basilica Cistern. A layover tour needs at least 7 hours between flights.', zh: '足够游览老城：圣索菲亚、蓝色清真寺、古竞技场和地下水宫。转机游需要两班飞机之间至少7小时。' }, tours: ['tours/istanbul-old-city-private-guide-day', 'tours/istanbul-layover-private-tour'] },
      { title: { en: '2–3 days (our recommendation)', zh: '2–3天（我们的推荐）' }, text: { en: 'Day one in the Old City, day two for Topkapı, the bazaars and a Bosphorus cruise, day three for Dolmabahçe, Balat or the Asian side.', zh: '第一天游老城，第二天参观托普卡帕宫、逛集市并乘船游海峡，第三天去多尔玛巴赫切宫、巴拉特或亚洲区。' }, tours: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-3-days-private-guide'] },
      { title: { en: '4–5 days', zh: '4–5天' }, text: { en: 'Add a slower day and a day trip: the Princes’ Islands, Edirne, or Cappadocia by plane.', zh: '加一天慢游和一次一日游：王子群岛、埃迪尔内，或乘飞机去卡帕多奇亚。' }, tours: ['tours/istanbul-5-days-private-guide', 'tours/princes-islands-private-day-trip', 'tours/cappadocia-day-trip-from-istanbul-by-plane'] },
    ],
    stay: [
      { title: { en: 'Sultanahmet', zh: '苏丹艾哈迈德区' }, text: { en: 'Walk to the main sights; quiet at night. Best for a short first visit.', zh: '步行即达主要景点，夜晚安静。最适合首次短途游。' }, route: 'istanbul-airport-to-sultanahmet' },
      { title: { en: 'Taksim, Galata and Karaköy', zh: '塔克西姆、加拉塔与卡拉柯伊' }, text: { en: 'Restaurants, rooftops and nightlife, with a tram or taxi to the Old City.', zh: '餐厅、屋顶酒吧和夜生活丰富，乘电车或出租车可到老城。' }, route: 'istanbul-airport-to-taksim' },
      { title: { en: 'Beşiktaş and Ortaköy', zh: '贝西克塔什与奥尔塔柯伊' }, text: { en: 'On the Bosphorus, near Dolmabahçe; good for a longer stay.', zh: '位于博斯普鲁斯海峡畔，靠近多尔玛巴赫切宫，适合长住。' }, route: 'istanbul-airport-to-besiktas-ortakoy' },
      { title: { en: 'Kadıköy', zh: '卡德柯伊' }, text: { en: 'The Asian side’s food and café district; closest to Sabiha Gökçen airport.', zh: '亚洲区的美食与咖啡街区，离萨比哈·格克琴机场最近。' }, route: 'sabiha-gokcen-airport-to-kadikoy' },
    ],
    arrive: [
      { title: { en: 'Istanbul Airport (IST)', zh: '伊斯坦布尔机场（IST）' }, text: { en: 'The main hub, north of the city on the European side. Most long-haul flights land here.', zh: '主要枢纽机场，位于城北的欧洲区。大多数远程航班在此降落。' }, route: 'istanbul-airport-to-sultanahmet' },
      { title: { en: 'Sabiha Gökçen Airport (SAW)', zh: '萨比哈·格克琴机场（SAW）' }, text: { en: 'On the Asian side, used by many regional and low-cost flights. Allow extra time for the bridge traffic.', zh: '位于亚洲区，许多地区和廉价航班使用。过桥易堵车，请预留时间。' }, route: 'sabiha-gokcen-airport-to-sultanahmet' },
      { title: { en: 'Galataport cruise terminal', zh: '加拉塔港邮轮码头' }, text: { en: 'Ships dock in Karaköy, a short drive from the Old City.', zh: '邮轮停靠卡拉柯伊，距老城车程很短。' }, route: 'galataport-cruise-terminal-to-istanbul-hotels', tours: ['tours/istanbul-cruise-shore-excursion-private'] },
      { title: { en: 'Between the two airports', zh: '两座机场之间' }, text: { en: 'Arriving at one airport and leaving from the other is common; book a direct car.', zh: '在一个机场到达、另一个机场离开很常见，可预订直达专车。' }, route: 'istanbul-airport-to-sabiha-gokcen-airport' },
    ],
    when: [
      {
        en: 'April–May and September–November are the best months: mild days, clear light and fewer crowds than summer. April brings the tulip festival.',
        zh: '4–5月和9–11月是最佳月份：气候温和、光线通透，游客也比夏季少。4月还有郁金香节。',
      },
      {
        en: 'June–August is hot and the busiest season, so start sightseeing early. December–February is cool and rainy but the quietest, with the lowest hotel prices.',
        zh: '6–8月炎热且游客最多，建议一早出门。12–2月阴冷多雨，却是最清静、酒店最便宜的时候。',
      },
    ],
    tips: [
      { en: 'Topkapı Palace is closed on Tuesdays and Dolmabahçe Palace on Mondays, so plan your palace day around them.', zh: '托普卡帕宫周二闭馆，多尔玛巴赫切宫周一闭馆，安排宫殿游时请避开。' },
      { en: 'Mosques close to visitors during prayers, longest at Friday midday. Cover shoulders and knees; women need a headscarf.', zh: '清真寺在礼拜时段不对游客开放，周五正午最久。请遮盖肩膀和膝盖，女士需戴头巾。' },
      { en: 'The Grand Bazaar is closed on Sundays.', zh: '大巴扎周日休市。' },
      { en: 'Public ferries are the cheapest way to see the Bosphorus. Buy an Istanbulkart for trams, metro and ferries.', zh: '公共渡轮是游览博斯普鲁斯海峡最便宜的方式。乘坐电车、地铁和渡轮可购买 Istanbulkart 交通卡。' },
      { en: 'Traffic is heavy. We walk inside the Old City and drive only between districts.', zh: '交通拥堵严重。我们在老城内步行，只在城区之间乘车。' },
    ],
    faq: [
      { q: { en: 'How many days do you need in Istanbul?', zh: '伊斯坦布尔需要玩几天？' }, a: { en: 'Three days covers the Old City, Topkapı, the bazaars, a Bosphorus cruise and one other district at a comfortable pace. One day is enough for the Old City highlights.', zh: '三天可以从容游览老城、托普卡帕宫、集市、海峡游船和另一个街区。一天足够看完老城精华。' } },
      { q: { en: 'Which airport is better, IST or SAW?', zh: 'IST 和 SAW 哪个机场更好？' }, a: { en: 'Both are about an hour from the Old City. IST has more international flights; SAW is better if you stay on the Asian side.', zh: '两个机场距老城都约一小时。IST 国际航班更多；如果住在亚洲区，SAW 更方便。' } },
      { q: { en: 'Can tourists still visit Hagia Sophia?', zh: '游客还能参观圣索菲亚吗？' }, a: { en: 'Yes. It is a working mosque, so foreign visitors buy a ticket, enter by the visitors’ route to the upper galleries and avoid prayer times.', zh: '可以。它是正在使用的清真寺，外国游客需购票，沿游客通道前往楼上回廊参观，并避开礼拜时间。' } },
      { q: { en: 'Do you have Mandarin-speaking guides in Istanbul?', zh: '伊斯坦布尔有中文导游吗？' }, a: { en: 'Yes. Our founders Mesut and Özlem and our WellXplore guides all guide in English and Mandarin.', zh: '有。我们的创始人 Mesut 和 Özlem 以及 WellXplore 的导游都能用中文和英文讲解。' } },
      { q: { en: 'Can I see Istanbul on a layover?', zh: '转机时能游览伊斯坦布尔吗？' }, a: { en: 'Yes, with at least 7 hours between flights and a visa or e-visa if your nationality needs one. We return you to the airport at least three hours before departure.', zh: '可以，前提是两班飞机之间至少7小时，且如您的国籍需要，持有签证或电子签证。我们保证在起飞前至少三小时送您回机场。' } },
    ],
  },

  cappadocia: {
    title: { en: 'Cappadocia Travel Guide: Balloons, Valleys, Tours and Tips', zh: '卡帕多奇亚旅游攻略：热气球、山谷、行程与贴士' },
    description: {
      en: 'Balloon flights, Red and Green tours, how many days you need and which airport to use: a local guide to Cappadocia with tours from Istanbul.',
      zh: '热气球、红线与绿线、建议天数和机场选择：当地导游的卡帕多奇亚攻略，含伊斯坦布尔出发的行程。',
    },
    overview: [
      {
        en: 'Cappadocia is a high volcanic plateau in central Türkiye, where wind and rain carved soft tuff into fairy chimneys, valleys and cliffs. For centuries people dug homes, churches and whole underground cities into the rock. Today the villages of Göreme, Uçhisar and Ürgüp are full of cave hotels, and at sunrise the sky fills with hot air balloons.',
        zh: '卡帕多奇亚是土耳其中部的火山高原，风雨把松软的凝灰岩雕琢成精灵烟囱、山谷和悬崖。数百年来，人们在岩石中凿出住宅、教堂乃至整座地下城。如今格雷梅、乌奇希萨和于尔居普等小镇遍布洞穴酒店，日出时分漫天都是热气球。',
      },
      {
        en: 'Most visitors fly in from Istanbul for two or three nights. The sights split neatly into two day tours, the Red Tour in the north and the Green Tour in the south, plus a balloon morning and a sunset in the valleys.',
        zh: '大多数游客从伊斯坦布尔飞来住两三晚。景点可清楚地分为两条一日游线路——北边的红线和南边的绿线——再加一个热气球清晨和一次山谷日落。',
      },
    ],
    top: [
      { name: { en: 'Hot air balloon flight', zh: '热气球飞行' }, text: { en: 'An hour over the valleys at sunrise. Flights depend on the wind and are confirmed the evening before.', zh: '日出时在山谷上空飞行约一小时。是否起飞取决于风况，前一晚确认。' }, link: 'activities/cappadocia-hot-air-balloon' },
      { name: { en: 'Göreme Open-Air Museum', zh: '格雷梅露天博物馆' }, text: { en: 'A monastery valley of rock-cut churches with Byzantine frescoes; the Dark Church has a separate ticket.', zh: '岩凿教堂组成的修道院山谷，保存着拜占庭壁画；黑暗教堂需另购门票。' }, link: 'tours/private-cappadocia-red-tour' },
      { name: { en: 'Uçhisar Castle', zh: '乌奇希萨城堡' }, text: { en: 'A rock citadel riddled with rooms, and the highest viewpoint in the region.', zh: '布满洞室的岩石城堡，也是全区最高的观景点。' }, link: 'tours/cappadocia-red-tour' },
      { name: { en: 'Paşabağ and Devrent valleys', zh: '帕夏巴、德夫伦特山谷' }, text: { en: 'The classic mushroom-capped fairy chimneys and rock shapes like animals.', zh: '经典的蘑菇顶精灵烟囱，以及形似动物的奇岩。' }, link: 'tours/cappadocia-red-tour' },
      { name: { en: 'Red and Rose valleys at sunset', zh: '红谷与玫瑰谷日落' }, text: { en: 'Walk among pink cliffs and hidden churches, then watch the light turn the rock red.', zh: '在粉色崖壁和隐秘教堂间徒步，看夕阳把岩石染红。' }, link: 'activities/cappadocia-valley-hiking' },
      { name: { en: 'Derinkuyu or Kaymaklı underground city', zh: '代林库尤或凯马克勒地下城' }, text: { en: 'Many levels of tunnels, stables and chapels dug to shelter thousands.', zh: '多层隧道、马厩和礼拜堂，可容纳数千人避难。' }, link: 'tours/cappadocia-green-tour' },
      { name: { en: 'Ihlara Valley and Selime', zh: '伊赫拉拉山谷与塞利梅' }, text: { en: 'A green canyon walk by the river, and a cathedral-sized monastery carved in the cliff.', zh: '沿河的绿色峡谷徒步，以及凿在崖壁中、大如教堂的修道院。' }, link: 'tours/cappadocia-green-tour' },
      { name: { en: 'Avanos pottery', zh: '阿瓦诺斯陶艺' }, text: { en: 'A Kızılırmak river town with a long tradition of red-clay pottery. Try the wheel yourself.', zh: '红河畔的小镇，红陶传统悠久，可以亲手拉坯。' }, link: 'activities/cappadocia-pottery-workshop-avanos' },
      { name: { en: 'Soğanlı and hidden Cappadocia', zh: '索安勒与小众卡帕多奇亚' }, text: { en: 'Quiet valleys of painted churches away from the tour buses.', zh: '远离旅游大巴、满是彩绘教堂的宁静山谷。' }, link: 'tours/private-hidden-cappadocia-soganli-tour' },
      { name: { en: 'Sunset by ATV or on horseback', zh: '日落骑ATV或骑马' }, text: { en: 'Ride out to a viewpoint for the evening light over the valleys.', zh: '骑行到观景点，看山谷上的傍晚光线。' }, link: 'activities/cappadocia-atv-sunset' },
    ],
    days: [
      { title: { en: '1 day from Istanbul', zh: '伊斯坦布尔出发1天' }, text: { en: 'Possible with early and late flights, but there is no balloon: flights leave at sunrise, so they need a night here.', zh: '搭早晚航班可以往返，但无法乘热气球：热气球在日出起飞，必须在当地住一晚。' }, tours: ['tours/cappadocia-day-trip-from-istanbul-by-plane'] },
      { title: { en: '2 days', zh: '2天' }, text: { en: 'One balloon morning, the Red Tour and the Green Tour. Busy, but it covers the main sights.', zh: '一个热气球清晨，加上红线和绿线。行程紧凑，但能看遍主要景点。' }, tours: ['tours/cappadocia-2-days-from-istanbul-private', 'tours/cappadocia-2-days-small-group-with-airport-transfers'] },
      { title: { en: '3 days (our recommendation)', zh: '3天（我们的推荐）' }, text: { en: 'A spare morning in case the balloon is cancelled, plus time for a valley walk or hidden Cappadocia.', zh: '多一个清晨以防热气球取消，还能安排山谷徒步或小众景点。' }, tours: ['tours/cappadocia-3-days-from-istanbul-private', 'tours/cappadocia-3-days-from-istanbul-small-group'] },
    ],
    stay: [
      { title: { en: 'Göreme', zh: '格雷梅' }, text: { en: 'The centre of everything, with the most cave hotels and the classic balloon-view terraces.', zh: '一切的中心，洞穴酒店最多，也有经典的热气球观景露台。' }, route: 'kayseri-airport-to-cappadocia' },
      { title: { en: 'Uçhisar', zh: '乌奇希萨' }, text: { en: 'Quieter, higher and more upmarket, with wide views across the valleys.', zh: '更安静、地势更高、更高档，山谷视野开阔。' }, route: 'nevsehir-airport-to-cappadocia' },
      { title: { en: 'Ürgüp', zh: '于尔居普' }, text: { en: 'A real town with restaurants and wineries, a short drive from the valleys.', zh: '真正的小城，有餐厅和酒庄，开车去山谷很近。' }, route: 'kayseri-airport-to-cappadocia' },
    ],
    arrive: [
      { title: { en: 'Kayseri Airport (ASR)', zh: '开塞利机场（ASR）' }, text: { en: 'More flights from Istanbul, about 1 hour 20 minutes in the air.', zh: '从伊斯坦布尔出发的航班较多，飞行约1小时20分钟。' }, route: 'kayseri-airport-to-cappadocia' },
      { title: { en: 'Nevşehir Airport (NAV)', zh: '内夫谢希尔机场（NAV）' }, text: { en: 'Closer to the villages, with fewer flights.', zh: '离小镇更近，但航班较少。' }, route: 'nevsehir-airport-to-cappadocia' },
      { title: { en: 'By road from Antalya', zh: '从安塔利亚走陆路' }, text: { en: 'A long scenic drive over the Taurus Mountains.', zh: '翻越托罗斯山脉的长途风景自驾。' }, route: 'cappadocia-to-antalya' },
      { title: { en: 'By road from Pamukkale', zh: '从棉花堡走陆路' }, text: { en: 'A full travel day, often broken with a stop in Konya.', zh: '需要一整天，常在科尼亚停留休息。' }, route: 'cappadocia-to-pamukkale' },
    ],
    when: [
      {
        en: 'April–June and September–October bring mild days and the most reliable balloon conditions. Mornings are cold even in summer, so bring a warm layer for the balloon.',
        zh: '4–6月和9–10月气候温和，热气球起飞也最稳定。即使夏天清晨也很冷，乘热气球请带保暖外套。',
      },
      {
        en: 'July and August are hot in the afternoon but good for balloons. Winter brings snow on the fairy chimneys and the quietest valleys, but more flights are cancelled by wind.',
        zh: '7–8月午后炎热，但适合热气球。冬季精灵烟囱覆雪，山谷最清静，但因风取消的航班也更多。',
      },
    ],
    tips: [
      { en: 'Book the balloon for your first morning. If it is cancelled, you can try again the next day.', zh: '把热气球订在第一天清晨。若被取消，第二天还能再试。' },
      // VERIFY-BALLOON-REFUND: refund/rebooking promise not yet confirmed with balloon suppliers. Do not copy or extend; see docs/05-cancellation-policy-draft.md.
      { en: 'Flights are confirmed the evening before, and cancelled flights are fully refunded.', zh: '是否起飞于前一晚确认，航班取消将全额退款。' },
      { en: 'The Red Tour covers the north (Göreme, Uçhisar, Paşabağ, Avanos); the Green Tour covers the south (an underground city, Ihlara Valley, Selime).', zh: '红线游览北部（格雷梅、乌奇希萨、帕夏巴、阿瓦诺斯）；绿线游览南部（地下城、伊赫拉拉山谷、塞利梅）。' },
      { en: 'Wear shoes with grip: valley paths are dusty and the underground cities have low, steep passages.', zh: '请穿防滑鞋：山谷小路尘土多，地下城通道低矮陡峭。' },
    ],
    faq: [
      { q: { en: 'Red Tour or Green Tour: which is better?', zh: '红线和绿线哪个更好？' }, a: { en: 'Do both if you can. With only one day, choose the Red Tour for the classic fairy chimneys, or the Green Tour for the underground city and the Ihlara Valley walk.', zh: '有时间最好两条都去。如果只有一天，想看经典精灵烟囱选红线，想看地下城和伊赫拉拉峡谷徒步选绿线。' } },
      { q: { en: 'Should I fly to Kayseri or Nevşehir?', zh: '应该飞开塞利还是内夫谢希尔？' }, a: { en: 'Kayseri has more flights; Nevşehir is a little closer. Choose by flight time, then book the matching airport transfer.', zh: '开塞利航班更多，内夫谢希尔稍近一些。按航班时间选择，再预订对应的机场接送。' } },
      // VERIFY-BALLOON-REFUND: refund/rebooking promise not yet confirmed with balloon suppliers. Do not copy or extend; see docs/05-cancellation-policy-draft.md.
      { q: { en: 'What happens if my balloon flight is cancelled?', zh: '热气球取消了怎么办？' }, a: { en: 'You get a full refund, or we move you to the next morning if you are still here. That is why we recommend two or more nights.', zh: '全额退款；如果您还在当地，我们会改到第二天清晨。所以我们建议至少住两晚。' } },
      { q: { en: 'How many days do you need in Cappadocia?', zh: '卡帕多奇亚需要玩几天？' }, a: { en: 'Two nights is the minimum for a balloon and both tours; three nights gives a spare balloon morning.', zh: '至少两晚才能安排热气球和两条线路；三晚则多出一个备用的热气球清晨。' } },
      { q: { en: 'Can I visit Cappadocia from Istanbul?', zh: '可以从伊斯坦布尔去卡帕多奇亚吗？' }, a: { en: 'Yes. Our fly-in tours include the flights from Istanbul, airport transfers, hotels and guided days.', zh: '可以。我们的飞机往返行程包含伊斯坦布尔往返航班、机场接送、酒店和导游游览。' } },
    ],
  },

  antalya: {
    title: { en: 'Antalya Travel Guide: Things to Do, Day Trips and the D400', zh: '安塔利亚旅游攻略：景点、一日游与 D400 海岸公路' },
    description: {
      en: 'Old town, waterfalls, Roman theatres, Kekova and the D400 coastal road to Kaş: where to stay and what to see in Antalya, from a local agency.',
      zh: '老城、瀑布、罗马剧场、凯考瓦与通往卡什的 D400 海岸公路：当地旅行社的安塔利亚住宿与游玩攻略。',
    },
    overview: [
      {
        en: 'Antalya is the capital of the Turquoise Coast. Its walled old town, Kaleiçi, sits above a Roman harbour, with the Taurus Mountains behind and long beaches either side. Within a day’s drive are some of the best ancient sites in Türkiye, from the theatre of Aspendos to the sunken city of Kekova.',
        zh: '安塔利亚是绿松石海岸的首府。城墙环绕的卡莱伊奇老城俯临罗马古港，背靠托罗斯山脉，两侧是绵长的海滩。一天车程内有土耳其最好的一批古迹，从阿斯潘多斯剧场到凯考瓦海底古城。',
      },
      {
        en: 'West of the city, the D400 coastal road runs along cliffs above the sea to Kaş and Kaputaş beach: one of the most photographed drives in the country, and a favourite with our Chinese guests.',
        zh: '城西的 D400 海岸公路沿海崖一路通往卡什和卡普塔斯海滩，是土耳其最常被拍摄的公路之一，也深受我们中国客人的喜爱。',
      },
    ],
    top: [
      { name: { en: 'Kaleiçi old town', zh: '卡莱伊奇老城' }, text: { en: 'Ottoman houses, Hadrian’s Gate and the old harbour, best on foot in the evening.', zh: '奥斯曼民居、哈德良门和古港，傍晚步行最惬意。' }, link: 'tours/antalya-old-town-kaleici-private-walking-tour' },
      { name: { en: 'Düden Waterfalls', zh: '杜顿瀑布' }, text: { en: 'The lower falls drop straight off the cliffs into the sea; see them from a boat.', zh: '下杜顿瀑布从悬崖直落入海，最好乘船观看。' }, link: 'tours/antalya-city-tour-duden-waterfalls-cable-car-boat' },
      { name: { en: 'Perge and Aspendos', zh: '佩尔格与阿斯潘多斯' }, text: { en: 'A Roman city with colonnaded streets, and one of the best-preserved Roman theatres anywhere.', zh: '拥有柱廊街道的罗马古城，以及世界上保存最完好的罗马剧场之一。' }, link: 'tours/perge-aspendos-side-private-tour' },
      { name: { en: 'Side', zh: '锡德' }, text: { en: 'A harbour town built into ancient ruins, with the Temple of Apollo on the sea.', zh: '建在古城遗址中的港口小镇，阿波罗神庙就在海边。' }, link: 'tours/side-manavgat-waterfall-tour' },
      { name: { en: 'The D400 and Kaputaş beach', zh: 'D400 公路与卡普塔斯海滩' }, text: { en: 'Cliff-top road, turquoise coves and a beach at the foot of a gorge between Kalkan and Kaş.', zh: '崖顶公路、碧绿海湾，以及卡尔坎与卡什之间峡谷脚下的海滩。' }, link: 'tours/d400-coastal-road-private-tour-antalya-kaputas-kas' },
      { name: { en: 'Kekova and Myra', zh: '凯考瓦与米拉' }, text: { en: 'A boat over the sunken city, Lycian rock tombs and the Church of St Nicholas in Demre.', zh: '乘船看海底古城，参观吕基亚岩墓和代姆雷的圣尼古拉教堂。' }, link: 'tours/demre-myra-kekova-sunken-city-tour' },
      { name: { en: 'Termessos', zh: '特尔梅索斯' }, text: { en: 'A mountain city in a national park that even Alexander the Great did not take.', zh: '国家公园里的山城，连亚历山大大帝都未能攻下。' }, link: 'tours/termessos-private-tour' },
      { name: { en: 'Olympos and the Chimaera', zh: '奥林波斯与喀迈拉火焰' }, text: { en: 'Ruins in a wooded valley, then natural flames burning from the hillside at dusk.', zh: '林间山谷中的遗址，黄昏时还能看到从山坡冒出的天然火焰。' }, link: 'tours/olympos-chimaera-evening-tour' },
      { name: { en: 'Köprülü Canyon rafting', zh: '科普鲁卢峡谷漂流' }, text: { en: 'Easy, family-friendly rafting in cold, clear water.', zh: '在清凉澄澈的河水中漂流，难度低，适合全家。' }, link: 'activities/koprulu-canyon-rafting' },
      { name: { en: 'Tahtalı cable car', zh: '塔塔勒缆车' }, text: { en: 'Up to over 2,300 metres for a view down the whole coast.', zh: '登上两千三百多米的山顶，俯瞰整条海岸。' }, link: 'activities/tahtali-olympos-cable-car' },
    ],
    days: [
      { title: { en: '1 day (cruise or stopover)', zh: '1天（邮轮或中转）' }, text: { en: 'Kaleiçi, the Düden Waterfalls and the cable car, or Perge and Aspendos.', zh: '卡莱伊奇老城、杜顿瀑布和缆车，或者佩尔格与阿斯潘多斯。' }, tours: ['tours/antalya-shore-excursion-from-cruise-port', 'tours/antalya-city-tour-duden-waterfalls-cable-car-boat'] },
      { title: { en: '3–4 days', zh: '3–4天' }, text: { en: 'The city, the ancient sites to the east and one day on the D400 to Kaputaş and Kaş.', zh: '市区、东边的古迹，再用一天走 D400 去卡普塔斯和卡什。' }, tours: ['tours/antalya-3-day-private-tour', 'tours/d400-coastal-road-private-tour-antalya-kaputas-kas'] },
      { title: { en: '5–7 days', zh: '5–7天' }, text: { en: 'Add a slow road trip west along the D400 with nights in Kaş, or a day to Pamukkale.', zh: '加一段沿 D400 向西的慢节奏公路游，在卡什过夜，或一天往返棉花堡。' }, tours: ['tours/d400-3-day-turquoise-coast-road-trip-antalya-to-fethiye', 'tours/pamukkale-day-trip-from-antalya'] },
    ],
    stay: [
      { title: { en: 'Kaleiçi and the city centre', zh: '卡莱伊奇与市中心' }, text: { en: 'Boutique hotels in the old town, best for sightseeing and day trips.', zh: '老城里的精品酒店，最适合观光和一日游。' }, route: 'antalya-airport-to-antalya-city' },
      { title: { en: 'Lara and Konyaaltı', zh: '拉拉与孔亚尔特' }, text: { en: 'City beaches with big hotels, close to the airport and the centre.', zh: '有大型酒店的城市海滩，离机场和市中心都近。' }, route: 'antalya-airport-to-lara' },
      { title: { en: 'Belek and Side', zh: '贝莱克与锡德' }, text: { en: 'All-inclusive resorts and golf to the east, near Aspendos.', zh: '东边的全包度假村和高尔夫球场，靠近阿斯潘多斯。' }, route: 'antalya-airport-to-belek' },
      { title: { en: 'Kemer', zh: '凯梅尔' }, text: { en: 'Pine-backed coves to the south-west, near Olympos and the cable car.', zh: '西南方松林环抱的海湾，靠近奥林波斯和缆车。' }, route: 'antalya-airport-to-kemer' },
      { title: { en: 'Kaş and Kalkan', zh: '卡什与卡尔坎' }, text: { en: 'Small harbour towns on the D400, for Kekova, Kaputaş and diving.', zh: 'D400 上的小港镇，方便去凯考瓦、卡普塔斯和潜水。' }, route: 'antalya-airport-to-kas' },
    ],
    arrive: [
      { title: { en: 'Antalya Airport (AYT)', zh: '安塔利亚机场（AYT）' }, text: { en: 'Direct flights from Istanbul and much of Europe; about 1 hour 15 minutes from Istanbul.', zh: '有来自伊斯坦布尔和欧洲各地的直航；从伊斯坦布尔飞约1小时15分钟。' }, route: 'antalya-airport-to-antalya-city' },
      { title: { en: 'Antalya cruise port', zh: '安塔利亚邮轮港' }, text: { en: 'Ships dock west of the centre, near Konyaaltı beach.', zh: '邮轮停靠市中心以西，靠近孔亚尔特海滩。' }, route: 'antalya-cruise-port-to-antalya-airport', tours: ['tours/antalya-shore-excursion-from-cruise-port'] },
      { title: { en: 'By road from Pamukkale', zh: '从棉花堡走陆路' }, text: { en: 'A common link in a Türkiye tour, through the lakes and mountains.', zh: '土耳其环游中常见的衔接路段，途经湖泊与群山。' }, route: 'antalya-to-pamukkale' },
    ],
    when: [
      {
        en: 'May, June, September and October are best: warm sea, long days and comfortable heat for the ancient sites.',
        zh: '5月、6月、9月和10月最佳：海水温暖、白昼长，参观古迹也不会太热。',
      },
      {
        en: 'July and August are very hot, so plan sightseeing early and keep afternoons for the sea. Winter is mild and quiet, good for the ruins but too cool for most people to swim.',
        zh: '7–8月非常炎热，建议一早观光、午后下海。冬季温和清静，适合看遗址，但对大多数人来说太凉不宜游泳。',
      },
    ],
    tips: [
      { en: 'Swimming over the sunken city at Kekova is forbidden; you see it from the boat.', zh: '凯考瓦海底古城上方禁止游泳，只能在船上观看。' },
      { en: 'Kaputaş beach is reached by a long stairway from the road, and the car park fills by late morning.', zh: '卡普塔斯海滩要从公路走长长的台阶下去，停车场上午晚些时候就满了。' },
      { en: 'Drive the D400 westwards in the morning and stop at the viewpoints on the sea side of the road.', zh: '上午沿 D400 向西行驶，在靠海一侧的观景点停车拍照。' },
      { en: 'See the Chimaera flames after dark: bring a torch for the uphill path.', zh: '天黑后去看喀迈拉火焰，上山小路请带手电筒。' },
    ],
    faq: [
      { q: { en: 'What is the D400 coastal road?', zh: '什么是 D400 海岸公路？' }, a: { en: 'The main road along Türkiye’s south coast. The stretch from Antalya to Kaş, Kalkan and Fethiye runs above the sea past Kaputaş beach, and it is best done with a driver so you can stop for photos.', zh: '土耳其南部海岸的主干道。从安塔利亚到卡什、卡尔坎和费特希耶的路段沿海而行、途经卡普塔斯海滩，最好请司机驾驶，以便随时停车拍照。' } },
      { q: { en: 'Where should I stay in Antalya?', zh: '在安塔利亚住哪里好？' }, a: { en: 'Kaleiçi for sightseeing, Lara or Konyaaltı for city beaches, Belek or Side for resorts, and Kaş for the D400 and Kekova.', zh: '观光住卡莱伊奇，城市海滩住拉拉或孔亚尔特，度假村住贝莱克或锡德，走 D400 和去凯考瓦住卡什。' } },
      { q: { en: 'Can I visit Pamukkale from Antalya?', zh: '能从安塔利亚去棉花堡吗？' }, a: { en: 'Yes, as a long day trip by private car, or on a 3-day tour that adds a night.', zh: '可以，乘私人专车一日往返（行程较长），或参加多住一晚的3天行程。' } },
      { q: { en: 'How many days do you need in Antalya?', zh: '安塔利亚需要玩几天？' }, a: { en: 'Three or four days covers the city, the ancient sites and one day on the D400. Add more for beach time or a road trip to Kaş.', zh: '三四天可游览市区、古迹并走一天 D400。想多些海滩时光或自驾去卡什，可再加几天。' } },
    ],
  },

  ephesus: {
    title: { en: 'Ephesus Travel Guide: Visiting Ephesus from Kuşadası and Izmir', zh: '以弗所旅游攻略：从库沙达瑟和伊兹密尔出发' },
    description: {
      en: 'How to visit Ephesus: the walking route, Terrace Houses, the House of the Virgin Mary and shore excursions from Kuşadası timed to your ship.',
      zh: '如何游览以弗所：步行路线、山坡住宅、圣母玛利亚之家，以及按邮轮时间安排的库沙达瑟岸上游。',
    },
    overview: [
      {
        en: 'Ephesus was one of the largest cities of the Roman Empire and is one of the best-preserved ancient cities in the Mediterranean. You walk down a marble street past temples, fountains and the Terrace Houses to the Library of Celsus and the Great Theatre. Around it lie the Temple of Artemis, the Basilica of St John and the House of the Virgin Mary.',
        zh: '以弗所曾是罗马帝国最大的城市之一，也是地中海地区保存最完好的古城之一。沿大理石街道而下，经过神庙、喷泉和山坡住宅，就到了塞尔苏斯图书馆和大剧场。周边还有阿尔忒弥斯神庙、圣约翰大教堂和圣母玛利亚之家。',
      },
      {
        en: 'Most visitors come from the cruise port at Kuşadası, from Izmir airport, or on a tour from Istanbul. The town next to the site is Selçuk; Kuşadası is the seaside resort and port.',
        zh: '大多数游客从库沙达瑟邮轮港、伊兹密尔机场或参加伊斯坦布尔出发的行程前来。紧邻遗址的小镇是塞尔丘克，库沙达瑟则是海滨度假地和港口。',
      },
    ],
    top: [
      { name: { en: 'Library of Celsus', zh: '塞尔苏斯图书馆' }, text: { en: 'The two-storey façade of AD 117, the most photographed building in Ephesus.', zh: '公元117年的两层立面，以弗所最上镜的建筑。' }, link: 'tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john' },
      { name: { en: 'Great Theatre', zh: '大剧场' }, text: { en: 'Seats for about 24,000 people, where St Paul’s preaching started a riot.', zh: '可容纳约两万四千人，圣保罗曾在此布道引发骚乱。' }, link: 'tours/biblical-ephesus-shore-excursion-kusadasi' },
      { name: { en: 'Curetes Street', zh: '库瑞特斯大街' }, text: { en: 'The marble main street, lined with the Temple of Hadrian, fountains and public latrines.', zh: '大理石主街，两旁有哈德良神庙、喷泉和公共厕所遗迹。' }, link: 'tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john' },
      { name: { en: 'Terrace Houses', zh: '山坡住宅' }, text: { en: 'Covered Roman homes with mosaics and wall paintings; separate ticket, and cooler inside.', zh: '有顶棚保护的罗马宅邸，保存着马赛克和壁画；需另购门票，室内较凉爽。' }, link: 'tours/kusadasi-shore-excursion-ephesus-terrace-houses' },
      { name: { en: 'House of the Virgin Mary', zh: '圣母玛利亚之家' }, text: { en: 'A small stone chapel on the mountain, believed to be Mary’s last home and visited by popes.', zh: '山上的小石屋礼拜堂，相传是圣母最后的居所，多位教宗曾到访。' }, link: 'tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john' },
      { name: { en: 'Basilica of St John', zh: '圣约翰大教堂' }, text: { en: 'Justinian’s basilica over the tomb of St John on Ayasuluk Hill in Selçuk.', zh: '查士丁尼在塞尔丘克阿亚苏鲁克山上、圣约翰墓之上修建的大教堂。' }, link: 'tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john' },
      { name: { en: 'Temple of Artemis', zh: '阿尔忒弥斯神庙' }, text: { en: 'One of the Seven Wonders of the Ancient World; a single column stands today.', zh: '古代世界七大奇迹之一，如今只剩一根石柱。' }, link: 'tours/biblical-ephesus-shore-excursion-kusadasi' },
      { name: { en: 'Ephesus Museum', zh: '以弗所博物馆' }, text: { en: 'In Selçuk, with the statues of Artemis and finds from the Terrace Houses.', zh: '位于塞尔丘克，收藏阿尔忒弥斯雕像和山坡住宅出土文物。' } },
      { name: { en: 'Şirince', zh: '希林杰' }, text: { en: 'A hillside village of stone houses, known for its fruit wines.', zh: '山坡上的石屋村落，以果酒闻名。' }, link: 'tours/ephesus-sirince-shore-excursion-kusadasi' },
      { name: { en: 'Priene, Miletus and Didyma', zh: '普列尼、米利都与迪迪马' }, text: { en: 'Three quieter ancient sites south of Kuşadası, ending at the huge Temple of Apollo.', zh: '库沙达瑟以南三处较清静的古迹，最后一站是宏伟的阿波罗神庙。' }, link: 'tours/priene-miletus-didyma-shore-excursion-kusadasi' },
    ],
    days: [
      { title: { en: 'Half a day', zh: '半天' }, text: { en: 'Ephesus itself, walking downhill from the upper gate to the lower gate, with the House of the Virgin Mary on the way.', zh: '游览以弗所遗址，从上门一路下坡走到下门，途中参观圣母玛利亚之家。' }, tours: ['tours/ephesus-small-group-shore-excursion-kusadasi'] },
      { title: { en: '1 day or a cruise stop', zh: '1天或邮轮停靠日' }, text: { en: 'Ephesus with the Terrace Houses, plus the House of the Virgin Mary and St John, or Şirince.', zh: '以弗所和山坡住宅，再加圣母玛利亚之家与圣约翰大教堂，或者希林杰。' }, tours: ['tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john', 'tours/ephesus-day-trip-from-istanbul-by-plane'] },
      { title: { en: '2 days', zh: '2天' }, text: { en: 'Ephesus one day and Pamukkale the next, with a night in between.', zh: '一天以弗所，一天棉花堡，中间住一晚。' }, tours: ['tours/ephesus-pamukkale-2-day-private-tour'] },
    ],
    stay: [
      { title: { en: 'Selçuk', zh: '塞尔丘克' }, text: { en: 'A small town five minutes from the site, with family-run hotels.', zh: '距遗址五分钟的小镇，有很多家庭经营的酒店。' }, route: 'izmir-airport-to-kusadasi-selcuk' },
      { title: { en: 'Kuşadası', zh: '库沙达瑟' }, text: { en: 'A seaside resort with a marina and beaches, 20 minutes away.', zh: '有游艇码头和海滩的海滨度假地，车程20分钟。' }, route: 'izmir-airport-to-kusadasi-selcuk' },
      { title: { en: 'Şirince', zh: '希林杰' }, text: { en: 'Boutique stone-house hotels in the hills above Selçuk.', zh: '塞尔丘克上方山间的石屋精品酒店。' } },
    ],
    arrive: [
      { title: { en: 'Kuşadası cruise port', zh: '库沙达瑟邮轮港' }, text: { en: 'We meet you at the port gate and plan the day around your ship’s all-aboard time.', zh: '我们在港口大门迎接，并按邮轮的登船截止时间安排行程。' }, route: 'kusadasi-cruise-port-to-selcuk-ephesus', tours: ['tours/kusadasi-shore-excursion-ephesus-virgin-mary-st-john'] },
      { title: { en: 'Izmir Airport (ADB)', zh: '伊兹密尔机场（ADB）' }, text: { en: 'Flights from Istanbul take about an hour.', zh: '从伊斯坦布尔飞约一小时。' }, route: 'izmir-airport-to-kusadasi-selcuk' },
      { title: { en: 'Izmir cruise port', zh: '伊兹密尔邮轮港' }, text: { en: 'Some ships call at Izmir instead; Ephesus is about an hour’s drive.', zh: '部分邮轮停靠伊兹密尔，到以弗所车程约一小时。' }, tours: ['tours/ephesus-shore-excursion-from-izmir-port'] },
      { title: { en: 'From Pamukkale', zh: '从棉花堡出发' }, text: { en: 'The usual next stop on a Türkiye tour.', zh: '土耳其环游中常见的下一站。' }, route: 'kusadasi-selcuk-to-pamukkale' },
    ],
    when: [
      {
        en: 'March–June and September–November are best. The site has very little shade, so in summer arrive at opening time and carry water.',
        zh: '3–6月和9–11月最佳。遗址几乎没有遮荫，夏季请开门即到并携带饮用水。',
      },
      {
        en: 'Cruise days are the busiest. Starting early, or doing the Terrace Houses in the middle of the day, avoids the worst of the crowds.',
        zh: '邮轮停靠日游客最多。尽早出发，或在中午参观有顶棚的山坡住宅，可避开人潮。',
      },
    ],
    tips: [
      { en: 'Walk downhill: start at the upper gate and finish at the lower gate, where your driver waits.', zh: '下坡走更轻松：从上门进入，在下门结束，司机在那里等候。' },
      { en: 'The marble is slippery and uneven, so wear shoes with grip.', zh: '大理石路面湿滑不平，请穿防滑鞋。' },
      { en: 'The Terrace Houses are worth the extra ticket for the mosaics, and they are shaded.', zh: '山坡住宅的马赛克值得另购门票，而且有遮荫。' },
      { en: 'On a cruise, a private tour can return you to the ship on time without waiting for a coach group.', zh: '乘邮轮时，私人团可准时送您回船，无需等待大巴团。' },
    ],
    faq: [
      { q: { en: 'How long do you need at Ephesus?', zh: '以弗所需要游览多久？' }, a: { en: 'About two to three hours for the main site, plus an hour for the Terrace Houses. A full day adds the House of the Virgin Mary and St John.', zh: '主遗址约两到三小时，山坡住宅再加一小时。一整天可加上圣母玛利亚之家和圣约翰大教堂。' } },
      { q: { en: 'Private tour or the ship’s excursion?', zh: '私人团还是邮轮团？' }, a: { en: 'A private tour goes at your pace and avoids waiting for a full coach. We plan the route around your all-aboard time and meet you at the port gate.', zh: '私人团按您的节奏游览，不必等整车人。我们按登船截止时间规划路线，并在港口大门迎接。' } },
      { q: { en: 'Can I visit Ephesus from Istanbul?', zh: '能从伊斯坦布尔去以弗所吗？' }, a: { en: 'Yes, as a day trip by plane to Izmir, or on a multi-day tour that adds Pamukkale or Cappadocia.', zh: '可以，乘飞机到伊兹密尔一日往返，或参加加上棉花堡或卡帕多奇亚的多日行程。' } },
      { q: { en: 'Is Ephesus suitable for limited mobility?', zh: '行动不便者适合游览以弗所吗？' }, a: { en: 'Partly. We run a gentler route with drop-offs at both gates and the flattest paths.', zh: '部分适合。我们有更轻松的路线，在两个大门分别接送，走最平坦的路段。' } },
    ],
  },

  pamukkale: {
    title: { en: 'Pamukkale Travel Guide: Travertines, Hierapolis and Day Trips', zh: '棉花堡旅游攻略：钙华梯田、希拉波利斯与一日游' },
    description: {
      en: 'Barefoot rules, the Antique Pool, Hierapolis and the best time of day: how to visit Pamukkale from Istanbul, Antalya or Kuşadası.',
      zh: '赤足规定、古代温泉池、希拉波利斯和最佳游览时段：如何从伊斯坦布尔、安塔利亚或库沙达瑟前往棉花堡。',
    },
    overview: [
      {
        en: 'Pamukkale, the “cotton castle”, is a hillside of white travertine terraces and warm pools formed by calcium-rich springs. On top stands Hierapolis, a Roman spa city with a theatre, a vast necropolis and the Antique Pool, where you can swim among fallen columns.',
        zh: '棉花堡意为“棉花城堡”，是富含钙质的温泉在山坡上形成的白色钙华梯田和温水池。山顶是罗马温泉城希拉波利斯，有剧场、大片古墓群和古代温泉池，可以在倒伏的石柱间游泳。',
      },
      {
        en: 'It sits between the coast and central Türkiye, so it is often a day trip from Antalya or Kuşadası, a flight from Istanbul, or a stop between Cappadocia and Ephesus.',
        zh: '它位于海岸和土耳其中部之间，常作为安塔利亚或库沙达瑟出发的一日游、伊斯坦布尔出发的飞机行程，或卡帕多奇亚与以弗所之间的中转站。',
      },
    ],
    top: [
      { name: { en: 'The travertine terraces', zh: '钙华梯田' }, text: { en: 'Walk up the white slope barefoot through shallow, warm pools.', zh: '赤脚沿白色山坡而上，穿过温热的浅池。' }, link: 'tours/pamukkale-hierapolis-private-day-tour' },
      { name: { en: 'The Antique Pool', zh: '古代温泉池' }, text: { en: 'Swim in warm spring water over sunken Roman columns; separate ticket.', zh: '在沉没的罗马石柱上方的温泉水中游泳；需另购门票。' }, link: 'tours/pamukkale-hierapolis-private-day-tour' },
      { name: { en: 'Hierapolis Theatre', zh: '希拉波利斯剧场' }, text: { en: 'A restored Roman theatre with carved reliefs and a view over the plain.', zh: '修复后的罗马剧场，有精美浮雕，可俯瞰平原。' }, link: 'tours/pamukkale-hierapolis-small-group-tour' },
      { name: { en: 'The Necropolis', zh: '古墓群' }, text: { en: 'One of the largest ancient cemeteries in Anatolia, with tombs of every shape.', zh: '安纳托利亚最大的古代墓地之一，墓葬形态各异。' }, link: 'tours/pamukkale-hierapolis-private-day-tour' },
      { name: { en: 'Martyrium of St Philip', zh: '圣腓力殉道堂' }, text: { en: 'An early Christian shrine on the hill above the city.', zh: '城市上方山丘上的早期基督教圣所。' }, link: 'tours/pamukkale-hierapolis-private-day-tour' },
      { name: { en: 'Hierapolis Museum', zh: '希拉波利斯博物馆' }, text: { en: 'Sculpture and sarcophagi displayed inside the Roman baths.', zh: '在罗马浴场内展出的雕塑和石棺。' } },
      { name: { en: 'Laodicea', zh: '老底嘉' }, text: { en: 'One of the Seven Churches of Revelation, with long marble streets and few visitors.', zh: '《启示录》七教会之一，大理石长街，游客稀少。' }, link: 'tours/pamukkale-laodicea-private-day-tour' },
      { name: { en: 'Aphrodisias', zh: '阿佛洛狄西亚' }, text: { en: 'A UNESCO site with a huge stadium, the Tetrapylon gate and superb sculpture.', zh: '世界遗产，有巨大的体育场、四门塔和精美雕塑。' }, link: 'tours/aphrodisias-pamukkale-private-tour' },
      { name: { en: 'Balloon or paragliding', zh: '热气球或滑翔伞' }, text: { en: 'See the white terraces from the air, by balloon at sunrise or tandem paraglider.', zh: '日出乘热气球或双人滑翔伞，从空中俯瞰白色梯田。' }, link: 'activities/pamukkale-hot-air-balloon-flight' },
      { name: { en: 'Salda Lake and Kaklık Cave', zh: '萨尔达湖与卡克勒克洞穴' }, text: { en: 'A turquoise lake with white shores, and a small travertine cave.', zh: '白色湖岸环绕的碧绿湖泊，以及一座小型钙华洞穴。' }, link: 'tours/salda-lake-kaklik-cave-tour-from-pamukkale' },
    ],
    days: [
      { title: { en: 'A day trip', zh: '一日游' }, text: { en: 'Enough for the terraces, Hierapolis and the Antique Pool, from Antalya, Kuşadası or Istanbul by plane.', zh: '足以游览梯田、希拉波利斯和古代温泉池，可从安塔利亚、库沙达瑟出发，或从伊斯坦布尔乘飞机前往。' }, tours: ['tours/pamukkale-day-trip-from-istanbul-by-plane', 'tours/pamukkale-day-trip-from-antalya', 'tours/pamukkale-shore-excursion-from-kusadasi'] },
      { title: { en: 'One night (our recommendation)', zh: '住一晚（我们的推荐）' }, text: { en: 'Sunset on the terraces after the day groups leave, then a balloon or Laodicea the next morning.', zh: '一日游团离开后在梯田看日落，第二天清晨乘热气球或去老底嘉。' }, tours: ['tours/pamukkale-2-day-tour-from-istanbul-by-plane', 'tours/pamukkale-sunset-tour'] },
      { title: { en: 'Combined with Ephesus', zh: '与以弗所联游' }, text: { en: 'The classic two-day pairing, with a night in between.', zh: '经典的两日组合，中间住一晚。' }, tours: ['tours/ephesus-pamukkale-2-day-private-tour'] },
    ],
    stay: [
      { title: { en: 'Pamukkale village', zh: '棉花堡村' }, text: { en: 'Small hotels at the foot of the terraces, walking distance to the lower gate.', zh: '梯田脚下的小酒店，步行即可到下门。' }, route: 'denizli-airport-to-pamukkale' },
      { title: { en: 'Karahayıt', zh: '卡拉哈耶特' }, text: { en: 'Thermal spa hotels with their own mineral pools, a few minutes north.', zh: '自带矿物温泉池的温泉酒店，往北几分钟车程。' }, route: 'denizli-airport-to-pamukkale' },
    ],
    arrive: [
      { title: { en: 'Denizli Çardak Airport (DNZ)', zh: '代尼兹利恰尔达克机场（DNZ）' }, text: { en: 'Flights from Istanbul take about 1 hour 15 minutes.', zh: '从伊斯坦布尔飞约1小时15分钟。' }, route: 'denizli-airport-to-pamukkale' },
      { title: { en: 'Denizli city and bus station', zh: '代尼兹利市区与汽车站' }, text: { en: 'Long-distance buses and trains arrive in Denizli.', zh: '长途汽车和火车抵达代尼兹利。' }, route: 'denizli-city-to-pamukkale' },
      { title: { en: 'From Kuşadası or Selçuk', zh: '从库沙达瑟或塞尔丘克出发' }, text: { en: 'The usual link with Ephesus.', zh: '与以弗所之间的常见衔接。' }, route: 'kusadasi-selcuk-to-pamukkale' },
      { title: { en: 'From Antalya', zh: '从安塔利亚出发' }, text: { en: 'Through the lake district and the mountains.', zh: '途经湖区与山地。' }, route: 'antalya-to-pamukkale' },
    ],
    when: [
      {
        en: 'April–June and September–October are the most pleasant. The white surface reflects the sun, so midday in summer is hot and very bright.',
        zh: '4–6月和9–10月最舒适。白色地面反射阳光，夏季正午炎热又刺眼。',
      },
      {
        en: 'Whatever the season, go early in the morning or in the late afternoon: the light is softer, the stone is cooler and the day-trip coaches have not arrived or have left.',
        zh: '无论什么季节，都建议清晨或傍晚前往：光线柔和、石面凉爽，一日游大巴还没到或已经离开。',
      },
    ],
    tips: [
      { en: 'Shoes are not allowed on the travertines. Bring a bag to carry them, and expect some rough patches underfoot.', zh: '钙华梯田上禁止穿鞋。请带个袋子装鞋，部分路面会有些硌脚。' },
      { en: 'The water is moved between pools to protect the terraces, so some are dry on any given day.', zh: '为保护梯田，水流会在各池之间轮换，所以每天都有部分水池是干的。' },
      { en: 'Bring swimwear for the Antique Pool, and sunglasses: the white stone is dazzling.', zh: '去古代温泉池请带泳衣，也请带墨镜：白色石面非常刺眼。' },
      { en: 'Stay for sunset if you can; the terraces turn pink and the crowds thin out.', zh: '有机会请留下看日落，梯田会变成粉色，人也少了。' },
    ],
    faq: [
      { q: { en: 'Do you have to walk barefoot at Pamukkale?', zh: '在棉花堡必须赤脚吗？' }, a: { en: 'Yes, on the travertine terraces. You can keep shoes on in Hierapolis and on the paths above.', zh: '在钙华梯田上必须赤脚。在希拉波利斯和上方的步道可以穿鞋。' } },
      { q: { en: 'Can I swim at Pamukkale?', zh: '在棉花堡能游泳吗？' }, a: { en: 'You can paddle in the shallow terrace pools for free. For a real swim, the Antique Pool has a separate ticket.', zh: '梯田浅池可免费泡脚戏水。想真正游泳，古代温泉池需另购门票。' } },
      { q: { en: 'Is Pamukkale worth a day trip?', zh: '棉花堡值得专程一日游吗？' }, a: { en: 'Yes, and a day is enough for the main sights. Staying one night adds sunset and a quiet morning.', zh: '值得，一天足够看完主要景点。住一晚还能看日落、享受清静的早晨。' } },
      { q: { en: 'How do I get to Pamukkale from Istanbul?', zh: '如何从伊斯坦布尔去棉花堡？' }, a: { en: 'Fly to Denizli (DNZ) and transfer by car, or join our day trip or two-day tour by plane, which includes the flights.', zh: '飞往代尼兹利（DNZ）再乘车前往，或参加我们含往返机票的飞机一日游或两日游。' } },
    ],
  },
};

export const getHub = (slug: string): Hub | undefined => hubs[slug];
