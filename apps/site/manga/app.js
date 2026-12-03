// ===== VAISSEAU MANGA 237 — Liste des livres + lecteur =====
(function () {
  const books   = window.VM_BOOKS || [];
  const contact = window.VM_CONTACT || {};

  const $ = (id) => document.getElementById(id);
  const year = $('year');
  if (year) year.textContent = new Date().getFullYear();

  const pagePath = (b, n) =>
    `livres/${b.id}/${String(n).padStart(3, '0')}.${b.pageExt || 'jpg'}`;

  const priceText = (b) => [b.priceEur, b.priceCfa].filter(Boolean).join(' / ') || 'prix sur demande';

  // ---------- Page d'accueil : grille des livres ----------
  const grid = $('books');
  if (grid) {
    if (!books.length) {
      $('empty').hidden = false;
      return;
    }
    books.forEach((b) => {
      const a = document.createElement('a');
      a.className = 'book-card';
      a.href = `livre.html?id=${encodeURIComponent(b.id)}`;

      const img = document.createElement('img');
      img.src = b.cover || pagePath(b, 1);
      img.alt = `Couverture — ${b.title}`;
      img.loading = 'lazy';

      const info = document.createElement('div');
      info.className = 'book-card-info';
      const h = document.createElement('h2');
      h.textContent = b.title;
      const meta = document.createElement('p');
      meta.className = 'book-card-meta';
      meta.textContent = [b.author, b.pageCount ? `${b.pageCount} pages` : ''].filter(Boolean).join(' · ');
      const cta = document.createElement('span');
      cta.className = 'book-card-cta';
      cta.textContent = 'Lire gratuitement →';

      info.append(h, meta, cta);
      a.append(img, info);
      grid.appendChild(a);
    });
    return;
  }

  // ---------- Page livre : lecteur + commande ----------
  const id = new URLSearchParams(location.search).get('id');
  const b = books.find((x) => x.id === id);
  if (!b) {
    $('notfound').hidden = false;
    return;
  }

  document.title = `${b.title} — Vaisseau Manga 237`;
  $('book').hidden = false;
  $('bar-title').textContent = b.title;
  $('title').textContent = b.title;
  $('meta').textContent = [b.author, b.year, b.pageCount ? `${b.pageCount} pages` : ''].filter(Boolean).join(' · ');
  const desc = $('description');
  if (b.description) desc.textContent = b.description; else desc.hidden = true;
  const actions = document.querySelector('.book-actions');
  (b.links || []).forEach((l) => {
    const a = document.createElement('a');
    a.className = 'btn btn-ghost';
    a.href = l.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = `${l.label} ↗`;
    actions.appendChild(a);
  });
  $('cover').src = b.cover || pagePath(b, 1);
  $('cover').alt = `Couverture — ${b.title}`;

  // Pages : chargées au fil du défilement
  const pages = $('lecture');
  for (let n = 1; n <= (b.pageCount || 0); n++) {
    const img = document.createElement('img');
    img.src = pagePath(b, n);
    img.alt = `${b.title} — page ${n}`;
    img.loading = n <= 2 ? 'eager' : 'lazy';
    img.decoding = 'async';
    pages.appendChild(img);
  }
  const end = document.createElement('p');
  end.className = 'pages-end';
  end.textContent = 'Fin';
  pages.appendChild(end);

  // Commande de l'exemplaire physique
  {
    $('commander').hidden = false;
    $('order-title').textContent = b.title;
    $('price-eur').textContent = b.priceEur || (b.priceCfa ? '' : 'Prix sur demande');
    $('price-cfa').textContent = b.priceEur && b.priceCfa ? `/ ${b.priceCfa}` : (b.priceCfa || '');

    const specs = $('specs');
    (b.specs || []).forEach((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      specs.appendChild(li);
    });
    if (!specs.children.length) specs.hidden = true;

    const msg = `Bonjour Vaisseau Mère 237, je souhaite commander un exemplaire physique :\n- ${b.title}\n- Prix : ${priceText(b)}\nPouvez-vous m'indiquer les modalités de livraison et de paiement ?`;
    if (contact.whatsapp) {
      $('order-whatsapp').href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    } else {
      $('order-whatsapp').hidden = true;
    }
    if (contact.email) {
      const subject = encodeURIComponent(`Commande Vaisseau Manga 237 : ${b.title}`);
      $('order-email').href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
    } else {
      $('order-email').hidden = true;
    }

    const goOrder = () => $('commander').scrollIntoView({ behavior: 'smooth' });
    ['bar-order', 'head-order'].forEach((bid) => {
      $(bid).hidden = false;
      $(bid).addEventListener('click', goOrder);
    });
  }
})();
