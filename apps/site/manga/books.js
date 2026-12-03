// ===== VAISSEAU MANGA 237 — Livres publiés =====
// Partagé entre index.html (liste des livres) et livre.html (lecteur).
//
// Pour ajouter un livre :
//   1. Crée le dossier livres/<id>/ avec la couverture (cover.jpg) et les
//      pages numérotées sur 3 chiffres : 001.jpg, 002.jpg, 003.jpg…
//   2. Ajoute une entrée ci-dessous avec le même <id>.
//
// Champs :
//   id          : identifiant court, sans espace ni accent (sert dans l'URL).
//   title       : titre affiché.
//   author      : auteur(s) / artiste(s).
//   year        : année de sortie (facultatif).
//   description : court résumé (facultatif, "" pour masquer).
//   cover       : image de couverture.
//   pageCount   : nombre de pages dans livres/<id>/ (001 → pageCount).
//   pageExt     : extension des pages ('jpg' par défaut).
//   priceEur / priceCfa : prix de l'exemplaire physique. Laisser '' pour
//                 afficher « Prix sur demande » (la commande reste possible).
//   specs       : caractéristiques de l'exemplaire physique ([] pour masquer).
//   links       : liens externes affichés en boutons sur la fiche
//                 ([{ label: 'Lire sur Wattpad', url: 'https://…' }], facultatif).

window.VM_BOOKS = [
  {
    id: 'maxcraft-in-the-making',
    title: 'Maxcraft in the Making',
    author: 'Samir Tamboura',
    year: 2026,
    description: "L'artbook du webtoon Maxcraft : de la première version du scénario aux character designs, en passant par les recherches de jaquette et les artworks promotionnels. Le processus créatif d'un projet qui tient à cœur.",
    cover: 'livres/maxcraft-in-the-making/cover.jpg',
    pageCount: 13,
    pageExt: 'jpg',
    priceEur: '',
    priceCfa: '',
    specs: [],
  },
  {
    id: 'time-smugglers',
    title: 'Time Smugglers — Les nouveaux vendeurs d’antiquités',
    author: '',
    year: '',
    description: "Chapitre 1. À la sortie d'une avant-première à Londres, Marie et Georges décident de flâner autour du cinéma… et leur soirée prend un tour inattendu.",
    cover: 'livres/time-smugglers/cover.jpg',
    pageCount: 3,
    pageExt: 'jpg',
    priceEur: '',
    priceCfa: '',
    specs: [],
    links: [
      { label: 'Lire sur Wattpad', url: "https://www.wattpad.com/story/416635884-les-nouveaux-marchands-d%27antiquit%C3%A9s" },
    ],
  },
  // Exemple :
  // {
  //   id: 'mon-livre',
  //   title: 'Mon Livre',
  //   author: 'Vaisseau Manga 237',
  //   year: 2026,
  //   description: 'Résumé en deux ou trois phrases.',
  //   cover: 'livres/mon-livre/cover.jpg',
  //   pageCount: 24,
  //   pageExt: 'jpg',
  //   priceEur: '15 €',
  //   priceCfa: '10 000 FCFA',
  //   specs: ['Format A5, 24 pages', 'Impression couleur, couverture souple'],
  // },
];

window.VM_CONTACT = {
  whatsapp: '237695341413',
  email: 'tfasseu@gmail.com',
};
