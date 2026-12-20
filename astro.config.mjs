// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync } from 'node:fs';
import { transferRedirects } from './src/data/transfers.ts';

const langs = ['en', 'zh'];
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
// Each transfer route has one page for both directions; the reverse direction's old URL redirects to it.
// Sources are relative to `base`; destinations are full paths, so they carry it.
const redirects = Object.fromEntries(
  langs.flatMap((l) => Object.entries(transferRedirects).map(([from, to]) => [`/${l}/transfers/${from}/`, `${base}/${l}/transfers/${to}/`])),
);

// Change the default `site` to the real domain before going live (canonical URLs, hreflang, sitemap).
// SITE_URL / BASE_PATH let the same code run on a sub-path, e.g. GitHub Pages:
//   SITE_URL=https://zakalan-ship-it.github.io BASE_PATH=/tourism-site. npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.wellxplore.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  integrations: [
    // Real 301s for hosts that read a _redirects file (Netlify, Cloudflare Pages); others use the meta-refresh pages.
    {
      name: 'redirects-file',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const lines = Object.entries(redirects).map(([from, to]) => `${base}${from} ${to} 301`);
          writeFileSync(new URL('_redirects', dir), lines.join('\n') + '\n');
          // GitHub Pages custom domain: a CNAME file is written only for a real domain at the site root.
          const host = new URL(process.env.SITE_URL || 'https://www.wellxplore.com').hostname;
          if (!base && !/github\.io$|netlify\.app$|localhost/.test(host)) writeFileSync(new URL('CNAME', dir), host + '\n');
        },
      },
    },
    sitemap({
      // The root page only picks a language (noindex), so it stays out of the sitemap.
      filter: (page) => new URL(page).pathname !== (process.env.BASE_PATH || '/').replace(/\/?$/, '/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN' } },
    }),
  ],
});
