// ===== VAISSEAU MÈRE 237 — Script =====

// Menu burger mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger?.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Fermer le menu quand on clique sur un lien
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.style.background = 'rgba(8,8,8,0.97)';
  } else {
    header.style.background = 'rgba(8,8,8,0.85)';
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => observer.observe(section));

// Contact form
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Message envoyé ✓';
  btn.style.background = '#2a9d1a';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Envoyer →';
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3000);
});

// Modale biographie artiste
const artistes = {
  nu9ve: {
    photo: '<img src="images/nu9ve.png" alt="NU9VE">',
    nom: 'NU9VE',
    genre: 'Rap · Street-pop · Afro-urbain · Cameroun',
    communaute: 'DYDYNASTIE',
    bio: [
      `Rappeur, chanteur et compositeur, Dydy09 ou encore Nu9ve est un artiste déterminé qui impose sa vision avec une autorité naturelle et un charisme indéniable. Évoluant avec agilité entre univers sonores denses, il s'est rapidement forgé une réputation de kickeur hors pair.`,
      `Il s'est fait remarquer avec son premier succès intitulé <strong>CARRÉ</strong>, ensuite il a enchaîné avec la série <strong>DYDY DRILL</strong>. Sur son projet <strong>CODE PIN</strong>, Dydy09 s'est rallié au beatmaker ICE, ensemble ils ont débloqué une synergie parfaite. L'artiste a ensuite prouvé sa palette technique en s'associant au beatmaker Cabaraiz sur l'EP <strong>REMISE EN FORME</strong>, un projet synonyme de performance brute et de discipline lyricale.`,
      `Au-delà des studios, Dydy ne se contente pas d'avoir des auditeurs : il guide un peuple. À la tête de la <strong>DYDYNASTIE</strong>, son mouvement et sa fanbase, l'artiste a dépassé le simple statut de musicien pour devenir un véritable repère. Porté par une communauté loyale qui le considère comme un meneur et le couronne roi de sa génération, Dydy09 avance avec l'assurance de ceux qui sont nés pour régner sur la nouvelle ère de la street-pop.`
    ]
  },
  mrkof: {
    photo: '<img src="images/mrkof.png" alt="Mr Kof In D Houz">',
    nom: 'Mr Kof In D Houz',
    genre: 'R&B · Afro-urbain · Street-pop · Cameroun',
    communaute: 'MAGIC BLOC',
    bio: [
      `Ancré dans la vibrante scène urbaine camerounaise, Mr Kof — souvent surnommé <strong>LA SORCELLERIE</strong> — est un artiste qui bouscule les codes de la musique afro-urbaine contemporaine. À la croisée d'un R&B sensuel et d'influences Hip-Hop, il s'impose par une signature vocale unique et une audace narrative rare dans le paysage musical de sa région.`,
      `Ce qui distingue véritablement Mr Kof, c'est sa plume. L'artiste refuse les non-dits et s'illustre par des textes hardcores, crus et provocateurs, abordant sans filtre les relations, le désir et les réalités de sa génération. Cette identité brute et charnelle prend toute son ampleur dans son EP <strong>THE WITCHCRAFT'S HOUZ CHAP 1 : MAGIC ROOM</strong>, conçu en symbiose avec le beatmaker Cabaraiz.`,
      `Au-delà de la musique, Mr Kof a fédéré un véritable mouvement culturel en lançant le <strong>MAGIC BLOC</strong>. Bien plus qu'une simple fanbase, c'est un rassemblement puissant, une bannière sous laquelle se réunissent les passionnés qui se reconnaissent dans son authenticité et son rejet des faux-semblants.`
    ]
  },
  lemartien: {
    photo: '<img src="images/martial.png" alt="Le Martien 237">',
    nom: 'Le Martien 237',
    genre: 'Photographie · Design Graphique · Direction Artistique · Cameroun',
    communaute: null,
    bio: [
      `Derrière l'alias <strong>LE MARTIEN 237</strong> se cache Ngakam Fasseu Martial, esprit créatif, designer graphique, photographe et directeur artistique basé au Cameroun. Né le 3 janvier 2000, il décroche un Brevet de Technicien en maintenance et installation des systèmes électroniques en 2018, puis un BTS en mécatronique en 2022.`,
      `Passionné de photographie, de design graphique et de Hip-Hop depuis l'adolescence, il fait un choix radical la même année : il quitte sa licence professionnelle pour apprendre la photo et le design en autodidacte, avec une ambition claire — devenir directeur artistique. Dès 2023, il s'impose comme l'un des visages de cette nouvelle génération de créateurs qui redéfinissent l'identité visuelle de la culture afro-urbaine.`,
      `Spécialisé dans le branding musical et la conception d'univers immersifs, il traduit les vibrations sonores en images percutantes, pour que le son et l'image résonnent ensemble. Pochettes, typographies et logos : son travail pour Dydy09 (<strong>CODE PIN</strong>, <strong>REMISE EN FORME</strong>), Mr Kof (<strong>WITCHCRAFT HOUSE — DESIRE ROOM</strong>, logo <strong>MAGIC BLOC</strong>), IZIS 27 ou Remy Béta (logo <strong>MANGUE NOIRE</strong>) témoigne d'une signature unique.`,
      `Pour Le Martien 237, une image ne doit pas seulement illustrer — elle doit raconter une histoire, bousculer les codes et capturer l'essence d'une époque. Désormais entièrement consacré à l'art, il ouvre son objectif aux faits sociaux, à la vie des gens et à la nature, comme avec sa série <strong>NEW-BELL SOUTHSIDE</strong> (2026). Son approche nous rappelle que nous sommes des êtres humains, pas des machines produites en série : chacun porte un écosystème lié à une identité qui le rend unique et authentique.`
    ],
    covers: [
      { src: 'images/cover by martial/dydy-drill-tracklist.jpeg', alt: 'Dydy Drill — NU9VE' },
      { src: 'images/cover by martial/remise-en-forme-cover.jpeg', alt: 'Remise en Forme — NU9VE' }
    ],
    videos: [
      { src: 'videos/remybeta-par-le-martien-237.mp4', alt: 'Remy Béta — filmé par Le Martien 237' }
    ]
  },
  izis: {
    photo: '<img src="images/izis.png" alt="IZIS 27">',
    nom: 'IZIS 27',
    genre: 'Afro-R&B · Trap · Afro-urbain · Cameroun',
    communaute: null,
    bio: [
      `Actif dans la scène urbaine underground camerounaise, Izis — récemment stylisé en <strong>Izis 27</strong> — s'impose comme l'une des voix les plus singulières et prometteuses de sa génération. Naviguant avec une agilité déconcertante entre les mélodies envoûtantes de l'afro-R&B, l'énergie brute de la Trap et les rythmiques afro-urbain, il façonne un univers musical hybride, à la fois intimiste et percutant.`,
      `C'est à travers son projet conceptuel <strong>G-LUV</strong>, massivement partagé sur Audiomack sous l'étendard d'OFFISKY, qu'il pose les fondations de son identité : un alliage de sonorités "lovers" et de récit du quotidien qui a immédiatement séduit une communauté de passionnés.`,
      `Izis s'illustre également par sa capacité à sublimer les univers de ses pairs lors de collaborations marquantes — notamment aux côtés de Dydy09 sur <strong>LOVE & STREET</strong> et <strong>COMPATIBLE</strong>, issu du projet Code Pin. Toujours en quête d'innovation et de renouvellement esthétique, sa détermination témoigne de sa volonté à repousser les frontières musicales.`
    ]
  },
  franklin: {
    photo: '<img src="images/franklintogwe.jpg" alt="Franklin Togwe">',
    nom: 'Franklin Togwe',
    genre: 'Design Graphique · Identité Visuelle · Social Média · Cameroun',
    communaute: 'TF GRAFIX',
    bio: [
      `Franklin Togwe est un designer graphiste basé à Yaoundé, à la tête du studio <strong>TF GRAFIX</strong>. Depuis près de trois ans, il accompagne marques, écoles, commerces et particuliers dans la création d'identités visuelles fortes et de supports de communication professionnels.`,
      `Son approche : allier créativité, précision technique et sens du détail pour transformer chaque idée en une création visuelle impactante. Packaging et étiquettes produits, logos, flyers, visuels pour les réseaux sociaux, retouche et traitement photo — il maîtrise toute la chaîne, de Photoshop et Illustrator à Lightroom et CapCut.`,
      `Campagnes de sensibilisation <strong>Octobre Rose</strong>, rentrées de centres de formation, lancements de services de mobile money ou affiches pour l'hôtellerie : son travail parle à un public large, avec des visuels lumineux, lisibles et calibrés pour capter l'attention.`
    ],
    covers: [
      { src: 'images/visuels/franklin/octobre-rose.jpg', alt: 'Octobre Rose 2026 — Social média' },
      { src: 'images/visuels/franklin/skincare.jpg', alt: 'Beauty Skincare — Social média' },
      { src: 'images/visuels/franklin/emoney.jpg', alt: 'E-Money — Social média' },
      { src: 'images/visuels/franklin/rentree.jpg', alt: 'Rentrée — Flyer' },
      { src: 'images/visuels/franklin/genesis.jpg', alt: 'Genesis Hôtellerie — Flyer' }
    ]
  },
  ismail: {
    photo: '<img src="images/ismailali.jpg" alt="Ismaïl Ali">',
    nom: 'Ismaïl Ali',
    genre: 'Illustration · Peinture Digitale · Manga · Inde',
    communaute: 'CRISPYARTO',
    bio: [
      `Derrière l'alias <strong>CRISPYARTO</strong> se cache Ismaïl Ali, illustrateur professionnel d'origine indienne, spécialisé en peinture digitale. Il fait partie de l'aventure <strong>Otakushop</strong> depuis ses tout débuts, il y a cinq ans, à l'époque où le studio réalisait encore des photomontages manga.`,
      `Aujourd'hui, il est présent au sein de Vaisseau Mère, où il apporte ses talents de dessinateur à nos projets comme à vos commandes.`,
      `Son travail se reconnaît à une touche picturale assumée : des coups de pinceau visibles, une lumière franche et des arrière-plans flous qui ramènent le regard sur le personnage. Il alterne fan art d'univers manga et comics — <strong>Jujutsu Kaisen</strong>, <strong>My Hero Academia</strong>, <strong>Naruto</strong>, <strong>Spider-Verse</strong> — et études d'observation (photo, anatomie, décor), une pratique régulière qui nourrit directement ses illustrations.`
    ],
    covers: [
      { src: 'images/visuels/ismail/gojo.jpg', alt: 'Gojo Satoru — Fan art Jujutsu Kaisen' },
      { src: 'images/visuels/ismail/itadori.jpg', alt: 'Itadori Yuji — Fan art Jujutsu Kaisen' },
      { src: 'images/visuels/ismail/midoriya.jpg', alt: 'Izuku Midoriya — Fan art My Hero Academia' },
      { src: 'images/visuels/ismail/obito.jpg', alt: 'Obito Uchiha — Fan art Naruto' },
      { src: 'images/visuels/ismail/miles.jpg', alt: 'Miles Morales Study' },
      { src: 'images/visuels/ismail/photostudy.jpg', alt: 'Photostudy #42' }
    ]
  },
  remybeta: {
    photo: '<img src="images/remybeta.jpg" alt="Remy Beta">',
    nom: 'Remy Beta',
    genre: 'Rap · Street-culture · Cameroun',
    communaute: 'LA MANGUE NOIR',
    bio: [
      `Quand le bitume de Douala cherche sa voix, elle résonne depuis les ruelles de New-Bell. Remy Beta, artiste derrière le mouvement <strong>LA MANGUE NOIR</strong>, n'est pas là pour faire du surplace — il est là pour kicker le rap camerounais avec la précision d'un sniper et l'énergie mboa.`,
      `Artiste brut, il s'impose comme la voix du <strong>NEWBELLOIS GANGSTA</strong>. Loin des refrains lisses, Remy Beta livre une street-culture pure, rythmée par des punchlines lourdes et un égotrip aiguisé qui ne laisse aucune chance à la concurrence. De ses clips sombres et électriques comme <strong>Mon CV</strong> jusqu'aux ambiances nocturnes et froides de <strong>3h Du Matin</strong>, il découpe chaque prod avec la dalle de ceux qui veulent tout rafler.`,
      `Son premier projet majeur, <strong>NEWBELLOIS GANGSTA VOL1</strong>, pose les bases d'un empire musical en pleine expansion. Entre flows découpés à la machette et réalité de la rue, Remy Beta ne triche pas : il rappe le quotidien, la niaque et le respect qui s'arrache au micro.`
    ],
    videos: [
      { src: 'videos/remybeta-par-le-martien-237.mp4', alt: 'Remy Béta — filmé par Le Martien 237' }
    ]
  }
};

const bioModal = document.getElementById('bio-modal');
const bioOverlay = bioModal?.querySelector('.bio-modal-overlay');
const bioClose = bioModal?.querySelector('.bio-modal-close');

function openBioModal(id) {
  const a = artistes[id];
  if (!a) return;
  document.getElementById('modal-photo').innerHTML = a.photo;
  document.getElementById('modal-nom').textContent = a.nom;
  document.getElementById('modal-genre').textContent = a.genre;
  const comm = document.getElementById('modal-communaute');
  comm.textContent = a.communaute || '';
  comm.style.display = a.communaute ? '' : 'none';
  document.getElementById('modal-bio').innerHTML = a.bio.map(p => `<p class="bio-modal-bio">${p}</p>`).join('');
  const coversEl = document.getElementById('modal-covers');
  let mediaHtml = '';
  if (a.covers?.length) {
    mediaHtml += `<p class="bio-modal-covers-title">Réalisations</p><div class="bio-modal-covers-grid">${a.covers.map(c => `<img src="${c.src}" alt="${c.alt}" title="${c.alt}">`).join('')}</div>`;
  }
  if (a.videos?.length) {
    mediaHtml += `<p class="bio-modal-covers-title">Vidéo</p>${a.videos.map(v => `<figure class="bio-modal-video"><video src="${v.src}" controls playsinline preload="metadata"></video><figcaption>${v.alt}</figcaption></figure>`).join('')}`;
  }
  if (mediaHtml) {
    coversEl.innerHTML = mediaHtml;
    coversEl.style.display = '';
  } else {
    coversEl.innerHTML = '';
    coversEl.style.display = 'none';
  }
  bioModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeBioModal() {
  bioModal.querySelectorAll('video').forEach(v => v.pause());
  bioModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  if (e.target.closest('.streaming-links')) return;
  const trigger = e.target.closest('.artiste-bio-trigger');
  if (trigger?.dataset.artiste) openBioModal(trigger.dataset.artiste);
});
bioOverlay?.addEventListener('click', closeBioModal);
bioClose?.addEventListener('click', closeBioModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBioModal();
});

// Reveal animations on scroll
const reveals = document.querySelectorAll('.artiste-card, .projet-card, .service-card, .boutique-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// Apparition douce des blocs au scroll (mobile uniquement)
if ('IntersectionObserver' in window
  && window.matchMedia('(max-width: 768px)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-label, .section-title, .about-text, .about-visual, .service-card, .services-cta, .boutique-intro, .boutique-more, .contact-left, .contact-form, .shop-hero-content, .shop-services-banner').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}
