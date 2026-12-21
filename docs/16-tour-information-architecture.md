---
title: "WellXplore — Complete Tour Information Architecture"
subtitle: "Document 5 of 8 · Product-page model · 21 December 2026 · Proposal only — no page or data file changed"
---

# 1. What we learned from Cappadocia Adventures (read on 21 December 2026)

We studied the Green Tour (group and private pages), Red Tour, Hot Air Balloon Ride and Off-Road Jeep Safari pages.
**We adopt the level of information, not their text, design, prices or promises.**

**Useful practices**

1. **Booking options shown separately, each with its own inclusions.** The Green Tour group option "includes all entrance fees and lunch … shared bus with a maximum of 16 people". The private option says "lunch and entrance fees are not included". The page never merges the two.
2. **A timed itinerary**, e.g. "09:30–10:00 Hotel pick-up … 17:15–17:30 Hotel drop-off", plus a note that "routes and timings are subject to change".
3. **Short practical blocks:** What's included / Not included / Know before you go / What to bring / Not suitable for / Not allowed.
4. **A "Tour details" strip:** guide type, transport, vehicle capacity, languages, meals.
5. **Product FAQs** that answer real objections (Green vs Red; bad weather; language).
6. **Balloon specifics:** pickup about 1 hour before sunrise; no unaccompanied minors; not suitable under 6; what happens on a weather cancellation; a price difference may apply on a rebooked date.

**Mistakes to avoid** (all seen on the reference site)

- **Contradictory cancellation statements** on different pages: policy "48 h full / 24–48 h 50 %"; FAQ "free cancellation up to 24 hours"; about text "free cancellation on all tours".
- **Copy-paste errors.** The Jeep "DayTime" option repeats the Sunset option's description word for word.
- **A shopping stop described as something else.** Two published reviews say an "Onyx workshop" was a jewellery shop with a sales pitch. WellXplore advertises "No forced shopping" on 10 tours and site-wide, so any shop or workshop stop must be named honestly.
- A generic "Tour details" value, e.g. "Vehicle 15", with no unit. Capacity must be stated clearly or not at all.

# 2. The 25 sections — where the data comes from today

Source today: **Field** = the data model already has it. **Partial** = present on some products or only as free text. **DATA REQUIRED** = no data exists; it must come from WellXplore or the supplier.

| # | Section | Source today | Rule |
| --- | --- | --- | --- |
| 1 | Tour title | Field (EN/ZH) | Keep. |
| 2 | Short introduction | Field (summary, overview) | Keep. |
| 3 | Duration | Field (days/nights; hours for experiences) | Show hours for day tours (DATA REQUIRED for tours, which only have "1 day"). |
| 4 | Start and approximate finish time | **DATA REQUIRED** (only 14 of 115 tours mention any clock time) | Show only when known; "Time agreed with you" for private tours. |
| 5 | Price presentation | Field | **Existing prices unchanged.** Show the unit (per person / per group up to N) beside every price. |
| 6 | Main highlights | Field | Keep. |
| 7 | Detailed itinerary | Field (all 115 tours) | Experiences have no itinerary field; use the description. |
| 8 | What's included | Field | Per booking option when options differ. |
| 9 | What's not included | Field for tours; **missing for all 43 experiences** | Add for experiences (DATA REQUIRED: entrance fees, meals, transport, tips). |
| 10 | What to bring | **DATA REQUIRED** | Only when it matters (walking shoes, warm layers for balloons, scarf for mosques, passport for flights). |
| 11 | What to prepare before departure | Partial (in "important") | Tickets bought in advance, e-visa, dress code, flight times. |
| 12 | Difficulty level | **DATA REQUIRED** | Easy / Moderate / Challenging, **based on the real itinerary demands** and confirmed by the guide or partner. Never guessed. |
| 13 | Physical requirements | **DATA REQUIRED** | Walking distance (when measured), stairs, uneven ground, standing time, accessibility limits. |
| 14 | Who this tour suits | Partial (free text) | Only facts (e.g. "families: private car, flexible breaks"). |
| 15 | Who should contact us first | **DATA REQUIRED** | Reduced mobility, pregnancy, claustrophobia (underground cities), heart or back conditions (jeep, balloon). Partner-dependent. |
| 16 | Transportation | Partial (inclusion lines) | Type of transport; vehicle model and capacity only if confirmed. |
| 17 | Pickup and drop-off | Partial (99 tours mention pickup or airport; experiences have "meeting point") | Areas covered, time window. **16 tours state no pickup or meeting point.** |
| 18 | Group size / private | Partial (maxGroup on per-group tours; 15 of 16 small-group tours have **no minimum** and no maximum) | Private: "your party only, up to N". Small group: "max N, min N". DATA REQUIRED for small groups. |
| 19 | Guide language | Partial ("English or Chinese") | Founders and WellXplore team guides: EN + ZH (owner-confirmed). Partners: "Chinese-speaking guide on request" (PENDING SUPPLIER CONFIRMATION, 21 tours). |
| 20 | Guide and delivery model | Partial (ledBy on 76 tours; default line on 39) | One of the three service types (Document 1, section 4). |
| 21 | Seasonal and weather notes | Partial | Balloons, boats, Pamukkale sunset, snow (Erciyes). |
| 22 | Important information | Field | Keep (closing days, dress codes, prayer times). |
| 23 | Restrictions and safety | **DATA REQUIRED** (mostly partner-dependent) | Age, weight, pregnancy, alcohol, drones. |
| 24 | FAQ | **No product FAQs exist** (0 of 158 products; site-wide FAQ only) | 2–4 questions per product type, written once and reused. |
| 25 | Cancellation and refund | Field-ready component; **policy not approved** | Shows the "conditions are in your offer" line until approval. Then one line per category from the approved policy (Document 3). |

# 3. Which sections each product type shows

✔ = show. ○ = show only when the information exists. — = do not show (not relevant). § = section number from the table above (3 duration, 4 start/finish, 7 itinerary, 10 what to bring, 12 difficulty, 13 physical requirements, 15 contact us first, 16 transport, 17 pickup, 18 group size, 21 season/weather, 23 restrictions).

| § | Walking (Istanbul) | Car tour (Istanbul) | Small group | Partner day tour | Balloon | Boat | Experience | Photo shoot | Transfer | Package |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ (drive time) | ✔ |
| 4 | ○ | ○ | ✔ | ✔ | ✔ (pickup ~before sunrise) | ✔ | ✔ | ✔ | ✔ (flight-based) | ○ |
| 7 | ✔ | ✔ | ✔ | ✔ | ○ | ○ | — | ○ | — | ✔ |
| 10 | ✔ | ○ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | — | ○ |
| 12 | ✔ | ○ | ✔ | ✔ | — | — | — | ○ | — | ○ |
| 13 | ✔ | ○ | ✔ | ✔ (underground cities, valleys) | ✔ (basket entry, landing) | ○ | ○ | ○ | — | ○ |
| 15 | ✔ | ✔ | ✔ | ✔ | ✔ | ○ | ✔ | — | ○ | ✔ |
| 16 | — | ✔ | ✔ | ✔ | ✔ | ✔ | ○ | ○ | ✔ (vehicle, luggage) | ✔ |
| 17 | ○ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| 18 | ✔ | ✔ | ✔ (min / max) | ✔ (per option) | ✔ (basket size) | ✔ | ○ | ✔ | ✔ (passengers) | ✔ |
| 21 | ○ | ○ | ○ | ○ | ✔ | ✔ | — | ✔ | — | ✔ |
| 23 | ○ | — | ○ | ○ | ✔ | ○ | ✔ | — | ✔ (child seats) | ○ |

Sections 1, 2, 5, 6, 8, 9, 11, 14, 19, 20, 22, 24 and 25 are used on every type where data exists.

# 4. Booking options: never merge different inclusions

WellXplore already sells **group and private versions as separate products** (e.g. *Cappadocia 2 days from
Istanbul – small group* and *– private*), and only one experience uses price options. VERIFIED. That is
safe. If options are later shown on one page, each option needs its own block:

| Option | Price (unchanged) | Includes | Not included | Group size | Guide |
| --- | --- | --- | --- | --- | --- |
| Small group | as now | [per option] | [per option] | max [DATA REQUIRED] | Partner guide (EN; ZH on request) |
| Private | as now | [per option] | [per option] | your party, up to [N] | Partner guide, private |

Example of the risk: on Cappadocia Adventures the *group* Green Tour includes entrance fees and lunch, but the
*private* one does not. A merged "Includes lunch and entrance fees" would mislead private guests.

# 5. Worked example — "Istanbul Old City Walking Tour with a Private Guide" (no change made)

| # | Section | Current content (VERIFIED) | Gap |
| --- | --- | --- | --- |
| 3 | Duration | 1 day; inclusion says "about 8 hours" | — |
| 4 | Start / finish | not stated | DATA REQUIRED (e.g. "usually 9:00–17:00, agreed with you") |
| 5 | Price | $250 per group, up to 6 | unchanged |
| 8/9 | Included / not included | Guide; ticket advice; restaurant tips / Entrance tickets, meals, tips | Clear |
| 10 | What to bring | — | DATA REQUIRED (comfortable shoes; scarf for mosques) |
| 12/13 | Difficulty / physical | "on foot" all day | DATA REQUIRED: likely "Moderate", **only after the guides confirm** distance and stairs (Cistern steps, Topkapı courtyards) |
| 17 | Meeting point | not stated | DATA REQUIRED (hotel lobby in Sultanahmet? fixed point?) |
| 19/20 | Language / guide | "Your private licensed guide (Mesut or Özlem)…" + default line | See G-01/G-03 (Document 1) |
| 22 | Important | Topkapı closed Tuesday, Grand Bazaar Sunday, dress code, prayer times | Clear |
| 25 | Cancellation | "Conditions are in your offer" | Policy pending approval |

# 6. Recommended data fields (for a later, approved implementation)

`startTime`, `endTime`, `durationHours`, `difficulty` (easy / moderate / challenging / unknown), `walkingKm`,
`stairs`, `unevenGround`, `standingTime`, `accessibility`, `bring[]`, `prepare[]`, `suitableFor[]`,
`contactUsFirst[]`, `transport`, `pickup` (areas, window), `groupMin`, `groupMax`, `guideLanguages[]`,
`deliveryModel` (wellxplore / partner / coordinated), `seasonNotes[]`, `restrictions[]`, `faq[]`,
`excluded[]` (experiences), `cancellationKind`, and `options[]` (each with its own price, includes, excludes and
group size).

Every field defaults to **unknown, and is not shown**. A page never fills a gap with a generic sentence. An
internal report lists the DATA REQUIRED items per product (see Document 6 annex).
