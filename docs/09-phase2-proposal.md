---
title: "Phase 2 proposal: bookings and revenue"
subtitle: "WellXplore · for review and approval · December 2026 · nothing in this document is implemented yet"
---

# 1. Summary

The website already looks professional and builds trust. Its weak points are commercial rather than
visual:

1. **Nothing is measured yet.** Google Analytics is not configured, so we cannot see which pages, channels
   or tours produce inquiries. Every other decision depends on fixing this first.
2. **Commercial accuracy.** Most prices in the data files are still marked as placeholders based on 2026
   market benchmarks. Only the guide-only Istanbul days ($250 a day, 2 days $480) and the private car
   (about $200) are WellXplore's own rates. Every tour page also says "Guaranteed departures".
   A visitor who receives a much higher quote than the website price is a lost booking and a trust problem.
3. **Private tours are hard to price.** 97 of 115 tours are private and 78 show "from $X per group" without
   saying for how many people, so a couple and a family of six see the same figure.
4. **After the form, the journey stops.** There is no reference number, no confirmation e-mail to the
   guest, no dedicated thank-you page and no written follow-up process. Most lost bookings in tour sales
   are lost here, not on the website.
5. **The Chinese journey has gaps.** If the form fails, Chinese visitors are offered WhatsApp (blocked in
   mainland China); the WeChat ID is not set; GitHub Pages, Google Analytics and the form service may be
   slow or unreachable from mainland China and have never been tested there.

**Recommended order:** Wave 0 accuracy → Wave 1 measurement and inquiry handling → Wave 2 conversion
on tour pages and the form → Wave 3 revenue per booking (pricing, packages, add-ons) → Wave 4 channels,
China and premium.

## How to read the proposals

Each item has an ID, a priority and a category:

- **Priority:** P1 = do first, highest effect on bookings or accuracy; P2 = next; P3 = later.
- **Complexity:** S = up to a day; M = a few days; L = a week or more (including testing in both languages).
- **Category:**
  - **Ready**: I can implement it as soon as you approve the direction, with no new information.
  - **Decision**: needs a business decision from you.
  - **Info**: needs data from you (prices, terms, contacts).
  - **External**: needs an account or a paid service.

No item changes cancellation wording, invents prices or activates reviews. No item touches the domain.

# 2. Audit: what a visitor experiences today

Measured on the live development site with an iPhone 13 viewport (844 px tall).

| Journey step | What happens today | Issue |
| --- | --- | --- |
| Home page | About 15 sections, about 32,600 px tall (around 39 screens) | Very long on a phone; tours start below the guides and destinations. |
| Tour card | "From $250 per group" | Group size not shown on the card. |
| Tour page | Price and facts at the top; sticky bar with price, chat and Inquire after the hero | Good. The dark summary card (price, Inquire, WhatsApp) appears again after the form on phones, where it adds length but no value. |
| Pricing section | "Price per person for two travelling together, larger groups pay less" | No price per group size, no single supplement, no child price, no hotel-level options. |
| Departures | "Guaranteed departures from … Departs every Mondays, Wednesdays, …" | "Guaranteed" is an unverified promise; "every Mondays" is incorrect English. |
| Inquiry form | 14 inputs in one long step, including interests and budget, on every product page | Long on a phone. Reply channel (e-mail, WhatsApp or WeChat) is not asked. |
| After sending | A success message on the same page | No reference number, no e-mail to the guest, no thank-you URL to measure. The message promises a reply within 24 hours; please confirm this is realistic in high season. |
| Form error (Chinese) | Offers "Send on WhatsApp" | WhatsApp is blocked in mainland China. |
| Newsletter | Sends an e-mail to your inbox, then says "please check your inbox to confirm your subscription" | There is no confirmation e-mail: the message is inaccurate. |
| Analytics | Code for events exists (WhatsApp, WeChat, phone, e-mail, form submit) | No GA4 ID configured, so no data at all. |
| WeChat | QR code present | WeChat ID empty. |

What already works well and should be kept: professional design; clear "inquiry, not booking" messaging;
licence and founder-guide story; per-page WhatsApp message with tour name and link; phone country
detection; FAQ and booking steps; correct structured data (TouristTrip with price); fast static pages;
English and Chinese parity checks in the test suite.

# 3. Proposals

## Wave 0: commercial accuracy (before anything else)

### P2-01 Price verification sheet

Priority P1 · Complexity S (sheet) + M (applying it) · Info

- **Problem:** Most of the 115 tour prices, 43 experience prices and the transfer prices are benchmark placeholders. Quotes that differ greatly from the website cost bookings and trust.
- **Solution:** I export every product to a spreadsheet: current website price, unit (per person, group, vehicle), group size, what is included, and the source file. You mark each one confirmed, corrected or "on request". I apply the sheet in one update and add a `priceVerified` flag, so the test suite lists any unconfirmed price.
- **Effect:** Quotes match expectations, so fewer drop-outs after the first reply, and a reliable base for package and group-size pricing.
- **Measure:** Share of products with a verified price (target 100% of featured products before any promotion). Fewer "price higher than website" replies.

### P2-02 "Guaranteed departures" wording

Priority P1 · Complexity S · Decision

- **Problem:** Every tour page and the homepage say "Guaranteed departures". For private tours this really means "available on any date"; for small-group tours it is a promise that may depend on a minimum number of guests.
- **Solution:** Your choice:
  - Option A: private tours say "Available every day from … to …", and group tours say "Departs on … (minimum X guests)";
  - Option B: keep "guaranteed" only for products where you truly guarantee them.
- **Effect:** Removes a promise that could cause a dispute.
- **Measure:** Not a metric; an accuracy fix.

### P2-03 Small accuracy fixes

Priority P1 · Complexity S · Ready

- **Fixes:**
  - "Departs every Mondays" → "Departs every Monday, Wednesday …".
  - The newsletter success text promises a confirmation e-mail that does not exist → "Thank you, you are on our list".
  - The Chinese form-error fallback offers WhatsApp → offer WeChat and e-mail on Chinese pages.
- **Effect:** Accuracy and fewer lost Chinese inquiries when sending fails.
- **Measure:** Covered by the automated tests.

## Wave 1: measurement and inquiry handling

### P2-04 Analytics and conversion tracking

Priority P1 · Complexity M · External (GA4 account) + Decision (cookie consent stays as now)

- **Problem:** No data exists. We cannot tell which tours, pages, languages or channels bring inquiries.
- **Solution:**
  - Create a GA4 property and add its ID.
  - Extend the existing events into a funnel: product view → inquiry button click (with position: hero, sticky bar, tab, form) → form started → form submitted, plus WhatsApp, WeChat, phone and e-mail clicks with the tour name.
  - Capture UTM campaign tags on the landing page so they reach the inquiry e-mail (the first page and referrer already do).
  - Use only consent-based tracking, as now.
- **Effect:** The basis for every later decision. You see which tours to promote and which pages to fix.
- **Measure:** Monthly dashboard: visits, inquiry rate by page and language, WhatsApp/WeChat clicks, top converting tours.

### P2-05 Inquiry reference number and thank-you page

Priority P1 · Complexity S · Ready

- **Problem:** Inquiries have no ID, and the success message stays on the same URL.
- **Solution:**
  - Generate a reference (e.g. `WX-270315-4821`) shown to the guest and placed in the e-mail subject.
  - Show a thank-you page (`/en/inquiry/thank-you/`, noindex) that covers what happens next, the reply time, "save our WhatsApp / WeChat" and, optionally, related experiences.
  - Both languages.
- **Effect:** Guests and your team quote the same number on WhatsApp and e-mail. The thank-you page is a clean conversion for analytics and any future ads.
- **Measure:** Thank-you page views = inquiries. Share of guest replies that quote the reference.

### P2-06 Preferred reply channel

Priority P1 · Complexity S · Ready

- **Problem:** Many guests, especially Chinese ones, never read e-mail replies from unknown senders. Today the form assumes e-mail.
- **Solution:** Add "How should we reply? E-mail / WhatsApp / WeChat" (WeChat preselected on Chinese pages) and an optional WeChat ID field. Show the choice in the inquiry e-mail.
- **Effect:** Faster first contact on the channel the guest actually reads, which raises the reply rate.
- **Measure:** Share of each channel; quote-to-booking rate per channel.

### P2-07 Automatic confirmation e-mail to the guest

Priority P2 · Complexity S–M · External + Decision

- **Problem:** The guest gets nothing in their inbox, so they may doubt the inquiry arrived or send it to several agencies.
- **Solution:**
  - Web3Forms auto-reply (paid plan), or a small mailing service (e.g. Brevo) sending a bilingual confirmation with the reference, summary and contact channels.
  - Requires a working `info@wellxplore.com` sender with SPF/DKIM, which ties in with the launch e-mail checks.
- **Effect:** Reassurance and fewer duplicate inquiries.
- **Measure:** Fewer "did you get my form?" messages; delivery rate.

### P2-08 Follow-up process and templates (operational)

Priority P1 · Complexity M (my part: templates and a tracking sheet) · Decision

- **Problem:** There is no written process from inquiry to booking. In tour sales, speed and follow-up decide most bookings.
- **Solution:** I prepare:
  - reply templates in English and Chinese per product type (day tour, private multi-day, balloon, transfer, tailor-made);
  - a follow-up rhythm (first reply the same day; follow-ups on day 2, day 5 and day 10; a final message);
  - a simple inquiry tracker (Google Sheet: reference, date, source, product, channel, status, value, lost reason).
  You decide the rhythm and who answers.
- **Effect:** Directly raises the share of inquiries that become bookings, and "lost reason" data shows what to fix on the website.
- **Measure:** Time to first reply, quote-to-booking rate, revenue per inquiry, top lost reasons.

### P2-09 Branded offer (quotation) template

Priority P2 · Complexity M · Info

- **Problem:** The offer is the real "product page" a guest decides on. Its quality and clarity close the sale.
- **Solution:** A bilingual offer template with the itinerary, hotels, inclusions and exclusions, price per person per group size, payment and cancellation conditions (once approved), TÜRSAB number, and a validity date.
- **Effect:** A professional, consistent offer, faster to produce.
- **Measure:** Time to produce an offer; quote-to-booking rate.

## Wave 2: conversion on tour pages and the form

### P2-10 Group size on cards and price clarity

Priority P1 · Complexity S · Ready

- **Problem:** 78 cards say "per group" without the group size.
- **Solution:** Show "per group, up to 6 guests" (the data already contains the size) on cards and on the tour page. Add a short "What affects the price" line: dates, hotel level, group size.
- **Effect:** Fewer misunderstandings and more realistic expectations before the inquiry.
- **Measure:** Click-through from list to tour page; inquiry quality.

### P2-11 Two-step inquiry form

Priority P1 · Complexity M · Ready

- **Problem:** 14 inputs in one long block on phones.
- **Solution:**
  - Step 1: date (or "flexible"), travellers, name, reply channel and contact.
  - Step 2 (optional, "help us tailor your offer"): hotel level, guide language, interests, budget, message.
  - Step 1 is enough to send. Nothing is removed from the e-mail.
- **Effect:** Fewer abandoned forms on mobile.
- **Measure:** Form start → submit rate (from P2-04), compared over 4–6 weeks.

### P2-12 Tour page order on phones and tablets

Priority P2 · Complexity M · Ready

- **Problem:** On phones the full summary card is repeated after the form. Key decision information (price basis, group size, what is included) is spread over the page.
- **Solution:**
  - Remove the duplicate card on phones.
  - Add a compact "Price, group size, includes" block under the highlights with one Inquire button.
  - Keep the sticky bar.
  - Test iPad portrait and landscape separately.
- **Effect:** Shorter path to the inquiry.
- **Measure:** Scroll depth, inquiry clicks by position, inquiry rate per tour page.

### P2-13 Founders next to the form

Priority P2 · Complexity S · Ready

- **Problem:** At the decision point the form is anonymous.
- **Solution:** Add a small line with the existing founder photos: "Your inquiry goes to Mesut and Özlem, licensed guides." Show the real reply time once you have confirmed it.
- **Effect:** Reduces hesitation at the moment of sending.
- **Measure:** Form start → submit rate.

### P2-14 Shorter home page

Priority P2 · Complexity M · Decision

- **Problem:** About 39 phone screens.
- **Solution:**
  - Reorder: hero with search → top tours → guides and trust → destinations → booking steps → FAQ.
  - Merge the separate Istanbul, Cappadocia, culture and private bands into one tabbed "Popular by destination" block.
  - No content or URLs removed.
- **Effect:** More visitors reach a tour page.
- **Measure:** Home → tour page click-through, scroll depth.

### P2-15 Performance and accessibility check

Priority P2 · Complexity S–M · Ready

- **Solution:** A Lighthouse / Core Web Vitals check on phone for the home page, a tour page and the inquiry page, in both languages, and fixes for anything below "good".
- **Effect:** Supports SEO and mobile conversion.
- **Measure:** Core Web Vitals.

## Wave 3: revenue per booking

### P2-16 Price by group size for private tours

Priority P1 · Complexity M · Info

- **Problem:** For private tours the price per person depends strongly on group size, but the website shows one figure.
- **Solution:** Per tour, a small table (1, 2, 3–4, 5–6 guests: price per person or per group) driven by the data file, shown on the tour page and used in the offer template.
- **Effect:** Couples and families see their real price. Larger groups see the saving, which helps them say yes.
- **Measure:** Inquiry rate on private tours; quote-to-booking rate.

### P2-17 Hotel levels for multi-day tours

Priority P2 · Complexity M–L · Info + Decision

- **Problem:** 30 tours list hotels with one price. There is no premium option.
- **Solution:** Standard / Superior / Boutique-luxury levels with named example hotels and a price per level ("from" prices only after you confirm the rates). The level is selected in the form.
- **Effect:** Raises average booking value; premium travellers see an option made for them.
- **Measure:** Share of inquiries per level; average quote value.

### P2-18 Optional extras on tour pages

Priority P2 · Complexity M · Info

- **Problem:** Extras (balloon flight, private photographer, Bosphorus private boat, hammam, extra night, airport transfer) are mentioned in the text but cannot be selected.
- **Solution:** A "Add to your trip" block on relevant tours, reusing existing experience and transfer data. Guests tick the extras and they are listed in the inquiry. Prices are shown only where verified; otherwise "price in your offer". Balloon extras keep the current flagged wording until suppliers confirm.
- **Effect:** Higher value per booking; extras are planned in the offer instead of being forgotten.
- **Measure:** Share of inquiries with extras; extra revenue per booking (from the tracker).

### P2-19 "Complete your trip" links

Priority P2 · Complexity S · Ready

- **Problem:** Tour pages suggest similar tours but not the transfer or experiences that complete the same trip.
- **Solution:** On each tour and experience page, link to the matching airport transfer and two or three experiences in the same destination (existing pages, existing prices, no new promises).
- **Effect:** Cross-selling; also stronger internal links for SEO.
- **Measure:** Clicks on these links; inquiries with more than one product.

### P2-20 Tailor-made private journeys page

Priority P2 · Complexity M · Decision + Info

- **Problem:** Tailor-made private trips with the founders are probably your highest-value product, but there is no dedicated page that sells them.
- **Solution:** One strong page (English and Chinese) covering how it works, three sample itineraries built from existing tours, what is included, an honest price guide (only with your figures, e.g. "private multi-day journeys usually from $X per person per day") and a richer brief form.
- **Effect:** Higher-value inquiries; a clear premium positioning for SEO ("private guide Türkiye", "Chinese-speaking guide Istanbul").
- **Measure:** Inquiries from that page; average quote value.

### P2-21 Single supplement and child prices

Priority P3 · Complexity S · Info

- **Solution:** Show these on multi-day tours instead of "on request", once you provide the figures.
- **Measure:** Fewer clarification messages.

## Wave 4: channels, China and trust

### P2-22 WeChat setup

Priority P1 for the Chinese market · Complexity S · Info

- **Solution:** Add the WeChat ID next to the QR code. Optionally create a WeChat Official Account later.
- **Measure:** WeChat opens and contacts from Chinese pages.

### P2-23 China accessibility test

Priority P1 for the Chinese market · Complexity S (test) / M (fixes) · External

- **Problem:** GitHub Pages, Google Analytics and the form service have not been tested from mainland China.
- **Solution:** Test from mainland China (a contact there or a testing service). Fix:
  - form sending: a WeChat/e-mail fallback is already planned in P2-03; another form endpoint if needed;
  - analytics: Baidu Tongji alongside GA4, if you want Chinese data;
  - launch hosting choice (feeds the domain launch plan).
- **Effect:** Without this, the Chinese site may not convert at all for visitors inside China.
- **Measure:** Page load and form success from China.

### P2-24 WhatsApp Business setup (operational)

Priority P2 · Complexity S · Decision

- **Solution:** Greeting and away messages in English and Chinese, quick replies from the P2-08 templates, labels matching the tracker statuses, and the business profile with the TÜRSAB number and website.
- **Measure:** Time to first reply on WhatsApp.

### P2-25 Payment and booking-security explanation

Priority P2 · Complexity S · Decision + Info (depends on D3 deposit)

- **Problem:** Guests hesitate when they do not know how and when they pay.
- **Solution:** After the deposit and payment methods are decided, a short "How payment works" block (deposit, balance date, bank transfer or card link, written confirmation, TÜRSAB-registered agency) on the tour pages and in the FAQ. No online payment on the website for now.
- **Measure:** Fewer payment questions; quote-to-booking rate.

### P2-26 Reviews activation

Priority P1 once material exists · Complexity S · Info

- **Solution:** The reviews system is ready. When you send the Google and Tripadvisor links and genuine testimonials with permission, they go live within a day.
- **Measure:** Inquiry rate before and after.

### P2-27 Indicative prices in Chinese yuan

Priority P3 · Complexity S · Decision

- **Solution:** Show "≈ ¥X" next to USD on Chinese pages, using a fixed rate you set and labelled as indicative.
- **Risk:** Exchange-rate disputes. Recommended only with clear wording.
- **Measure:** Inquiry rate on Chinese pages.

# 4. Suggested sequence

| Order | Items | Needs from you |
| --- | --- | --- |
| 1 | P2-01 sheet out, P2-02, P2-03 | Approve wording; start filling the price sheet |
| 2 | P2-04, P2-05, P2-06, P2-10 | GA4 access |
| 3 | P2-08 templates + tracker, P2-22, P2-23 test | Process decisions, WeChat ID, a contact in China |
| 4 | P2-11, P2-12, P2-13, P2-15, P2-19 | Nothing beyond approval |
| 5 | P2-16, P2-17, P2-18, P2-20, P2-09 | Verified prices, hotel levels, extras |
| 6 | P2-07, P2-14, P2-24, P2-25, P2-21, P2-27 | Services and payment decisions |

**Measurement:** we take a 4-week baseline as soon as P2-04 is live. Every later change is judged against
it. I will not quote expected percentage gains without real data.

# 5. Information and decisions needed from you

1. **Direction:** approve, change or reorder the waves above.
2. **Prices (P2-01):** confirm or correct the exported price sheet, starting with the featured tours, then Istanbul and Cappadocia.
3. **Group-size pricing (P2-16):** for private tours, your pricing per 1, 2, 3–4 and 5–6 guests, or the rule you use (guide day rate + vehicle + entries + hotels).
4. **Departures (P2-02):** which tours truly have guaranteed departures, and the minimum guests for small-group tours.
5. **Reply time:** is "reply within 24 hours" realistic all year? Otherwise give the promise you can keep (e.g. "same day, 9:00–21:00 Türkiye time").
6. **Analytics (P2-04):** create a GA4 property (or give access to the Google account) and confirm that consent-based tracking is acceptable. Should Baidu Tongji be added for China?
7. **Follow-up (P2-08):** who answers inquiries (Mesut, Özlem, both by language?), and in which tool you prefer to track them (Google Sheet, or a CRM later).
8. **Auto-reply (P2-07):** whether you accept a small monthly cost for an automatic confirmation e-mail, and when `info@wellxplore.com` will be working.
9. **Hotel levels (P2-17):** whether to offer levels, and the example hotels and price differences per city.
10. **Extras (P2-18):** list of extras you want to sell with verified prices (balloon extras stay "price in your offer" until suppliers confirm).
11. **Tailor-made (P2-20):** your typical price range per person per day for private multi-day journeys, and 2–3 real itineraries you are proud of.
12. **WeChat (P2-22):** WeChat ID (and whether you want an Official Account later).
13. **China test (P2-23):** someone in mainland China who can open the site and send a test form, or approval to use a paid testing service.
14. **Payment (P2-25):** deposit amount and timing (also decision D3 in the cancellation review), accepted payment methods, payment currency.
15. **Yuan prices (P2-27):** yes or no.
16. **Home page (P2-14):** approve the new section order.

# 6. Rules applied

No launch, no domain change, no unapproved cancellation or refund wording, no unverified reviews or
ratings, no invented prices, no catalogue expansion. Existing URLs and SEO are preserved. English and
Chinese are always delivered together and checked by the test suite.
