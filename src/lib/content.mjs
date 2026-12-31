import fs from 'node:fs';
import { marked } from 'marked';
import images from '../data/images.generated.json' with { type: 'json' };
import { ARTICLES, CATS, PAGES, RELATED, SITE } from '../data/registry.mjs';
import { t } from '../data/ui.mjs';

marked.use({ breaks: true });
export const abs = (path) => SITE + path;
export const byKey = Object.fromEntries(ARTICLES.map((a) => [a.key, a]));
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Typographie : espaces insécables devant les signes doubles français, apostrophes courbes */
export function typo(s, lang) {
  s = s.replace(/(\p{L}|\d)'(?=\p{L}|\d)/gu, '$1’').replace(/(\p{L})'(?=[\s.,;:!?»)\[*]|$)/gu, '$1’');
  if (lang === 'fr') s = s.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([!?;])/g, '\u202f$1').replace(/ :(?=\s|$)/g, '\u00a0:').replace(/ %/g, '\u00a0%').replace(/(\d) (?=\d{3}\b)/g, '$1\u202f').replace(/(\d) (?=millions?|milliards?|euros?|wons?|épisodes?)/g, '$1\u00a0');
  else s = s.replace(/"([^"\n]+)"/g, '“$1”');
  return s;
}
export const inline = (s, lang) => link(marked.parseInline(typo(s, lang)), lang);
export const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/[*_]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** Titres : « K-pop » ne se coupe jamais au trait d'union */
export const nb = (s) => esc(s).replace(/(?<!\p{L})(K-[\p{L}]+|self-produced)(?!\p{L})/gu, '<span class="nb">$1</span>');

/** Liens art:clé / cat:clé / page:clé vers la bonne langue ; liens externes sécurisés */
function link(html, lang) {
  return html.replace(/href="(art|cat|page):([\w-]+)"/g, (_, k, key) => {
    const path = k === 'art' ? byKey[key]?.path : k === 'cat' ? CATS[key]?.path : PAGES[key];
    if (!path) throw new Error(`Lien interne inconnu : ${k}:${key}`);
    return `href="${path[lang]}"`;
  }).replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}

/** <picture> AVIF/WebP/JPEG avec dimensions, texte alternatif et couleur dominante */
export function picture(slug, lang, { sizes = '100vw', eager = false, cls = '', alt } = {}) {
  const i = images[slug];
  if (!i) throw new Error(`Image inconnue : ${slug}`);
  const set = (ext) => i.widths.map((w) => `/img/${slug}-${w}.${ext} ${w}w`).join(', ');
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">`
    + `<img src="/img/${slug}.jpg" width="${i.w}" height="${i.h}" alt="${esc(alt ?? i[lang])}"${i.alpha ? '' : ` style="background-color:${i.color}"`} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
export const ogImage = (slug, lang) => ({ url: abs(`/img/${slug}.jpg`), w: images[slug].jw, h: images[slug].jh, alt: images[slug][lang] });

const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&\w+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function youtube(id, title, lang, short) {
  return `<div class="yt${short ? ' yt-short' : ''}" data-yt="${id}"><button type="button"><span class="yt-play" aria-hidden="true"></span><span class="vh">${esc(t(lang).playVideo)} : </span><span class="yt-title">${esc(title)}</span><span class="yt-note">${t(lang).videoNote}</span></button></div>`
    + `<p class="yt-link"><a href="https://www.youtube.com/${short ? 'shorts/' : 'watch?v='}${id}" target="_blank" rel="noopener">${t(lang).onYoutube}</a></p>`;
}
const AFF = {
  music: { fr: 'https://www.amazon.fr/music/unlimited?tag=kpopexclusive-21', en: 'https://www.amazon.com/music/unlimited?tag=kpopexclusive-21' },
  prime: { fr: 'https://www.primevideo.com/storefront?tag=kpopexclusive-21', en: 'https://www.primevideo.com/storefront?tag=kpopexclusive-21' },
};
export function affiliate(kind, lang, label) {
  const u = t(lang).aff[kind];
  return `<aside class="aff"><p class="aff-tag">${t(lang).aff.tag}</p><p class="aff-title">${u.title}</p><p>${u.text}</p><a class="btn" href="${AFF[kind][lang]}" target="_blank" rel="sponsored nofollow noopener">${typo(label || u.cta, lang)}</a><p class="aff-note">${t(lang).aff.note}</p></aside>`;
}

export function renderBody(src, lang) {
  const toc = [], used = [], videos = [], blocks = [];
  const hold = (html) => { blocks.push(html); return `\n\n%%B${blocks.length - 1}%%\n\n`; };
  const out = [], lines = src.split('\n');
  for (let n = 0; n < lines.length; n++) {
    const l = lines[n]; let m;
    if ((m = l.match(/^!\[\[([\w-]+)\|(.+?)(?:>art:([\w-]+))?\]\]$/))) {
      const [, slug, cap, to] = m; used.push(slug);
      const pic = picture(slug, lang, { sizes: '(min-width: 800px) 720px, 100vw' }), c = `<figcaption>${inline(cap, lang)}</figcaption>`;
      const small = images[slug].w < 560 || images[slug].h > images[slug].w * 1.1;
      out.push(hold(`<figure class="${small ? 'fig-small' : ''}">${to ? `<a href="${byKey[to].path[lang]}">${pic}</a>` : pic}${c}</figure>`));
    } else if ((m = l.match(/^@(yt|short) ([\w-]+)\|(.+)$/))) {
      videos.push(m[2]); out.push(hold(youtube(m[2], typo(m[3], lang), lang, m[1] === 'short')));
    } else if ((m = l.match(/^@amazon (music|prime)\s*(.*)$/))) out.push(hold(affiliate(m[1], lang, m[2])));
    else if ((m = l.match(/^@prime\s*(.*)$/))) out.push(hold(affiliate('prime', lang, m[1])));
    else if ((m = l.match(/^@table (.+)$/))) {
      const head = m[1].split('|'), rows = [];
      while (lines[++n] !== '@end') { if (n >= lines.length) throw new Error('@table sans @end'); if (lines[n].trim()) rows.push(lines[n].split('|')); }
      for (const r of rows) if (r.length !== head.length) throw new Error(`Tableau : ${r.join('|')}`);
      out.push(hold(`<div class="table" tabindex="0" role="region" aria-label="${esc(head.join(', '))}"><table><thead><tr>${head.map((h) => `<th scope="col">${inline(h, lang)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${inline(c, lang)}</td>` : `<th scope="row">${inline(c, lang)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`));
    } else if (/^[@!]/.test(l)) throw new Error(`Directive inconnue : ${l}`);
    else out.push(l);
  }
  let html = link(marked.parse(typo(out.join('\n'), lang)), lang);
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, x) => { const id = slugify(plain(x)); toc.push({ id, text: plain(x) }); return `<h2 id="${id}">${x.replace(/(?<!\p{L})(K-\p{L}+)/gu, '<span class="nb">$1</span>')}</h2>`; });
  html = html.replace(/<p>%%B(\d+)%%<\/p>/g, (_, i) => blocks[i]);
  if (/%%B\d/.test(html)) throw new Error('Bloc non replacé');
  return { html, toc, used, videos };
}

export function parseFaq(lines, lang) {
  const faq = [];
  for (const l of lines) if (l.startsWith('? ')) faq.push({ q: typo(l.slice(2), lang) }); else if (l.startsWith('= ')) faq.at(-1).a = typo(l.slice(2), lang); else if (l.trim()) throw new Error(`FAQ : ${l}`);
  return faq;
}
function parse(key, lang) {
  const raw = fs.readFileSync(`content-src/${key}.txt`, 'utf8').split(/^=====EN$/m);
  if (raw.length !== 2) throw new Error(`${key} : séparateur =====EN manquant`);
  const o = {}, src = raw[lang === 'fr' ? 0 : 1].trim().split('\n');
  let sec = null; const buf = {};
  for (const l of src) {
    let m;
    if ((m = l.match(/^#(title|desc|h1|lead|update) (.+)$/))) { o[m[1]] = typo(m[2], lang); sec = null; }
    else if ((m = l.match(/^#(key|body|faq|src)$/))) { sec = m[1]; buf[sec] = []; }
    else if (sec) buf[sec].push(l);
    else if (l.trim()) throw new Error(`${key}/${lang} : ligne hors section « ${l} »`);
  }
  for (const f of ['title', 'desc', 'h1', 'lead']) if (!o[f]) throw new Error(`${key}/${lang} : ${f} manquant`);
  for (const f of ['key', 'body', 'faq', 'src']) if (!buf[f]) throw new Error(`${key}/${lang} : section ${f} manquante`);
  const faq = parseFaq(buf.faq, lang);
  const words = buf.body.join(' ').split(/\s+/).length;
  return { ...o, keys: buf.key.filter(Boolean).map((l) => inline(l.replace(/^- /, ''), lang)), ...renderBody(buf.body.join('\n'), lang), faq, words, minutes: Math.max(2, Math.round(words / 220)), sources: buf.src.filter(Boolean).map((l) => { const [label, url] = l.split(' | '); return { label: typo(label, lang), url }; }) };
}
const cache = new Map();
export function article(key, lang) {
  const id = key + lang;
  if (!cache.has(id)) cache.set(id, { ...byKey[key], ...parse(key, lang), key, lang, url: byKey[key].path[lang], cat: byKey[key].cats[0], coverAlt: images[byKey[key].cover][lang] });
  return cache.get(id);
}
export const all = (lang) => ARTICLES.map((a) => article(a.key, lang)).sort((a, b) => b.date.localeCompare(a.date));
export const inCat = (cat, lang) => all(lang).filter((a) => a.cats.includes(cat));
export const related = (key, lang) => RELATED[key].map((k) => article(k, lang));
export const fdate = (d, lang) => new Date(d + 'T12:00:00Z').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Toutes les routes du site : une entrée par langue et par page */
export function routes() {
  const r = [];
  const add = (type, key, path) => { for (const lang of ['fr', 'en']) r.push({ type, key, lang, path: path[lang], alt: path }); };
  for (const [k, p] of Object.entries(PAGES)) add(k, k, p);
  for (const [k, c] of Object.entries(CATS)) add('category', k, c.path);
  for (const a of ARTICLES) add('article', a.key, a.path);
  return r;
}
