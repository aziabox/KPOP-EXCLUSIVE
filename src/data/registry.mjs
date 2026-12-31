// Registre central des pages. Les slugs sont ceux du site d'origine : NE PAS LES MODIFIER.
export const SITE = 'https://kpopexclusive.com';
export const UPDATED = '2026-12-31';

/** Rubriques : clé, mot hangeul, nom et adresse par langue */
export const CATS = {
  kpop:    { ko: '케이팝', rr: 'keipap', name: { fr: 'K-pop', en: 'K-pop' }, path: { fr: '/actualites-k-pop', en: '/en/k-pop-news' } },
  kdrama:  { ko: '드라마', rr: 'deurama', name: { fr: 'K-drama', en: 'K-drama' }, path: { fr: '/actualites-k-drama', en: '/en/k-drama-news' } },
  fashion: { ko: '패션', rr: 'paesyeon', name: { fr: 'Mode coréenne', en: 'Korean fashion' }, path: { fr: '/mode-coreenne', en: '/en/korean-fashion' } },
  food:    { ko: '음식', rr: 'eumsik', name: { fr: 'Cuisine coréenne', en: 'Korean cuisine' }, path: { fr: '/cuisine-coreenne', en: '/en/korean-cuisine' } },
  trends:  { ko: '트렌드', rr: 'teurendeu', name: { fr: 'Trends', en: 'Trends' }, path: { fr: '/trends', en: '/en/trends' } },
};

/** Pages fixes hors rubriques */
export const PAGES = {
  home:    { fr: '/', en: '/en' },
  about:   { fr: '/about', en: '/en/about' },
  contact: { fr: '/contact', en: '/en/contact' },
  legal:   { fr: '/mentions-legales', en: '/en/legal-notice' },
  privacy: { fr: '/politque-de-confidentialite', en: '/en/privacy-policy' }, // orthographe historique conservée
};

const g = (name) => ({ '@type': 'MusicGroup', name });
const p = (name) => ({ '@type': 'Person', name });
const s = (name) => ({ '@type': 'TVSeries', name });

/** Articles : [clé, date, rubriques, couverture, slug FR, slug EN, entités citées] */
const A = [
  ['bts-comeback', '2026-04-02', ['kpop'], 'bts-costumes-noirs', 'bts-comeback-2026-succes-planetaire', 'bts-comeback-2026-global-success', [g('BTS')]],
  ['bts-billboard', '2026-04-28', ['kpop'], 'bts-cuir-noir', 'bts-billboard-arirang-2026-positions-records-et-analyse-complete-avril', 'bts-billboard-arirang-2026-chart-positions-records-and-full-analysis-april', [g('BTS')]],
  ['bts-why', '2026-04-13', ['kpop'], 'bts-longue-table', 'pourquoi-bts-est-devenu-le-plus-grand-groupe-de-k-pop-au-monde-', 'why-did-bts-become-the-biggest-k-pop-group-in-the-world', [g('BTS')]],
  ['jungkook', '2026-04-24', ['kpop'], 'jungkook-disquaire', 'jungkook-bts-lincroyable-ascension-dune-legende-de-la-k-pop-maj-2026', 'jungkook-bts-2026-the-ultimate-guide-to-his-comeback-and-solo-records', [p('Jungkook'), g('BTS')]],
  ['hybe', '2026-04-21', ['kpop'], 'bang-si-hyuk-hybe-pupitre', 'scandale-bang-si-hyuk-hybe-la-tournee-de-bts-en-peril-', 'bang-si-hyuk-hybe-travel-ban-scandal-bts-arirang-tour-in-jeopardy-', [p('Bang Si-hyuk'), { '@type': 'Organization', name: 'HYBE' }]],
  ['straykids', '2026-04-02', ['kpop'], 'stray-kids-chapeaux-noirs', 'stray-kids-lheritage-de-dominate-et-lanalyse-du-phenomene-do-it', 'stray-kids-the-legacy-of-dominate-and-the-analysis-of-the-do-it-phenomenon', [g('Stray Kids')]],
  ['army', '2026-04-27', ['kpop'], 'lee-know-stray-kids', 'k-pop-armee-2026-le-calendrier-des-departs-et-retours-des-idoles-stray-kids-nct-svt', 'k-pop-military-enlistment-2026-stray-kids-nct-and-seventeen-schedule', [g('Stray Kids'), g('NCT'), g('SEVENTEEN')]],
  ['aespa', '2026-04-22', ['kpop'], 'aespa-concert', 'aespa-live-tour-2026-dates-album-lemonade-et-profil-des-membres', 'aespa-live-tour-2026-dates-lemonade-album-and-member-profiles', [g('aespa')]],
  ['redred', '2026-04-20', ['kpop'], 'cortis-sur-scene', 'critique-du-comeback-de-cortis-notre-analyse-complete-de-redred', 'comeback-review-cortis-redred-analysis-and-deep-dive', [g('CORTIS')]],
  ['cortis', '2026-03-17', ['kpop'], 'cortis-debut-desert', 'cortis-hybe-2026-analyse-du-phenomene-bighit', 'cortis-hybe-2026-analysis-of-the-bighit-phenomenon', [g('CORTIS')]],
  ['newjeans', '2026-04-19', ['kpop'], 'newjeans-fond-lilas', 'newjeans-2026-scandales-records-et-le-buzz-mrbeast-analyse-de-bunny', 'newjeans-2026-scandals-records-and-the-mrbeast-buzz-bunny-analysis', [g('NewJeans')]],
  ['gen5', '2026-04-17', ['kpop'], 'groupes-k-pop-mosaique', 'qui-dominera-vraiment-la-k-pop-en-2026-la-reponse-nest-pas-celle-que-vous-croyez', 'who-will-really-dominate-k-pop-in-2026-the-answer-isnt-what-you-think', [g('BABYMONSTER'), g('TWS'), g('NEXZ'), g('CORTIS')]],
  ['darkside', '2026-04-27', ['kpop'], 'idole-portrait-veste-noire', 'k-pop-2026-poids-chirurgie-et-depression-la-face-cachee-de-lindustrie', 'k-pop-2026-weight-surgery-and-depressionthe-industrys-dark-side', []],
  ['dating', '2026-04-29', ['kpop'], 'rumeurs-dating-montage', 'k-pop-dating-scandals-2026-dispatch-lovestagram-et-les-secrets-des-idols', 'k-pop-dating-scandals-2026-dispatch-lovestagram-and-idol-industry-secrets', []],
  ['maycb', '2026-05-01', ['kpop'], 'meovv-photo-groupe', 'k-pop-comebacks-mai-2026-le-guide-des-sorties-bts-meovv-newjeans', 'k-pop-comebacks-may-2026-bts-meovv-and-newjeans-schedule', [g('BABYMONSTER'), g('CORTIS'), g('aespa'), g('LE SSERAFIM'), g('MEOVV')]],
  ['hwasa', '2026-04-21', ['kpop', 'trends'], 'hwasa-portrait', 'hwasa-so-cute-and-bag-trend-qui-est-le-garcon-cache-dans-son-sac-', 'hwasa-so-cute-and-bag-trend-who-is-the-boy-hidden-in-her-bag', [p('Hwasa')]],
  ['girlgroups', '2026-02-19', ['kpop'], 'twice-red-whispers-2026', 'pourquoi-2026-est-lannee-des-girl-groups-k-pop-domination-et-tendances', 'why-2026-is-the-year-of-k-pop-girl-groups-domination-and-trends', [g('BLACKPINK'), g('TWICE'), g('aespa'), g('LE SSERAFIM'), g('IVE')]],
  ['april', '2026-04-18', ['kpop', 'trends'], 'bts-concert-scene', 'k-pop-avril-2026-le-top-10-des-tendances-qui-changent-tout-', 'k-pop-trends-april-2026-the-top-10-shifts-changing-everything', [g('BTS')]],
  ['korean', '2026-04-20', ['trends'], 'tableau-hangul', 'le-coreen-pourquoi-cette-explosion-mondiale-en-2026-', 'korean-language-why-the-global-explosion-in-2026', [{ '@type': 'Thing', name: 'Korean language' }]],
  ['prime', '2026-04-23', ['kdrama'], 'sirens-kiss-banniere', 'comment-regarder-sirens-kiss-et-les-tops-k-dramas-2026-a-0euro-', 'top-5-must-watch-k-dramas-on-amazon-prime-2026-edition', [s("Siren's Kiss"), s('Spring Fever')]],
  ['topdramas', '2026-04-01', ['kdrama'], 'if-wishes-could-kill-classe', 'top-10-des-k-dramas-incontournables-de-2026-les-pepites-du-moment', 'top-10-must-watch-k-dramas-in-2026-the-ultimate-guide-to-this-years', [s('Gold Land'), s('The Scarecrow'), s('The Second Signal')]],
  ['kdramaguide', '2026-04-09', ['kdrama'], 'trio-acteurs-k-drama', 'top-kdramas-2026-guide-acteurs-et-meilleures-series-coreennes', 'top-k-dramas-2026-guide-actors-and-best-korean-series', []],
  ['food', '2026-04-02', ['food'], 'table-coreenne-vue-dessus', 'decouvrez-pourquoi-la-cuisine-coreenne-est-la-star-de-2026-guide-ultra-detaille-kimchi-barbecue-bibimbap-bienfaits-de-la-fermentation-et-faq-gas', 'korean-cuisine-2026-a-complete-guide-recipes-and-secrets-of-hansik', []],
  ['bbq', '2026-04-15', ['food'], 'barbecue-coreen-grill', 'bbq-coreen-et-perte-de-poids-le-secret-pour-se-regaler-tout-lete-sans-culpabiliser', 'korean-bbq-and-weight-loss-the-secret-to-guilt-free-summer-grilling', []],
  ['fashionguide', '2026-03-12', ['fashion'], 'mode-coreenne-mur-beton', 'mode-coreenne-2026-guide-des-tendances-k-fashion-and-streetwear', 'korean-fashion-2026-k-fashion-and-streetwear-trend-guide', []],
  ['ktrends', '2026-04-18', ['fashion'], 'k-fashion-trois-silhouettes', 'k-fashion-2026-le-guide-ultime-des-10-tendances-qui-redefinissent-le-style-a-seoul', 'k-fashion-2026-the-ultimate-guide-to-the-10-viral-trends-redefining-seoul-style', []],
  ['travel', '2026-04-21', ['fashion'], 'haedong-yonggungsa-busan', 'visiter-la-coree-du-sud-en-2026-le-guide-ultime-des-incontournables-et-hidden-spots', 'visiting-south-korea-in-2026-the-ultimate-guide-to-must-see-cities-and-hidden-spots', [{ '@type': 'Place', name: 'Seoul' }, { '@type': 'Place', name: 'Busan' }, { '@type': 'Place', name: 'Daegu' }]],
];
export const ARTICLES = A.map(([key, date, cats, cover, fr, en, about]) => ({ key, date, cats, cover, about, path: { fr: '/' + fr, en: '/en/' + en } }));

/** Accès par artiste (accueil, rubrique K-pop, pied de page) */
export const ARTISTS = [
  ['BTS', '방탄소년단', 'bts-comeback', 'bts-gq'],
  ['Jungkook', '정국', 'jungkook', 'jungkook-costume-bordeaux'],
  ['Stray Kids', '스트레이 키즈', 'straykids', 'stray-kids-fond-bleu'],
  ['BLACKPINK', '블랙핑크', 'girlgroups', 'blackpink-tenues-noires'],
  ['aespa', '에스파', 'aespa', 'aespa-tour-affiche'],
  ['CORTIS', '코르티스', 'cortis', 'cortis-pre-debut'],
  ['NewJeans', '뉴진스', 'newjeans', 'newjeans-serre-tetes-blancs'],
  ['Hwasa', '화사', 'hwasa', 'hwasa-so-cute'],
];

/** « À lire aussi » choisi à la main ; complété par la rubrique si besoin */
export const RELATED = {
  'bts-comeback': ['bts-billboard', 'bts-why', 'jungkook'], 'bts-billboard': ['bts-comeback', 'jungkook', 'gen5'],
  'bts-why': ['bts-comeback', 'jungkook', 'hybe'], jungkook: ['bts-why', 'bts-comeback', 'bts-billboard'],
  hybe: ['bts-comeback', 'cortis', 'newjeans'], straykids: ['army', 'gen5', 'cortis'], army: ['straykids', 'bts-comeback', 'jungkook'],
  aespa: ['girlgroups', 'maycb', 'newjeans'], redred: ['cortis', 'gen5', 'maycb'], cortis: ['redred', 'gen5', 'hybe'],
  newjeans: ['girlgroups', 'hybe', 'maycb'], gen5: ['cortis', 'girlgroups', 'bbq'], darkside: ['dating', 'hwasa', 'jungkook'],
  dating: ['darkside', 'aespa', 'bts-billboard'], maycb: ['redred', 'aespa', 'girlgroups'], hwasa: ['darkside', 'girlgroups', 'april'],
  girlgroups: ['aespa', 'newjeans', 'gen5'], april: ['hwasa', 'redred', 'bts-comeback'], korean: ['bts-why', 'kdramaguide', 'travel'],
  prime: ['topdramas', 'kdramaguide', 'korean'], topdramas: ['prime', 'kdramaguide', 'korean'], kdramaguide: ['topdramas', 'prime', 'korean'],
  food: ['bbq', 'travel', 'korean'], bbq: ['food', 'darkside', 'travel'], fashionguide: ['ktrends', 'travel', 'aespa'],
  ktrends: ['fashionguide', 'travel', 'aespa'], travel: ['food', 'korean', 'fashionguide'],
};
