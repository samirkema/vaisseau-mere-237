# Vaisseau Mère 237 — monorepo

Dépôt ombrelle du collectif **Vaisseau Mère 237**. Chaque division vit dans `apps/`.

| Chemin | Division | Techno | Production |
|---|---|---|---|
| [`apps/site`](apps/site) | Site vitrine (label, artistes, boutique) | HTML / CSS / JS statique | [vaisseau-mere-237.vercel.app](https://vaisseau-mere-237.vercel.app) |
| [`apps/site/manga`](apps/site/manga) | Vaisseau Manga 237 — lecture gratuite + commande | HTML / CSS / JS statique | [vaisseau-mere-237.vercel.app/manga/](https://vaisseau-mere-237.vercel.app/manga/) |

Déployé depuis ce dépôt par Vercel, branche `main` : **un push sur `main`
redéploie le site**. La page manga est servie avec le site vitrine.

## Développement local

```bash
# Site vitrine
cd apps/site && python3 -m http.server 8237      # http://localhost:8237
# Page manga : http://localhost:8237/manga/
```

## Déploiement

Voir [`docs/MIGRATION.md`](docs/MIGRATION.md) pour la checklist complète
(deux projets Vercel sur ce même dépôt, variables d'environnement, secrets
GitHub Actions).

## Historique

L'ancienne app Next.js `apps/vaisseaumanga237` (intégrée depuis le dépôt
`github.com/samirkema/otakushop`) a été retirée le 4 décembre 2026, remplacée
par la page statique `apps/site/manga`. Son code et son historique restent
dans Git :

```bash
git log --follow -- apps/vaisseaumanga237/
```
