import { all, plain } from '../lib/content.mjs';
import { CATS } from '../data/registry.mjs';
export const getStaticPaths = () => ['fr', 'en'].map((lang) => ({ params: { lang } }));
export const GET = ({ params: { lang } }) => Response.json(all(lang).map((a) => ({ u: a.url, t: a.h1, d: a.desc, c: CATS[a.cat].name[lang], i: `/img/${a.cover}-360.webp`, x: plain([...a.toc.map((h) => h.text), ...a.keys, ...a.faq.map((f) => f.q), ...[...a.html.matchAll(/<strong>(.*?)<\/strong>/g)].map((m) => m[1])].join(' ')).replace(/&\w+;/g, ' ') })));
