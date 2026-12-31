import { abs, all, esc } from './content.mjs';
import { HOME } from '../data/pages.mjs'; import { CATS, PAGES } from '../data/registry.mjs';
export const rss = (lang) => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(HOME[lang].title)}</title><link>${abs(PAGES.home[lang])}</link><description>${esc(HOME[lang].desc)}</description><language>${lang}</language><atom:link href="${abs(lang === 'fr' ? '/rss.xml' : '/en/rss.xml')}" rel="self" type="application/rss+xml"/>
${all(lang).map((a) => `<item><title>${esc(a.h1)}</title><link>${abs(a.url)}</link><guid>${abs(a.url)}</guid><pubDate>${new Date(a.date + 'T08:00:00Z').toUTCString()}</pubDate><category>${esc(CATS[a.cat].name[lang])}</category><description>${esc(a.desc)}</description></item>`).join('\n')}
</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml' } });
