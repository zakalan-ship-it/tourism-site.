# Moving the site to wellxplore.com

The site is currently published at `https://zakalan-ship-it.github.io/tourism-site./` (GitHub Pages).
A temporary address like this is the biggest "is this company real?" signal on the site, so moving
to the real domain is the most important launch step.

## What is already prepared in the code

| Item | How it works |
| --- | --- |
| Canonical URLs, hreflang, Open Graph URLs | Built from `SITE_URL` (default `https://www.wellxplore.com`). |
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

**Decision to confirm:** the code uses `https://www.wellxplore.com` as the main (canonical) address,
with `wellxplore.com` redirecting to it. If you prefer the address without `www`, it is a one-line change
(`SITE_URL` in `package.json` / `astro.config.mjs`) and must be decided before launch.

## Pre-cutover checklist

### 1. DNS (at the domain registrar)
- [ ] Confirm who controls the registrar account and that the domain is renewed (check the expiry date).
- [ ] Write down the current DNS records **before** changing anything, especially MX, TXT (SPF/DKIM/DMARC)
      and any verification records, so email is not broken.
- [ ] Option A records ready: `www` CNAME → `zakalan-ship-it.github.io`; apex A records
      `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
      (optionally AAAA `2606:50c0:8000::153` … `8003::153`).
- [ ] Lower the TTL of those records to 300 s a day before the switch, so a mistake can be undone quickly.
- [ ] GitHub → account Settings → Pages → **Verify** `wellxplore.com` (TXT record), which stops anyone
      else claiming the domain on GitHub Pages.

### 2. SSL certificate
- [ ] After DNS points to GitHub, Settings → Pages → Custom domain shows "DNS check successful".
- [ ] Certificate issued (can take up to 24 hours), then tick **Enforce HTTPS**.
- [ ] `https://www.wellxplore.com` and `https://wellxplore.com` both open without a browser warning,
      on iPad/iPhone and desktop.

### 3. Redirects
- [ ] `http://` → `https://` for both names.
- [ ] `wellxplore.com` → `www.wellxplore.com`.
- [ ] Old address → new: `zakalan-ship-it.github.io/tourism-site./en/tours/cappadocia-red-tour/`
      should land on `www.wellxplore.com/en/tours/cappadocia-red-tour/`. Test a tour page, a Chinese page
      (`/zh/…`) and the inquiry page. Note: GitHub redirects the old address only when the repository
      itself has the custom domain set; this must be tested, not assumed.
- [ ] Old reverse-direction transfer URLs still open the right page.
- [ ] `https://www.wellxplore.com/sitemap-index.xml` and `/robots.txt` show the new domain.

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
2. Build with `npm run build:domain` and publish `dist/` to the `gh-pages` branch (it now contains `CNAME`).
3. GitHub → repository Settings → Pages → Custom domain: `www.wellxplore.com`; tick **Enforce HTTPS**
   once the certificate is issued.
4. Run the SSL, redirect, email and form checks above. Keep the old DNS values written down until all pass.

## Launch steps (option B: Netlify)

1. Netlify → Domain management → add `www.wellxplore.com` and `wellxplore.com`, follow its DNS instructions.
2. Netlify already builds with the default `SITE_URL` (`https://www.wellxplore.com`) and reads `_redirects`.
3. Stop publishing the GitHub Pages copy, or rebuild it with `npm run build:staging` so it is not indexed,
   and add a link/redirect from it to the new domain.

## After launch

- Google Search Console: add the `https://www.wellxplore.com` property, paste the verification code into
  `site.verification.google` in `src/config/site.ts`, submit `https://www.wellxplore.com/sitemap-index.xml`.
- Bing Webmaster Tools: same, `site.verification.bing`.
- Google Business Profile and Tripadvisor: set the website to `https://www.wellxplore.com`
  (and copy the review profile links into `site.reviews`, see docs/06-architecture.md).
- Watch Search Console for crawl errors for the first two weeks.
