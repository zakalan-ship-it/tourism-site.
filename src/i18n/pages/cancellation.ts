import type { L } from '../languages';
import type { LegalDoc } from './legal';

/**
 * CANCELLATION & REFUND POLICY — DRAFT, NOT PUBLISHED.
 *
 * While `approved` is false:
 * - the /cancellation-policy/ page is not built and nothing links to it;
 * - tour and experience pages only say that cancellation conditions are written in the offer
 *   (the same wording as the Terms & Conditions).
 *
 * To publish: have management (and ideally a lawyer) approve every [bracketed] value, check it
 * against each supplier agreement, remove the brackets, set `approved: true` and `updated`.
 * The short summaries below are then shown on the matching tour, experience and transfer pages.
 *
 * Balloon wording is deliberately left as it is today until supplier arrangements are confirmed.
 */
export const cancellationApproved = false;
export const cancellationUpdated = '';

/** One line per kind of service, shown on product pages once approved. */
export type CancelKind = 'standard' | 'private' | 'multiDay' | 'balloon' | 'transfer';
export const cancelSummary: Record<CancelKind, L> = {
  standard: {
    en: 'Free cancellation up to [24 hours] before the start. Later cancellations and no-shows are not refunded.',
    zh: '出发前 [24 小时] 以上可免费取消。之后取消或未到场不予退款。',
  },
  private: {
    en: 'Free cancellation up to [48 hours] before the start. Later cancellations are charged [100%].',
    zh: '出发前 [48 小时] 以上可免费取消。之后取消收取 [100%] 费用。',
  },
  multiDay: {
    en: 'Cancellation fees depend on how close to departure you cancel: see the scale in our cancellation policy and in your offer.',
    zh: '取消费用取决于距出发的时间：详见取消政策和您的报价中的收费标准。',
  },
  balloon: {
    en: 'Flights depend on the weather and the civil aviation authority. What happens when a flight is cancelled is stated in your offer.',
    zh: '飞行取决于天气和民航局批准。航班取消后的处理方式写在您的报价中。',
  },
  transfer: {
    en: 'Free cancellation up to [24 hours] before pick-up.',
    zh: '接送前 [24 小时] 以上可免费取消。',
  },
};

export const cancellation: L<LegalDoc> = {
  en: {
    title: 'Cancellation & Refund Policy',
    intro: 'This policy explains what happens if you cancel or change a booking, or if a service has to be cancelled. The conditions that apply to your booking are always repeated in your written offer and confirmation.',
    sections: [
      { h: '1. Day tours and experiences', p: ['You can cancel free of charge up to [24 hours] before the start time. Cancellations made later than that are charged in full.'] },
      { h: '2. Private tours', p: ['You can cancel free of charge up to [48 hours] before the start. Cancellations made later than that are charged [in full], because your guide, vehicle and reservations are held for you alone.'] },
      {
        h: '3. Multi-day tours and packages',
        p: ['Multi-day tours include hotels, domestic flights and other services booked for you. The following fees apply, as a share of the total price:'],
        list: ['[More than 30 days] before departure: loss of the deposit only', '[30 to 15 days] before departure: [50%]', '[14 to 7 days] before departure: [75%]', '[Less than 7 days] before departure or no-show: [100%]'],
      },
      { h: '4. Hot air balloon flights', p: ['Balloon flights depend on the weather and need the approval of the Turkish civil aviation authority each morning. Flights are confirmed the evening before. [What happens when a flight is cancelled — refund, or a new date if you are still in Cappadocia — will be confirmed with our balloon partners.] We notify you by WhatsApp or phone as soon as the operator informs us.'] },
      { h: '5. Cancellations by suppliers', p: ['If a hotel, airline, balloon operator or other supplier cancels a service, we tell you straight away and offer an equivalent alternative where possible. [Refund of the unused service as set out in the supplier’s conditions.]'] },
      { h: '6. Changing your dates', p: ['You can ask to change your dates at any time. Changes are free [up to 7 days] before departure, subject to availability; any price difference from hotels or suppliers is passed on at cost.'] },
      { h: '7. No-show', p: ['If you do not arrive at the agreed meeting point or pick-up time and we cannot reach you, the service is treated as used and is not refunded.'] },
      { h: '8. How refunds are paid', p: ['Refunds are paid by the same method you used to pay, within [14 days] of the cancellation being agreed. Bank or card fees charged by third parties are not refundable.'] },
      { h: '9. Non-refundable bookings', p: ['Some services — such as special event tickets, promotional airfares or hotel rates sold as non-refundable — cannot be refunded once booked. These are clearly marked in your offer before you confirm.'] },
      { h: '10. Exceptional circumstances', p: ['If travel is prevented by circumstances beyond anyone’s control — such as natural disasters, official travel warnings or border closures — we work with you and our suppliers to find a new date or the fairest solution possible. Consumer rights under the law of your country remain unaffected.'] },
    ],
  },
  zh: {
    title: '取消与退款政策',
    intro: '本政策说明您取消或更改预订，或服务因故被取消时如何处理。适用于您预订的条款，会在书面报价和确认中再次列明。',
    sections: [
      { h: '1. 一日游与体验项目', p: ['出发前 [24 小时] 以上可免费取消。晚于此时间取消，收取全部费用。'] },
      { h: '2. 私人团', p: ['出发前 [48 小时] 以上可免费取消。晚于此时间取消，收取 [全部] 费用，因为导游、车辆和各项预订都是专为您保留的。'] },
      {
        h: '3. 多日游与套餐',
        p: ['多日游包含为您预订的酒店、国内航班及其他服务。取消费用按总价比例收取：'],
        list: ['出发前 [30 天以上]：仅扣除定金', '出发前 [30 至 15 天]：[50%]', '出发前 [14 至 7 天]：[75%]', '出发前 [不足 7 天] 或未到场：[100%]'],
      },
      { h: '4. 热气球飞行', p: ['热气球飞行取决于天气，并需每天早晨获得土耳其民航局批准。是否起飞于前一晚确认。[航班取消后如何处理——退款，或您仍在卡帕多奇亚时改期——将与热气球合作方确认。] 运营方通知我们后，我们会第一时间通过 WhatsApp、微信或电话告知您。'] },
      { h: '5. 供应商取消', p: ['如酒店、航空公司、热气球运营方或其他供应商取消服务，我们会立即通知您，并尽可能提供同等替代方案。[未使用服务的退款按供应商条款执行。]'] },
      { h: '6. 更改日期', p: ['您可随时申请更改日期。出发前 [7 天] 以上更改免费，视空位而定；酒店或供应商产生的差价按实际成本收取。'] },
      { h: '7. 未到场', p: ['如您未在约定时间到达集合点或接送地点，且我们无法联系到您，该服务视为已使用，不予退款。'] },
      { h: '8. 退款方式', p: ['退款将在双方确认取消后 [14 天] 内，按原付款方式退回。第三方收取的银行或刷卡手续费不予退还。'] },
      { h: '9. 不可退款的预订', p: ['部分服务——如特别活动门票、促销机票或标明不可退款的酒店房价——一经预订不可退款。我们会在您确认前于报价中明确标注。'] },
      { h: '10. 特殊情况', p: ['如因任何一方都无法控制的情况（如自然灾害、官方旅行警告或边境关闭）无法出行，我们会与您和供应商一起寻找新的日期或最公平的解决方案。您所在国家法律赋予的消费者权利不受影响。'] },
    ],
  },
};
