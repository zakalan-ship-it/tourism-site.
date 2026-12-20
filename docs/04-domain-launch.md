# Moving the site to wellxplore.com

The site is currently published at `https://zakalan-ship-it.github.io/tourism-site./` (GitHub Pages).
A temporary address like this is the biggest "is this company real?" signal on the site, so moving
to the real domain is the most important launch step.

## What is already prepared in the code

| Item | How it works |
| --- | --- |
| Canonical URLs, hreflang, Open Graph URLs | Built from `SITE_URL` (code default today: `https://www.wellxplore.com`; becomes `https://wellxplore.com` at launch). |
| Sitemap and robots.txt | Generated for whichever domain the site is built for. |
| Base path | `BASE_PATH` is only needed for the GitHub sub-path. At the domain root it is left empty. |
| GitHub Pages custom domain | `npm run build:domain` writes `dist/CNAME` with `www.wellxplore.com`. |
| Staging copies | `npm run build:staging` (PREVIEW=1) adds `noindex` and a `Disallow: /` robots.txt, so only the live domain is indexed. |
| Old transfer URLs | Redirect pages plus a `_redirects` file (Netlify / Cloudflare). |
| URLs | All page URLs stay the same, e.g. `/en/tours/cappadocia-red-tour/`. Only the domain in front changes. |

Build commands:

```bash
npm run build:github   # current GitHub Pages address
npm run build:domain   # https://www.wellxplore.com (writes CNAME)
npm run build:staging  # any preview copy, kept out of search engines
```

## Rule: the live address does not change until every check below has passed

The GitHub Pages address stays live and unchanged until the pre-cutover checks are all ticked.
Nothing in the code switches the domain on its own: the current site is always built with
`npm run build:github`, which writes no CNAME file.

## Status: not preparing to launch (decision of December 2026)

The website is still in active development. Until WellXplore explicitly confirms that the site is ready:

- the GitHub Pages development address stays exactly as it is;
- no DNS records are changed, no domain migration is started;
- no production redirects or SSL are configured, and the production domain is not activated.

## Decided for the future launch: `https://wellxplore.com` (without www)

- Primary (canonical) address: `https://wellxplore.com`.
- `www.wellxplore.com` will redirect to `wellxplore.com`.
- **The code still defaults to `https://www.wellxplore.com`.** Switching it is part of the launch phase,
  not done now. At launch, change these together and run `npm test`:
  - `astro.config.mjs` default `site` → `https://wellxplore.com`;
  - `package.json` `build:domain` → `SITE_URL=https://wellxplore.com` (the CNAME file then reads `wellxplore.com`);
  - `src/config/site.ts` `url` → `https://wellxplore.com`;
  - search the docs for `www.wellxplore.com` and update the examples.
- GitHub Pages with an apex domain: set the custom domain to `wellxplore.com`; apex A/AAAA records point to
  GitHub and `www` is a CNAME to `zakalan-ship-it.github.io`. GitHub then redirects `www` to the apex itself.
  Test it; do not assume it.
- Email addresses (`info@wellxplore.com`) are not affected by the www choice.

## Pre-cutover checklist

### 1. DNS (at the domain registrar)
- [ ] Confirm who controls the registrar account and that the domain is renewed (check the expiry date).
- [ ] Write down the current DNS records **before** changing anything, especially MX, TXT (SPF/DKIM/DMARC)
      and any verification records, so email is not broken.
- [ ] Option A records ready: apex `wellxplore.com` (primary) A records
      `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
      (and AAAA `2606:50c0:8000::153` … `8003::153`); `www` CNAME → `zakalan-ship-it.github.io`.
- [ ] Lower the TTL of those records to 300 s a day before the switch, so a mistake can be undone quickly.
- [ ] GitHub → account Settings → Pages → **Verify** `wellxplore.com` (TXT record), which stops anyone
      else claiming the domain on GitHub Pages.

### 2. SSL certificate
- [ ] After DNS points to GitHub, Settings → Pages → Custom domain shows "DNS check successful".
- [ ] Certificate issued (can take up to 24 hours), then tick **Enforce HTTPS**.
- [ ] `https://wellxplore.com` and `https://www.wellxplore.com` both open without a browser warning,
      on iPad/iPhone and desktop.

### 3. Redirects
- [ ] `http://` → `https://` for both names.
- [ ] `www.wellxplore.com` → `wellxplore.com` (and `http://www…` → `https://wellxplore.com`).
- [ ] Old address → new: `zakalan-ship-it.github.io/tourism-site./en/tours/cappadocia-red-tour/`
      should land on `wellxplore.com/en/tours/cappadocia-red-tour/`. Test a tour page, a Chinese page
      (`/zh/…`) and the inquiry page. Note: GitHub redirects the old address only when the repository
      itself has the custom domain set; this must be tested, not assumed.
- [ ] Old reverse-direction transfer URLs still open the right page.
- [ ] `https://wellxplore.com/sitemap-index.xml` and `/robots.txt` show the new domain (no `www`).

### 4. Email (do not assume it works)
- [ ] Decide where `info@wellxplore.com` is hosted (e.g. Google Workspace, Zoho, Microsoft 365, the registrar).
- [ ] MX records point to that provider.
- [ ] SPF TXT record present (only one SPF record per domain).
- [ ] DKIM enabled at the provider and its DNS record added.
- [ ] DMARC TXT record (start with `p=none` and a reporting address).
- [ ] Send a test **to** `info@wellxplore.com` from Gmail, Hotmail and a Chinese mailbox (e.g. QQ / 163) and
      check it arrives.
- [ ] Send a test **from** `info@wellxplore.com` to Gmail and Hotmail and check it does not land in spam.
- [ ] Until all of this passes, the site still shows `info@wellxplore.com` in the footer, contact page and
      legal pages. If email is not ready at launch, decide whether to show a working address instead.

### 5. Inquiry form (tested by WellXplore)
- [ ] Submit the inquiry form on the current site in English and in Chinese, and on a phone.
- [ ] The message arrives at `mesutercan88@hotmail.com` (check spam too) with name, email, phone with
      country code, dates, travellers, tour name and message.
- [ ] Repeat the test once more after the domain switch.
- Forms are sent through Web3Forms (key in `site.forms.web3formsKey`); the key is not tied to a domain.

## Launch steps (option A: keep GitHub Pages)

1. Complete the DNS part of the checklist above.
2. Switch the code to the apex domain (list above), then build with `npm run build:domain` and publish `dist/` to the `gh-pages` branch (it now contains `CNAME`).
3. GitHub → repository Settings → Pages → Custom domain: `wellxplore.com`; tick **Enforce HTTPS**
   once the certificate is issued.
4. Run the SSL, redirect, email and form checks above. Keep the old DNS values written down until all pass.

## Launch steps (option B: Netlify)

1. Netlify → Domain management → add `wellxplore.com` as primary and `www.wellxplore.com` as alias, follow its DNS instructions.
2. Set `SITE_URL=https://wellxplore.com` (after the code switch above); Netlify reads `_redirects`.
3. Stop publishing the GitHub Pages copy, or rebuild it with `npm run build:staging` so it is not indexed,
   and add a link/redirect from it to the new domain.

## After launch

- Google Search Console: add the `https://wellxplore.com` property (or a Domain property for `wellxplore.com`), paste the verification code into
  `site.verification.google` in `src/config/site.ts`, submit `https://wellxplore.com/sitemap-index.xml`.
- Bing Webmaster Tools: same, `site.verification.bing`.
- Google Business Profile and Tripadvisor: set the website to `https://wellxplore.com`
  (and copy the review profile links into `site.reviews`, see docs/06-architecture.md).
- Watch Search Console for crawl errors for the first two weeks.
