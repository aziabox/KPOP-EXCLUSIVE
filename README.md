# KpopExclusive

Le site https://kpopexclusive.com, en français et en anglais. Site statique construit avec [Astro](https://astro.build) : aucun serveur ni base de données à gérer.

## Construire et vérifier

Il faut Node.js 22 ou plus.

```bash
npm install
```

```bash
npm run build
```

```bash
npm run check
```

```bash
npm run preview
```

- `build` optimise les photos (AVIF et WebP) et génère le site dans `dist/`.
- `check` contrôle le résultat : 72 adresses historiques, parité FR/EN, titres, hreflang, liens internes, données structurées, photos, sitemap. **Ne publiez jamais une version qui affiche une erreur.**
- `preview` sert `dist/` en local avec les mêmes règles d'adresses que la production.

## Où se trouve quoi

| Dossier ou fichier | Contenu |
| --- | --- |
| `content-src/*.txt` | Les articles. Le français, puis `=====EN`, puis l'anglais |
| `src/data/registry.mjs` | Adresses, dates, rubriques, couvertures, fiches artistes, articles liés |
| `src/data/pages.mjs` | Accueil, rubriques, À propos, Contact, mentions légales, confidentialité |
| `src/data/ui.mjs` | Menus, boutons, formulaires, messages, dans les deux langues |
| `src/data/images.txt` | Les photos et leur texte alternatif FR/EN |
| `src/data/comments.json` | Les commentaires approuvés |
| `media/originals/` | Les photos d'origine |
| `src/components/`, `src/layouts/`, `src/styles/` | Gabarits et design |
| `docs/archive-original/` | Le texte complet de l'ancien site, FR et EN |
| `docs/urls-historiques.txt` | Les 72 adresses à ne jamais modifier |

## Ajouter un article

1. Déposez les photos dans `media/originals/` et décrivez-les dans `src/data/images.txt`, en français et en anglais.
2. Créez `content-src/ma-cle.txt` en suivant un article existant : `#title`, `#desc`, `#h1`, `#lead`, `#key`, `#body`, `#faq`, `#src`, puis `=====EN` et la version anglaise complète.
3. Ajoutez l'entrée dans `ARTICLES` (`src/data/registry.mjs`) : clé, date, rubriques, couverture et une adresse par langue.
4. Lancez `npm run build`, puis `npm run check`.

Dans le corps d'un article :

- `![[nom-photo|légende]]` affiche une photo ;
- `@yt IDENTIFIANT|Titre` et `@short IDENTIFIANT|Titre` affichent une vidéo YouTube ;
- `@table En-tête|En-tête` … `@end` affiche un tableau ;
- `[texte](art:cle)`, `(cat:cle)` et `(page:cle)` créent un lien interne qui suit la langue.

Accueil, rubriques, sitemap, flux RSS, recherche et balises hreflang se mettent à jour seuls.

## Commentaires, contact et newsletter

Les formulaires sont envoyés à Formspree (`mvzvwgda`, le compte de l'ancien site). Rien n'est publié automatiquement. Pour approuver un commentaire, ajoutez-le dans `src/data/comments.json`, sous la clé de la page, puis reconstruisez le site :

```json
{ "bts-comeback": [{ "name": "Pseudo", "date": "2027-01-15", "text": "Le commentaire." }] }
```

## Mettre en ligne

L'ancien site utilise Hostinger Website Builder, qui ne peut pas héberger ce code. Il faut un hébergement web Hostinger classique (LiteSpeed, PHP), où l'on envoie des fichiers.

1. Gardez l'ancien site en ligne pendant la préparation.
2. Créez l'hébergement et testez d'abord sur un sous-domaine ou l'adresse temporaire.
3. Lancez `npm run build` et `npm run check`.
4. Envoyez **tout le contenu** de `dist/` dans `public_html/`, y compris le fichier caché `.htaccess`, sans lequel les adresses ne fonctionnent pas.
5. Vérifiez plusieurs adresses de `docs/urls-historiques.txt`, les deux langues, un formulaire et le bandeau CookieYes.
6. Activez le SSL, puis reliez le domaine au nouvel hébergement.
7. Dans la Search Console, soumettez `https://kpopexclusive.com/sitemap.xml`.
