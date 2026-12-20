# WellXplore website: architecture record (end of Phase 1)

Status: December 2026. This is the reference for future development. Phase 2 (German and further work)
starts from here.

## 1. Stack and hosting

| Part | Choice |
| --- | --- |
| Framework | Astro (static site generation, no server). TypeScript for data and scripts. |
| Languages | English (`/en/`) and Simplified Chinese (`/zh/`). The root `/` picks a language (noindex). |
| Currency | USD everywhere (`site.currency`). |
| Styling | One stylesheet: `src/styles/global.css` (design tokens at the top, components below). |
| JavaScript | Small vanilla TypeScript modules in `src/scripts/`; no framework on the client. |
| Forms | Web3Forms (`site.forms.web3formsKey`), sent to mesutercan88@hotmail.com. No payment on the site. |
| Live address | https://zakalan-ship-it.github.io/tourism-site./ (GitHub Pages, `gh-pages` branch). |
| Production domain | Future: `https://wellxplore.com` (no www; www redirects to it). Not activated; the site is still in development (see `docs/04-domain-launch.md`). |
| Source | Branch `wellxplore-website`; every commit is also pushed to `main`. |

## 2. Folder map

```
src/
  config/site.ts          Company facts, contacts, licence, company details, review profiles, forms, analytics
  data/                   All products and content (one source of truth, both languages)
    types.ts              Shared types: Tour, Activity, Destination, Review, FaqItem, …
    tours*.ts             Multi-day and day tours (by region); tours.ts merges them
    activities*.ts        Experiences (balloons, hammam, cruises…); activities.ts merges them
    day-tours.ts, city-pages.ts, hubs.ts, destinations.ts   Hub and destination pages
    transfers.ts          Transfer routes, vehicles, old-URL redirects
    phrases.ts            Reusable sentences shared by many products (e.g. balloonWeather)
    guides.ts             Mesut and Özlem (founder-guides)
    reviews.ts            Genuine reviews (empty until supplied) + helpers
    gallery.ts            Consented guest photos (empty until supplied) + helpers
    faq.ts                General FAQ + per-tour / per-experience FAQ builders
    images.ts, image-credits.json   Photo registry and credits page data
  i18n/
    index.ts              Languages, pick(), fmt(), url(), waMessage()
    ui/en.ts, ui/zh.ts    Interface strings (zh is type-checked against en)
    pages/                Long texts: about.ts, legal.ts, cancellation.ts (draft, not published)
  components/             Reusable Astro components (cards, header, footer, forms, …)
    trust/                Phase 1 trust & conversion components (section 4)
  layouts/BaseLayout.astro  <head>, SEO, hreflang, JSON-LD, header/footer, WhatsApp float
  pages/[lang]/…          Routes; every page is generated for en and zh
  scripts/                Client scripts: site.ts, forms.ts, phone.ts, filters.ts, transfer.ts, analytics.ts
  styles/global.css
scripts/                  Build-time checks: check-i18n.ts, check-links.mjs, e2e.mjs, build-policy-review.py
docs/                     Research, plan, testing, launch checklist, policy draft, this file
public/                   Icons only (photos are referenced from data)
```

## 3. Routes (each under `/en/` and `/zh/`)

| Route | File |
| --- | --- |
| Home | `pages/[lang]/index.astro` |
| Tours list / tour page / city day-tour hubs | `tours/index.astro`, `tours/[slug].astro`, `tours/[dest]-day-tours.astro` |
| Experiences list / page / hubs | `activities/index.astro`, `activities/[slug].astro`, `activities/[dest]-experiences.astro` |
| Destinations | `destinations/index.astro`, `destinations/[slug].astro` |
| Transfers | `transfers/index.astro`, `[slug].astro`, `[city]-transfers.astro`, `book.astro` |
| Inquiry, contact, about, business, offers, catalogue, credits | same-named `.astro` files |
| Legal pages (privacy, terms, …) | `[doc].astro` with text from `i18n/pages/legal.ts` |
| Cancellation policy | `cancellation-policy.astro`: generates **no page** until the policy is approved |
| robots.txt, 404, sitemap | `pages/robots.txt.ts`, `pages/404.astro`, `@astrojs/sitemap` |

URLs are stable. Do not rename slugs in the data files: they are the page addresses.

## 4. Phase 1 components (`src/components/trust/`)

| Component | What it does | Where it is used | Shows when |
| --- | --- | --- | --- |
| `ReviewsSection` (+ `ReviewCard`) | `home`: heading, Google/Tripadvisor rating badges, latest 6 reviews, "Read all on …" links. `product`: that product's reviews, else company reviews with a note. | Home, tour pages, experience pages | `hasReviews()` is true. Hidden now. |
| `GuestGallery` | Photo grid with a full-screen viewer (keyboard, swipe). | Home | A photo with `consent: true` exists. Hidden now. |
| `BookingSteps` (+ `BookingStepsList`) | "How booking works": inquiry, personal offer, confirmation, travel. `full` or `compact`. | Home, inquiry page, before the form on product pages | Always |
| `Faq` (+ `FaqItems`) | Accordion. `section` (home) or `detail` (product tab). FAQPage JSON-LD on the home page. | Home, tour pages, experience pages | Always |
| `CancellationInfo` | Neutral "conditions are in your offer" line; after approval, the one-line summary for the product kind plus a policy link. | Tour, experience pages | Always (text depends on approval) |
| `ServiceType` | Private / small group / day / tailor-made / operated by a licensed partner. | Tour, experience pages | Always |
| `StickyInquiry` | Bottom bar on phones and tablets (≤1024 px): price, chat, Inquire. Appears after the hero, hides near the form, while typing and with the menu open. | Tour, experience pages | Small screens |
| `Credentials` | TÜRSAB licence with "how to verify", licensed guides, company details. Empty fields are not shown. | About page (`#credentials`), linked from the footer licence number | Always |

Other Phase 1 changes:
- Inquiry form: country-code phone picker that guesses the country from time zone and language (`scripts/phone.ts`).
- WhatsApp: floating "Talk to your guide" button; the prefilled message includes the tour name, page link and, if typed,
  the preferred date (`waMessage()` in `i18n/index.ts`, `initWhatsAppDate()` in `scripts/site.ts`).
- Old fictional testimonials removed.

## 5. Configuration you will edit (`src/config/site.ts`)

| Key | Purpose | Current state |
| --- | --- | --- |
| `contact.*` | Phone, WhatsApp, WeChat, email, address, hours | Set |
| `licence` | TÜRSAB number shown in footer and credentials | 18365 |
| `company.tradeTitle`, `taxOffice`, `taxNumber`, `mersis`, `tursabGroup` | Shown in Credentials only when filled | Empty, waiting for official documents |
| `reviews.google` / `reviews.tripadvisor` `{profileUrl, rating, count}` | Rating badge appears only when all three are set; the link alone shows "Read all on …" | Empty |
| `forms.web3formsKey` | Inquiry e-mails | Set |
| `verification.google` / `bing`, `analytics.ga4` | Search Console, Bing, Google Analytics | Empty until launch |

## 6. How to …

**Add a genuine review** (`src/data/reviews.ts`): add an object to `reviews` with `name` (as the guest agreed
to show it), optional `country`, `date` (YYYY-MM-DD), `rating` 1–5, `text` (en and zh, faithful translation),
`source` (`google`, `tripadvisor` or `direct`), `sourceUrl` for public platforms, and optional `products`
(slugs the review is about; empty = company review). A guest photo needs `photoConsent: true`. The section appears
automatically on the home page and the matching product page. Only real reviews, with the guest's permission
for non-public sources.

**Add a guest photo** (`src/data/gallery.ts`): add the image, an alt text in both languages and `consent: true`
only when written permission exists. Optional destination, product, country, comment.

**Add FAQ items**: general questions in `src/data/faq.ts` (`generalFaq`); product-specific ones in the product's
`faq` field. Product pages show the product's own questions first, then generated ones, maximum five.

**Publish the cancellation policy** (only after approval): replace the bracketed values in
`src/i18n/pages/cancellation.ts` (both languages), set `cancellationUpdated` to the date and
`cancellationApproved = true`. That creates the page, adds the footer link and the product-page summaries.
Then update the flagged balloon statements (below).

**Find statements waiting for supplier verification**: `npm run list:verify`. Markers:
`VERIFY-BALLOON-REFUND` (9 places, balloon full-refund wording) and `VERIFY-PROMISE` (photo-tour rain
rescheduling). Wording is unchanged until suppliers confirm.

**Add a language (Phase 2, German)**: add `de` to `src/i18n/languages.ts` and `astro.config.mjs`, create `src/i18n/ui/de.ts` typed `UI`, and add `de` to every `L<…>` text in the data
files. `npm run check:i18n` lists every missing string. English and Chinese are not affected.

## 7. Build, test, publish

```bash
npm test                 # i18n completeness, type check, build, internal link check
npm run test:e2e         # browser tests (needs: npx astro preview --port 4321)
npm run list:verify      # statements flagged for supplier verification
npm run build:github     # current live address (GitHub Pages)
npm run build:domain     # www.wellxplore.com (only at launch)
npm run build:staging    # preview copies, kept out of search engines
```

Last results (end of Phase 1): `npm test` passes, 548 pages, 77,160 internal links checked, all OK;
end-to-end browser tests 33/33.

Publishing today: commit, push `wellxplore-website` and `main`, `npm run build:github`, copy `dist/`
(plus `.nojekyll`) to the `gh-pages` branch and push. GitHub Pages updates within a few minutes.

## 8. Rules carried into Phase 2

- No invented reviews, ratings, customer photos, credentials, licence numbers or company details.
- No AI-generated people presented as customers.
- No cancellation or refund promise published without approval; balloon wording stays until suppliers confirm.
- Reviews and guest gallery stay hidden until genuine content exists.
- The GitHub Pages address stays live until the domain checklist is complete.
- Reuse components and the central data files; keep URLs, SEO and existing functions intact.
- Commercial source of truth: `docs/review/WellXplore_Price_and_Claims_Verification.xlsx` (master copy kept by
  WellXplore). Never overwrite or simplify the returned workbook; validate it, then send a change report
  (current/proposed wording, prices, EN/ZH differences, risks). No website change without explicit approval.
- Website prices, discounts and commercial wording stay unchanged until that approval.
- Service types: personally guided by WellXplore / operated by a trusted partner / coordinated and customised
  by WellXplore. Every page must state which applies.
- Multi-day packages with hotels, flights or several suppliers are quotation-based until their costs and
  operations are verified.
