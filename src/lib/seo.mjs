import { SITE, UPDATED, CATS, PAGES } from '../data/registry.mjs';
import { abs, ogImage, plain } from './content.mjs';
import { t } from '../data/ui.mjs';
import { CATEGORY, HOME, SIMPLE } from '../data/pages.mjs';

const ORG = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'KpopExclusive', url: SITE + '/', email: 'contact@kpopexclusive.com',
  logo: { '@type': 'ImageObject', '@id': SITE + '/#logo', url: SITE + '/logo-512.png', width: 512, height: 512, caption: 'KpopExclusive' },
  sameAs: ['https://x.com/Kpopexclusive_', 'https://www.instagram.com/kpopexclusive_'] };

/** Fil d'Ariane visible et balisé */
export function crumbs(page, a) {
  const { lang, type, key } = page, c = [{ name: t(lang).home, path: PAGES.home[lang] }];
  if (type === 'article') c.push({ name: CATS[a.cat].name[lang], path: CATS[a.cat].path[lang] }, { name: a.h1, path: page.path });
  else if (type === 'category') c.push({ name: CATS[key].name[lang], path: page.path });
  else if (type !== 'home') c.push({ name: SIMPLE[key][lang].h1, path: page.path });
  return c;
}
export function jsonld(page, { title, desc, image, a, faq, items }) {
  const { lang, type, key } = page, url = abs(page.path), id = (h) => url + '#' + h;
  const img = { '@type': 'ImageObject', '@id': id('primaryimage'), url: image.url, contentUrl: image.url, width: image.w, height: image.h, caption: image.alt, inLanguage: lang };
  const wt = { category: 'CollectionPage', about: 'AboutPage', contact: 'ContactPage' }[type] || 'WebPage';
  const graph = [ORG,
    { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'KpopExclusive', alternateName: 'KpopExclusive.com', description: HOME[lang].desc, inLanguage: ['fr', 'en'], publisher: { '@id': ORG['@id'] } },
    { '@type': wt, '@id': id('webpage'), url, name: title, description: desc, inLanguage: lang, isPartOf: { '@id': SITE + '/#website' }, primaryImageOfPage: { '@id': img['@id'] }, ...(type === 'home' || type === 'about' ? { about: { '@id': ORG['@id'] } } : {}), ...(type !== 'home' ? { breadcrumb: { '@id': id('breadcrumb') } } : {}), ...(a ? { datePublished: a.date, dateModified: UPDATED } : {}) },
    img];
  if (type !== 'home') graph.push({ '@type': 'BreadcrumbList', '@id': id('breadcrumb'), itemListElement: crumbs(page, a).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(c.name), item: abs(c.path) })) });
  if (a) graph.push({ '@type': ['kpop', 'trends'].includes(a.cat) ? 'NewsArticle' : 'Article', '@id': id('article'), headline: a.h1.length > 110 ? a.title : a.h1, description: a.desc, image: { '@id': img['@id'] }, datePublished: a.date + 'T08:00:00+02:00', dateModified: UPDATED + 'T08:00:00+01:00', author: { '@id': ORG['@id'] }, publisher: { '@id': ORG['@id'] }, mainEntityOfPage: { '@id': id('webpage') }, isPartOf: { '@id': id('webpage') }, inLanguage: lang, articleSection: CATS[a.cat].name[lang], wordCount: a.words, ...(a.about.length ? { about: a.about } : {}), ...(a.sources.length ? { citation: a.sources.map((s) => s.url) } : {}) });
  if (items) graph.push({ '@type': 'ItemList', '@id': id('list'), itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(x.url), name: x.h1 })) });
  if (faq?.length) graph.push({ '@type': 'FAQPage', '@id': id('faq'), isPartOf: { '@id': id('webpage') }, inLanguage: lang, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
export { ogImage, CATEGORY };
