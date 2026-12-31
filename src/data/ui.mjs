// Tous les textes d'interface, dans les deux langues. Les deux objets doivent avoir les mêmes clés (vérifié par scripts/check.mjs).
const fr = {
  locale: 'fr_FR', skip: 'Aller au contenu', menu: 'Menu', close: 'Fermer', home: 'Accueil', homeLabel: 'KpopExclusive, retour à l’accueil', mainNav: 'Navigation principale',
  langLabel: 'Changer de langue', langName: 'Français', about: 'À propos', contact: 'Contact', legal: 'Mentions légales', privacy: 'Politique de confidentialité',
  search: 'Rechercher', searchPh: 'BTS, kimchi, Séoul…', searchNone: 'Aucun article ne correspond. Essayez un nom de groupe, une série ou un plat.', searchHint: 'Tapez au moins deux lettres.', searchErr: 'La recherche ne répond pas. Vérifiez votre connexion et réessayez.', results: 'résultats',
  published: 'Publié le', updated: 'Mis à jour le', read: 'min de lecture', by: 'Par la rédaction de KpopExclusive', crumbs: 'Fil d’Ariane',
  keys: 'L’essentiel', toc: 'Dans cet article', updateNote: 'Mise à jour', faq: 'Questions fréquentes', sources: 'Sources', sourcesNote: 'Les informations de cet article ont été recoupées avec ces publications.',
  share: 'Partager', shareOn: 'Partager sur', copy: 'Copier le lien', copied: 'Lien copié', shareNative: 'Instagram et autres', related: 'À lire ensuite', readMore: 'Lire l’article', seeAll: 'Tout voir',
  playVideo: 'Lire la vidéo', videoNote: 'La vidéo se charge depuis YouTube quand vous lancez la lecture.', onYoutube: 'Voir sur YouTube',
  comTitle: 'Et vous, qu’en pensez-vous ?', comText: 'Une réaction, une recommandation, un coup de cœur : on lit tout. Les commentaires sont relus avant toute publication.', comName: 'Pseudo', comMail: 'E-mail (jamais publié)', comMsg: 'Votre commentaire', comSend: 'Envoyer mon commentaire', comList: 'Commentaires',
  formOk: 'Merci ! Votre message est bien parti.', formErr: 'L’envoi a échoué. Réessayez dans un instant ou écrivez-nous à contact@kpopexclusive.com.', formSending: 'Envoi en cours…', formPrivacy: 'Votre adresse sert uniquement à traiter ce message.', required: 'obligatoire',
  nlTitle: 'La K-culture dans votre boîte mail', nlText: 'Les comebacks, les séries et les bonnes adresses, quand il y a vraiment quelque chose à raconter.', nlMail: 'Votre e-mail', nlSend: 'Je m’inscris', nlOk: 'C’est noté ! Votre inscription nous est bien parvenue.', nlNote: 'Désinscription sur simple demande.',
  footCats: 'Rubriques', footSite: 'Le site', footArtists: 'Artistes', footFollow: 'Suivre', partner: 'Collaboration ou partenariat ? Contactez KpopExclusive pour toute demande liée à la K-pop, aux dramas et aux tendances coréennes.', partnerCta: 'Écrire à la rédaction', rights: '© 2026 KpopExclusive.com. Tous droits réservés.', cookies: 'Gérer mes cookies', tagline: 'K-pop, K-dramas, culture et lifestyle coréen', rss: 'Flux RSS',
  aff: { tag: 'Lien partenaire', note: 'Lien affilié : si vous vous abonnez, KpopExclusive peut toucher une commission, sans coût supplémentaire pour vous. Conditions affichées sur Amazon.',
    music: { title: 'Écouter la K-pop sur Amazon Music Unlimited', text: 'Son HD et audio spatial, écoute hors connexion et bandes originales de dramas. Un essai peut être proposé aux nouveaux abonnés, selon l’offre en cours.', cta: 'Voir l’offre Amazon Music' },
    prime: { title: 'Regarder des K-dramas sur Prime Video', text: 'Siren’s Kiss, Spring Fever et d’autres séries coréennes sous-titrées. Un essai peut être proposé aux personnes éligibles, selon l’offre en cours.', cta: 'Voir l’offre Prime Video' } },
  weather: { title: 'Quel temps fait-il ?', paris: 'Paris', seoul: 'Séoul', loading: 'Chargement…', err: 'Météo indisponible pour le moment.', source: 'Données Open-Meteo', codes: { 0: 'Ciel dégagé', 1: 'Plutôt dégagé', 2: 'Partiellement nuageux', 3: 'Couvert', 45: 'Brouillard', 51: 'Bruine', 61: 'Pluie', 71: 'Neige', 80: 'Averses', 95: 'Orage' } },
  tickerPause: 'Mettre le bandeau en pause', nfTitle: 'Cette page est introuvable', nfText: 'Le lien est peut-être incomplet. Les articles, eux, sont toujours là.', nfHome: 'Revenir à l’accueil',
};
const en = {
  locale: 'en_GB', skip: 'Skip to content', menu: 'Menu', close: 'Close', home: 'Home', homeLabel: 'KpopExclusive, back to home', mainNav: 'Main navigation',
  langLabel: 'Change language', langName: 'English', about: 'About', contact: 'Contact', legal: 'Legal notice', privacy: 'Privacy policy',
  search: 'Search', searchPh: 'BTS, kimchi, Seoul…', searchNone: 'No article matches. Try a group name, a series or a dish.', searchHint: 'Type at least two letters.', searchErr: 'Search isn’t responding. Check your connection and try again.', results: 'results',
  published: 'Published', updated: 'Updated', read: 'min read', by: 'By the KpopExclusive team', crumbs: 'Breadcrumb',
  keys: 'The essentials', toc: 'In this article', updateNote: 'Update', faq: 'Frequently asked questions', sources: 'Sources', sourcesNote: 'The information in this article was cross-checked against these publications.',
  share: 'Share', shareOn: 'Share on', copy: 'Copy link', copied: 'Link copied', shareNative: 'Instagram and more', related: 'Read next', readMore: 'Read the article', seeAll: 'See all',
  playVideo: 'Play video', videoNote: 'The video loads from YouTube when you press play.', onYoutube: 'Watch on YouTube',
  comTitle: 'So, what do you think?', comText: 'A reaction, a recommendation, a current favourite: we read everything. Comments are reviewed before anything is published.', comName: 'Nickname', comMail: 'Email (never published)', comMsg: 'Your comment', comSend: 'Send my comment', comList: 'Comments',
  formOk: 'Thank you! Your message is on its way.', formErr: 'Sending failed. Try again in a moment or write to contact@kpopexclusive.com.', formSending: 'Sending…', formPrivacy: 'Your address is only used to handle this message.', required: 'required',
  nlTitle: 'K-culture in your inbox', nlText: 'Comebacks, series and good addresses, when there is really something to tell.', nlMail: 'Your email', nlSend: 'Sign me up', nlOk: 'All set! We’ve received your sign-up.', nlNote: 'Unsubscribe any time, just ask.',
  footCats: 'Sections', footSite: 'The site', footArtists: 'Artists', footFollow: 'Follow', partner: 'Collaboration or partnership? Contact KpopExclusive for anything related to K-pop, dramas and Korean trends.', partnerCta: 'Write to the team', rights: '© 2026 KpopExclusive.com. All rights reserved.', cookies: 'Manage my cookies', tagline: 'K-pop, K-dramas, Korean culture and lifestyle', rss: 'RSS feed',
  aff: { tag: 'Partner link', note: 'Affiliate link: if you subscribe, KpopExclusive may earn a commission at no extra cost to you. Terms are shown on Amazon.',
    music: { title: 'Listen to K-pop on Amazon Music Unlimited', text: 'HD sound and spatial audio, offline listening and drama soundtracks. A trial may be available to new subscribers, depending on the current offer.', cta: 'See the Amazon Music offer' },
    prime: { title: 'Watch K-dramas on Prime Video', text: 'Siren’s Kiss, Spring Fever and other subtitled Korean series. A trial may be available to eligible customers, depending on the current offer.', cta: 'See the Prime Video offer' } },
  weather: { title: 'What’s the weather like?', paris: 'Paris', seoul: 'Seoul', loading: 'Loading…', err: 'Weather is unavailable right now.', source: 'Data from Open-Meteo', codes: { 0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 51: 'Drizzle', 61: 'Rain', 71: 'Snow', 80: 'Showers', 95: 'Thunderstorm' } },
  tickerPause: 'Pause the ticker', nfTitle: 'This page can’t be found', nfText: 'The link may be incomplete. The articles, however, are still here.', nfHome: 'Back to home',
};
const UI = { fr, en };
export const t = (lang) => UI[lang];
export { UI };
