import { abs, inCat } from '../lib/content.mjs';
import { CATS, PAGES } from '../data/registry.mjs'; import { HOME } from '../data/pages.mjs';
const block = (l) => Object.entries(CATS).map(([k, c]) => `### ${c.name[l]}\n- [${c.name[l]}](${abs(c.path[l])})\n${inCat(k, l).map((a) => `- [${a.h1}](${abs(a.url)}): ${a.desc}`).join('\n')}`).join('\n\n');
export const GET = () => new Response(`# KpopExclusive

> ${HOME.en.desc} Independent site published by Aziabox. Every page exists in French and English.

- [À propos](${abs(PAGES.about.fr)}) · [About](${abs(PAGES.about.en)})
- Contact: contact@kpopexclusive.com

## English

${block('en')}

## Français

${block('fr')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
