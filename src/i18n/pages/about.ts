import type { L } from '../languages';

/**
 * "Our story" page. Only facts we know are stated here.
 * TO PERSONALISE: add how you met, years of guiding, favourite regions and why you started
 * WellXplore — in your own words. Mesut or Özlem should write or approve the Chinese text.
 */
export interface AboutContent {
  lead: string;
  story: { title: string; paragraphs: string[] };
  values: { title: string; text: string }[];
  services: { title: string; items: string[] };
}

export const about: L<AboutContent> = {
  en: {
    lead: 'WellXplore was founded by Mesut and Özlem, two licensed tour guides based in Istanbul. We design every itinerary ourselves, and depending on our availability, we guide our guests ourselves.',
    story: {
      title: 'Founded by two licensed guides',
      paragraphs: [
        'We are a husband-and-wife team of licensed professional guides, and we both guide in English and Mandarin.',
        'We started WellXplore because we wanted to offer the kind of trip we would choose ourselves: small groups, honest prices, and no forced shopping stops.',
        'We design every itinerary ourselves, and depending on our availability, we guide our guests ourselves. When we are not available, a licensed WellXplore guide who also speaks English and Mandarin leads your tour — and we let you know your guide’s name the day before.',
        'Travelling as a larger group that mixes English and Chinese speakers? We can guide together.',
      ],
    },
    values: [
      { title: 'Licensed guides, not drivers', text: 'Every tour is led by a licensed professional guide — never a driver who translates.' },
      { title: 'No forced shopping', text: 'No commission shops and no shopping stops you didn’t ask for.' },
      { title: 'Small and private', text: 'Private tours for your party, or small groups of like-minded travellers.' },
      { title: 'Designed by us', text: 'Every itinerary is designed by Mesut and Özlem.' },
    ],
    services: {
      title: 'What we offer',
      items: [
        'Private and small-group tours across Türkiye',
        'Tailor-made itineraries around your dates and interests',
        'Day tours and experiences in Istanbul, Cappadocia and on the coast',
        'Airport, city and intercity transfers',
        'Bilingual (English & Chinese) guiding for mixed groups',
      ],
    },
  },
  zh: {
    lead: 'WellXplore 由常驻伊斯坦布尔的两位持证导游 Özlem 和 Mesut 创立。所有行程都由我们亲自设计；视档期而定，我们也会亲自为客人导游。',
    story: {
      title: '由两位持证导游创立',
      paragraphs: [
        '我们是一对夫妻，都是持证专业导游，中文、英语都流利。',
        '创办 WellXplore，是想提供我们自己也愿意选择的旅行：小团出行、价格诚实、没有强制购物。',
        '所有行程都由我们亲自设计；视档期而定，我们也会亲自为客人导游。如我们无法出行，将由同样能用中英文讲解的 WellXplore 持证导游带团——我们会在行程前一天告知您导游的姓名。',
        '人数较多、中英文混合的团队？我们两人可以一起带领。',
      ],
    },
    values: [
      { title: '持证导游，不是司机兼翻译', text: '每条线路都由持证专业导游带领，绝不是“会说中文的司机”。' },
      { title: '无强制购物', text: '不进佣金店，不安排您不想要的购物点。' },
      { title: '私人小团', text: '只有您一行人的私人团，或少数志趣相投旅客的小团。' },
      { title: '亲自设计', text: '每条行程都由 Özlem 和 Mesut 亲自设计。' },
    ],
    services: {
      title: '我们的服务',
      items: [
        '土耳其全境私人团与小团',
        '按您的日期和兴趣量身定制行程',
        '伊斯坦布尔、卡帕多奇亚及沿海地区的一日游和特色体验',
        '机场、市内及城际接送',
        '为中英文混合团队提供双语导游',
      ],
    },
  },
};
