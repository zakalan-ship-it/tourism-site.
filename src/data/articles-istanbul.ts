import type { Article } from './articles';

const d = { published: '2026-12-21', updated: '2026-12-21' };

export const istanbulArticles: Article[] = [
  {
    slug: 'best-shopping-in-istanbul',
    destination: 'istanbul',
    image: 'grand-bazaar',
    ...d,
    title: { en: 'Best Shopping in Istanbul: 10 Places and What to Buy', zh: '伊斯坦布尔购物攻略：10个好去处与必买清单' },
    description: {
      en: 'Where to shop in Istanbul — the Grand Bazaar, Spice Bazaar, Arasta, Nişantaşı, İstiklal and Kadıköy — plus what to buy and how to bargain, from licensed local guides.',
      zh: '伊斯坦布尔去哪里购物？大巴扎、香料市场、阿拉斯塔、尼尚塔什、独立大街与卡德柯伊，以及必买清单和砍价技巧，由当地持证导游整理。',
    },
    lead: {
      en: 'The best places to shop in Istanbul are the Grand Bazaar for carpets, ceramics, lamps and jewellery; the Spice Bazaar for Turkish delight, spices and tea; Nişantaşı for Turkish and international fashion; and Kadıköy for local markets and food. Bargaining is normal in the bazaars, but not in shops with marked prices.',
      zh: '伊斯坦布尔最值得购物的地方：大巴扎适合买地毯、瓷器、马赛克灯和首饰；香料市场适合买土耳其软糖、香料和茶；尼尚塔什适合逛土耳其及国际时装品牌；卡德柯伊则有地道的本地市场和美食。在巴扎里讲价很正常，但明码标价的商店一般不讲价。',
    },
    sections: [
      {
        h: { en: 'The 10 best places to shop in Istanbul', zh: '伊斯坦布尔10大购物地点' },
        ordered: true,
        items: [
          { name: { en: 'Grand Bazaar (Kapalıçarşı)', zh: '大巴扎（Kapalıçarşı）' }, text: { en: 'One of the oldest and largest covered markets in the world, with thousands of shops across dozens of streets. Best for carpets, kilims, ceramics, lamps, leather, gold and silver. It is closed on Sundays.', zh: '世界上最古老、规模最大的有顶市场之一，数十条街道上有数千家店铺。最适合买地毯、基里姆毯、瓷器、马赛克灯、皮具和金银首饰。周日休市。' } },
          { name: { en: 'Spice Bazaar (Mısır Çarşısı)', zh: '香料市场（埃及市场）' }, text: { en: 'Next to the New Mosque in Eminönü. Turkish delight, dried fruit, nuts, spices, teas and saffron. Ask for vacuum packing if you are flying home.', zh: '位于埃米诺努新清真寺旁。土耳其软糖、果干、坚果、香料、花茶和藏红花应有尽有。如需带回国，可请店家真空包装。' } },
          { name: { en: 'Arasta Bazaar', zh: '阿拉斯塔巴扎' }, text: { en: 'A short, quiet row of shops behind the Blue Mosque. Smaller than the Grand Bazaar and easy to combine with sightseeing in Sultanahmet.', zh: '蓝色清真寺后方一条安静的小商业街。比大巴扎小，适合在苏丹艾哈迈德区观光时顺路逛逛。' } },
          { name: { en: 'Mahmutpaşa and Tahtakale', zh: '马哈茂德帕夏街与塔赫塔卡莱' }, text: { en: 'The busy streets between the Grand Bazaar and the Spice Bazaar, where locals buy textiles, towels, kitchenware and coffee. Cheaper, crowded and very local.', zh: '大巴扎与香料市场之间热闹的街区，本地人在这里买布料、毛巾、厨具和咖啡。价格更便宜，人多，非常地道。' } },
          { name: { en: 'Nişantaşı', zh: '尼尚塔什' }, text: { en: 'Istanbul’s elegant fashion district, with Turkish designers, international brands and cafés around Abdi İpekçi Street.', zh: '伊斯坦布尔优雅的时尚街区，阿卜迪·伊佩克奇大街一带聚集了土耳其设计师品牌、国际品牌和咖啡馆。' } },
          { name: { en: 'İstiklal Avenue and Galata', zh: '独立大街与加拉塔' }, text: { en: 'A long pedestrian street from Taksim towards Galata, with bookshops, record shops, Turkish brands and side streets of design and vintage stores.', zh: '从塔克西姆延伸到加拉塔的步行街，有书店、唱片店、土耳其本土品牌，小巷里还有设计店和古着店。' } },
          { name: { en: 'Kadıköy market', zh: '卡德柯伊市场' }, text: { en: 'On the Asian side, a short ferry ride away. Fish, cheese, olives, pickles and delis, plus independent shops and second-hand stores.', zh: '位于亚洲区，坐轮渡即可到达。鱼、奶酪、橄榄、腌菜和熟食店，还有独立小店和二手商店。' } },
          { name: { en: 'Çukurcuma', zh: '丘库尔朱马' }, text: { en: 'A small neighbourhood near Cihangir known for antique and vintage shops.', zh: '吉汉吉尔附近的小街区，以古董店和复古小店闻名。' } },
          { name: { en: 'Shopping malls', zh: '购物中心' }, text: { en: 'For fixed prices and international brands: İstinye Park, Zorlu Center, Kanyon and Cevahir are among the best known.', zh: '想要明码标价和国际品牌，可以去伊斯廷耶公园、佐尔卢中心、Kanyon 和 Cevahir 等知名商场。' } },
          { name: { en: 'Neighbourhood markets (pazar)', zh: '街区集市（pazar）' }, text: { en: 'Weekly open-air markets sell fruit, vegetables, cheese and clothes. Each neighbourhood has its own market day.', zh: '每周一次的露天集市售卖水果、蔬菜、奶酪和服装。每个街区都有自己的集市日。' } },
        ],
      },
      {
        h: { en: 'What to buy in Istanbul', zh: '伊斯坦布尔必买清单' },
        items: [
          { name: { en: 'Turkish delight (lokum) and baklava', zh: '土耳其软糖和果仁蜜饼' }, text: { en: 'Buy from a busy shop and ask for a fresh box. Pistachio and rose are classics.', zh: '选择客流多的店，请店家拿新鲜的一盒。开心果和玫瑰口味最经典。' } },
          { name: { en: 'Spices and tea', zh: '香料和茶' }, text: { en: 'Sumac, pul biber (red pepper flakes), saffron, apple tea and Turkish black tea.', zh: '漆树粉、土耳其辣椒碎、藏红花、苹果茶和土耳其红茶。' } },
          { name: { en: 'Turkish coffee and a cezve', zh: '土耳其咖啡和咖啡壶' }, text: { en: 'Finely ground coffee and the small copper pot used to make it.', zh: '细磨咖啡粉和煮咖啡用的小铜壶。' } },
          { name: { en: 'Carpets and kilims', zh: '地毯和基里姆毯' }, text: { en: 'Take your time, ask whether a piece is hand-made, and ask for a receipt and shipping details in writing.', zh: '不要着急，问清楚是否手工编织，并索取收据和书面的运输信息。' } },
          { name: { en: 'Ceramics', zh: '瓷器' }, text: { en: 'Plates, bowls and tiles painted in the İznik style.', zh: '伊兹尼克风格彩绘的盘子、碗和瓷砖。' } },
          { name: { en: 'Peshtemal towels and olive oil soap', zh: '土耳其浴巾和橄榄油皂' }, text: { en: 'Light, practical and easy to pack.', zh: '轻便实用，方便携带。' } },
          { name: { en: 'Evil eye (nazar boncuğu)', zh: '恶魔之眼（蓝眼睛）' }, text: { en: 'The blue glass charm believed to protect against bad luck — an easy small gift.', zh: '据说能抵挡厄运的蓝色玻璃护身符，是很好的小礼物。' } },
          { name: { en: 'Leather and gold', zh: '皮具和黄金' }, text: { en: 'Istanbul has a long tradition of both. Compare several shops before you buy.', zh: '伊斯坦布尔在这两方面都有悠久传统。购买前多比较几家。' } },
        ],
      },
      {
        h: { en: 'How to bargain in the Grand Bazaar', zh: '在大巴扎怎么砍价' },
        ordered: true,
        items: [
          { name: { en: 'Look first, buy later', zh: '先看再买' }, text: { en: 'Walk around and compare a few shops before you show strong interest in one piece.', zh: '先逛几家比较，不要一开始就对某件商品表现出很强的兴趣。' } },
          { name: { en: 'Let the seller name a price', zh: '让店家先报价' }, text: { en: 'Then offer what you think is fair and meet somewhere in the middle. Stay friendly — tea is often part of it.', zh: '然后说出您认为合理的价格，再在中间成交。保持友好——喝杯茶也是砍价的一部分。' } },
          { name: { en: 'Pay in Turkish lira', zh: '用土耳其里拉付款' }, text: { en: 'Prices in lira are usually better than in euros or dollars. Cards are widely accepted, but cash can help.', zh: '用里拉付款通常比用欧元或美元更划算。大多数店可以刷卡，但现金有时更好谈价。' } },
          { name: { en: 'Be ready to walk away', zh: '随时准备离开' }, text: { en: 'If the price does not feel right, thank them and leave. You will find the same item elsewhere.', zh: '如果价格不合适，礼貌道谢后离开即可，其他店也能找到同样的商品。' } },
        ],
      },
      {
        h: { en: 'Tax-free shopping', zh: '退税购物' },
        p: [{
          en: 'Visitors who live outside Türkiye can usually reclaim VAT on purchases from shops that take part in the tax-free scheme. Ask for a tax-free form when you pay, keep your receipts, and have the form stamped at the airport before check-in. Minimum amounts and rules can change, so ask the shop.',
          zh: '居住在土耳其境外的游客，在参与退税计划的商店购物，通常可以申请退还增值税。付款时索取退税单，保留收据，并在机场值机前办理盖章。最低金额和规则可能调整，请向店家确认。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Is the Grand Bazaar open on Sundays?', zh: '大巴扎周日开门吗？' }, a: { en: 'No. The Grand Bazaar is closed on Sundays and on the first days of religious holidays. The Spice Bazaar usually opens every day.', zh: '不开。大巴扎周日及宗教节日首日休市。香料市场通常每天营业。' } },
      { q: { en: 'Should I bargain in Istanbul?', zh: '在伊斯坦布尔购物需要砍价吗？' }, a: { en: 'Yes in the Grand Bazaar and other traditional markets; no in malls, chain stores and shops with marked prices.', zh: '在大巴扎和传统市场需要；在商场、连锁店和明码标价的商店不需要。' } },
      { q: { en: 'What is the best souvenir from Istanbul?', zh: '伊斯坦布尔最值得买的纪念品是什么？' }, a: { en: 'Turkish delight, spices and tea are easy to carry; ceramics, a peshtemal towel or an evil-eye charm make lasting gifts. For something special, a hand-made kilim or carpet.', zh: '土耳其软糖、香料和茶方便携带；瓷器、土耳其浴巾或蓝眼睛护身符适合送人。想买特别的，可以选手工基里姆毯或地毯。' } },
      { q: { en: 'Can a guide help me shop?', zh: '导游可以陪同购物吗？' }, a: { en: 'Yes. Our Grand Bazaar tour shows you the historic market and how it works, with no forced shopping stops.', zh: '可以。我们的大巴扎之旅会带您了解这座历史市场及其运作方式，无强制购物。' } },
    ],
    related: ['activities/grand-bazaar-shopping-tour', 'tours/istanbul-old-city-private-guide-day', 'tours/istanbul-2-day-private-guide'],
  },
  {
    slug: 'things-to-do-in-istanbul',
    destination: 'istanbul',
    image: 'istanbul-hagia-sophia-sunset',
    ...d,
    title: { en: '20 Best Things to Do in Istanbul', zh: '伊斯坦布尔20件必做的事' },
    metaTitle: { en: '20 Best Things to Do in Istanbul (by Local Guides)', zh: '伊斯坦布尔必去景点与必做的20件事（当地导游推荐）' },
    description: {
      en: 'The 20 best things to do in Istanbul, chosen by licensed local guides: Hagia Sophia, the Blue Mosque, Topkapı Palace, a Bosphorus cruise, the bazaars, Balat and the Asian side.',
      zh: '当地持证导游精选伊斯坦布尔20件必做的事：圣索菲亚、蓝色清真寺、托普卡帕宫、博斯普鲁斯游船、巴扎、巴拉特和亚洲区。',
    },
    lead: {
      en: 'The best things to do in Istanbul are visiting Hagia Sophia, the Blue Mosque and Topkapı Palace, going down into the Basilica Cistern, taking a Bosphorus cruise, exploring the Grand Bazaar and Spice Bazaar, walking through colourful Balat, and crossing by ferry to Kadıköy on the Asian side. Plan at least three days.',
      zh: '伊斯坦布尔最值得做的事：参观圣索菲亚、蓝色清真寺和托普卡帕宫，走进地下水宫，乘船游博斯普鲁斯海峡，逛大巴扎和香料市场，漫步色彩缤纷的巴拉特，再坐轮渡去亚洲区的卡德柯伊。建议至少安排三天。',
    },
    sections: [
      {
        h: { en: 'Top 20 things to do in Istanbul', zh: '伊斯坦布尔必做的20件事' },
        ordered: true,
        items: [
          { name: { en: 'Hagia Sophia', zh: '圣索菲亚' }, text: { en: 'Built in the 6th century as a church, later a mosque, museum and again a mosque. Its dome changed architecture for a thousand years.', zh: '6世纪作为教堂建成，后来成为清真寺、博物馆，如今再次成为清真寺。它的穹顶影响了此后一千年的建筑。' } },
          { name: { en: 'Blue Mosque (Sultan Ahmed Mosque)', zh: '蓝色清真寺（苏丹艾哈迈德清真寺）' }, text: { en: 'Six minarets and more than 20,000 hand-painted İznik tiles. A working mosque, so visit outside prayer times.', zh: '六座宣礼塔和两万多块手绘伊兹尼克瓷砖。仍在使用中，请避开礼拜时间参观。' } },
          { name: { en: 'Topkapı Palace and Harem', zh: '托普卡帕宫与后宫' }, text: { en: 'Home of the Ottoman sultans for almost 400 years, with courtyards, treasuries and views over the Bosphorus.', zh: '奥斯曼苏丹居住近400年的宫殿，有庭院、珍宝馆和博斯普鲁斯海峡美景。' } },
          { name: { en: 'Basilica Cistern', zh: '地下水宫' }, text: { en: 'A vast Byzantine water reservoir held up by hundreds of columns, including two Medusa heads.', zh: '拜占庭时期的巨大地下蓄水池，由数百根石柱支撑，其中有两个美杜莎头像。' } },
          { name: { en: 'Bosphorus cruise', zh: '博斯普鲁斯海峡游船' }, text: { en: 'Sail between Europe and Asia past palaces, fortresses and wooden mansions. Sunset is the best time.', zh: '航行于欧亚之间，沿途经过宫殿、城堡和木质豪宅。日落时分最美。' } },
          { name: { en: 'Grand Bazaar', zh: '大巴扎' }, text: { en: 'Get lost in one of the world’s oldest covered markets. Closed on Sundays.', zh: '在世界上最古老的有顶市场之一里尽情闲逛。周日休市。' } },
          { name: { en: 'Spice Bazaar', zh: '香料市场' }, text: { en: 'Colours and smells of spices, teas and Turkish delight, next to the New Mosque.', zh: '新清真寺旁，香料、花茶和土耳其软糖的色彩与香气扑面而来。' } },
          { name: { en: 'Süleymaniye Mosque', zh: '苏莱曼尼耶清真寺' }, text: { en: 'Mimar Sinan’s masterpiece on the third hill, with one of the best views over the Golden Horn.', zh: '建筑大师锡南的代表作，坐落在第三座山丘上，可俯瞰金角湾最美的景色。' } },
          { name: { en: 'Galata Tower', zh: '加拉塔塔' }, text: { en: 'A medieval stone tower with a 360° view of the old city, the Golden Horn and the Bosphorus.', zh: '中世纪石塔，可360度俯瞰老城、金角湾和博斯普鲁斯海峡。' } },
          { name: { en: 'Balat and Fener', zh: '巴拉特与费内尔' }, text: { en: 'Colourful houses, churches, synagogues and cafés in the old Greek and Jewish quarters.', zh: '古老的希腊和犹太街区，有彩色房屋、教堂、犹太会堂和咖啡馆。' } },
          { name: { en: 'Dolmabahçe Palace', zh: '多尔玛巴赫切宫' }, text: { en: 'The 19th-century palace of the late Ottoman sultans, with a famous crystal chandelier.', zh: '19世纪奥斯曼晚期苏丹的宫殿，以巨型水晶吊灯闻名。' } },
          { name: { en: 'Kadıköy and Moda', zh: '卡德柯伊与莫达' }, text: { en: 'Take the ferry to the Asian side for markets, street food and a seaside walk in Moda.', zh: '坐轮渡去亚洲区，逛市场、吃街头小吃，再到莫达海边散步。' } },
          { name: { en: 'Chora (Kariye)', zh: '科拉（卡里耶）' }, text: { en: 'Some of the finest Byzantine mosaics and frescoes in the world.', zh: '拥有世界上最精美的拜占庭马赛克和壁画之一。' } },
          { name: { en: 'A Turkish hammam', zh: '土耳其浴' }, text: { en: 'Warm marble, a scrub and a foam wash in a historic bath house.', zh: '在历史悠久的浴室里享受温热大理石、搓澡和泡沫按摩。' } },
          { name: { en: 'Princes’ Islands', zh: '王子群岛' }, text: { en: 'Car-free islands an hour or so by ferry, with wooden mansions and pine forests.', zh: '坐轮渡约一小时即可到达的无车岛屿，有木质豪宅和松林。' } },
          { name: { en: 'Ortaköy', zh: '奥塔科伊' }, text: { en: 'A waterside mosque under the Bosphorus Bridge — and kumpir, the famous stuffed baked potato.', zh: '博斯普鲁斯大桥下的海滨清真寺，还有著名的土耳其烤土豆。' } },
          { name: { en: 'Street food', zh: '街头美食' }, text: { en: 'Simit, fish sandwiches in Eminönü, stuffed mussels, kokoreç and baklava.', zh: '芝麻圈、埃米诺努的鱼肉三明治、酿青口、烤羊肠和果仁蜜饼。' } },
          { name: { en: 'Rumeli Fortress', zh: '鲁梅利堡垒' }, text: { en: 'Built in a few months before the conquest of Constantinople in 1453, at the narrowest point of the Bosphorus.', zh: '1453年攻占君士坦丁堡前仅用数月建成，位于博斯普鲁斯海峡最窄处。' } },
          { name: { en: 'Istanbul Archaeology Museums', zh: '伊斯坦布尔考古博物馆' }, text: { en: 'Next to Topkapı, with treasures from across the Ottoman lands.', zh: '位于托普卡帕宫旁，收藏来自奥斯曼帝国各地的珍宝。' } },
          { name: { en: 'A whirling dervish ceremony', zh: '旋转舞仪式' }, text: { en: 'The Sema, a spiritual ceremony of the Mevlevi order, is a calm and moving experience.', zh: '梅夫拉维教团的灵修仪式“塞马”，宁静而动人。' } },
        ],
      },
      {
        h: { en: 'How many days do you need in Istanbul?', zh: '伊斯坦布尔需要玩几天？' },
        p: [{
          en: 'Three days is ideal for a first visit: one day for Sultanahmet (Hagia Sophia, Blue Mosque, Basilica Cistern), one for Topkapı, the bazaars and a Bosphorus cruise, and one for Galata, Balat and the Asian side. With two days you see the highlights; with four or five you can add the Princes’ Islands or a day trip.',
          zh: '第一次来，三天最合适：一天游览苏丹艾哈迈德区（圣索菲亚、蓝色清真寺、地下水宫），一天去托普卡帕宫、巴扎并乘船游海峡，一天去加拉塔、巴拉特和亚洲区。两天可以看完主要景点；四到五天还可以加上王子群岛或一日游。',
        }],
      },
      {
        h: { en: 'Tips from our guides', zh: '导游的小建议' },
        items: [
          { name: { en: 'Start early', zh: '早点出发' }, text: { en: 'The big sights are calmest in the first hour after opening.', zh: '大景点在开门后的第一个小时最清静。' } },
          { name: { en: 'Dress for mosques', zh: '注意清真寺着装' }, text: { en: 'Shoulders and knees covered; women bring a scarf for the hair.', zh: '遮住肩膀和膝盖；女士带一条头巾。' } },
          { name: { en: 'Get an Istanbulkart', zh: '办一张伊斯坦布尔交通卡' }, text: { en: 'One card for trams, metro, buses and ferries.', zh: '一张卡可乘坐电车、地铁、公交和轮渡。' } },
          { name: { en: 'Check opening days', zh: '确认开放日' }, text: { en: 'Some palaces and museums close one day a week, and the Grand Bazaar closes on Sundays.', zh: '部分宫殿和博物馆每周闭馆一天，大巴扎周日休市。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'What is the number one thing to do in Istanbul?', zh: '伊斯坦布尔最值得做的事是什么？' }, a: { en: 'Most visitors start with Hagia Sophia, followed by the Blue Mosque and Topkapı Palace, all within walking distance in Sultanahmet.', zh: '大多数游客从圣索菲亚开始，然后是蓝色清真寺和托普卡帕宫，三者都在苏丹艾哈迈德区，步行可达。' } },
      { q: { en: 'Is Istanbul good for a first trip to Türkiye?', zh: '第一次去土耳其适合从伊斯坦布尔开始吗？' }, a: { en: 'Yes. Istanbul has the biggest international airport, the most famous sights and easy flights to Cappadocia, Izmir and Antalya.', zh: '非常适合。伊斯坦布尔有最大的国际机场、最著名的景点，飞往卡帕多奇亚、伊兹密尔和安塔利亚也很方便。' } },
      { q: { en: 'Do I need a guide in Istanbul?', zh: '在伊斯坦布尔需要导游吗？' }, a: { en: 'You can see Istanbul on your own, but a licensed guide skips the confusion, explains 2,000 years of history and plans the day around crowds and prayer times.', zh: '自由行也可以，但持证导游能帮您省去麻烦，讲解两千年的历史，并根据人流和礼拜时间安排行程。' } },
    ],
    related: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-3-days-private-guide', 'tours/istanbul-old-city-private-guide-day', 'activities/bosphorus-sunset-cruise'],
  },
  {
    slug: 'how-many-days-in-istanbul',
    destination: 'istanbul',
    image: 'istanbul-skyline',
    ...d,
    title: { en: 'How Many Days in Istanbul? 1, 2, 3 and 5-Day Itineraries', zh: '伊斯坦布尔玩几天？1天、2天、3天、5天行程推荐' },
    description: {
      en: 'How many days you need in Istanbul, with day-by-day itineraries for 1, 2, 3 and 5 days written by licensed Istanbul guides.',
      zh: '伊斯坦布尔需要玩几天？持证导游为您规划1天、2天、3天和5天的详细行程。',
    },
    lead: {
      en: 'Three days is the right amount of time for a first visit to Istanbul. One day covers only the old city highlights, two days add the Bosphorus and the bazaars, three days let you see the city without rushing, and five days leave time for the Asian side, the Princes’ Islands or a day trip.',
      zh: '第一次去伊斯坦布尔，三天最合适。一天只能看老城精华，两天可以加上博斯普鲁斯海峡和巴扎，三天可以从容游览整座城市，五天则有时间去亚洲区、王子群岛或安排一日游。',
    },
    sections: [
      {
        h: { en: 'Istanbul in 1 day', zh: '伊斯坦布尔1日游' },
        ordered: true,
        items: [
          { name: { en: 'Morning', zh: '上午' }, text: { en: 'Hagia Sophia, the Blue Mosque and the Hippodrome.', zh: '圣索菲亚、蓝色清真寺和古罗马竞技场。' } },
          { name: { en: 'Midday', zh: '中午' }, text: { en: 'Basilica Cistern, then lunch in Sultanahmet.', zh: '地下水宫，然后在苏丹艾哈迈德区午餐。' } },
          { name: { en: 'Afternoon', zh: '下午' }, text: { en: 'Grand Bazaar (not Sundays) and the Spice Bazaar.', zh: '大巴扎（周日休市）和香料市场。' } },
          { name: { en: 'Evening', zh: '傍晚' }, text: { en: 'A sunset cruise on the Bosphorus.', zh: '博斯普鲁斯海峡日落游船。' } },
        ],
      },
      {
        h: { en: 'Istanbul in 2 days', zh: '伊斯坦布尔2日游' },
        ordered: true,
        items: [
          { name: { en: 'Day 1 — The old city', zh: '第1天：老城' }, text: { en: 'Hagia Sophia, the Blue Mosque, the Hippodrome, the Basilica Cistern and Topkapı Palace.', zh: '圣索菲亚、蓝色清真寺、竞技场、地下水宫和托普卡帕宫。' } },
          { name: { en: 'Day 2 — Bazaars and the Bosphorus', zh: '第2天：巴扎与海峡' }, text: { en: 'Grand Bazaar, Süleymaniye Mosque, the Spice Bazaar, then a Bosphorus cruise and Galata at sunset.', zh: '大巴扎、苏莱曼尼耶清真寺、香料市场，然后乘船游海峡，傍晚去加拉塔。' } },
        ],
      },
      {
        h: { en: 'Istanbul in 3 days (our recommendation)', zh: '伊斯坦布尔3日游（推荐）' },
        ordered: true,
        items: [
          { name: { en: 'Day 1 — Sultanahmet', zh: '第1天：苏丹艾哈迈德区' }, text: { en: 'Hagia Sophia, the Blue Mosque, the Hippodrome and the Basilica Cistern, at an easy pace.', zh: '从容游览圣索菲亚、蓝色清真寺、竞技场和地下水宫。' } },
          { name: { en: 'Day 2 — Palaces and bazaars', zh: '第2天：宫殿与巴扎' }, text: { en: 'Topkapı Palace and Harem, the Grand Bazaar, Süleymaniye and the Spice Bazaar.', zh: '托普卡帕宫及后宫、大巴扎、苏莱曼尼耶清真寺和香料市场。' } },
          { name: { en: 'Day 3 — Bosphorus, Balat and Asia', zh: '第3天：海峡、巴拉特与亚洲区' }, text: { en: 'Morning in Balat and Fener, a Bosphorus cruise, and the ferry to Kadıköy for dinner.', zh: '上午游巴拉特和费内尔，然后乘船游海峡，晚上坐轮渡去卡德柯伊吃晚餐。' } },
        ],
      },
      {
        h: { en: 'Istanbul in 5 days', zh: '伊斯坦布尔5日游' },
        p: [{
          en: 'Follow the three-day plan, then add Dolmabahçe Palace and Ortaköy on day 4, and the Princes’ Islands or a day trip to Bursa, Edirne or the Black Sea coast on day 5. If you have more time, fly to Cappadocia — it is about an hour and a half away.',
          zh: '按照三天行程游览，第4天加上多尔玛巴赫切宫和奥塔科伊，第5天去王子群岛，或者去布尔萨、埃迪尔内、黑海海岸一日游。时间更充裕的话，可以飞往卡帕多奇亚，航程约一个半小时。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Is 2 days enough for Istanbul?', zh: '伊斯坦布尔玩两天够吗？' }, a: { en: 'Two days is enough for the main sights — Hagia Sophia, the Blue Mosque, Topkapı, the bazaars and a Bosphorus cruise — but three days is more relaxed.', zh: '两天足够看主要景点——圣索菲亚、蓝色清真寺、托普卡帕宫、巴扎和海峡游船——但三天会更从容。' } },
      { q: { en: 'Where should I stay in Istanbul?', zh: '伊斯坦布尔住哪里好？' }, a: { en: 'Sultanahmet for walking to the main sights; Karaköy and Galata for restaurants and nightlife; Nişantaşı for shopping; Kadıköy for a local feel on the Asian side.', zh: '想步行到主要景点住苏丹艾哈迈德区；喜欢餐厅和夜生活住卡拉柯伊和加拉塔；购物住尼尚塔什；想体验本地生活住亚洲区的卡德柯伊。' } },
      { q: { en: 'What is the best way to get around Istanbul?', zh: '在伊斯坦布尔怎么出行最方便？' }, a: { en: 'Trams, the metro and ferries with an Istanbulkart, plus walking in the old city. A private car with a driver saves time between distant sights.', zh: '持伊斯坦布尔交通卡乘坐电车、地铁和轮渡，老城区步行即可。景点相距较远时，包车更省时间。' } },
    ],
    related: ['tours/istanbul-2-day-private-guide', 'tours/istanbul-3-days-private-guide', 'tours/istanbul-5-days-private-guide', 'tours/istanbul-highlights-4-days'],
  },
  {
    slug: 'what-to-eat-in-istanbul',
    destination: 'istanbul',
    image: 'istanbul-street-food-night',
    ...d,
    title: { en: 'What to Eat in Istanbul: 15 Foods You Must Try', zh: '伊斯坦布尔吃什么？15种必吃美食' },
    description: {
      en: 'The 15 foods you must try in Istanbul — from simit and fish sandwiches to kebabs, meze, baklava and Turkish breakfast — chosen by local guides.',
      zh: '伊斯坦布尔15种必吃美食：从芝麻圈、鱼肉三明治到烤肉、开胃菜、果仁蜜饼和土耳其早餐，当地导游推荐。',
    },
    lead: {
      en: 'The foods you must try in Istanbul are a full Turkish breakfast, simit, a fish sandwich in Eminönü, stuffed mussels, kebabs and lahmacun, meze with fresh fish, baklava, künefe and Turkish delight — with Turkish tea and coffee in between.',
      zh: '在伊斯坦布尔必吃的美食有：丰盛的土耳其早餐、芝麻圈、埃米诺努的鱼肉三明治、酿青口、各式烤肉和土耳其薄饼、开胃小菜配鲜鱼、果仁蜜饼、库纳法和土耳其软糖，再配上土耳其茶和咖啡。',
    },
    sections: [
      {
        h: { en: '15 foods to try in Istanbul', zh: '伊斯坦布尔15种必吃美食' },
        ordered: true,
        items: [
          { name: { en: 'Turkish breakfast (kahvaltı)', zh: '土耳其早餐' }, text: { en: 'Cheeses, olives, tomatoes, eggs, honey with clotted cream (kaymak), jams and endless tea.', zh: '奶酪、橄榄、番茄、鸡蛋、蜂蜜配凝脂奶油、果酱，还有喝不完的茶。' } },
          { name: { en: 'Simit', zh: '芝麻圈' }, text: { en: 'The sesame bread ring sold on every corner — Istanbul’s favourite snack.', zh: '街头随处可见的芝麻面包圈，是伊斯坦布尔人最爱的小吃。' } },
          { name: { en: 'Balık ekmek', zh: '鱼肉三明治' }, text: { en: 'Grilled fish in bread by the water in Eminönü.', zh: '埃米诺努海边的烤鱼夹面包。' } },
          { name: { en: 'Midye dolma', zh: '酿青口' }, text: { en: 'Mussels stuffed with spiced rice, squeezed with lemon.', zh: '塞满香料米饭的青口，挤上柠檬汁食用。' } },
          { name: { en: 'Döner and İskender', zh: '旋转烤肉和伊斯坎德尔烤肉' }, text: { en: 'Thin slices of grilled meat; İskender is served on bread with tomato sauce, butter and yoghurt.', zh: '切成薄片的烤肉；伊斯坎德尔烤肉铺在面包上，淋番茄酱、黄油和酸奶。' } },
          { name: { en: 'Lahmacun and pide', zh: '土耳其薄饼和船形披萨' }, text: { en: 'Thin flatbread with minced meat, and boat-shaped pide with cheese or meat.', zh: '铺肉末的薄饼，以及加奶酪或肉的船形饼。' } },
          { name: { en: 'Kebabs', zh: '烤肉串' }, text: { en: 'Adana (spicy), Urfa (mild), şiş and many regional styles.', zh: '阿达纳（辣）、乌尔法（不辣）、羊肉串以及各地风味。' } },
          { name: { en: 'Meze', zh: '开胃小菜' }, text: { en: 'Small cold dishes with yoghurt, aubergine, herbs and olive oil, shared at the table.', zh: '酸奶、茄子、香草和橄榄油做的冷盘小菜，大家一起分享。' } },
          { name: { en: 'Kokoreç', zh: '烤羊肠' }, text: { en: 'A late-night favourite of grilled, spiced lamb intestines in bread.', zh: '深夜人气小吃，香料烤羊肠夹面包。' } },
          { name: { en: 'Kumpir', zh: '土耳其烤土豆' }, text: { en: 'A huge baked potato filled with your choice of toppings, best in Ortaköy.', zh: '超大烤土豆，自选配料，奥塔科伊的最有名。' } },
          { name: { en: 'Islak burger', zh: '湿汉堡' }, text: { en: 'The soft, garlicky “wet burger” of Taksim Square.', zh: '塔克西姆广场软软的蒜香“湿汉堡”。' } },
          { name: { en: 'Baklava', zh: '果仁蜜饼' }, text: { en: 'Thin layers of pastry with pistachio and syrup.', zh: '薄薄的酥皮夹开心果，浸上糖浆。' } },
          { name: { en: 'Künefe', zh: '库纳法' }, text: { en: 'Warm shredded pastry with melted cheese and syrup.', zh: '温热的细丝酥皮夹融化奶酪，淋上糖浆。' } },
          { name: { en: 'Dondurma', zh: '土耳其冰淇淋' }, text: { en: 'Stretchy Turkish ice cream — and the vendor’s tricks.', zh: '有嚼劲的土耳其冰淇淋，还有摊主的趣味表演。' } },
          { name: { en: 'Turkish tea and coffee', zh: '土耳其茶和咖啡' }, text: { en: 'Tea in tulip glasses all day; thick coffee after a meal.', zh: '全天都喝郁金香杯装的红茶；饭后来一杯浓郁的土耳其咖啡。' } },
        ],
      },
      {
        h: { en: 'Where to eat', zh: '去哪里吃' },
        items: [
          { name: { en: 'Eminönü and Karaköy', zh: '埃米诺努与卡拉柯伊' }, text: { en: 'Fish sandwiches, baklava and classic lokantas (tradesmen’s restaurants).', zh: '鱼肉三明治、果仁蜜饼和传统家常餐馆。' } },
          { name: { en: 'Kadıköy', zh: '卡德柯伊' }, text: { en: 'The food market streets on the Asian side, full of delis, meze and street food.', zh: '亚洲区的美食市场街，熟食店、开胃菜和街头小吃云集。' } },
          { name: { en: 'Beyoğlu', zh: '贝伊奥卢' }, text: { en: 'Meyhanes (taverns) with meze and live music in the side streets.', zh: '小巷里的传统酒馆，有开胃菜和现场音乐。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'What is Istanbul’s most famous food?', zh: '伊斯坦布尔最有名的美食是什么？' }, a: { en: 'Simit, the fish sandwich in Eminönü and baklava are the city’s classics, along with kebabs from every region of Türkiye.', zh: '芝麻圈、埃米诺努鱼肉三明治和果仁蜜饼是这座城市的经典，此外还有来自土耳其各地的烤肉。' } },
      { q: { en: 'Is street food safe in Istanbul?', zh: '伊斯坦布尔的街头小吃安全吗？' }, a: { en: 'Generally yes. Choose busy stalls with quick turnover, and be more careful with stuffed mussels in hot weather.', zh: '总体安全。选择人多、周转快的摊位，天热时吃酿青口要多注意。' } },
      { q: { en: 'Is food in Istanbul halal?', zh: '伊斯坦布尔的食物是清真的吗？' }, a: { en: 'Most meat in Türkiye is halal. Pork is very rare; alcohol is served in many, but not all, restaurants.', zh: '土耳其大部分肉类是清真的，猪肉非常少见；很多餐厅供应酒精饮料，但并非全部。' } },
    ],
    related: ['tours/istanbul-street-food-tour', 'activities/istanbul-food-tour', 'activities/bosphorus-dinner-cruise'],
  },
  {
    slug: 'mosque-dress-code-istanbul',
    destination: 'istanbul',
    image: 'istanbul-tiled-mosque-interior',
    ...d,
    title: { en: 'What to Wear to Mosques in Istanbul: Dress Code and Etiquette', zh: '伊斯坦布尔清真寺穿什么？着装要求与参观礼仪' },
    description: {
      en: 'The dress code for visiting Hagia Sophia, the Blue Mosque and other mosques in Istanbul, plus etiquette tips and the best times to visit, from licensed guides.',
      zh: '参观圣索菲亚、蓝色清真寺等伊斯坦布尔清真寺的着装要求、礼仪须知和最佳参观时间，持证导游整理。',
    },
    lead: {
      en: 'To visit a mosque in Istanbul, cover your shoulders and knees, and women should cover their hair with a scarf. Take your shoes off at the entrance, keep your voice low, do not walk in front of people praying, and visit outside the five daily prayer times — especially Friday midday prayer.',
      zh: '参观伊斯坦布尔的清真寺，需遮住肩膀和膝盖，女士需用头巾遮住头发。进门前脱鞋，保持安静，不要从正在礼拜的人前面走过，并避开每天五次礼拜时间，尤其是周五中午的聚礼。',
    },
    sections: [
      {
        h: { en: 'Dress code', zh: '着装要求' },
        items: [
          { name: { en: 'Women', zh: '女士' }, text: { en: 'A scarf over the hair, long sleeves or a shawl, and a long skirt or loose trousers. Large mosques often lend scarves and wraps at the entrance.', zh: '用头巾遮住头发，穿长袖或披披肩，穿长裙或宽松长裤。大型清真寺门口通常可借用头巾和围裙。' } },
          { name: { en: 'Men', zh: '男士' }, text: { en: 'Long trousers or shorts below the knee, and a shirt with sleeves. No vests.', zh: '穿长裤或过膝短裤，穿有袖上衣，不要穿背心。' } },
          { name: { en: 'Everyone', zh: '所有人' }, text: { en: 'Shoes off before the carpet. Bring socks in winter — the floors are cold.', zh: '踏上地毯前脱鞋。冬天带双袜子，地面很凉。' } },
        ],
      },
      {
        h: { en: 'Etiquette inside the mosque', zh: '清真寺内的礼仪' },
        ordered: true,
        items: [
          { name: { en: 'Stay in the visitors’ area', zh: '留在参观区域' }, text: { en: 'The front of the prayer hall is for worshippers.', zh: '礼拜大厅前部是供信徒礼拜的区域。' } },
          { name: { en: 'Keep quiet', zh: '保持安静' }, text: { en: 'Speak softly and put your phone on silent.', zh: '小声说话，手机调成静音。' } },
          { name: { en: 'Photos without flash', zh: '拍照不开闪光灯' }, text: { en: 'Photos are usually fine, but do not photograph people praying.', zh: '一般可以拍照，但不要拍正在礼拜的人。' } },
          { name: { en: 'Do not walk in front of people praying', zh: '不要从礼拜者面前经过' }, text: { en: 'Walk behind them instead.', zh: '请从他们身后绕过。' } },
        ],
      },
      {
        h: { en: 'When to visit', zh: '什么时候去' },
        p: [{
          en: 'Mosques close to visitors for about an hour and a half around each of the five daily prayers, and for longer at Friday midday prayer. Prayer times change every day with the sun. Early morning, after the morning prayer and before the midday prayer, is usually the calmest time. Ticket and visitor rules for Hagia Sophia have changed in recent years, so check before you go — or let your guide plan it.',
          zh: '每天五次礼拜前后，清真寺会暂停开放约一个半小时，周五中午的聚礼时间更长。礼拜时间随日出日落每天变化。上午晨礼之后、晌礼之前通常最清静。近年来圣索菲亚的门票和参观规定有所调整，出发前请先确认，或交给导游安排。',
        }],
      },
    ],
    faq: [
      { q: { en: 'Do women have to cover their hair in the Blue Mosque?', zh: '女士参观蓝色清真寺必须戴头巾吗？' }, a: { en: 'Yes. Women cover their hair in all mosques in Istanbul. Scarves are usually available at the entrance if you forget one.', zh: '是的。在伊斯坦布尔所有清真寺，女士都需遮住头发。如果忘带，门口通常可以借用头巾。' } },
      { q: { en: 'Can I wear shorts to Hagia Sophia?', zh: '可以穿短裤参观圣索菲亚吗？' }, a: { en: 'Not above the knee. Wear long trousers or a long skirt, or use a wrap at the entrance.', zh: '不能穿过膝以上的短裤。请穿长裤或长裙，或在门口借用围裙。' } },
      { q: { en: 'Are mosques open on Fridays?', zh: '清真寺周五开放吗？' }, a: { en: 'Yes, but they close to visitors for longer around Friday midday prayer. Visit in the morning or later in the afternoon.', zh: '开放，但周五中午聚礼前后暂停参观的时间更长。建议上午或下午晚些时候前往。' } },
    ],
    related: ['tours/istanbul-mosques-tour-private', 'activities/hagia-sophia-blue-mosque-walking-tour', 'tours/istanbul-islamic-heritage-tour'],
  },
  {
    slug: 'bosphorus-cruise-guide',
    destination: 'istanbul',
    image: 'bosphorus-sunset-maidens-tower',
    ...d,
    title: { en: 'Bosphorus Cruise Guide: Which Cruise to Choose and What You Will See', zh: '博斯普鲁斯海峡游船攻略：怎么选、能看到什么' },
    description: {
      en: 'How to choose a Bosphorus cruise in Istanbul — public ferry, sightseeing boat, sunset cruise, dinner cruise or private yacht — and the palaces and landmarks you will pass.',
      zh: '伊斯坦布尔博斯普鲁斯海峡游船怎么选？公共轮渡、观光船、日落游船、晚餐游船还是私人游艇，以及沿途的宫殿和地标。',
    },
    lead: {
      en: 'The best Bosphorus cruise depends on your time and budget: the public ferry is the cheapest, a short sightseeing cruise of about 90 minutes is the most popular, a sunset cruise has the best light, a dinner cruise adds food and a show, and a private yacht gives you the boat to yourselves. Most leave from Eminönü or Kabataş.',
      zh: '选择哪种博斯普鲁斯游船，取决于您的时间和预算：公共轮渡最便宜；约90分钟的观光游船最受欢迎；日落游船光线最美；晚餐游船含餐饮和表演；私人游艇则让您独享整艘船。大多从埃米诺努或卡巴塔什出发。',
    },
    sections: [
      {
        h: { en: 'Types of Bosphorus cruise', zh: '海峡游船类型' },
        ordered: true,
        items: [
          { name: { en: 'Public ferry', zh: '公共轮渡' }, text: { en: 'City ferries run a long Bosphorus tour up to Anadolu Kavağı near the Black Sea. Cheap and local, but crowded in summer.', zh: '市政轮渡有前往黑海附近阿纳多卢卡瓦厄的长线游。便宜地道，但夏季人多。' } },
          { name: { en: 'Short sightseeing cruise', zh: '短途观光游船' }, text: { en: 'About 90 minutes to the second bridge and back — enough to see the main palaces and fortresses.', zh: '约90分钟往返第二座大桥，足以欣赏主要宫殿和城堡。' } },
          { name: { en: 'Sunset cruise', zh: '日落游船' }, text: { en: 'The most beautiful time on the water, when the mosques and bridges glow.', zh: '海上最美的时刻，清真寺和大桥被夕阳映照得金光闪闪。' } },
          { name: { en: 'Dinner cruise', zh: '晚餐游船' }, text: { en: 'Dinner on board with Turkish music and dance as the city lights up.', zh: '在船上享用晚餐，欣赏土耳其音乐和舞蹈，看城市华灯初上。' } },
          { name: { en: 'Private yacht', zh: '私人游艇' }, text: { en: 'Your own boat and route — ideal for families, couples and celebrations.', zh: '独享游艇和自定路线，非常适合家庭、情侣和庆祝活动。' } },
        ],
      },
      {
        h: { en: 'What you see on a Bosphorus cruise', zh: '游船沿途能看到什么' },
        items: [
          { name: { en: 'Dolmabahçe Palace', zh: '多尔玛巴赫切宫' }, text: { en: 'The grand white waterside palace of the late Ottoman sultans.', zh: '奥斯曼晚期苏丹的白色海滨宫殿。' } },
          { name: { en: 'Ortaköy Mosque', zh: '奥塔科伊清真寺' }, text: { en: 'The small baroque mosque under the first Bosphorus bridge.', zh: '第一座海峡大桥下的巴洛克风格小清真寺。' } },
          { name: { en: 'Beylerbeyi Palace', zh: '贝勒贝伊宫' }, text: { en: 'The sultans’ summer palace on the Asian shore.', zh: '亚洲岸边的苏丹夏宫。' } },
          { name: { en: 'Rumeli Fortress', zh: '鲁梅利堡垒' }, text: { en: 'The fortress built in 1452 at the narrowest point of the strait.', zh: '1452年建于海峡最窄处的堡垒。' } },
          { name: { en: 'Yalıs', zh: '海滨木屋' }, text: { en: 'Historic wooden mansions right on the water.', zh: '紧邻海边的历史木质豪宅。' } },
          { name: { en: 'Maiden’s Tower', zh: '少女塔' }, text: { en: 'The small tower on an islet off Üsküdar.', zh: '于斯屈达尔外海小岛上的小塔。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'How long is a Bosphorus cruise?', zh: '博斯普鲁斯游船要多长时间？' }, a: { en: 'Short sightseeing cruises take about 90 minutes to two hours; the full public ferry tour to Anadolu Kavağı takes most of a day.', zh: '短途观光游船约90分钟至两小时；前往阿纳多卢卡瓦厄的公共轮渡全程需要大半天。' } },
      { q: { en: 'What is the best time for a Bosphorus cruise?', zh: '什么时候坐海峡游船最好？' }, a: { en: 'Late afternoon into sunset, when the light is softest. In summer, mornings are cooler and calmer.', zh: '下午晚些时候到日落，光线最柔和。夏季上午更凉爽、人也少。' } },
      { q: { en: 'Can I book a private Bosphorus yacht?', zh: '可以预订私人海峡游艇吗？' }, a: { en: 'Yes. A private yacht can be arranged for your group with your own timing and route.', zh: '可以。私人游艇可按您的时间和路线为您的团队安排。' } },
    ],
    related: ['activities/bosphorus-sunset-cruise', 'activities/bosphorus-dinner-cruise', 'activities/bosphorus-private-yacht', 'tours/istanbul-bosphorus-private-car-tour'],
  },
  {
    slug: 'turkish-hammam-guide',
    destination: 'istanbul',
    image: 'hammam-dome-marble',
    ...d,
    title: { en: 'Turkish Hammam Guide: What to Expect in an Istanbul Bath', zh: '土耳其浴攻略：伊斯坦布尔洗土耳其浴全流程' },
    description: {
      en: 'What happens in a Turkish hammam, what to wear, etiquette, and the best historic baths in Istanbul — explained by local guides.',
      zh: '土耳其浴的流程、穿什么、注意事项，以及伊斯坦布尔最值得体验的历史浴场，当地导游为您讲解。',
    },
    lead: {
      en: 'In a Turkish hammam you relax on a heated marble platform, then an attendant scrubs you with a rough mitt (kese) and washes you with a cloud of soap foam, followed by a rinse and time to rest with tea. You wear a peshtemal cloth; men and women use separate sections or times.',
      zh: '在土耳其浴里，您先躺在温热的大理石台上放松，然后由搓澡师用粗糙的搓澡手套为您搓澡，再用丰盈的泡沫为您清洗，冲洗后喝杯茶休息。洗浴时围一条土耳其浴巾；男女分区或分时段。',
    },
    sections: [
      {
        h: { en: 'Step by step', zh: '洗浴步骤' },
        ordered: true,
        items: [
          { name: { en: 'Change', zh: '更衣' }, text: { en: 'Leave your clothes in a changing cubicle and wrap yourself in a peshtemal. Slippers are provided.', zh: '在更衣间放好衣物，围上土耳其浴巾，换上拖鞋。' } },
          { name: { en: 'Warm up', zh: '热身' }, text: { en: 'Lie on the heated central marble stone (göbek taşı) under the dome and let the steam open your skin.', zh: '躺在穹顶下温热的中央大理石台上，让蒸汽打开毛孔。' } },
          { name: { en: 'Scrub', zh: '搓澡' }, text: { en: 'The attendant scrubs you with a kese mitt — you will see how much dead skin comes off.', zh: '搓澡师用搓澡手套为您搓澡，您会惊讶于搓下来的死皮之多。' } },
          { name: { en: 'Foam wash', zh: '泡沫按摩' }, text: { en: 'A cloth bag of soap is blown into thick foam and used for a gentle wash and massage.', zh: '用布袋把肥皂吹成浓密泡沫，轻柔清洗并按摩。' } },
          { name: { en: 'Rinse and rest', zh: '冲洗与休息' }, text: { en: 'Warm water from a marble basin, then fresh towels, tea or sherbet in the cool room.', zh: '用大理石水盆里的温水冲洗，然后换上干净毛巾，在休息室喝茶或果汁。' } },
        ],
      },
      {
        h: { en: 'Historic hammams in Istanbul', zh: '伊斯坦布尔的历史浴场' },
        items: [
          { name: { en: 'Çemberlitaş Hamamı', zh: '切姆贝尔利塔什浴场' }, text: { en: 'Designed by Mimar Sinan, near the Grand Bazaar.', zh: '建筑大师锡南设计，靠近大巴扎。' } },
          { name: { en: 'Hürrem Sultan Hamamı', zh: '许蕾姆苏丹浴场' }, text: { en: 'Another Sinan bath, between Hagia Sophia and the Blue Mosque.', zh: '同为锡南作品，位于圣索菲亚和蓝色清真寺之间。' } },
          { name: { en: 'Cağaloğlu Hamamı', zh: '贾阿洛卢浴场' }, text: { en: 'An 18th-century bath in Sultanahmet, one of the city’s best known.', zh: '苏丹艾哈迈德区的18世纪浴场，是城中最著名的浴场之一。' } },
          { name: { en: 'Kılıç Ali Paşa Hamamı', zh: '基利奇·阿里帕夏浴场' }, text: { en: 'A beautifully restored Sinan bath in Tophane, near Karaköy.', zh: '位于卡拉柯伊附近托普哈内、修复精美的锡南浴场。' } },
        ],
      },
    ],
    faq: [
      { q: { en: 'What do you wear in a Turkish bath?', zh: '洗土耳其浴穿什么？' }, a: { en: 'A peshtemal cloth wrapped around you, which the hammam provides. Many people wear swimwear or underwear underneath.', zh: '浴场提供的土耳其浴巾围在身上。很多人会在里面穿泳衣或内衣。' } },
      { q: { en: 'Are Turkish baths mixed?', zh: '土耳其浴男女混浴吗？' }, a: { en: 'Traditional hammams have separate sections or hours for men and women. Some hotel spas offer private rooms for couples.', zh: '传统浴场男女分区或分时段。部分酒店水疗中心提供情侣私人包间。' } },
      { q: { en: 'How long does a hammam take?', zh: '洗一次土耳其浴需要多长时间？' }, a: { en: 'Plan about an hour to an hour and a half, including time to rest afterwards.', zh: '建议预留一到一个半小时，包括洗完后的休息时间。' } },
    ],
    related: ['activities/traditional-turkish-hammam', 'tours/istanbul-old-city-private-guide-day'],
  },
];
