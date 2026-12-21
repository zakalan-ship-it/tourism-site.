import type { L, Lang } from '../i18n/languages';
import { fmt, pick, url } from '../i18n';
import { site } from '../config/site';
import type { Activity, FaqItem, Tour } from './types';

export type { FaqItem };

/**
 * Frequently asked questions.
 * - generalFaq: the homepage FAQ (company-wide questions, written once).
 * - tourFaq / activityFaq: short, product-specific questions built from each product's own data,
 *   plus any custom `faq` entries on the tour or activity. Company-wide questions are NOT repeated there.
 * Answers must stay consistent with the Terms and the booking conditions. Placeholders:
 * {licence} {phone} {hours} {inquiry} {transfers} {contact}.
 */
export const generalFaq: FaqItem[] = [
  {
    q: { en: 'Is WellXplore a licensed travel agency?', zh: 'WellXplore 是正规持牌旅行社吗？' },
    a: {
      en: 'Yes. WellXplore is a travel agency registered with TÜRSAB, the Association of Turkish Travel Agencies, under licence number {licence}. Our tours are led by licensed professional guides.',
      zh: '是的。WellXplore 是在土耳其旅行社协会（TÜRSAB）注册的旅行社，执照编号 {licence}。我们的线路由持证专业导游带领。',
    },
  },
  {
    q: { en: 'How do I book a tour?', zh: '如何预订线路？' },
    a: {
      en: 'Send us an inquiry with the tour, your preferred date and the number of guests — through the form on any tour page, WhatsApp or phone. We check availability and send you a written offer. You book by confirming that offer.',
      zh: '通过任意线路页面的表单、WhatsApp 或电话，告诉我们线路、期望日期和人数。我们确认空位后发给您书面报价，您确认报价即完成预订。',
    },
  },
  {
    q: { en: 'Is my reservation confirmed as soon as I send an inquiry?', zh: '提交咨询后预订就确认了吗？' },
    a: {
      en: 'No. An inquiry is only a request for availability and a quote. Your booking is confirmed when you receive our written confirmation and the agreed deposit has been paid.',
      zh: '不是。咨询只是询问空位和报价。只有在您收到我们的书面确认并支付约定的定金后，预订才算确认。',
    },
  },
  {
    q: { en: 'What payment methods do you accept?', zh: '可以用哪些方式付款？' },
    a: {
      en: 'No payment is taken on this website. Payment methods, the deposit and the balance are explained in your offer and agreed directly with our team before you confirm.',
      zh: '本网站不收取任何款项。付款方式、定金和尾款会在报价中说明，并在您确认前与我们直接商定。',
    },
  },
  {
    q: { en: 'Can I customise my itinerary?', zh: '可以调整行程吗？' },
    a: {
      en: 'Yes. Every private tour can be adjusted, and we also plan tailor-made trips around your dates, interests and pace. Tell us what you have in mind in your inquiry.',
      zh: '可以。所有私人团行程都可调整，我们也可根据您的日期、兴趣和节奏量身定制。请在咨询中告诉我们您的想法。',
    },
  },
  {
    q: { en: 'Do you offer private tours?', zh: '有私人团吗？' },
    a: {
      en: 'Yes. Most of our tours are available as private tours — only your party, with your own guide and vehicle. Small-group departures are marked as such on each tour.',
      zh: '有。我们大部分线路都可以私人团形式出行——只有您和同行亲友，专属导游和专车。拼小团的线路在页面上会明确标注。',
    },
  },
  {
    q: { en: 'Do you have Mandarin-speaking guides?', zh: '有中文导游吗？' },
    a: {
      en: 'Yes. Our founders Mesut and Özlem are licensed guides who both guide in Mandarin and English, and depending on their availability, they guide their guests themselves. Otherwise a licensed WellXplore guide who also speaks Mandarin leads your tour. We let you know your guide’s name the day before your tour.',
      zh: '有。创始人 Mesut 和 Özlem 都是持证导游，中文、英文都能讲解；视档期而定，他们会亲自为客人导游，否则由同样会讲中文的 WellXplore 持证导游带团。我们会在行程前一天告知您导游的姓名。',
    },
  },
  {
    q: { en: 'Do you provide airport transfers?', zh: '提供机场接送吗？' },
    a: {
      en: 'Yes. We arrange private airport and city transfers across Türkiye, including Istanbul and Cappadocia. See our <a href="{transfers}">transfers</a> for routes and vehicles.',
      zh: '提供。我们在土耳其各地安排私人机场和市内接送，包括伊斯坦布尔和卡帕多奇亚。线路和车型请见<a href="{transfers}">接送服务</a>。',
    },
  },
  {
    q: { en: 'What happens if my tour has to be cancelled?', zh: '如果行程被取消怎么办？' },
    a: {
      en: 'If a service has to be cancelled — for example for safety or weather reasons — we contact you straight away and agree the next steps with you, according to the conditions in your booking confirmation.',
      zh: '如果因安全或天气等原因必须取消某项服务，我们会第一时间联系您，并按照预订确认中的条款与您商定后续安排。',
    },
  },
  {
    q: { en: 'Can I travel with children?', zh: '可以带孩子出行吗？' },
    a: {
      en: 'Yes, families are very welcome. Tell us the children’s ages in your inquiry so we can plan the pace, vehicles and rooms around them.',
      zh: '当然，非常欢迎家庭出行。请在咨询中告诉我们孩子的年龄，我们会据此安排节奏、车辆和房间。',
    },
  },
  {
    q: { en: 'How can I contact the team?', zh: '如何联系你们？' },
    a: {
      en: 'Message us on WhatsApp or call {phone} ({hours}), or send the <a href="{inquiry}">inquiry form</a>. All contact details are on our <a href="{contact}">contact page</a>.',
      zh: '您可以通过页面上的咨询按钮、电话 {phone}（{hours}）或<a href="{inquiry}">咨询表单</a>联系我们。全部联系方式见<a href="{contact}">联系我们</a>页面。',
    },
  },
];

/** Fill the placeholders. Answers may contain links (rendered with set:html). */
export function faqText(text: string, lang: Lang) {
  return fmt(text, {
    licence: site.licence,
    phone: site.contact.phoneDisplay,
    hours: site.contact.hours,
    inquiry: url(lang, 'inquiry'),
    transfers: url(lang, 'transfers'),
    contact: url(lang, 'contact'),
  });
}

/** Questions without a licence number are dropped rather than shown incomplete. */
export const generalFaqFor = (lang: Lang) =>
  generalFaq
    .filter((f) => site.licence || !f.a.en.includes('{licence}'))
    .map((f) => ({ q: pick(f.q, lang), a: faqText(pick(f.a, lang), lang) }));

const T = {
  private: {
    q: { en: 'Is this tour only for my group?', zh: '这条线路只有我们一行人吗？' },
    a: { en: 'Yes. It is a private tour: only your party, with your own guide and vehicle, and the day can be adjusted to your pace.', zh: '是的。这是私人团：只有您和同行亲友，专属导游和专车，节奏可按您的需要调整。' },
  },
  groupSize: {
    q: { en: 'How big is the group?', zh: '团有多大？' },
    a: { en: 'This is a small-group tour with at most {n} travellers.', zh: '这是精品小团，最多 {n} 位旅行者。' },
  },
  groupShared: {
    q: { en: 'Will we share the tour with other travellers?', zh: '会和其他旅行者拼团吗？' },
    a: { en: 'Yes, this tour is shared with a small group of other travellers. If you prefer to travel on your own, ask us for a private version.', zh: '会，这条线路与少数其他旅行者同行。如果您希望单独出行，可以咨询私人团安排。' },
  },
  minTravellers: {
    q: { en: 'Is there a minimum number of travellers?', zh: '有最低成团人数吗？' },
    a: { en: 'Yes, this tour runs with at least {n} travellers. If a date does not reach that number, we let you know in good time and suggest alternatives.', zh: '有，本线路 {n} 人成团。如某日期未达到人数，我们会提前通知您并提供其他选择。' },
  },
  pricePerson: {
    q: { en: 'Is the price per person?', zh: '价格是按人计算的吗？' },
    a: { en: 'Yes, the price shown is a starting price per person. Your final price depends on the date, group size and hotel category, and is stated in your offer.', zh: '是的，显示的是每人起价。最终价格取决于日期、人数和酒店档次，以报价为准。' },
  },
  priceGroup: {
    q: { en: 'Is the price per person or per group?', zh: '价格按人还是按团计算？' },
    a: { en: 'The price shown is for your whole private group, not per person. Your final price is stated in your offer.', zh: '显示的价格是整个私人团的总价，而非每人价格。最终价格以报价为准。' },
  },
  priceOnRequest: {
    q: { en: 'How much does this tour cost?', zh: '这条线路多少钱？' },
    a: { en: 'The price depends on your dates, group size and choices, so we quote it individually. Send an inquiry and we reply with a detailed offer.', zh: '价格取决于日期、人数和您的选择，因此需要单独报价。提交咨询后我们会发给您详细报价。' },
  },
  departures: {
    q: { en: 'When does this tour run?', zh: '这条线路什么时候出发？' },
    a: { en: 'It runs on scheduled dates — see “Departures” above. Pick your date in the inquiry and we confirm availability.', zh: '按固定日期出发——见上方“出发日期”。请在咨询中选择日期，我们会确认空位。' },
  },
  onRequest: {
    q: { en: 'Can I choose my own dates?', zh: '可以自选日期吗？' },
    a: { en: 'Yes. This tour runs on request, on the dates that suit you, subject to availability.', zh: '可以。本线路按需出发，日期由您决定，视空位而定。' },
  },
  extend: {
    q: { en: 'Can I add extra nights or combine this with another destination?', zh: '可以加住几晚或与其他目的地组合吗？' },
    a: { en: 'Yes. We can add nights before or after the tour, or combine it with another region. Tell us in your inquiry and we include it in your offer.', zh: '可以。我们可以在行程前后加住，或与其他地区组合。请在咨询中说明，我们会写进报价。' },
  },
  partner: {
    q: { en: 'Who guides this tour?', zh: '谁来带这条线路？' },
    a: { en: '{who}. We tell you before you book.', zh: '{who}。我们会在您预订前告知。' },
  },
} satisfies Record<string, FaqItem>;

const one = (f: FaqItem, lang: Lang, vars: Record<string, string | number> = {}) => ({ q: pick(f.q, lang), a: fmt(pick(f.a, lang), vars) });

/** 3–4 questions built from this tour's own facts, plus its custom questions. */
export function tourFaq(tour: Tour, lang: Lang) {
  const items = (tour.faq ?? []).map((f) => ({ q: pick(f.q, lang), a: faqText(pick(f.a, lang), lang) }));
  if (tour.type === 'private') items.push(one(T.private, lang));
  if (tour.type === 'group') items.push(tour.maxGroup ? one(T.groupSize, lang, { n: tour.maxGroup }) : one(T.groupShared, lang));
  if (tour.minTravellers && tour.minTravellers > 1 && tour.type === 'group') items.push(one(T.minTravellers, lang, { n: tour.minTravellers }));
  if (tour.priceFrom === null) items.push(one(T.priceOnRequest, lang));
  else items.push(one(tour.priceUnit === 'group' ? T.priceGroup : T.pricePerson, lang));
  items.push(one(tour.departures ? T.departures : T.onRequest, lang));
  if (tour.days > 1) items.push(one(T.extend, lang));
  if (tour.ledBy) items.push(one(T.partner, lang, { who: pick(tour.ledBy, lang) }));
  return items.slice(0, 5);
}

const A = {
  balloonPickup: {
    q: { en: 'What time is pick-up?', zh: '几点接？' },
    a: { en: 'Balloons fly at sunrise, so pick-up is early in the morning. The exact time is confirmed the evening before, together with the flight.', zh: '热气球在日出时起飞，所以接送在清晨。具体时间会在前一晚与航班一同确认。' },
  },
  balloonOperator: {
    q: { en: 'Who operates the flight?', zh: '飞行由谁运营？' },
    a: { en: 'Flights are operated by licensed balloon companies and need the approval of the Turkish civil aviation authority each morning, depending on the weather.', zh: '飞行由持证热气球公司运营，每天早晨需根据天气获得土耳其民航局批准。' },
  },
  meeting: {
    q: { en: 'Where does it start?', zh: '在哪里集合？' },
    a: { en: '{meeting}', zh: '{meeting}' },
  },
  private: {
    q: { en: 'Can this be private?', zh: '可以安排私人形式吗？' },
    a: { en: 'Yes, ask us in your inquiry and we quote a private version for your party.', zh: '可以，请在咨询中说明，我们会为您报价私人安排。' },
  },
  priceUnit: {
    q: { en: 'How is the price calculated?', zh: '价格怎么计算？' },
    a: { en: 'The price shown is a starting price {unit}. Your final price is stated in your offer.', zh: '显示的是{unit}起价。最终价格以报价为准。' },
  },
} satisfies Record<string, FaqItem>;

const UNIT: Record<string, L> = {
  person: { en: 'per person', zh: '每人' },
  group: { en: 'for your whole group', zh: '整团' },
  boat: { en: 'for the whole boat', zh: '整船' },
};

export function activityFaq(a: Activity, lang: Lang) {
  const items = (a.faq ?? []).map((f) => ({ q: pick(f.q, lang), a: faqText(pick(f.a, lang), lang) }));
  if (a.category === 'balloon') items.push(one(A.balloonPickup, lang), one(A.balloonOperator, lang));
  items.push(one(A.meeting, lang, { meeting: pick(a.meetingPoint, lang) }));
  if (a.priceFrom !== null) items.push(one(A.priceUnit, lang, { unit: pick(UNIT[a.priceUnit ?? 'person'], lang) }));
  if (a.category !== 'private' && a.category !== 'balloon' && a.priceUnit !== 'group' && a.priceUnit !== 'boat') items.push(one(A.private, lang));
  return items.slice(0, 5);
}
