import type { APIRoute } from 'astro';

/** robots.txt with the sitemap address of whichever domain the site is built for. */
export const GET: APIRoute = ({ site }) => {
  const root = new URL(import.meta.env.BASE_URL, site);
  const body = [
    'User-agent: *',
    'Allow: /',
    `Disallow: ${new URL('preview/', root).pathname}`,
    '',
    `Sitemap: ${new URL('sitemap-index.xml', root).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
