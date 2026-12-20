# Cancellation & Refund Policy: DRAFT FOR APPROVAL (not published)

The values in [brackets] are proposals. Each one must be confirmed against WellXplore's commercial
policy and every supplier agreement before publishing. The text lives in `src/i18n/pages/cancellation.ts`
(English and Chinese). To publish it, remove the brackets and set `cancellationApproved = true`.
That one switch:

- creates the page `/en/cancellation-policy/` and `/zh/cancellation-policy/`,
- adds it to the footer,
- shows a one-line summary plus a link on every tour, experience and transfer page.

Until then, product pages only say: "Cancellation conditions depend on the service and your travel dates.
They are written in your personal offer, so you can read them before you confirm anything."
This matches the current Terms & Conditions.

**Complete review document (decision sheet, supplier checks, flagged live statements, full EN + ZH text):**
`docs/review/WellXplore_Cancellation_Policy_Draft_for_Review.pdf` (and `.docx` for notes).
Regenerate it after editing the draft:

```bash
npx esbuild src/i18n/pages/cancellation.ts --bundle --platform=node --format=esm --outfile=/tmp/c.mjs
node -e "import('/tmp/c.mjs').then(m=>require('fs').writeFileSync('/tmp/c.json',JSON.stringify({c:m.cancellation,s:m.cancelSummary})))"
python3 scripts/build-policy-review.py /tmp/c.json docs/review/WellXplore_Cancellation_Policy_Draft_for_Review.docx
soffice --headless --convert-to pdf --outdir docs/review docs/review/WellXplore_Cancellation_Policy_Draft_for_Review.docx
```

## Balloon refund statements already live (flagged, wording unchanged)

Statements promising a full refund for weather-cancelled balloon flights were on the site before this
policy work. They are **not changed and not extended** until the balloon suppliers confirm their terms.
Each is marked in the code with `VERIFY-BALLOON-REFUND` (the photo-tour rain promise with `VERIFY-PROMISE`).
List them with `npm run list:verify`. After supplier confirmation, update them all in one change
(both languages) and remove the markers.

## Short summaries shown on product pages

| Kind | Proposed line |
| --- | --- |
| Day tours / experiences | Free cancellation up to [24 hours] before the start. Later cancellations and no-shows are not refunded. |
| Private tours | Free cancellation up to [48 hours] before the start. Later cancellations are charged [100%]. |
| Multi-day tours | Fees depend on how close to departure you cancel (scale below). |
| Balloon flights | Flights depend on the weather and the civil aviation authority. What happens when a flight is cancelled is stated in your offer. |
| Transfers | Free cancellation up to [24 hours] before pick-up. |

## Full policy

1. **Day tours and experiences.** Free cancellation up to [24 hours] before the start time. Cancellations after that are charged in full.
2. **Private tours.** Free cancellation up to [48 hours] before the start. Cancellations after that are charged [in full], because the guide, vehicle and reservations are held for you alone.
3. **Multi-day tours and packages.** The fee is a share of the total price:
   - [more than 30 days] before departure: loss of the deposit only
   - [30–15 days]: [50%]
   - [14–7 days]: [75%]
   - [less than 7 days] or no-show: [100%]
4. **Hot air balloon flights.** Flights depend on the weather and need civil aviation authority approval each morning, and are confirmed the evening before. [What happens when a flight is cancelled (refund, or a new date if you are still in Cappadocia) is to be confirmed with the balloon partners.] Guests are notified by WhatsApp / WeChat / phone as soon as the operator informs us.
   *Note: the experience pages currently say "Cancelled flights are fully refunded". Per your instruction, that existing wording is unchanged until you confirm the supplier arrangements.*
5. **Cancellations by suppliers.** We inform you straight away and offer an equivalent alternative where possible. [Refund of the unused service according to the supplier's conditions.]
6. **Changing your dates.** Free [up to 7 days] before departure, subject to availability. Price differences from hotels or suppliers are passed on at cost.
7. **No-show.** If you do not arrive and cannot be reached, the service counts as used and is not refunded.
8. **Refunds.** Paid by the original payment method within [14 days] of the agreed cancellation. Third-party bank or card fees are not refundable.
9. **Non-refundable bookings.** Event tickets, promotional airfares and non-refundable hotel rates are marked in your offer before you confirm.
10. **Exceptional circumstances.** Natural disasters, official travel warnings, border closures: we work with you and the suppliers on a new date or the fairest solution. Your consumer rights under the law of your country are unaffected.
