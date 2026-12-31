import { abs, article, esc, ogImage, routes } from '../lib/content.mjs';
import { UPDATED } from '../data/registry.mjs';
export function GET() {
  const urls = routes().map((r) => {
    let img = '';
    if (r.type === 'article') { const a = article(r.key, r.lang); img = [...new Set([a.cover, ...a.used])].map((s) => `<image:image><image:loc>${ogImage(s, r.lang).url}</image:loc></image:image>`).join(''); }
    return `<url><loc>${esc(abs(r.path))}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="fr" href="${esc(abs(r.alt.fr))}"/><xhtml:link rel="alternate" hreflang="en" href="${esc(abs(r.alt.en))}"/><xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(r.alt.fr))}"/>${img}</url>`;
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
