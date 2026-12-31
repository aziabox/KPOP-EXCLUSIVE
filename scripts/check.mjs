// Contrôle qualité de dist/ : adresses, traductions, liens, SEO, photos. Toute erreur bloque la mise en ligne.
import fs from 'node:fs'; import path from 'node:path';
import images from '../src/data/images.generated.json' with { type: 'json' };
import { SITE } from '../src/data/registry.mjs'; import { UI } from '../src/data/ui.mjs'; import { routes, all } from '../src/lib/content.mjs';
const E = [], W = [], err = (p, m) => E.push(`${p} : ${m}`), D = 'dist';
const file = (u) => path.join(D, u === '/' ? 'index.html' : u + '.html'), R = routes();
// 1. Adresses historiques
const old = fs.readFileSync('docs/urls-historiques.txt', 'utf8').trim().split('\n');
for (const u of old) if (!fs.existsSync(file(u))) err(u, 'ADRESSE HISTORIQUE PERDUE');
const added = R.map((r) => r.path).filter((p) => !old.includes(p));
// 2. Textes d'interface : mêmes clés, rien de vide
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, p + k + '.') : v ? [p + k] : err('ui', `vide ${p + k}`) || []));
const kf = keys(UI.fr), ke = keys(UI.en); for (const k of kf) if (!ke.includes(k)) err('ui.en', k); for (const k of ke) if (!kf.includes(k)) err('ui.fr', k);
// 3. Parité des articles
const A = { fr: Object.fromEntries(all('fr').map((a) => [a.key, a])), en: Object.fromEntries(all('en').map((a) => [a.key, a])) };
for (const [k, f] of Object.entries(A.fr)) { const e = A.en[k];
  for (const [n, x, y] of [['intertitres', f.toc.length, e.toc.length], ['FAQ', f.faq.length, e.faq.length], ['points clés', f.keys.length, e.keys.length], ['images', f.used.join(), e.used.join()], ['vidéos', f.videos.length, e.videos.length]]) if (x !== y) err(k, `${n} FR ${x} / EN ${y}`);
  const r = e.words / f.words; if (r < 0.75 || r > 1.2) err(k, `longueur EN/FR ${r.toFixed(2)}`); if (f.used.includes(f.cover)) W.push(`${k} : couverture répétée dans le texte`); }
// 4. Pages
const titles = new Map(), descs = new Map(), shown = new Set(), FRW = /(?<![\p{L}-])(vous|nous|avec|dans|votre|cette|sont|leur|pour)(?![\p{L}-])/giu, ENW = /(?<![\p{L}-])(the|with|your|this|from|their|and)(?![\p{L}-])/gu;
const pages = {};
for (const r of R) pages[r.path] = fs.readFileSync(file(r.path), 'utf8');
const ids = (h) => new Set([...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
for (const r of R) { const h = pages[r.path], p = r.path, one = (re) => [...h.matchAll(re)].map((m) => m[1]);
  const ti = one(/<title>([^<]*)<\/title>/g)[0], de = one(/<meta name="description" content="([^"]*)"/g)[0];
  if (!ti || /undefined/.test(ti)) err(p, 'titre'); if (!de) err(p, 'description');
  if (titles.has(ti)) err(p, 'titre en double avec ' + titles.get(ti)); titles.set(ti, p); if (descs.has(de)) err(p, 'description en double'); descs.set(de, p);
  const dec = (s) => s.replace(/&#39;|&quot;|&amp;/g, '_'); if (dec(ti).length > 66) W.push(`${p} : titre ${dec(ti).length} car.`); if (dec(de).length > 165 || dec(de).length < 90) W.push(`${p} : description ${dec(de).length} car.`);
  if (one(/(<h1[ >])/g).length !== 1) err(p, 'H1 absent ou multiple');
  const lv = one(/<h([1-6])[ >]/g).map(Number); lv.reduce((a, b) => { if (b > a + 1) W.push(`${p} : saut h${a}→h${b}`); return b; }, 0);
  if (one(/<html lang="(\w+)"/g)[0] !== r.lang) err(p, 'lang');
  if (one(/rel="canonical" href="([^"]+)"/g)[0] !== SITE + p) err(p, 'canonical');
  for (const [l, t] of [['fr', r.alt.fr], ['en', r.alt.en], ['x-default', r.alt.fr]]) if (!h.includes(`hreflang="${l}" href="${SITE + t}"`)) err(p, 'hreflang ' + l);
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/ alt(=|\s|>)/.test(m[0])) err(p, 'image sans alt');
  for (const s of one(/\/img\/([\w-]+)\.jpg/g)) shown.add(s); for (const s of one(/(\/img\/[\w-]+\.\w+)/g)) if (!fs.existsSync(D + s)) err(p, 'image absente ' + s);
  try { const j = JSON.parse(one(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)[0]); const txt = JSON.stringify(j); if (/undefined|\[object/.test(txt)) err(p, 'JSON-LD'); } catch (e) { err(p, 'JSON-LD illisible'); }
  const I = ids(h); if (I.size !== one(/ id="([^"]+)"/g).length) err(p, 'id en double');
  for (const x of one(/<a [^>]*?href="([^"]+)"/g)) { if (x.startsWith('#')) { if (!I.has(x.slice(1))) err(p, 'ancre ' + x); } else if (x.startsWith('/')) { const [u] = x.split('#'); if (!pages[u] && !fs.existsSync(D + u)) err(p, 'lien mort ' + u); if (pages[u] && r.path !== u) { const L = R.find((q) => q.path === u).lang; if (L !== r.lang && !Object.values(r.alt).includes(u)) err(p, 'lien vers l’autre langue ' + u); } } }
  const text = h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' '), f = (text.match(FRW) || []).length, e = (text.match(ENW) || []).length;
  if (r.lang === 'fr' ? e > f * 0.16 : f > e * 0.05) err(p, `mélange de langues FR ${f} / EN ${e}`); if (/undefined|\[\[|\bart:[a-z]|@table/.test(text)) err(p, 'texte technique visible'); }
// 5. Photos : affichées ou explicitement mises en réserve
const RESERVE = { 'architecture-metal': 1, 'architecture-interieur': 1, 'portrait-chapeau': 1, 'portrait-veste-jean': 1, 'portrait-col-noir': 1, 'portrait-cheveux-longs': 1 };
for (const s of Object.keys(images)) if (!shown.has(s) && !RESERVE[s]) err('photo', `${s} n’apparaît nulle part`);
// 6. Plan de site
const sm = fs.readFileSync(D + '/sitemap.xml', 'utf8'); for (const r of R) if (!sm.includes(`<loc>${SITE + r.path}</loc>`)) err('sitemap', r.path);
console.log(`${old.length} adresses historiques, ${added.length} ajoutées (${added.join(', ')}), ${R.length} pages, ${Object.keys(A.fr).length} articles × 2, ${shown.size}/${Object.keys(images).length} photos affichées`);
if (W.length) console.log('\nÀ surveiller :\n' + W.join('\n')); if (E.length) { console.error('\nERREURS :\n' + E.join('\n')); process.exit(1); } console.log('\nAucune erreur');
