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

## Launch steps (option A: keep GitHub Pages)

1. **DNS** at the domain registrar:
   - `www` → CNAME → `zakalan-ship-it.github.io`
   - apex `wellxplore.com` → A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
2. Build with `npm run build:domain` and publish `dist/` to the `gh-pages` branch (it now contains `CNAME`).
3. GitHub → repository Settings → Pages → Custom domain: `www.wellxplore.com`, then tick **Enforce HTTPS**
   once the certificate is issued (can take up to 24 hours).
4. GitHub then redirects the old `zakalan-ship-it.github.io/tourism-site./…` address to the custom domain.
   Check a few deep links (a tour page, a Chinese page) after launch.

## Launch steps (option B: Netlify)

1. Netlify → Domain management → add `www.wellxplore.com` and `wellxplore.com`, follow its DNS instructions.
2. Netlify already builds with the default `SITE_URL` (`https://www.wellxplore.com`).
3. Stop publishing the GitHub Pages copy, or rebuild it with `npm run build:staging` so it is not indexed.

## After launch

- Google Search Console: add the `https://www.wellxplore.com` property, paste the verification code into
  `site.verification.google` in `src/config/site.ts`, submit `https://www.wellxplore.com/sitemap-index.xml`.
- Bing Webmaster Tools: same, `site.verification.bing`.
- Google Business Profile and Tripadvisor: set the website to `https://www.wellxplore.com`.
- Email: set up and **test** `info@wellxplore.com` (send and receive) before relying on it. Until then
  the site shows that address in the footer, contact page and legal pages.
- Web3Forms: forms keep working on the new domain (the key is not tied to a domain).
