import type { L } from '../languages';
import type { LegalDoc } from './legal';

/**
 * CANCELLATION & REFUND POLICY — approved by the owner on 2026-12-21 for the development site.
 *
 * Owner decisions: 48-hour free cancellation on tours, experiences, transfers and balloons;
 * full refund when a balloon flight is cancelled because of the weather; on multi-day packages
 * the deposit is kept for cancellations less than 30 days before departure.
 *
 * Legal limit (Package Tour Contracts Regulation, Art. 16 and 18): a package cancelled 30 days or
 * more before departure must be refunded in full, so the deposit cannot be kept in that case.
 * See docs/13 and docs/14.
 */
export const cancellationApproved = true;
export const cancellationUpdated = '2026-12-21';

/** One line per kind of service, shown on product pages once approved. */
export type CancelKind = 'standard' | 'private' | 'multiDay' | 'balloon' | 'transfer';
export const cancelSummary: Record<CancelKind, L> = {
  standard: {
    en: 'Free cancellation up to 48 hours before the start. Later cancellations and no-shows are not refunded.',
    zh: '出发前 48 小时以上可免费取消。之后取消或未到场不予退款。',
  },
  private: {
    en: 'Free cancellation up to 48 hours before the start. Later cancellations and no-shows are not refunded.',
    zh: '出发前 48 小时以上可免费取消。之后取消或未到场不予退款。',
  },
  multiDay: {
    en: 'Cancel 30 days or more before departure for a full refund. From 29 days up to 48 hours before departure, everything is refunded except the deposit shown in your offer. Later cancellations and no-shows are not refunded.',
    zh: '出发前 30 天以上取消可全额退款。出发前 29 天至 48 小时取消，除报价中注明的定金外全额退款。之后取消或未到场不予退款。',
  },
  balloon: {
    en: 'Free cancellation up to 48 hours before the flight. If the flight is cancelled because of the weather, you receive a full refund.',
    zh: '起飞前 48 小时以上可免费取消。如因天气原因取消飞行，将全额退款。',
  },
  transfer: {
    en: 'Free cancellation up to 48 hours before pick-up. Later cancellations and no-shows are not refunded.',
    zh: '接送前 48 小时以上可免费取消。之后取消或未到场不予退款。',
  },
};

export const cancellation: L<LegalDoc> = {
  en: {
    title: 'Cancellation & Refund Policy',
    intro: 'This policy explains what happens if you cancel or change a booking, or if a service has to be cancelled. The conditions that apply to your booking are always repeated in your written offer and confirmation.',
    sections: [
      { h: '1. Day tours, private tours and experiences', p: ['You can cancel free of charge up to 48 hours before the start time. Cancellations made later than that, and no-shows, are not refunded.'] },
      {
        h: '2. Multi-day tours and packages',
        p: ['Multi-day tours include hotels, domestic flights and other services booked for you. When you confirm, you pay the deposit shown in your offer.'],
        list: ['30 days or more before departure: full refund', 'From 29 days up to 48 hours before departure: full refund except the deposit', 'Less than 48 hours before departure, or no-show: no refund'],
      },
      { h: '3. Hot air balloon flights', p: ['You can cancel free of charge up to 48 hours before the flight. Balloon flights depend on the weather and need the approval of the Turkish civil aviation authority each morning, and are confirmed the evening before. If the flight is cancelled because of the weather, you receive a full refund. We notify you by WhatsApp or phone as soon as the operator informs us.'] },
      { h: '4. Airport and private transfers', p: ['You can cancel free of charge up to 48 hours before pick-up. Later cancellations and no-shows are not refunded.'] },
      { h: '5. If we have to cancel', p: ['If we or a supplier have to cancel a service, we tell you straight away and offer an equivalent alternative where possible. If you do not accept it, the cancelled service is refunded.'] },
      { h: '6. Changing your dates', p: ['You can ask to change your dates. Changes are free up to 48 hours before the start, subject to availability; any price difference from hotels or suppliers is passed on at cost.'] },
      { h: '7. No-show', p: ['If you do not arrive at the agreed meeting point or pick-up time and we cannot reach you, the service is treated as used and is not refunded.'] },
      { h: '8. How refunds are paid', p: ['Refunds are paid by the same method you used to pay, within 14 days of the cancellation being agreed. Bank or card fees charged by third parties are not refundable.'] },
      { h: '9. Exceptional circumstances', p: ['If travel is prevented by circumstances beyond anyone’s control — such as natural disasters, official travel warnings or border closures — we work with you and our suppliers to find a new date or the fairest solution possible. Consumer rights under the law of your country remain unaffected.'] },
    ],
  },
  zh: {
    title: '取消与退款政策',
    intro: '本政策说明您取消或更改预订，或服务因故被取消时如何处理。适用于您预订的条款，会在书面报价和确认中再次列明。',
    sections: [
      { h: '1. 一日游、私人团与体验项目', p: ['出发前 48 小时以上可免费取消。晚于此时间取消或未到场，不予退款。'] },
      {
        h: '2. 多日游与套餐',
        p: ['多日游包含为您预订的酒店、国内航班及其他服务。确认预订时，您需支付报价中注明的定金。'],
        list: ['出发前 30 天以上：全额退款', '出发前 29 天至 48 小时：除定金外全额退款', '出发前不足 48 小时或未到场：不予退款'],
      },
      { h: '3. 热气球飞行', p: ['起飞前 48 小时以上可免费取消。热气球飞行取决于天气，并需每天早晨获得土耳其民航局批准，是否起飞于前一晚确认。如因天气原因取消飞行，将全额退款。运营方通知我们后，我们会第一时间通过 WhatsApp、微信或电话告知您。'] },
      { h: '4. 机场及私人接送', p: ['接送前 48 小时以上可免费取消。之后取消或未到场不予退款。'] },
      { h: '5. 由我方取消', p: ['如我们或供应商必须取消某项服务，我们会立即通知您，并尽可能提供同等替代方案。如您不接受，被取消的服务将予以退款。'] },
      { h: '6. 更改日期', p: ['您可申请更改日期。出发前 48 小时以上更改免费，视空位而定；酒店或供应商产生的差价按实际成本收取。'] },
      { h: '7. 未到场', p: ['如您未在约定时间到达集合点或接送地点，且我们无法联系到您，该服务视为已使用，不予退款。'] },
      { h: '8. 退款方式', p: ['退款将在双方确认取消后 14 天内，按原付款方式退回。第三方收取的银行或刷卡手续费不予退还。'] },
      { h: '9. 特殊情况', p: ['如因任何一方都无法控制的情况（如自然灾害、官方旅行警告或边境关闭）无法出行，我们会与您和供应商一起寻找新的日期或最公平的解决方案。您所在国家法律赋予的消费者权利不受影响。'] },
    ],
  },
};
