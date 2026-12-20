---
title: "Balloon supplier verification checklist"
subtitle: "WellXplore · internal working document · December 2026"
---

# Why this checklist exists

The website currently tells guests that a balloon flight cancelled for weather is **fully refunded**. That
wording was written before supplier terms were checked. It is unchanged and flagged in the code
(`VERIFY-BALLOON-REFUND`) until every balloon operator we sell has confirmed its conditions **in writing**.
The same applies to the photo tours' "free rescheduling in rain" promise (`VERIFY-PROMISE`).

Use this checklist for each operator. Send the confirmation form (Turkish or English version) and keep the
signed reply. Nothing on the website changes until you approve the result.

# 1. Which suppliers to check

| Product on the website | Location | Supplier name | Contact | Form sent | Reply received |
| --- | --- | --- | --- | --- | --- |
| Cappadocia hot air balloon (standard / shared) | Cappadocia | | | | |
| Cappadocia comfort balloon flight | Cappadocia | | | | |
| Cappadocia private balloon flight | Cappadocia | | | | |
| Balloon option inside 18 multi-day tours | Cappadocia | | | | |
| Cappadocia balloon and Red Tour in one day | Cappadocia | | | | |
| Pamukkale hot air balloon flight (+ Hierapolis tour) | Pamukkale | | | | |
| Cappadocia balloon watching (no flight) | Cappadocia | | | | |
| Balloon photo shoot on a terrace | Cappadocia | Photographer: | | | |
| Valley / Istanbul photo shoots (rain promise) | Cappadocia, Istanbul | Photographer: | | | |

Ask every operator for these documents too: company trade title, **SHGM** (Directorate General of Civil
Aviation) operating licence number, TÜRSAB certificate number if they sell directly, insurance cover for
passengers, and their own written cancellation terms.

# 2. Questions to ask each balloon operator

★ = must be answered **in writing** before the website wording can be kept or changed.

## A. Cancellation because of weather or authority decision

1. ★ If SHGM or the operator cancels the flight because of weather, what does the guest receive: a full refund, a new date, or a choice?
2. ★ Is the refund 100% of the price paid to you, or are any fees deducted (transfer, breakfast, booking, bank fees)?
3. ★ How many days after the cancellation do you pay the refund to WellXplore, by which method and in which currency?
4. When is the final fly / no-fly decision made, and how are we informed (WhatsApp, phone, system)?
5. If the balloon takes off and the flight is shortened or lands early for safety, is anything refunded?
6. If the flight is delayed on the morning (waiting for wind), when does it count as cancelled?

## B. Rescheduling

7. ★ After a weather cancellation, do you automatically offer the next morning? Is the guest's place guaranteed, or subject to availability?
8. ★ If the guest cannot stay for the next morning, do they get a full refund instead?
9. Is there a limit on how many times a flight can be moved? Is there any charge for moving it?
10. Can a guest change the date themselves (not weather-related)? Until when, and with what fee?

## C. Cancellation by the guest

11. ★ Until how many hours or days before the flight can the guest cancel free of charge?
12. ★ What is charged for later cancellations (percentage or fixed amount)?
13. Is a doctor's report (illness, pregnancy) treated differently?
14. If a guest is refused on the morning for safety reasons (health, pregnancy, intoxication, age), is there a refund?

## D. No-show and late arrival

15. ★ If the guest is not at the pick-up point on time, how long does the driver wait?
16. ★ Is a no-show charged 100%? Is a late guest who misses the flight treated as a no-show?
17. Who is responsible if the pick-up address given by the hotel is wrong?

## E. Deposits and payment

18. ★ Do you require a deposit from WellXplore? How much, and when is it due?
19. ★ Is the deposit refundable when the flight is cancelled for weather? When the guest cancels?
20. When is the balance due (before the flight, on the day, monthly invoice)? In which currency?
21. Are prices for agencies fixed for the season? Until which date are the current prices valid?

## F. Deadlines and penalties for WellXplore

22. ★ Until when can WellXplore cancel or reduce a reservation without charge?
23. Are there different conditions in high season (e.g. April–November), holidays or for large groups?
24. Is there a deadline for passing on guest names, weights or passport details?

## G. Private and shared flights (if both are offered)

25. ★ Are cancellation, refund and no-show conditions the same for private / comfort / standard baskets? If not, please list them separately.
26. For a private basket, if one guest of the party cannot fly, is the price reduced?
27. Minimum number of guests for a private flight?

## H. Exceptional circumstances

28. ★ What happens in case of official flight bans, natural disasters, epidemics or road closures that are not weather-related?
29. If the operator itself cannot fly (technical problem, pilot unavailable), what does the guest receive?
30. Do you hold passenger liability insurance? Please state the insurer and cover.

## I. Photo shoots linked to balloons (for the photographer)

31. ★ If the balloons do not fly on the shoot morning, is the terrace balloon photo shoot still done, moved to another morning, or refunded?
32. ★ Rain or bad weather: is the shoot moved to another day at no cost? Is the new date guaranteed?
33. ★ If the guest cannot stay for a new date, is there a refund, and how much?
34. Terrace and dress rental: are those fees refundable when the shoot is cancelled?

# 3. What must be confirmed in writing

Ask the operator to sign and stamp (or send from the company e-mail address) a reply that states:

- the weather / authority cancellation outcome (refund, new date, or both, and who chooses);
- refund amount, timing, method and currency;
- free-cancellation deadline for guests, later-cancellation charges, no-show rule;
- deposit amount, due date and when it is refundable;
- any differences between standard, comfort and private flights;
- the season or dates these conditions are valid for;
- name and position of the person confirming, date, company trade title and SHGM licence number.

Keep each reply as a PDF in one folder (e.g. `Suppliers / Balloon / 2027 season`). Ask for re-confirmation
before each new season or whenever prices change.

# 4. What happens after the replies

| Result from all operators | Website action (only after your approval) |
| --- | --- |
| All refund 100% for weather cancellations, quickly, in the same currency | Keep "fully refunded" wording; remove the `VERIFY` flags; finalise policy decision D7. |
| Next-morning rebooking first, full refund only if the guest cannot stay | Change every flagged sentence (EN + ZH) to that rule in one update. |
| Operators differ | Use the least generous common rule on the website, or state the rule per product. |
| Guest-cancellation deadline longer than 24 hours | Add a balloon-specific deadline to the policy (decision D8). |

The full list of flagged sentences and pages is in the cancellation policy review document, section 3,
and in the code (`npm run list:verify`).

# 5. Comparison sheet

| Question | Operator 1 | Operator 2 | Operator 3 |
| --- | --- | --- | --- |
| Weather cancellation: refund / new date / choice | | | |
| Refund %, fees deducted | | | |
| Refund paid within (days), currency | | | |
| Next morning guaranteed? | | | |
| Guest free-cancellation deadline | | | |
| Late-cancellation charge | | | |
| No-show charge / driver waiting time | | | |
| Deposit: amount, due, refundable? | | | |
| Private vs shared differences | | | |
| Prices valid until | | | |
| Written confirmation received (date) | | | |
