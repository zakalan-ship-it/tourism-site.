import type { Article } from './articles';

const d = { published: '2026-12-21', updated: '2026-12-21' };

/** Question-style guides — written to answer "People also ask" searches. */
export const questionArticles: Article[] = [
  {
    slug: 'is-istanbul-expensive',
    destination: 'istanbul',
    image: 'spice-piles',
    ...d,
    title: { en: 'Is Istanbul Expensive? How to Plan Your Budget', zh: '伊斯坦布尔消费高吗？如何规划旅行预算' },
    description: {
      en: 'Is Istanbul expensive for tourists? Where your money goes — hotels, museums, food and transport — and how to spend wisely, from licensed local guides.',
      zh: '伊斯坦布尔对游客来说贵吗？酒店、博物馆、餐饮和交通的花费分布，以及如何聪明消费，当地持证导游为您解答。',
    },
    lead: {
      en: 'Istanbul can be as affordable or as expensive as you make it. Hotels in the old city, museum tickets for foreign visitors and restaurants on the main tourist streets cost the most; street food, local lokantas, public transport and ferries are good value. Prices change often in Türkiye, so check recent prices when you plan.',
      zh: '伊斯坦布尔的消费可高可低，取决于您的安排。老城区酒店、面向外国游客的博物馆门票和主要旅游街上的餐厅花费最高；街头小吃、本地家常餐馆、公共交通和轮渡则很实惠。土耳其的物价变化较快，规划时请查看最新价格。',
    },
    sections: [
      {
        h: { en: 'Where your money goes', zh: '主要花费在哪里' },
        items: [
          { name: { en: 'Hotels', zh: '酒店' }, text: { en: 'The biggest cost. Sultanahmet and the Bosphorus shore are the most expensive; Karaköy, Beyoğlu and Kadıköy often give better value.', zh: '最大的开销。苏丹艾哈迈德区和博斯普鲁斯海峡沿岸最贵；卡拉柯伊、贝伊奥卢和卡德柯伊往往性价比更高。' } },
          { name: { en: 'Museums and palaces', zh: '博物馆和宫殿' }, text: { en: 'Major sites have separate, higher ticket prices for foreign visitors. Choose the ones you really want to see.', zh: '主要景点对外国游客实行单独的、更高的票价。请挑选您真正想看的景点。' } },
          { name: { en: 'Food', zh: '餐饮' }, text: { en: 'Restaurants on the main tourist streets cost more than places a few streets away where locals eat.', zh: '主要旅游街上的餐厅比几条街外本地人常去的馆子贵。' } },
          { name: { en: 'Transport', zh: '交通' }, text: { en: 'Trams, metro and ferries with an Istanbulkart are cheap; taxis and private cars cost more but save time.', zh: '持伊斯坦布尔交通卡乘坐电车、地铁和轮渡很便宜；出租车和包车贵一些，但更省时间。' } },
        ],
      },
      {
        h: { en: '8 ways to save money in Istanbul', zh: '在伊斯坦布尔省钱的8个方法' },
        ordered: true,
        items: [
          { name: { en: 'Use an Istanbulkart', zh: '使用伊斯坦布尔交通卡' }, text: { en: 'One card for trams, metro, buses and ferries.', zh: '一张卡通用电车、地铁、公交和轮渡。' } },
          { name: { en: 'Take the public ferry', zh: '乘坐公共轮渡' }, text: { en: 'A city ferry across the Bosphorus is one of the best-value views in the world.', zh: '乘市政轮渡横渡博斯普鲁斯海峡，是世界上性价比最高的风景之一。' } },
          { name: { en: 'Eat where locals eat', zh: '去本地人吃饭的地方' }, text: { en: 'Lokantas serve home-style dishes at fair prices.', zh: '家常餐馆的菜价公道。' } },
          { name: { en: 'Enjoy the free sights', zh: '多去免费景点' }, text: { en: 'The Blue Mosque, Süleymaniye, the bazaars, Balat and the waterfront cost nothing to enter.', zh: '蓝色清真寺、苏莱曼尼耶清真寺、巴扎、巴拉特和海滨都不收门票。' } },
          { name: { en: 'Pay in lira', zh: '用里拉付款' }, text: { en: 'When a card machine offers to charge you in your home currency, choose lira.', zh: '刷卡时如果机器提示用本国货币结算，请选择里拉。' } },
          { name: { en: 'Avoid independent ATMs', zh: '避开独立取款机' }, text: { en: 'Bank ATMs usually charge less than the stand-alone machines in tourist areas.', zh: '银行取款机的手续费通常比旅游区独立取款机低。' } },
          { name: { en: 'Check the bill', zh: '核对账单' }, text: { en: 'Ask for a menu with prices and check what is included.', zh: '索要带价格的菜单，并核对账单包含的项目。' } },
          { name: { en: 'Travel outside peak season', zh: '避开旺季' }, text: { en: 'Hotels are cheaper from November to March, except around holidays.', zh: '11月至3月（节假日除外）酒店更便宜。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Is Istanbul cheaper than Europe?', zh: '伊斯坦布尔比欧洲便宜吗？' }, a: { en: 'Local food and public transport are usually cheaper than in Western Europe, but central hotels and museum tickets for foreigners can be similar.', zh: '本地餐饮和公共交通通常比西欧便宜，但市中心酒店和外国游客博物馆门票可能相差不大。' } },
      { q: { en: 'Is a private guide worth the money in Istanbul?', zh: '在伊斯坦布尔请私人导游值得吗？' }, a: { en: 'For a short stay, often yes: a guide plans the route, avoids queues where possible and explains what you see, so you see more in less time.', zh: '短途停留时通常值得：导游会规划路线、尽量减少排队、讲解所见所闻，让您用更少的时间看更多。' } },
    ],
    related: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-street-food-tour', 'activities/bosphorus-sunset-cruise'],
  },
  {
    slug: 'do-i-need-a-visa-for-turkey',
    destination: 'turkiye',
    image: 'istanbul-mosque-dusk',
    ...d,
    title: { en: 'Do I Need a Visa for Türkiye? How to Check', zh: '去土耳其需要签证吗？如何查询' },
    description: {
      en: 'Do you need a visa for Türkiye? How to check the rules for your passport, how the official e-Visa works, and how to avoid unofficial visa websites.',
      zh: '去土耳其需要签证吗？如何查询您所持护照的规定、官方电子签证如何办理，以及如何避开非官方签证网站。',
    },
    lead: {
      en: 'Whether you need a visa for Türkiye depends on your passport. Some nationalities can enter without a visa for short stays, others apply for an e-Visa online, and some need a visa from a Turkish embassy or consulate. Check the official website evisa.gov.tr or the Turkish embassy in your country before you book — rules can change.',
      zh: '去土耳其是否需要签证，取决于您的护照。部分国家的公民短期停留免签，部分需要在线申请电子签证，还有部分需要到土耳其使领馆办理签证。预订前请在官方网站 evisa.gov.tr 或您所在国家的土耳其使领馆确认——规定可能会调整。',
    },
    sections: [
      {
        h: { en: 'How to check in 4 steps', zh: '4步查询签证要求' },
        ordered: true,
        items: [
          { name: { en: 'Go to the official site', zh: '访问官方网站' }, text: { en: 'Open evisa.gov.tr, the Republic of Türkiye’s official e-Visa website.', zh: '打开土耳其共和国官方电子签证网站 evisa.gov.tr。' } },
          { name: { en: 'Choose your country and travel document', zh: '选择国家和证件类型' }, text: { en: 'The site tells you whether you need a visa, can apply online, or must apply at an embassy.', zh: '网站会告诉您是否需要签证、能否在线申请，或必须到使领馆办理。' } },
          { name: { en: 'Check your passport', zh: '检查护照' }, text: { en: 'Make sure it is valid long enough beyond your stay, as required for your nationality.', zh: '确认护照有效期在停留期之后仍满足您所在国籍的要求。' } },
          { name: { en: 'Apply before you fly', zh: '出发前办好' }, text: { en: 'If you need an e-Visa, apply well before your trip and print or save it.', zh: '如需电子签证，请在出行前尽早申请，并打印或保存。' } },
        ],
      },
      {
        h: { en: 'Beware of unofficial visa websites', zh: '谨防非官方签证网站' },
        p: [{
          en: 'Many websites look official but charge extra fees to apply for you. The official e-Visa address ends in .gov.tr. If in doubt, contact the Turkish embassy or consulate.',
          zh: '很多网站看起来像官方网站，却会代办并收取额外费用。官方电子签证网址以 .gov.tr 结尾。如有疑问，请联系土耳其使领馆。',
        }],
      },
    ],
    faq: [
      { q: { en: 'How long does a Turkish e-Visa take?', zh: '土耳其电子签证需要多长时间？' }, a: { en: 'Many applications are processed quickly online, but apply well before your trip in case of problems.', zh: '很多申请在线很快就能办好，但为防万一，请在出行前尽早申请。' } },
      { q: { en: 'Can WellXplore get my visa for me?', zh: 'WellXplore 可以代办签证吗？' }, a: { en: 'No. Visas are a personal application. We can send you a booking confirmation and itinerary if you need one for your application.', zh: '不可以，签证需由本人申请。如您申请时需要，我们可以提供预订确认和行程单。' } },
    ],
    related: ['tours/istanbul-cappadocia-6-days', 'tours/grand-turkiye-11-days'],
  },
  {
    slug: 'what-to-wear-in-turkey',
    destination: 'turkiye',
    image: 'balat',
    ...d,
    title: { en: 'What to Wear in Türkiye: A Season-by-Season Guide', zh: '土耳其旅行穿什么？分季节穿搭指南' },
    description: {
      en: 'What to wear in Türkiye in spring, summer, autumn and winter — for Istanbul, Cappadocia and the coast — plus what to wear to mosques.',
      zh: '春夏秋冬去土耳其穿什么？伊斯坦布尔、卡帕多奇亚和海岸地区的穿搭建议，以及清真寺着装要求。',
    },
    lead: {
      en: 'In Türkiye, dress for the season and the place: light, breathable clothes in summer, layers in spring and autumn, and a warm coat in winter — especially in Cappadocia, where winter nights are freezing. Bring comfortable walking shoes, and pack something that covers shoulders and knees (plus a scarf for women) for visiting mosques.',
      zh: '在土耳其，穿衣要看季节和地点：夏季穿轻薄透气的衣服，春秋多穿几层，冬季带保暖外套——尤其是卡帕多奇亚，冬夜非常寒冷。带一双舒适的步行鞋，并准备能遮住肩膀和膝盖的衣服（女士再带一条头巾）以便参观清真寺。',
    },
    sections: [
      {
        h: { en: 'By season', zh: '分季节' },
        items: [
          { name: { en: 'Spring (March–May)', zh: '春季（3月–5月）' }, text: { en: 'Layers, a light jacket and an umbrella. Cappadocia mornings are cold for balloon flights.', zh: '多层穿搭、薄外套和雨伞。卡帕多奇亚热气球清晨很冷。' } },
          { name: { en: 'Summer (June–August)', zh: '夏季（6月–8月）' }, text: { en: 'Light cotton or linen, a hat and sunscreen. Istanbul is humid; Cappadocia is hot by day and cool at night.', zh: '棉麻衣物、帽子和防晒霜。伊斯坦布尔潮湿；卡帕多奇亚白天热、夜晚凉。' } },
          { name: { en: 'Autumn (September–November)', zh: '秋季（9月–11月）' }, text: { en: 'Like spring: layers and a jacket, with warmer days on the coast.', zh: '与春季类似：多层穿搭加外套，海岸地区白天更暖。' } },
          { name: { en: 'Winter (December–February)', zh: '冬季（12月–2月）' }, text: { en: 'A warm, waterproof coat for Istanbul’s rain; in Cappadocia a heavy coat, hat, gloves and boots for snow and ice.', zh: '伊斯坦布尔多雨，带防水保暖外套；卡帕多奇亚需厚外套、帽子、手套和防滑靴应对冰雪。' } },
        ],
      },
      {
        h: { en: 'Packing checklist', zh: '行李清单' },
        ordered: true,
        items: [
          { name: { en: 'Comfortable walking shoes', zh: '舒适的步行鞋' }, text: { en: 'Istanbul has hills and cobblestones; Cappadocia has valley paths.', zh: '伊斯坦布尔多坡道和石板路；卡帕多奇亚多山谷小径。' } },
          { name: { en: 'A scarf or shawl', zh: '围巾或披肩' }, text: { en: 'For mosques, sun and cool evenings.', zh: '用于参观清真寺、遮阳和夜晚保暖。' } },
          { name: { en: 'Layers', zh: '叠穿衣物' }, text: { en: 'Temperatures change a lot between morning and afternoon.', zh: '早晚温差较大。' } },
          { name: { en: 'Swimwear', zh: '泳衣' }, text: { en: 'For the coast, hotel pools and hammams.', zh: '用于海边、酒店泳池和土耳其浴。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Can I wear shorts in Istanbul?', zh: '在伊斯坦布尔可以穿短裤吗？' }, a: { en: 'Yes, in the streets — but not inside mosques, where knees must be covered.', zh: '在街上可以，但进入清真寺需遮住膝盖。' } },
      { q: { en: 'Do women have to cover their hair in Türkiye?', zh: '女性在土耳其必须戴头巾吗？' }, a: { en: 'No, only inside mosques. In everyday life it is a personal choice.', zh: '不必，只在进入清真寺时需要。日常生活中由个人自主选择。' } },
    ],
    related: ['tours/istanbul-mosques-tour-private', 'tours/cappadocia-escape-3-days'],
  },
  {
    slug: 'is-cappadocia-worth-visiting',
    destination: 'cappadocia',
    image: 'goreme',
    ...d,
    title: { en: 'Is Cappadocia Worth Visiting?', zh: '卡帕多奇亚值得去吗？' },
    description: {
      en: 'Is Cappadocia worth it? What makes it special, who will love it, how long to stay and how to fit it into a Türkiye trip — from licensed guides.',
      zh: '卡帕多奇亚值得去吗？它的独特之处、适合哪些人、待几天、如何安排进土耳其行程，持证导游为您解答。',
    },
    lead: {
      en: 'Yes — Cappadocia is one of the most unusual landscapes in the world and, for most visitors, the highlight of a trip to Türkiye. Sunrise balloon flights, fairy chimneys, rock-cut churches, underground cities and cave hotels make it unlike anywhere else. It is only a short flight from Istanbul; plan two to three nights.',
      zh: '值得。卡帕多奇亚是世界上最独特的地貌之一，对大多数游客来说也是土耳其之行的亮点。日出热气球、精灵烟囱、岩洞教堂、地下城和洞穴酒店，让这里与众不同。从伊斯坦布尔乘飞机很快就能到达，建议安排两到三晚。',
    },
    sections: [
      {
        h: { en: '6 reasons Cappadocia is worth it', zh: '值得去卡帕多奇亚的6个理由' },
        ordered: true,
        items: [
          { name: { en: 'The balloons', zh: '热气球' }, text: { en: 'Hundreds of balloons over the valleys at sunrise — whether you fly or watch from a terrace.', zh: '日出时数百只热气球飘过山谷——无论是乘坐还是在露台上观看都令人难忘。' } },
          { name: { en: 'A landscape like nowhere else', zh: '独一无二的地貌' }, text: { en: 'Volcanic rock shaped by wind and water into fairy chimneys and valleys.', zh: '火山岩经风雨侵蚀，形成了精灵烟囱和山谷。' } },
          { name: { en: 'History in the rock', zh: '刻在岩石里的历史' }, text: { en: 'Byzantine churches with frescoes, and whole cities dug underground.', zh: '有壁画的拜占庭教堂，以及整座挖在地下的城市。' } },
          { name: { en: 'Cave hotels', zh: '洞穴酒店' }, text: { en: 'Sleep in a room carved into the rock.', zh: '睡在凿入岩石的房间里。' } },
          { name: { en: 'Walking and riding', zh: '徒步和骑行' }, text: { en: 'Easy valley hikes, horses, ATVs and jeeps.', zh: '轻松的山谷徒步、骑马、全地形车和吉普车。' } },
          { name: { en: 'Easy to reach', zh: '交通便利' }, text: { en: 'About an hour and a half by plane from Istanbul.', zh: '从伊斯坦布尔乘飞机约一个半小时。' } },
        ],
      },
      {
        h: { en: 'Who might skip it?', zh: '哪些人可以不去？' },
        p: [{
          en: 'If you only have two or three days in Türkiye, stay in Istanbul. If you are mainly looking for beaches, the Aegean or Mediterranean coast suits you better. Everyone else: go.',
          zh: '如果您在土耳其只有两三天，留在伊斯坦布尔即可。如果主要想去海滩，爱琴海或地中海海岸更适合您。其他人：去吧！',
        }],
      },
    ],
    faq: [
      { q: { en: 'Is Cappadocia worth it without a balloon ride?', zh: '不坐热气球，卡帕多奇亚还值得去吗？' }, a: { en: 'Yes. The valleys, churches, underground cities and cave hotels are worth the trip on their own — and you can watch the balloons from the ground.', zh: '值得。山谷、教堂、地下城和洞穴酒店本身就值得一去，您还可以在地面上观看热气球。' } },
      { q: { en: 'Can I visit Cappadocia as a day trip from Istanbul?', zh: '可以从伊斯坦布尔去卡帕多奇亚一日游吗？' }, a: { en: 'Yes, by flying out early and back in the evening, but you miss the sunrise balloons. Two nights is much better.', zh: '可以，早班机去、晚班机回，但会错过日出热气球。住两晚要好得多。' } },
    ],
    related: ['tours/cappadocia-escape-3-days', 'tours/cappadocia-red-tour', 'activities/cappadocia-hot-air-balloon'],
  },
  {
    slug: 'istanbul-to-cappadocia',
    destination: 'cappadocia',
    image: 'cappadocia-private-van',
    ...d,
    title: { en: 'How to Get from Istanbul to Cappadocia', zh: '从伊斯坦布尔怎么去卡帕多奇亚' },
    description: {
      en: 'How to get from Istanbul to Cappadocia by plane, bus or car: airports, travel times, transfers and which option to choose.',
      zh: '从伊斯坦布尔去卡帕多奇亚：飞机、大巴还是自驾？机场、时间、接送以及如何选择。',
    },
    lead: {
      en: 'The fastest way from Istanbul to Cappadocia is to fly to Nevşehir (NAV) or Kayseri (ASR) — about an hour and a half in the air — then take a transfer to Göreme, Uçhisar or Ürgüp. Overnight buses take around 10–11 hours, and driving takes most of a day.',
      zh: '从伊斯坦布尔去卡帕多奇亚最快的方式，是飞往内夫谢希尔（NAV）或开塞利（ASR）机场，飞行约一个半小时，再乘车前往格雷梅、乌奇希萨或于尔居普。夜班大巴约需10至11小时，自驾则要大半天。',
    },
    sections: [
      {
        h: { en: 'Your options', zh: '出行方式' },
        ordered: true,
        items: [
          { name: { en: 'Fly to Nevşehir (NAV)', zh: '飞往内夫谢希尔（NAV）' }, text: { en: 'The closest airport to Göreme, with fewer flights.', zh: '离格雷梅最近的机场，航班较少。' } },
          { name: { en: 'Fly to Kayseri (ASR)', zh: '飞往开塞利（ASR）' }, text: { en: 'A bigger airport with more flights; the transfer to Göreme is a little longer.', zh: '更大的机场，航班更多；到格雷梅的车程稍长。' } },
          { name: { en: 'Overnight bus', zh: '夜班大巴' }, text: { en: 'Comfortable coaches from Istanbul’s bus stations — cheap, but long.', zh: '从伊斯坦布尔汽车站出发的舒适大巴，便宜但耗时长。' } },
          { name: { en: 'By car', zh: '自驾' }, text: { en: 'A long drive across Anatolia — best if you plan stops on the way, such as Ankara.', zh: '横穿安纳托利亚的长途驾驶，适合沿途安排停留，例如安卡拉。' } },
        ],
      },
      {
        h: { en: 'Which Istanbul airport?', zh: '从伊斯坦布尔哪个机场出发？' },
        p: [{
          en: 'Flights to Cappadocia leave from both Istanbul Airport (IST) on the European side and Sabiha Gökçen (SAW) on the Asian side. Choose the one closest to your hotel, and if you are connecting from an international flight, allow plenty of time.',
          zh: '飞往卡帕多奇亚的航班从欧洲区的伊斯坦布尔机场（IST）和亚洲区的萨比哈·格克琴机场（SAW）均有出发。选择离酒店近的机场；如需衔接国际航班，请预留充足时间。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Which airport is better for Cappadocia, Nevşehir or Kayseri?', zh: '去卡帕多奇亚，内夫谢希尔和开塞利哪个机场更好？' }, a: { en: 'Nevşehir is closer to Göreme; Kayseri has more flights. Choose the flight times that suit you best — we arrange the transfer from either.', zh: '内夫谢希尔离格雷梅更近；开塞利航班更多。选择时间最合适的航班即可，两个机场我们都可以安排接送。' } },
      { q: { en: 'Is there a train from Istanbul to Cappadocia?', zh: '从伊斯坦布尔有火车到卡帕多奇亚吗？' }, a: { en: 'There is no direct train. You can take the high-speed train towards Ankara or Konya and continue by road, but flying is much quicker.', zh: '没有直达火车。可以先乘高铁到安卡拉或科尼亚，再转乘汽车，但坐飞机快得多。' } },
    ],
    related: ['tours/cappadocia-2-days-from-istanbul-private', 'tours/cappadocia-day-trip-from-istanbul-by-plane', 'tours/istanbul-cappadocia-6-days'],
  },
  {
    slug: 'hagia-sophia-vs-blue-mosque',
    destination: 'istanbul',
    image: 'hagia-sophia-deesis',
    ...d,
    title: { en: 'Hagia Sophia vs the Blue Mosque: What Is the Difference?', zh: '圣索菲亚与蓝色清真寺有什么区别？' },
    description: {
      en: 'The difference between Hagia Sophia and the Blue Mosque: history, architecture, what you see inside and how to visit both in one morning.',
      zh: '圣索菲亚和蓝色清真寺有什么区别？历史、建筑、内部看点，以及如何在一个上午游览两处。',
    },
    lead: {
      en: 'Hagia Sophia and the Blue Mosque face each other across Sultanahmet Square, but they were built more than a thousand years apart. Hagia Sophia was finished in 537 as a Byzantine church and became a mosque in 1453; the Blue Mosque was built as a mosque between 1609 and 1616 for Sultan Ahmed I. Both are working mosques today.',
      zh: '圣索菲亚和蓝色清真寺隔着苏丹艾哈迈德广场相望，但建造年代相差一千多年。圣索菲亚于537年作为拜占庭教堂落成，1453年改为清真寺；蓝色清真寺则是1609年至1616年为苏丹艾哈迈德一世修建的清真寺。如今两者都是仍在使用的清真寺。',
    },
    sections: [
      {
        h: { en: 'Side by side', zh: '对比一览' },
        items: [
          { name: { en: 'Built', zh: '建造时间' }, text: { en: 'Hagia Sophia: 532–537, under Emperor Justinian. Blue Mosque: 1609–1616, under Sultan Ahmed I.', zh: '圣索菲亚：532–537年，查士丁尼皇帝时期。蓝色清真寺：1609–1616年，苏丹艾哈迈德一世时期。' } },
          { name: { en: 'Original purpose', zh: '最初用途' }, text: { en: 'Hagia Sophia was a church for about 900 years; the Blue Mosque was always a mosque.', zh: '圣索菲亚曾作为教堂约900年；蓝色清真寺建成即为清真寺。' } },
          { name: { en: 'What you see', zh: '看点' }, text: { en: 'Hagia Sophia: the vast dome and Byzantine mosaics. Blue Mosque: six minarets and walls of blue İznik tiles.', zh: '圣索菲亚：宏伟穹顶和拜占庭马赛克。蓝色清真寺：六座宣礼塔和满墙的蓝色伊兹尼克瓷砖。' } },
          { name: { en: 'Visiting', zh: '参观' }, text: { en: 'At the time of writing, Hagia Sophia has an entrance ticket for foreign visitors and the Blue Mosque is free. Rules change, so check before you go.', zh: '截至本文撰写时，圣索菲亚对外国游客收取门票，蓝色清真寺免费。规定可能调整，请出发前确认。' } },
        ],
      },
      {
        h: { en: 'How to visit both in one morning', zh: '如何一个上午游览两处' },
        ordered: true,
        items: [
          { name: { en: 'Start early', zh: '早点出发' }, text: { en: 'Be at Hagia Sophia when it opens, before the queues build.', zh: '开门时就到圣索菲亚，赶在排队人潮之前。' } },
          { name: { en: 'Cross the square', zh: '穿过广场' }, text: { en: 'Visit the Blue Mosque next, outside prayer times.', zh: '接着在非礼拜时间参观蓝色清真寺。' } },
          { name: { en: 'Finish at the Hippodrome', zh: '在竞技场结束' }, text: { en: 'The Egyptian obelisk and Serpent Column are right next door, and the Basilica Cistern is a few minutes’ walk.', zh: '埃及方尖碑和蛇柱就在旁边，地下水宫步行几分钟即到。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Which is better, Hagia Sophia or the Blue Mosque?', zh: '圣索菲亚和蓝色清真寺哪个更值得看？' }, a: { en: 'See both — they are a few minutes apart. Hagia Sophia is the greater historic building; the Blue Mosque has the more beautiful tiled interior.', zh: '两个都看——相距只有几分钟。圣索菲亚的历史地位更高；蓝色清真寺的瓷砖内饰更美。' } },
      { q: { en: 'Why is it called the Blue Mosque?', zh: '为什么叫蓝色清真寺？' }, a: { en: 'Because of the thousands of blue İznik tiles inside. Its official name is the Sultan Ahmed Mosque.', zh: '因为内部有数以万计的蓝色伊兹尼克瓷砖。它的正式名称是苏丹艾哈迈德清真寺。' } },
    ],
    related: ['activities/hagia-sophia-blue-mosque-walking-tour', 'tours/istanbul-half-day-old-city-private-tour', 'tours/istanbul-byzantine-heritage-tour'],
  },
  {
    slug: 'best-time-to-visit-turkey',
    destination: 'turkiye',
    image: 'kas-beach',
    ...d,
    title: { en: 'Best Time to Visit Türkiye, Month by Month', zh: '土耳其最佳旅游时间：逐月指南' },
    description: {
      en: 'The best time to visit Türkiye for Istanbul, Cappadocia and the coast — spring, summer, autumn and winter compared, from licensed local guides.',
      zh: '去土耳其什么时候最好？伊斯坦布尔、卡帕多奇亚和海岸地区的春夏秋冬对比，当地持证导游为您解答。',
    },
    lead: {
      en: 'The best time to visit Türkiye is April to June and September to October, when the weather is mild for Istanbul, Cappadocia, Ephesus and Pamukkale. July and August are best for beaches but hot and busy. Winter is quiet and cheaper in Istanbul, and brings snow to Cappadocia.',
      zh: '去土耳其的最佳时间是4月至6月和9月至10月，此时伊斯坦布尔、卡帕多奇亚、以弗所和棉花堡的天气都很宜人。7、8月最适合海滩度假，但炎热且游客多。冬季的伊斯坦布尔清静、价格更低，卡帕多奇亚则会下雪。',
    },
    sections: [
      {
        h: { en: 'Season by season', zh: '分季节' },
        items: [
          { name: { en: 'Spring (April–June)', zh: '春季（4月–6月）' }, text: { en: 'Tulips in Istanbul in April, green valleys in Cappadocia, pleasant sightseeing weather everywhere.', zh: '4月伊斯坦布尔郁金香盛开，卡帕多奇亚山谷青翠，各地都适合观光。' } },
          { name: { en: 'Summer (July–August)', zh: '夏季（7月–8月）' }, text: { en: 'Hot and the busiest time; ideal for the Aegean and Mediterranean coast.', zh: '炎热、游客最多；最适合去爱琴海和地中海海岸。' } },
          { name: { en: 'Autumn (September–October)', zh: '秋季（9月–10月）' }, text: { en: 'Warm sea, golden light and fewer crowds — many people’s favourite.', zh: '海水温暖，光线金黄，游客较少——很多人最喜欢的季节。' } },
          { name: { en: 'Winter (November–March)', zh: '冬季（11月–3月）' }, text: { en: 'Rainy and cool in Istanbul, snowy in Cappadocia, good for skiing at Erciyes and Uludağ, with lower hotel prices.', zh: '伊斯坦布尔多雨偏冷，卡帕多奇亚飘雪，可以去埃尔吉耶斯和乌鲁达山滑雪，酒店价格更低。' } },
        ],
      },
      {
        h: { en: 'Things to know when planning', zh: '规划时需要了解的事' },
        items: [
          { name: { en: 'Religious holidays', zh: '宗教节日' }, text: { en: 'The dates of Ramadan and the two Eids move each year. Sights stay open, but some close for the first day of the holidays and travel is busier.', zh: '斋月和两个开斋节、宰牲节的日期每年不同。景点照常开放，但部分在节日首日关闭，出行也更繁忙。' } },
          { name: { en: 'Balloon season', zh: '热气球季节' }, text: { en: 'Balloons fly all year, but winter has more cancellations.', zh: '热气球全年飞行，但冬季停飞更多。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'What is the cheapest time to visit Türkiye?', zh: '什么时候去土耳其最便宜？' }, a: { en: 'November to March, outside holidays, usually has the lowest hotel prices.', zh: '11月至3月（节假日除外）的酒店价格通常最低。' } },
      { q: { en: 'Is Türkiye good to visit in winter?', zh: '冬天去土耳其合适吗？' }, a: { en: 'Yes for Istanbul and a snowy Cappadocia, with fewer crowds; less so for the beaches.', zh: '适合游览伊斯坦布尔和雪中的卡帕多奇亚，而且游客少；但不太适合海滩度假。' } },
    ],
    related: ['tours/grand-turkiye-11-days', 'tours/istanbul-cappadocia-6-days', 'tours/antalya-turquoise-coast-5-days'],
  },
  {
    slug: 'cash-or-card-in-turkey',
    destination: 'turkiye',
    image: 'grand-bazaar',
    ...d,
    title: { en: 'Cash or Card in Türkiye? Money Tips for Travellers', zh: '在土耳其用现金还是刷卡？旅行货币贴士' },
    description: {
      en: 'Should you use cash or card in Türkiye? How to pay, where to exchange money, ATMs, tipping and the mistakes to avoid with Turkish lira.',
      zh: '在土耳其该用现金还是刷卡？如何付款、在哪换钱、取款机、小费，以及使用土耳其里拉时要避免的错误。',
    },
    lead: {
      en: 'In Türkiye, cards are accepted almost everywhere in cities — hotels, restaurants, shops and most taxis — and contactless payment is common. Carry some Turkish lira in cash for small cafés, markets, tips and public toilets. Always choose to pay in lira, not in your home currency.',
      zh: '在土耳其的城市里，几乎所有地方都能刷卡——酒店、餐厅、商店和大部分出租车——非接触式支付也很普遍。准备一些土耳其里拉现金，用于小咖啡馆、市场、小费和公共厕所。付款时请始终选择以里拉结算，而不是本国货币。',
    },
    sections: [
      {
        h: { en: '6 money tips', zh: '6条货币贴士' },
        ordered: true,
        items: [
          { name: { en: 'Pay in lira', zh: '用里拉付款' }, text: { en: 'If a card machine or ATM offers to charge in your currency, say no — the rate is usually worse.', zh: '刷卡机或取款机提示用本国货币结算时，请拒绝——汇率通常更差。' } },
          { name: { en: 'Use bank ATMs', zh: '使用银行取款机' }, text: { en: 'ATMs of Turkish banks usually charge less than independent machines in tourist areas.', zh: '土耳其银行的取款机手续费通常比旅游区独立取款机低。' } },
          { name: { en: 'Exchange in the city', zh: '在市区换钱' }, text: { en: 'Exchange offices (döviz) in the city usually give better rates than the airport.', zh: '市区兑换点的汇率通常比机场好。' } },
          { name: { en: 'Keep small notes', zh: '准备小额纸币' }, text: { en: 'Useful for taxis, simit sellers and tips.', zh: '打车、买芝麻圈和给小费时用得上。' } },
          { name: { en: 'Tell your bank', zh: '告知您的银行' }, text: { en: 'Make sure your card works abroad before you travel.', zh: '出发前确认银行卡可在境外使用。' } },
          { name: { en: 'Tipping', zh: '小费' }, text: { en: 'Around 5–10% in restaurants is common; round up in taxis.', zh: '餐厅一般给5%至10%；出租车可凑整。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Can I use euros or dollars in Türkiye?', zh: '在土耳其可以用欧元或美元吗？' }, a: { en: 'Some tourist businesses accept them, but you usually get a better price paying in lira.', zh: '部分旅游商家接受，但用里拉付款通常更划算。' } },
      { q: { en: 'How much cash should I carry in Istanbul?', zh: '在伊斯坦布尔应该带多少现金？' }, a: { en: 'Just enough for small purchases and tips each day; use your card for larger amounts.', zh: '够每天小额消费和小费即可，大额请刷卡。' } },
    ],
    related: ['activities/grand-bazaar-shopping-tour', 'tours/istanbul-street-food-tour'],
  },
  {
    slug: 'istanbul-with-kids',
    destination: 'istanbul',
    image: 'rahmi-koc-museum',
    ...d,
    title: { en: 'Istanbul with Kids: 10 Family-Friendly Things to Do', zh: '带孩子游伊斯坦布尔：10个亲子好去处' },
    description: {
      en: 'Visiting Istanbul with children? 10 family-friendly things to do, practical tips on strollers, food and pacing, and how to plan a day with kids.',
      zh: '带孩子去伊斯坦布尔？10个适合家庭的好去处，以及婴儿车、饮食和节奏安排等实用建议。',
    },
    lead: {
      en: 'Istanbul is a very family-friendly city: Turks love children, and kids enjoy ferries, the Basilica Cistern, the Rahmi M. Koç Museum, Miniatürk, the Istanbul Aquarium and the car-free Princes’ Islands. Keep days short, plan breaks in parks, and bring a light stroller or a baby carrier for the hills and cobblestones.',
      zh: '伊斯坦布尔对家庭非常友好：土耳其人很喜欢孩子，孩子们会爱上轮渡、地下水宫、拉赫米·科奇博物馆、迷你土耳其公园、伊斯坦布尔水族馆和无车的王子群岛。每天的行程不要太长，安排在公园休息，并带上轻便婴儿车或背带应对坡道和石板路。',
    },
    sections: [
      {
        h: { en: '10 things to do with kids', zh: '10个亲子好去处' },
        ordered: true,
        items: [
          { name: { en: 'Ride a ferry', zh: '坐轮渡' }, text: { en: 'Feed the seagulls (with simit) on the way to Asia.', zh: '去亚洲区的路上用芝麻圈喂海鸥。' } },
          { name: { en: 'Basilica Cistern', zh: '地下水宫' }, text: { en: 'Columns, fish and the Medusa heads in the dark.', zh: '幽暗中的石柱、游鱼和美杜莎头像。' } },
          { name: { en: 'Rahmi M. Koç Museum', zh: '拉赫米·科奇博物馆' }, text: { en: 'Trains, planes, cars and a submarine on the Golden Horn.', zh: '金角湾边的火车、飞机、汽车和潜水艇。' } },
          { name: { en: 'Miniatürk', zh: '迷你土耳其公园' }, text: { en: 'Türkiye’s famous buildings in miniature.', zh: '土耳其著名建筑的微缩模型。' } },
          { name: { en: 'Istanbul Aquarium', zh: '伊斯坦布尔水族馆' }, text: { en: 'A good choice on a rainy day.', zh: '雨天的好选择。' } },
          { name: { en: 'Princes’ Islands', zh: '王子群岛' }, text: { en: 'No cars, bikes to rent and beaches in summer.', zh: '没有汽车，可以租自行车，夏天还有海滩。' } },
          { name: { en: 'Gülhane Park', zh: '居尔哈内公园' }, text: { en: 'Shade and space to run, next to Topkapı.', zh: '托普卡帕宫旁，有树荫和奔跑的空间。' } },
          { name: { en: 'Turkish ice cream show', zh: '土耳其冰淇淋表演' }, text: { en: 'The dondurma sellers’ tricks make every child laugh.', zh: '冰淇淋摊主的把戏总能逗笑孩子。' } },
          { name: { en: 'Topkapı Palace', zh: '托普卡帕宫' }, text: { en: 'Courtyards, treasures and stories of the sultans.', zh: '庭院、珍宝和苏丹的故事。' } },
          { name: { en: 'Galata Tower', zh: '加拉塔塔' }, text: { en: 'A view over the whole city.', zh: '俯瞰整座城市。' } },
        ],
      },
      {
        h: { en: 'Practical tips for families', zh: '家庭出行实用建议' },
        items: [
          { name: { en: 'Pace', zh: '节奏' }, text: { en: 'One or two big sights a day, with a break after lunch.', zh: '每天一到两个大景点，午饭后休息一下。' } },
          { name: { en: 'Food', zh: '饮食' }, text: { en: 'Kids usually love köfte, pide, simit and ice cream.', zh: '孩子们通常爱吃肉丸、船形饼、芝麻圈和冰淇淋。' } },
          { name: { en: 'Getting around', zh: '出行' }, text: { en: 'A private car with a child seat makes long days easier.', zh: '配儿童座椅的包车能让长时间出行更轻松。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Is Istanbul good for kids?', zh: '伊斯坦布尔适合带孩子去吗？' }, a: { en: 'Yes. Families are welcome everywhere, and there are plenty of museums, parks and boat trips children enjoy.', zh: '适合。这里处处欢迎家庭出游，有很多孩子们喜欢的博物馆、公园和游船。' } },
      { q: { en: 'Is Istanbul stroller-friendly?', zh: '伊斯坦布尔适合推婴儿车吗？' }, a: { en: 'Partly. The old city has hills, cobblestones and steps; a light stroller or a baby carrier works best.', zh: '部分适合。老城区有坡道、石板路和台阶，轻便婴儿车或背带最合适。' } },
    ],
    related: ['tours/istanbul-family-tour-with-kids', 'tours/princes-islands-private-day-trip', 'activities/bosphorus-sunset-cruise'],
  },
  {
    slug: 'how-many-days-in-cappadocia',
    destination: 'cappadocia',
    image: 'cap-rose-valley',
    ...d,
    title: { en: 'How Many Days in Cappadocia? 1, 2 and 3-Day Plans', zh: '卡帕多奇亚玩几天？1天、2天、3天行程' },
    description: {
      en: 'How many days do you need in Cappadocia? Day-by-day plans for 1, 2 and 3 days, including the balloon flight, Red and Green Tours and valley walks.',
      zh: '卡帕多奇亚需要玩几天？1天、2天和3天的详细行程，包括热气球、红线、绿线和山谷徒步。',
    },
    lead: {
      en: 'Two to three nights is the right amount of time in Cappadocia. Two nights give you one sunrise balloon flight plus the Red and Green Tours; three nights add a spare morning in case the balloons cannot fly, and time for a valley hike or a slower day. A one-day visit is possible but misses the sunrise.',
      zh: '在卡帕多奇亚待两到三晚最合适。两晚可以安排一次日出热气球加上红线和绿线；三晚则多出一个备用清晨以防热气球停飞，还有时间去山谷徒步或放慢节奏。一日游也可以，但会错过日出。',
    },
    sections: [
      {
        h: { en: 'Cappadocia in 2 days', zh: '卡帕多奇亚2日游' },
        ordered: true,
        items: [
          { name: { en: 'Day 1', zh: '第1天' }, text: { en: 'Arrive, the Red Tour (Göreme Open-Air Museum, Uçhisar, Paşabağ, Avanos) and sunset in the Rose Valley.', zh: '抵达后参加红线（格雷梅露天博物馆、乌奇希萨、帕夏巴、阿瓦诺斯），傍晚在玫瑰谷看日落。' } },
          { name: { en: 'Day 2', zh: '第2天' }, text: { en: 'Sunrise balloon flight, then the Green Tour: an underground city, the Ihlara Valley and Selime Monastery.', zh: '日出热气球，然后参加绿线：地下城、伊赫拉拉山谷和塞利梅修道院。' } },
        ],
      },
      {
        h: { en: 'Cappadocia in 3 days (our recommendation)', zh: '卡帕多奇亚3日游（推荐）' },
        ordered: true,
        items: [
          { name: { en: 'Day 1', zh: '第1天' }, text: { en: 'Arrive and settle into your cave hotel; sunset walk.', zh: '抵达后入住洞穴酒店，傍晚散步。' } },
          { name: { en: 'Day 2', zh: '第2天' }, text: { en: 'Balloon at sunrise, then the Red Tour.', zh: '日出热气球，然后参加红线。' } },
          { name: { en: 'Day 3', zh: '第3天' }, text: { en: 'Spare balloon morning if needed, then the Green Tour or a valley hike.', zh: '如有需要作为热气球备用清晨，然后参加绿线或山谷徒步。' } },
        ],
      },
      {
        h: { en: 'Only one day?', zh: '只有一天？' },
        p: [{
          en: 'Fly from Istanbul early in the morning, see the highlights with a guide and fly back in the evening. You will not see the sunrise balloons up close, but you will see the landscape.',
          zh: '清晨从伊斯坦布尔起飞，跟随导游游览精华景点，傍晚飞回。虽然无法近距离看日出热气球，但能领略独特地貌。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Is 2 days enough in Cappadocia?', zh: '卡帕多奇亚玩两天够吗？' }, a: { en: 'Yes for the main sights, but if the balloons are cancelled you have no second chance. Three nights is safer.', zh: '看主要景点够了，但如果热气球停飞就没有第二次机会。住三晚更稳妥。' } },
      { q: { en: 'Where should I stay in Cappadocia?', zh: '卡帕多奇亚住哪里好？' }, a: { en: 'Göreme for the centre of everything, Uçhisar for views and quiet, Ürgüp for a small-town feel and restaurants.', zh: '格雷梅位于各景点中心；乌奇希萨视野好、安静；于尔居普有小镇氛围和较多餐厅。' } },
    ],
    related: ['tours/cappadocia-escape-3-days', 'tours/cappadocia-day-trip-from-istanbul-by-plane', 'tours/cappadocia-green-tour'],
  },
  {
    slug: 'ephesus-or-pamukkale',
    destination: 'turkiye',
    image: 'pamukkale-travertine-pools',
    ...d,
    title: { en: 'Ephesus or Pamukkale: Which One Should You Visit?', zh: '以弗所还是棉花堡：该去哪一个？' },
    description: {
      en: 'Ephesus or Pamukkale? What each one offers, how far apart they are, and how to see both in two days — from licensed local guides.',
      zh: '以弗所还是棉花堡？两地各有什么看点、相距多远、如何两天游览两地，当地持证导游为您解答。',
    },
    lead: {
      en: 'Choose Ephesus for one of the best-preserved ancient Roman cities in the world, and Pamukkale for its white travertine terraces and the ruins of Hierapolis above them. If you can, see both: they are about three hours apart by road, and two days is enough for both.',
      zh: '想看保存最完好的古罗马城市之一，就去以弗所；想看洁白的石灰华梯田及其上方的希拉波利斯古城遗址，就去棉花堡。如果时间允许，两个都去：两地车程约三小时，两天足以游览。',
    },
    sections: [
      {
        h: { en: 'Ephesus', zh: '以弗所' },
        items: [
          { name: { en: 'Highlights', zh: '看点' }, text: { en: 'The Library of Celsus, the Great Theatre, Curetes Street and the Terrace Houses.', zh: '塞尔苏斯图书馆、大剧场、库雷特斯大街和山坡住宅。' } },
          { name: { en: 'Nearby', zh: '周边' }, text: { en: 'The House of the Virgin Mary, the Basilica of St John in Selçuk and the village of Şirince.', zh: '圣母玛利亚故居、塞尔丘克的圣约翰大教堂和希林杰村。' } },
          { name: { en: 'Getting there', zh: '交通' }, text: { en: 'Fly to Izmir; Ephesus is about an hour’s drive away. Cruise ships dock at nearby Kuşadası.', zh: '飞往伊兹密尔，车程约一小时即到以弗所。邮轮停靠附近的库沙达斯。' } },
        ],
      },
      {
        h: { en: 'Pamukkale', zh: '棉花堡' },
        items: [
          { name: { en: 'Highlights', zh: '看点' }, text: { en: 'Walking barefoot on the white terraces, the ancient city of Hierapolis and its theatre.', zh: '赤脚走在洁白的梯田上，游览希拉波利斯古城及其剧场。' } },
          { name: { en: 'Swim in history', zh: '在历史中游泳' }, text: { en: 'The Antique Pool, with fallen Roman columns under warm water.', zh: '古泳池，温暖的池水下躺着倒塌的罗马石柱。' } },
          { name: { en: 'Getting there', zh: '交通' }, text: { en: 'Fly to Denizli, or drive from Ephesus or Antalya.', zh: '飞往代尼兹利，或从以弗所、安塔利亚驾车前往。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Is Ephesus or Pamukkale better?', zh: '以弗所和棉花堡哪个更好？' }, a: { en: 'Ephesus for history lovers; Pamukkale for a unique natural landscape. Most of our guests who have time choose both.', zh: '喜欢历史选以弗所；想看独特自然景观选棉花堡。有时间的客人大多两个都选。' } },
      { q: { en: 'Can you do Ephesus and Pamukkale in one day?', zh: '一天能玩以弗所和棉花堡吗？' }, a: { en: 'It is possible but long, with about six hours of driving. Two days is far more enjoyable.', zh: '可以，但行程很长，车程约六小时。两天会轻松得多。' } },
    ],
    related: ['tours/aegean-history-7-days', 'tours/istanbul-ephesus-pamukkale-6-days-private', 'tours/ephesus-day-trip-from-istanbul-by-plane'],
  },
  {
    slug: 'best-views-in-istanbul',
    destination: 'istanbul',
    image: 'galata-tower-evening',
    ...d,
    title: { en: 'Best Views in Istanbul: 8 Viewpoints and Rooftops', zh: '伊斯坦布尔最佳观景点：8个俯瞰全城的地方' },
    description: {
      en: 'Where to find the best views in Istanbul — Galata Tower, Süleymaniye, Pierre Loti Hill, Çamlıca and more — and the best time for photos.',
      zh: '伊斯坦布尔哪里看风景最美？加拉塔塔、苏莱曼尼耶、皮埃尔·洛蒂山、恰姆勒贾山等，以及最佳拍照时间。',
    },
    lead: {
      en: 'The best views in Istanbul are from Galata Tower, the terrace of Süleymaniye Mosque, Pierre Loti Hill above the Golden Horn, Çamlıca Hill on the Asian side, the walls of Rumeli Fortress and the rooftop terraces of Karaköy and Sultanahmet. Go at sunset for the most beautiful light.',
      zh: '伊斯坦布尔最美的景色在加拉塔塔、苏莱曼尼耶清真寺的露台、金角湾上方的皮埃尔·洛蒂山、亚洲区的恰姆勒贾山、鲁梅利堡垒的城墙，以及卡拉柯伊和苏丹艾哈迈德区的屋顶露台。日落时分光线最美。',
    },
    sections: [
      {
        h: { en: '8 best viewpoints in Istanbul', zh: '伊斯坦布尔8大观景点' },
        ordered: true,
        items: [
          { name: { en: 'Galata Tower', zh: '加拉塔塔' }, text: { en: 'The classic 360° view of the old city and the Bosphorus. Go early to avoid the queue.', zh: '经典的360度老城和海峡全景。早点去以避开排队。' } },
          { name: { en: 'Süleymaniye Mosque terrace', zh: '苏莱曼尼耶清真寺露台' }, text: { en: 'Free, peaceful and looking over the Golden Horn.', zh: '免费、安静，俯瞰金角湾。' } },
          { name: { en: 'Pierre Loti Hill', zh: '皮埃尔·洛蒂山' }, text: { en: 'Tea with a view over the Golden Horn, reached by cable car from Eyüp.', zh: '从埃于普乘缆车上山，边喝茶边看金角湾。' } },
          { name: { en: 'Çamlıca Hill', zh: '恰姆勒贾山' }, text: { en: 'The highest point on the Asian side, with both bridges in view.', zh: '亚洲区最高点，两座海峡大桥尽收眼底。' } },
          { name: { en: 'Rumeli Fortress', zh: '鲁梅利堡垒' }, text: { en: 'Climb the walls above the narrowest point of the Bosphorus.', zh: '登上海峡最窄处上方的城墙。' } },
          { name: { en: 'Karaköy rooftops', zh: '卡拉柯伊屋顶露台' }, text: { en: 'Cafés and bars looking across to the old city skyline.', zh: '可眺望老城天际线的咖啡馆和酒吧。' } },
          { name: { en: 'Sultanahmet rooftops', zh: '苏丹艾哈迈德屋顶露台' }, text: { en: 'Breakfast with Hagia Sophia and the Blue Mosque in view.', zh: '边吃早餐边看圣索菲亚和蓝色清真寺。' } },
          { name: { en: 'From the ferry', zh: '轮渡上' }, text: { en: 'The cheapest viewpoint of all — the skyline from the water.', zh: '最便宜的观景点：从海上看天际线。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'Where is the best sunset in Istanbul?', zh: '伊斯坦布尔哪里看日落最美？' }, a: { en: 'Galata Tower, Pierre Loti Hill, or on the water during a Bosphorus sunset cruise.', zh: '加拉塔塔、皮埃尔·洛蒂山，或乘坐博斯普鲁斯日落游船在海上观看。' } },
      { q: { en: 'Is Galata Tower worth it?', zh: '加拉塔塔值得上去吗？' }, a: { en: 'For the view, yes — especially early or late in the day. The free Süleymaniye terrace is a good alternative.', zh: '为了风景值得，尤其是一早或傍晚。免费的苏莱曼尼耶露台也是不错的选择。' } },
    ],
    related: ['activities/bosphorus-sunset-cruise', 'tours/istanbul-photo-tour-private-car', 'tours/istanbul-night-tour-private'],
  },
];
