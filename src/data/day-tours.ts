import type { L } from '../i18n/languages';
import type { ImageKey } from './types';

/**
 * Day-tour landing pages, one per city: /<lang>/tours/<dest>-day-tours/.
 * The tours on each page come from the tour data (every 1-day tour that visits the destination),
 * so adding a tour adds it here automatically. {n} and {price} in `description` are filled in.
 */
export interface DayTourPage {
  dest: string;
  name: L;
  title: L;
  description: L;
  intro: L;
  image: ImageKey;
}

export const dayTourPages: DayTourPage[] = [
  {
    dest: 'istanbul',
    name: { en: 'Istanbul day tours', zh: '伊斯坦布尔一日游' },
    title: { en: 'Istanbul Day Tours: Private and Small-Group Tours', zh: '伊斯坦布尔一日游：私人团与小团' },
    description: {
      en: '{n} Istanbul day tours from {price}: the Old City, Topkapı, the Bosphorus, food and day trips, with licensed guides in English and Mandarin.',
      zh: '{n}条伊斯坦布尔一日游，{price}起：老城、托普卡帕宫、博斯普鲁斯海峡、美食与周边一日游，持证中英文导游。',
    },
    intro: {
      en: 'One day in the Old City, a palace day, a Bosphorus cruise, a food walk or a day trip out of the city. Every tour has a licensed guide and can be private.',
      zh: '老城一日、宫殿一日、海峡游船、美食漫步，或出城一日游。每条线路都配有持证导游，也都可以安排私人团。',
    },
    image: 'istanbul-hagia-sophia',
  },
  {
    dest: 'cappadocia',
    name: { en: 'Cappadocia day tours', zh: '卡帕多奇亚一日游' },
    title: { en: 'Cappadocia Day Tours: Red, Green and Private Tours', zh: '卡帕多奇亚一日游：红线、绿线与私人团' },
    description: {
      en: '{n} Cappadocia day tours from {price}: the Red and Green tours, a private guide and car, hidden valleys and photo tours, with local guides.',
      zh: '{n}条卡帕多奇亚一日游，{price}起：红线、绿线、私人导游包车、小众山谷与摄影团，当地导游带领。',
    },
    intro: {
      en: 'The Red Tour covers the north (Göreme, Uçhisar, Paşabağ), the Green Tour the south (an underground city and the Ihlara Valley). Or design your own day with a private guide and car.',
      zh: '红线游览北部（格雷梅、乌奇希萨、帕夏巴），绿线游览南部（地下城与伊赫拉拉山谷）。也可以请私人导游包车，自定行程。',
    },
    image: 'cappadocia-balloons-uchisar',
  },
  {
    dest: 'antalya',
    name: { en: 'Antalya day tours', zh: '安塔利亚一日游' },
    title: { en: 'Antalya Day Tours: Ancient Sites, Boats and the D400', zh: '安塔利亚一日游：古迹、游船与 D400 公路' },
    description: {
      en: '{n} Antalya day tours from {price}: Perge and Aspendos, Kekova, the D400 to Kaputaş and Kaş, waterfalls and Pamukkale, with private cars.',
      zh: '{n}条安塔利亚一日游，{price}起：佩尔格与阿斯潘多斯、凯考瓦、D400 公路至卡普塔斯与卡什、瀑布和棉花堡，私人专车。',
    },
    intro: {
      en: 'Roman theatres to the east, the sunken city of Kekova and the D400 coastal road to the west, and the old town and waterfalls in the city. Pickup from your hotel, from Kemer to Side.',
      zh: '东边是罗马剧场，西边是凯考瓦海底古城和 D400 海岸公路，市内有老城和瀑布。可从凯梅尔到锡德各地酒店接送。',
    },
    image: 'antalya',
  },
  {
    dest: 'ephesus',
    name: { en: 'Ephesus and Kuşadası day tours', zh: '以弗所与库沙达瑟一日游' },
    title: { en: 'Ephesus Day Tours and Kuşadası Shore Excursions', zh: '以弗所一日游与库沙达瑟岸上游' },
    description: {
      en: '{n} Ephesus day tours and shore excursions from {price}: the Terrace Houses, the House of the Virgin Mary and Şirince, timed to your ship.',
      zh: '{n}条以弗所一日游与岸上游，{price}起：山坡住宅、圣母玛利亚之家与希林杰，按邮轮时间安排。',
    },
    intro: {
      en: 'From the Kuşadası or Izmir cruise port, or from your hotel. We meet you at the port gate and plan the day around your ship’s all-aboard time.',
      zh: '可从库沙达瑟或伊兹密尔邮轮港出发，也可从酒店接送。我们在港口大门迎接，并按登船截止时间安排行程。',
    },
    image: 'ephesus',
  },
  {
    dest: 'pamukkale',
    name: { en: 'Pamukkale day tours', zh: '棉花堡一日游' },
    title: { en: 'Pamukkale Day Tours from Istanbul, Antalya and Kuşadası', zh: '棉花堡一日游：伊斯坦布尔、安塔利亚与库沙达瑟出发' },
    description: {
      en: '{n} Pamukkale day tours from {price}: the travertines, Hierapolis and the Antique Pool, by plane from Istanbul or by car from the coast.',
      zh: '{n}条棉花堡一日游，{price}起：钙华梯田、希拉波利斯与古代温泉池，从伊斯坦布尔乘飞机或从海岸乘车前往。',
    },
    intro: {
      en: 'Walk the white terraces barefoot, explore Hierapolis and swim in the Antique Pool. Join from Pamukkale itself, fly in from Istanbul, or come by car from Antalya or Kuşadası.',
      zh: '赤脚走上白色梯田，探访希拉波利斯，在古代温泉池游泳。可在棉花堡当地参加，也可从伊斯坦布尔飞来，或从安塔利亚、库沙达瑟乘车前往。',
    },
    image: 'pamukkale-pools-visitors',
  },
];

export const dayTourPageFor = (dest: string) => dayTourPages.find((p) => p.dest === dest);
