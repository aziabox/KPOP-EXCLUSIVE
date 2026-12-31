// Textes des pages fixes et des rubriques (FR / EN). Mise en forme : même syntaxe que content-src (markdown + directives).
export const HOME = {
  fr: {
    title: 'KpopExclusive : actualités K-pop, K-dramas, mode, cuisine', desc: 'Le blog bilingue d’un passionné : actualités K-pop, comebacks, BTS, BLACKPINK et Stray Kids, K-dramas à voir, mode de Séoul et recettes coréennes.',
    h1: 'KpopExclusive : K-pop, K-dramas, mode et cuisine coréennes', lead: 'L’actualité qui compte, vérifiée et racontée par un passionné.',
    front: 'À la une', latest: 'Dernières publications', doors: 'Cinq portes sur la Corée', artists: 'Par artiste', artistsText: 'Vos groupes préférés, leur dossier complet.',
    kpop: 'Comebacks, records et envers du décor', kdrama: 'Une série de plus et au lit', kdramaText: 'Thrillers, romances et fantômes : les séries coréennes qui valent vos nuits blanches.', fashion: 'Le style de Séoul, pièce par pièce', food: 'À table, à la coréenne',
    recoTitle: 'Vous débutez ? Commencez ici', recoText: 'Quatre lectures pour entrer dans la culture coréenne sans se perdre.',
    seoul: 'Carnet de Séoul', seoulText: 'Des lanternes de Cheonggyecheon aux étals de Gwangjang : la ville que l’on aime retrouver.', seoulCta: 'Préparer son voyage',
    aboutTitle: 'Qui sommes-nous ?', aboutText: 'KpopExclusive est le blog d’un passionné qui décrypte les comebacks, la mode de Séoul et les K-dramas à ne pas manquer. Pas de rumeur maquillée en scoop : des sources, du contexte et l’envie de partager.', aboutCta: 'Découvrir le blog',
  },
  en: {
    title: 'KpopExclusive: K-pop News, K-Dramas, Fashion and Food', desc: 'A fan-run bilingual blog: K-pop news and comebacks, BTS, BLACKPINK and Stray Kids, the K-dramas worth watching, Seoul fashion and Korean recipes.',
    h1: 'KpopExclusive: K-pop, K-dramas, Korean fashion and food', lead: 'The news that matters, checked and told by a fan.',
    front: 'Top story', latest: 'Latest stories', doors: 'Five doors to Korea', artists: 'By artist', artistsText: 'Your favourite acts and their full features.',
    kpop: 'Comebacks, records and what happens backstage', kdrama: 'Just one more episode', kdramaText: 'Thrillers, romances and ghosts: the Korean series worth losing sleep over.', fashion: 'Seoul style, piece by piece', food: 'Dinner, the Korean way',
    recoTitle: 'New here? Start with these', recoText: 'Four reads to step into Korean culture without getting lost.',
    seoul: 'Seoul notebook', seoulText: 'From the lanterns of Cheonggyecheon to the stalls of Gwangjang: the city we love coming back to.', seoulCta: 'Plan your trip',
    aboutTitle: 'Who are we?', aboutText: 'KpopExclusive is a blog run by a passionate fan who unpacks comebacks, Seoul fashion and the K-dramas you shouldn’t miss. No rumours dressed up as scoops: just sources, context and the urge to share.', aboutCta: 'Discover the blog',
  },
};
export const SEOUL = ['seoul-nuit-tour-n', 'cheonggyecheon', 'myeongdong-nuit', 'marche-gwangjang', 'seoul-coucher-de-soleil', 'restaurant-neon-seoul', 'lanternes-seoul', 'pavillon-cloche-coreenne', 'lanternes-blanches', 'seoul-namsan-crepuscule', 'bureau-carnet'];

export const CATEGORY = {
  kpop: {
    fr: { title: 'Actualités K-pop : groupes, comebacks et tendances', desc: 'BTS, BLACKPINK, Stray Kids, aespa, CORTIS : toute l’actualité K-pop en français. Comebacks, records, tournées en Europe et analyses vérifiées.', h1: 'Actualités K-pop : groupes, comebacks et tendances',
      lead: 'Du retour de BTS à l’explosion de CORTIS, nous suivons l’actualité K-pop avec des chiffres vérifiés et un regard de fan.',
      body: `## Que s'est-il passé en K-pop en 2026 ?

L'année a été dominée par le retour de **BTS** avec *ARIRANG*, passé par le Stade de France en juillet. **BLACKPINK** a établi un record de ventes pour un girl group avec *DEADLINE*, et **CORTIS** a remporté la chanson de l'année aux MAMA Awards avec « REDRED ». Si vous n'avez qu'une heure devant vous, lisez [notre récit du comeback de BTS](art:bts-comeback), puis [le bilan de la 5e génération](art:gen5).

![[rue-enseignes-seoul|Séoul, là où tout commence : la ville des labels, des clips et des premières scènes.]]

## La K-pop en France et en Europe

L'Europe est devenue une vraie étape de tournée. **aespa** se produit à Paris le 2 février 2027, à l'Accor Arena, et **Stray Kids** est annoncé à Paris La Défense Arena les 9 et 10 juillet 2027. Les dates et les lieux sont détaillés dans [notre guide aespa](art:aespa) et [notre dossier Stray Kids](art:straykids).

## Comment écouter BLACKPINK, BTS et toute la K-pop en haute qualité ?

![[blackpink-amazon-music|Écouter la K-pop en haute définition, un autre plaisir.]]

Une production K-pop fourmille de détails : harmonies, basses, chuchotements d'arrière-plan. La plupart des grandes plateformes proposent aujourd'hui une écoute haute définition. **Amazon Music Unlimited** y ajoute l'audio spatial et l'écoute hors connexion, pratique avant un concert.

@amazon music`,
      faq: `? Quel est le plus grand groupe de K-pop en 2026 ?
= Par ses ventes et l'ampleur de sa tournée, BTS reste le groupe de K-pop le plus important au monde. Chez les girl groups, BLACKPINK détient le record de ventes en première semaine.
? Quels groupes de K-pop viennent en France en 2027 ?
= aespa est attendu à l'Accor Arena le 2 février 2027, et Stray Kids à Paris La Défense Arena les 9 et 10 juillet 2027.
? Que veut dire « comeback » en K-pop ?
= C'est le retour d'un artiste avec une nouvelle sortie, accompagnée de clips et de passages télévisés. Il ne suppose pas forcément une longue absence.` },
    en: { title: 'K-pop News: Groups, Comebacks and Trends', desc: 'BTS, BLACKPINK, Stray Kids, aespa, CORTIS: K-pop news with checked facts. Comebacks, records, world tours and in-depth features on Korean idols.', h1: 'K-pop news: groups, comebacks and trends',
      lead: 'From BTS’s return to the CORTIS explosion, we follow K-pop with checked figures and a fan’s eye.',
      body: `## What happened in K-pop in 2026?

The year was dominated by the return of **BTS** with *ARIRANG*. **BLACKPINK** set a girl group sales record with *DEADLINE*, and **CORTIS** won Song of the Year at the MAMA Awards with "REDRED". If you only have an hour, read [our account of the BTS comeback](art:bts-comeback), then [our review of the fifth generation](art:gen5).

![[rue-enseignes-seoul|Seoul, where it all begins: the city of labels, music videos and first stages.]]

## K-pop on tour in Europe

Europe has become a proper leg of any tour. **aespa** play the Accor Arena in Paris on 2 February 2027, and **Stray Kids** are booked at Paris La Défense Arena on 9 and 10 July 2027. Dates and venues are covered in [our aespa guide](art:aespa) and [our Stray Kids feature](art:straykids).

## How can you listen to BLACKPINK, BTS and K-pop in high quality?

![[blackpink-amazon-music|K-pop in high definition is a pleasure of its own.]]

A K-pop production is full of detail: harmonies, bass lines, background whispers. Most major platforms now offer high-definition listening. **Amazon Music Unlimited** adds spatial audio and offline mode, which is handy before a concert.

@amazon music`,
      faq: `? Who is the biggest K-pop group in 2026?
= By sales and the scale of their tour, BTS remain the biggest K-pop group in the world. Among girl groups, BLACKPINK hold the first-week sales record.
? Which K-pop groups are touring Europe in 2027?
= aespa play the Accor Arena in Paris on 2 February 2027, and Stray Kids Paris La Défense Arena on 9 and 10 July 2027.
? What does "comeback" mean in K-pop?
= It is an artist's return with a new release, supported by videos and television performances. It does not necessarily imply a long absence.` },
  },
  kdrama: {
    fr: { title: 'Actualités K-drama : séries coréennes à voir en 2026', desc: 'Nouveautés, critiques et guides : les K-dramas à voir en 2026, les acteurs à suivre et les plateformes où regarder des séries coréennes en VOSTFR.', h1: 'Actualités K-drama : séries coréennes, sorties et tendances 2026',
      lead: 'Que regarder ce soir, sur quelle plateforme, et pourquoi vous finirez par faire une nuit blanche.',
      body: `## Quels K-dramas regarder en ce moment ?

*Gold Land* sur Disney+ pour la tension, *The Legend of Kitchen Soldier* pour le sourire, *Siren's Kiss* sur Prime Video pour le frisson amoureux. Notre [top 10 de l'année](art:topdramas) détaille chaque titre, avec sa date et sa plateforme.

![[netflix-k-content-2026|Les programmes coréens de Netflix pour 2026.]]

## Où regarder des K-dramas en français ?

Netflix, Prime Video, Disney+ et Viki proposent des séries coréennes sous-titrées en français, parfois doublées. Les catalogues évoluent chaque mois. Chez Prime Video, commencez par [notre sélection autour de Siren's Kiss](art:prime).

![[sirens-kiss-affiche|Siren's Kiss, avec Park Min-young et Wi Ha-joon.>art:prime]]

@prime

## Pourquoi les K-dramas nous tiennent-ils éveillés ?

Une histoire complète en une saison, des genres qui se mélangent, des personnages auxquels on s'attache vite. [Notre guide des K-dramas](art:kdramaguide) raconte cette mécanique et vous aide à choisir le premier.

![[meilleurs-dramas-coreens|Des visages, des histoires : la galerie des grands rôles du drama coréen.]]`,
      gallery: ['squid-game-poupee', 'squid-game-logo', 'bukchon-hanok-village', 'television-telecommande', 'danse-du-sabre'], galleryTitle: 'De Squid Game aux palais de Joseon',
      faq: `? Quel K-drama regarder en premier ?
= Crash Landing on You pour la romance, Squid Game pour le suspense, The Legend of Kitchen Soldier pour une nouveauté légère.
? Où regarder Siren's Kiss ?
= Sur Prime Video, qui en détient l'exclusivité internationale. La disponibilité dépend de votre pays.
? La suite de Signal est-elle sortie ?
= Oui. The Second Signal a été diffusé sur tvN du 7 au 28 décembre 2026, en huit épisodes.` },
    en: { title: 'K-Drama News: Korean Series to Watch in 2026', desc: 'New releases, reviews and guides: the K-dramas to watch in 2026, the actors to follow and the platforms streaming Korean series with subtitles.', h1: 'K-drama news: Korean series, new releases and trends for 2026',
      lead: 'What to watch tonight, on which platform, and why you will end up awake at three in the morning.',
      body: `## Which K-dramas should you watch right now?

*Gold Land* on Disney+ for tension, *The Legend of Kitchen Soldier* for a smile, *Siren's Kiss* on Prime Video for a romantic shiver. Our [top 10 of the year](art:topdramas) covers each title, with its date and platform.

![[netflix-k-content-2026|Netflix's Korean line-up for 2026.]]

## Where can you watch K-dramas with English subtitles?

Netflix, Prime Video, Disney+ and Viki all offer Korean series with English subtitles, and sometimes dubbing. Catalogues change every month. On Prime Video, start with [our selection built around Siren's Kiss](art:prime).

![[sirens-kiss-affiche|Siren's Kiss, starring Park Min-young and Wi Ha-joon.>art:prime]]

@prime

## Why do K-dramas keep us awake?

A complete story in one season, genres that mingle, characters you grow attached to quickly. [Our K-drama guide](art:kdramaguide) explains how it works and helps you choose your first.

![[meilleurs-dramas-coreens|Faces and stories: a gallery of great Korean drama roles.]]`,
      gallery: ['squid-game-poupee', 'squid-game-logo', 'bukchon-hanok-village', 'television-telecommande', 'danse-du-sabre'], galleryTitle: 'From Squid Game to Joseon palaces',
      faq: `? Which K-drama should I watch first?
= Crash Landing on You for romance, Squid Game for suspense, The Legend of Kitchen Soldier for something new and light.
? Where can I watch Siren's Kiss?
= On Prime Video, which holds the international rights. Availability depends on your country.
? Has the Signal sequel come out?
= Yes. The Second Signal aired on tvN from 7 to 28 December 2026, over eight episodes.` },
  },
  fashion: {
    fr: { title: 'Mode coréenne : tendances K-fashion et style de Séoul', desc: 'Tendances K-fashion, streetwear et adresses à Séoul : comment s’habiller à la coréenne, quelles pièces choisir et où les trouver, sans se déguiser.', h1: 'Mode coréenne : tendances K-fashion et styles 2026',
      lead: 'Des volumes, des matières et une couleur bien placée : le style de Séoul, expliqué pour la vraie vie.',
      body: `## Quelles sont les tendances de la mode coréenne en 2026 ?

Le gorpcore adouci, le style *halmeoni* inspiré des grands-mères, le denim recyclé et les charms de sac dominent les rues de Seongsu. Nous les détaillons, photos à l'appui, dans [les dix tendances K-fashion](art:ktrends).

![[street-style-seoul|Street style à Séoul : volumes généreux et couleurs calmes.]]

## Par où commencer ?

Une seule pièce ample, deux ou trois couleurs neutres, de bonnes chaussures. [Notre guide de la mode coréenne](art:fashionguide) propose trois tenues prêtes à copier, et des conseils pour choisir sa taille sur les sites coréens.

![[boutique-mode-coreenne|Dans les boutiques de Séoul, les portants racontent la saison.]]

## Et sur place ?

Seongsu, Hannam, Hongdae : la mode coréenne se découvre aussi à pied. [Notre guide de voyage](art:travel) vous emmène dans ces quartiers, et dans quelques autres que l'on garde d'habitude pour soi.`,
      faq: `? Qu'est-ce que la K-fashion ?
= C'est la mode coréenne contemporaine : des coupes amples, des superpositions, des couleurs sobres et un détail fort.
? Où acheter des vêtements coréens depuis l'Europe ?
= La plateforme Musinsa livre dans de nombreux pays. Vérifiez les mesures en centimètres et les frais de douane.` },
    en: { title: 'Korean Fashion: K-Fashion Trends and Seoul Style', desc: 'K-fashion trends, streetwear and Seoul addresses: how to dress Korean style, which pieces to choose and where to find them, without playing dress-up.', h1: 'Korean fashion: K-fashion trends and styles for 2026',
      lead: 'Volume, fabric and one well-placed colour: Seoul style, explained for real life.',
      body: `## What are the Korean fashion trends of 2026?

Softened gorpcore, grandmother-inspired *halmeoni* style, upcycled denim and bag charms rule the streets of Seongsu. We go through them, with photos, in [the ten K-fashion trends](art:ktrends).

![[street-style-seoul|Street style in Seoul: generous volumes and quiet colours.]]

## Where should you start?

A single roomy piece, two or three neutral colours, good shoes. [Our Korean fashion guide](art:fashionguide) offers three outfits ready to copy, plus tips for choosing your size on Korean sites.

![[boutique-mode-coreenne|In Seoul's boutiques, the rails tell the story of the season.]]

## And on the ground?

Seongsu, Hannam, Hongdae: Korean fashion is also best explored on foot. [Our travel guide](art:travel) takes you through these districts, and a few others people usually keep to themselves.`,
      faq: `? What is K-fashion?
= It is contemporary Korean fashion: roomy cuts, layering, muted colours and one strong detail.
? Where can I buy Korean clothes online?
= The Musinsa platform ships to many countries. Check measurements in centimetres and customs fees.` },
  },
  food: {
    fr: { title: 'Cuisine coréenne : recettes K-food et saveurs de Séoul', desc: 'Kimchi, bibimbap, barbecue, tteokbokki : recettes coréennes faciles, bases du placard et secrets de la fermentation pour cuisiner coréen chez soi.', h1: 'Cuisine coréenne : recettes, tendances K-food et saveurs 2026',
      lead: 'Un bol qui réchauffe, une table qui se partage : la cuisine coréenne, des bases aux grandes tablées.',
      body: `## Par quel plat coréen commencer ?

Le **bibimbap** : du riz, des légumes, un œuf, et l'on mélange. Vous trouverez la recette, celle du ragoût de kimchi et un menu pour la semaine dans [notre guide du hansik](art:food).

![[table-hansik-galbi-jjim|Au centre, le plat qui mijote. Autour, les banchan que l'on partage.]]

## Une cuisine de partage

En Corée, on ne sert pas une assiette, on dresse une table. Riz et soupe pour chacun, *banchan* pour tous. C'est aussi l'esprit du [barbecue coréen](art:bbq), que l'on peut composer léger sans rien perdre du plaisir.

![[bibimbap-et-banchan|Bibimbap et banchan : la couleur fait partie de la recette.]]`,
      faq: `? Quel est le plat coréen le plus facile à faire ?
= Le bibimbap. Il faut du riz, des légumes, un œuf et de la pâte de piment gochujang, soit trente minutes de préparation.
? La cuisine coréenne est-elle très épicée ?
= Certains plats le sont. D'autres, comme le bulgogi, le japchae ou le samgyetang, ne piquent pas du tout.` },
    en: { title: 'Korean Cuisine: K-Food Recipes and Flavours of Seoul', desc: 'Kimchi, bibimbap, barbecue, tteokbokki: easy Korean recipes, pantry basics and the secrets of fermentation, so you can cook Korean food at home.', h1: 'Korean cuisine: recipes, K-food trends and flavours for 2026',
      lead: 'A bowl that warms, a table that is shared: Korean cooking, from the basics to big gatherings.',
      body: `## Which Korean dish should you start with?

**Bibimbap**: rice, vegetables, an egg, and you mix. You will find the recipe, along with one for kimchi stew and a weekly menu, in [our hansik guide](art:food).

![[table-hansik-galbi-jjim|In the middle, the dish that simmers. Around it, banchan to share.]]

## Food made for sharing

In Korea, you don't plate a meal, you set a table. Rice and soup for each person, *banchan* for everyone. That is also the spirit of [Korean barbecue](art:bbq), which can be kept light without losing any of the pleasure.

![[bibimbap-et-banchan|Bibimbap and banchan: colour is part of the recipe.]]`,
      faq: `? What is the easiest Korean dish to make?
= Bibimbap. You need rice, vegetables, an egg and gochujang chilli paste, and about thirty minutes.
? Is Korean food very spicy?
= Some dishes are. Others, such as bulgogi, japchae and samgyetang, are not hot at all.` },
  },
  trends: {
    fr: { title: 'Trends K-pop 2026 : challenges, clips et buzz coréens', desc: 'Challenges, clips viraux, langue coréenne : les tendances qui font parler la K-pop en 2026, et l’explication derrière chaque buzz.', h1: 'Trends : ce qui fait le buzz en Corée et en Asie',
      lead: 'Un pas de danse, un sac qui parle, une langue que tout le monde veut apprendre. Voici ce qui circule, et pourquoi.',
      body: `## Pourquoi « Left Right Go » est-il si populaire ?

@short XQGTCqdtUu8|Le classement des challenges « Left Right Go »

Cette vidéo classe les versions les plus vues du challenge **« Left Right Go »**. Dans le palmarès, **Jungkook** de BTS arrive en tête, devant des reprises de BABYMONSTER, ILLIT, TWS, BOYNEXTDOOR, RIIZE, xikers et izna.

Trois ingrédients expliquent l'engouement :

- **Une chorégraphie accessible.** Un mouvement de gauche à droite, facile à retenir et très satisfaisant à regarder.
- **Le jeu entre groupes.** Les fans adorent comparer la même danse d'une idole à l'autre.
- **Un format court et rythmé.** Le compte à rebours donne envie de rester jusqu'à la première place.

![[danse-sur-scene|Une chorégraphie, mille versions : le challenge est devenu un langage.]]

Et vous, quelle version vous a donné envie de danser ? Le formulaire en bas de page n'attend que votre avis.

## Les autres phénomènes du moment

Le [Bag Trend de Hwasa](art:hwasa) a fait surgir des stars d'un sac à main. [Les dix tendances d'avril](art:april) racontent le retour des ballades et de l'album-récit. Et l'[explosion du coréen](art:korean) prouve que les fans vont bien au-delà de la musique.`,
      faq: `? Qu'est-ce qu'un challenge K-pop ?
= Une courte chorégraphie filmée en vidéo verticale, souvent dansée avec l'artiste d'un autre groupe, que les fans reprennent à leur tour.
? Qui domine le challenge « Left Right Go » ?
= Dans le classement présenté sur cette page, la version de Jungkook (BTS) est la plus vue.` },
    en: { title: 'K-pop Trends 2026: Challenges, Videos and Korean Buzz', desc: 'Challenges, viral videos, the Korean language: the trends getting K-pop fans talking in 2026, and the explanation behind each craze.', h1: 'Trends: what’s buzzing in Korea and Asia',
      lead: 'A dance step, a talkative handbag, a language everyone wants to learn. Here is what is going around, and why.',
      body: `## Why is "Left Right Go" so popular?

@short XQGTCqdtUu8|Ranking the "Left Right Go" challenges

This video ranks the most-viewed versions of the **"Left Right Go"** challenge. **Jungkook** of BTS comes out on top, ahead of takes by BABYMONSTER, ILLIT, TWS, BOYNEXTDOOR, RIIZE, xikers and izna.

Three ingredients explain the craze:

- **An accessible routine.** A left-to-right move that is easy to remember and very satisfying to watch.
- **Playful rivalry between groups.** Fans love comparing the same dance from one idol to the next.
- **A short, rhythmic format.** The countdown makes you want to stay until the number one.

![[danse-sur-scene|One routine, a thousand versions: the challenge has become a language.]]

Which version made you want to dance? The form at the bottom of the page is waiting for your verdict.

## Other phenomena of the moment

[Hwasa's Bag Trend](art:hwasa) made stars pop out of a handbag. [April's ten trends](art:april) tell of the return of ballads and narrative albums. And the [boom in learning Korean](art:korean) proves that fans go far beyond the music.`,
      faq: `? What is a K-pop challenge?
= A short dance routine filmed vertically, often performed with an artist from another group, which fans then recreate.
? Who leads the "Left Right Go" challenge?
= In the ranking featured on this page, the version by Jungkook (BTS) is the most viewed.` },
  },
};

export const SIMPLE = {
  about: {
    fr: { title: 'À propos de KpopExclusive, le blog K-pop d’un passionné', desc: 'Qui se cache derrière KpopExclusive ? Un blog indépendant et bilingue sur la K-pop, les K-dramas, la mode et la cuisine coréennes. Notre ligne éditoriale.', h1: 'À propos de KpopExclusive',
      lead: 'Un blog indépendant, géré par un passionné, pour raconter la Corée que l’on écoute, que l’on regarde, que l’on porte et que l’on partage à table.',
      body: `## Ce que vous trouverez ici

KpopExclusive suit l'actualité de la [K-pop](cat:kpop), les [K-dramas](cat:kdrama) à ne pas manquer, la [mode coréenne](cat:fashion), la [cuisine](cat:food) et les [tendances](cat:trends) venues de Séoul. Chaque article existe en français et en anglais, avec le même soin dans les deux langues.

![[logo-arirang|Le logo d'origine de KpopExclusive, aux couleurs d'ARIRANG et de Séoul.]]

## Notre façon de travailler

- **Des sources visibles.** Les articles d'actualité indiquent les publications qui ont servi à vérifier les faits.
- **Pas de rumeur présentée comme une information.** Quand une chose n'est pas confirmée, nous l'écrivons.
- **Des mises à jour signalées.** Un article corrigé ou complété porte sa date de mise à jour.
- **Du respect pour les artistes.** Leur vie privée et leur santé ne sont pas un spectacle.

Vous avez repéré une erreur ? [Écrivez-nous](page:contact), nous corrigerons.

## Comment le site est-il financé ?

KpopExclusive peut afficher des publicités et propose quelques **liens partenaires** vers Amazon, toujours signalés comme tels. Si vous passez par l'un d'eux, le site peut toucher une commission, sans coût supplémentaire pour vous. Ces liens n'influencent pas ce que nous écrivons.

## Qui édite KpopExclusive ?

Le site est édité par **Aziabox**. Les informations légales complètes figurent dans les [mentions légales](page:legal).

![[logo-kpop-exclusive|KpopExclusive : la K-pop, et tout ce qu'il y a autour.]]

## Travailler ensemble

Label, marque, organisateur de concert ou créateur : pour toute collaboration liée à la culture coréenne, passez par [la page contact](page:contact).` },
    en: { title: 'About KpopExclusive, a K-pop Blog Run by a Fan', desc: 'Who is behind KpopExclusive? An independent bilingual blog about K-pop, K-dramas, Korean fashion and food. Our editorial approach.', h1: 'About KpopExclusive',
      lead: 'An independent blog, run by a passionate fan, about the Korea we listen to, watch, wear and share around a table.',
      body: `## What you will find here

KpopExclusive covers [K-pop](cat:kpop) news, the [K-dramas](cat:kdrama) you shouldn't miss, [Korean fashion](cat:fashion), [food](cat:food) and the [trends](cat:trends) coming out of Seoul. Every article exists in French and in English, with the same care in both languages.

![[logo-arirang|The original KpopExclusive logo, in the colours of ARIRANG and Seoul.]]

## How we work

- **Visible sources.** News articles list the publications used to check the facts.
- **No rumours presented as news.** When something isn't confirmed, we say so.
- **Updates you can see.** Articles that have been corrected or expanded carry their update date.
- **Respect for artists.** Their private lives and their health are not a show.

Spotted a mistake? [Write to us](page:contact) and we will fix it.

## How is the site funded?

KpopExclusive may display advertising and includes a few **partner links** to Amazon, always labelled as such. If you use one, the site may earn a commission at no extra cost to you. These links do not influence what we write.

## Who publishes KpopExclusive?

The site is published by **Aziabox**. Full legal details are in the [legal notice](page:legal).

![[logo-kpop-exclusive|KpopExclusive: K-pop, and everything around it.]]

## Working together

Label, brand, concert promoter or creator: for any collaboration linked to Korean culture, use [the contact page](page:contact).` },
  },
  contact: {
    fr: { title: 'Contacter KpopExclusive : question, idée, partenariat', desc: 'Une question, une correction ou une proposition de partenariat autour de la K-pop et de la culture coréenne ? Écrivez à la rédaction de KpopExclusive.', h1: 'Contactez-nous',
      lead: 'Une question, une erreur à signaler, une idée d’article ou un partenariat ? Écrivez-nous avec le formulaire ou par e-mail. Nous répondons à l’adresse que vous indiquez.',
      form: { title: 'Comment pouvons-nous vous aider ?', name: 'Votre nom', mail: 'Votre e-mail', topic: 'Votre sujet', topics: ['Une question', 'Une correction', 'Une idée d’article', 'Un partenariat'], msg: 'Votre message', send: 'Envoyer le message' }, direct: 'Par e-mail', socials: 'Sur les réseaux' },
    en: { title: 'Contact KpopExclusive: Questions, Ideas, Partnerships', desc: 'A question, a correction or a partnership idea around K-pop and Korean culture? Write to the KpopExclusive team using our contact form.', h1: 'Contact us',
      lead: 'A question, a mistake to report, an article idea or a partnership? Write to us using the form or by email. We reply to the address you give us.',
      form: { title: 'How can we help?', name: 'Your name', mail: 'Your email', topic: 'Your topic', topics: ['A question', 'A correction', 'An article idea', 'A partnership'], msg: 'Your message', send: 'Send message' }, direct: 'By email', socials: 'On social media' },
  },
  legal: {
    fr: { title: 'Mentions légales de KpopExclusive', desc: 'Éditeur, hébergeur, propriété intellectuelle et responsabilité : les mentions légales du site kpopexclusive.com, édité par Aziabox.', h1: 'Mentions légales', lead: 'Qui édite le site, qui l’héberge et dans quel cadre.',
      body: `## Éditeur du site

Nom : Aziabox
Adresse : 73/18 Hoang Van Hop, An Lac A, Binh Tan, Ho Chi Minh, Vietnam
E-mail : [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)

## Responsable de la publication

Aziabox

## Hébergement

Le site est hébergé par Hostinger.
Site web : [https://www.hostinger.com](https://www.hostinger.com)

## Propriété intellectuelle

L'ensemble des contenus présents sur le site kpopexclusive.com (textes, images, logos, vidéos, etc.) est protégé par le droit d'auteur. Toute reproduction, distribution ou utilisation sans autorisation préalable est interdite.

Les visuels promotionnels, affiches et photographies d'artistes restent la propriété de leurs ayants droit. Si vous êtes titulaire de droits sur une image et souhaitez son retrait ou l'ajout d'un crédit, écrivez à [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com).

## Liens partenaires et publicité

Le site participe à un programme d'affiliation Amazon et peut afficher des publicités. Les liens partenaires sont signalés.

## Responsabilité

Les informations présentes sur le site sont fournies à titre informatif. L'éditeur ne saurait être tenu responsable des erreurs, omissions ou résultats obtenus suite à l'utilisation de ces informations.

## Contact

Pour toute question : [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)` },
    en: { title: 'KpopExclusive Legal Notice', desc: 'Publisher, hosting, intellectual property and liability: the legal notice for kpopexclusive.com, published by Aziabox.', h1: 'Legal notice', lead: 'Who publishes the site, who hosts it and on what terms.',
      body: `## Website publisher

Name: Aziabox
Address: 73/18 Hoang Van Hop, An Lac A, Binh Tan, Ho Chi Minh, Vietnam
Email: [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)

## Publication director

Aziabox

## Hosting

The website is hosted by Hostinger.
Website: [https://www.hostinger.com](https://www.hostinger.com)

## Intellectual property

All content on kpopexclusive.com (texts, images, logos, videos, etc.) is protected by copyright law. Any reproduction, distribution or use without prior authorisation is prohibited.

Promotional visuals, posters and photographs of artists remain the property of their respective owners. If you hold rights to an image and would like it removed or credited, write to [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com).

## Partner links and advertising

The site takes part in an Amazon affiliate programme and may display advertising. Partner links are labelled.

## Liability

The information on this website is provided for informational purposes only. The publisher cannot be held responsible for any errors, omissions or results obtained from the use of this information.

## Contact

For any questions: [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)` },
  },
  privacy: {
    fr: { title: 'Politique de confidentialité de KpopExclusive', desc: 'Données collectées, formulaires, cookies, mesure d’audience, publicité et droits RGPD : la politique de confidentialité de kpopexclusive.com.', h1: 'Politique de confidentialité', lead: 'Quelles données nous recevons, à quoi elles servent et comment garder la main.',
      body: `## 1. Collecte des données

Le site kpopexclusive.com peut collecter certaines données personnelles lorsque vous :

- remplissez un formulaire de contact ou de commentaire ;
- vous inscrivez à la newsletter ;
- naviguez sur le site (cookies, selon vos choix).

Les données collectées peuvent inclure : nom ou pseudo, adresse e-mail, message et adresse IP.

## 2. Utilisation des données

Elles servent à :

- répondre aux demandes envoyées par formulaire ;
- relire et, le cas échéant, publier votre commentaire sous votre pseudo ;
- envoyer la newsletter, si vous l'avez demandée ;
- améliorer le site.

## 3. Conservation des données

Les données personnelles sont conservées uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées.

## 4. Partage des données

Les données personnelles ne sont ni vendues ni échangées. Elles peuvent être transmises aux services techniques nécessaires au fonctionnement du site :

- **Hostinger** : hébergement ;
- **Formspree** : transmission des formulaires ;
- **CookieYes** : gestion de votre consentement ;
- **Google Analytics** : mesure d'audience, avec votre accord ;
- **Google AdSense** : publicité, avec votre accord ;
- **YouTube** : lecture des vidéos, uniquement lorsque vous lancez l'une d'elles ;
- **Open-Meteo** : météo de Paris et de Séoul sur la page d'accueil. Votre position n'est pas demandée ;
- **Amazon** : lorsque vous cliquez sur un lien partenaire.

Certains de ces services peuvent traiter des données hors de l'Union européenne, selon leurs propres politiques de confidentialité.

## 5. Cookies

Le site peut utiliser des cookies pour améliorer la navigation, mesurer le trafic et afficher de la publicité. Vous pouvez les accepter ou les refuser avec le bandeau prévu à cet effet, puis changer d'avis à tout moment avec le lien « Gérer mes cookies » en bas de page.

## 6. Vos droits

Conformément à la réglementation applicable (RGPD), vous disposez d'un droit d'accès à vos données, de rectification, de suppression et d'opposition. Vous pouvez également saisir l'autorité de protection des données de votre pays, la CNIL en France.

Pour exercer ces droits : [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)

## 7. Sécurité

Nous mettons en œuvre des mesures de sécurité afin de protéger vos données personnelles.

## 8. Contact

Pour toute question concernant cette politique : [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)` },
    en: { title: 'KpopExclusive Privacy Policy', desc: 'Data collected, forms, cookies, analytics, advertising and your GDPR rights: the privacy policy of kpopexclusive.com.', h1: 'Privacy policy', lead: 'What data we receive, what it is used for and how to stay in control.',
      body: `## 1. Data collection

The website kpopexclusive.com may collect certain personal data when you:

- fill in a contact or comment form;
- sign up for the newsletter;
- browse the site (cookies, according to your choices).

The data collected may include: name or nickname, email address, message and IP address.

## 2. Use of data

It is used to:

- reply to requests sent through our forms;
- review and, where appropriate, publish your comment under your nickname;
- send the newsletter, if you asked for it;
- improve the site.

## 3. Data retention

Personal data is kept only for as long as necessary for the purposes for which it was collected.

## 4. Data sharing

Personal data is neither sold nor traded. It may be passed to the technical services needed to run the site:

- **Hostinger**: hosting;
- **Formspree**: delivery of form submissions;
- **CookieYes**: management of your consent;
- **Google Analytics**: audience measurement, with your consent;
- **Google AdSense**: advertising, with your consent;
- **YouTube**: video playback, only when you start a video;
- **Open-Meteo**: weather for Paris and Seoul on the home page. Your location is not requested;
- **Amazon**: when you click a partner link.

Some of these services may process data outside the European Union, under their own privacy policies.

## 5. Cookies

The site may use cookies to improve browsing, measure traffic and display advertising. You can accept or refuse them using the dedicated banner, then change your mind at any time with the "Manage my cookies" link at the bottom of the page.

## 6. Your rights

Under applicable regulations (GDPR), you have the right to access, correct and delete your data and to object to its use. You may also contact the data protection authority in your country.

To exercise these rights: [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)

## 7. Security

We implement security measures to protect your personal data.

## 8. Contact

For any question about this policy: [contact@kpopexclusive.com](mailto:contact@kpopexclusive.com)` },
  },
};
