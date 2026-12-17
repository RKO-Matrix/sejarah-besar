// Peta situs untuk mesin pencari (Google Search Console). Ikut terbangun saat `astro build`.
import type { APIRoute } from 'astro';
import { AMBANG } from '../data/ambang';
import { SITE } from '../data/site';

const halaman = ['/', '/tentang/', '/komunitas/', '/privasi/', ...AMBANG.map((a) => `/ambang/${a.slug}/`)];

export const GET: APIRoute = () => {
  const isi = halaman
    .map((p) => `  <url><loc>${new URL(p, SITE.url).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${isi}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
