# KODA Academy — V1 Saison pilote

Cette version est conçue pour être utilisée d’abord par les adhérents KODA pendant la saison 2026–2027, puis enrichie selon les usages réels avant commercialisation.

## Positionnement V1

- prolongement numérique du dojo ;
- cours de la semaine ;
- tutoriels de base, dont « Nouer sa ceinture » ;
- bibliothèque technique par positions ;
- carte simple reliant les techniques ;
- progression, favoris et historique ;
- aucun module d’IA dans cette première version ;
- aucune vente publique mise en avant pendant la saison pilote.

## Fichiers

- `index.html` : structure du site ;
- `styles.css` : charte graphique KODA ;
- `app.js` : mind map, espace membre démo, favoris et progression locale ;
- `manifest.webmanifest` et `service-worker.js` : installation PWA ;
- `assets/` : logo et icônes.

## Mise en ligne rapide

Déposer tous les fichiers à la racine d’un dépôt GitHub puis activer GitHub Pages dans **Settings > Pages**.

## Passage en production

1. Next.js/React pour une base maintenable.
2. Supabase Auth et PostgreSQL pour les comptes et contenus.
3. Mux ou Cloudflare Stream pour les vidéos.
4. Back-office très simple pour publier chaque semaine.
5. Mesure des usages : comptes activés, actifs hebdomadaires, vidéos vues, complétion, retours.
6. Stripe seulement lors de l’ouverture commerciale.

## Critère de réussite de la saison

La V1 doit être régulièrement utilisée par les adhérents et facile à alimenter par l’équipe KODA. Toute fonction qui ne sert pas ces deux objectifs doit être repoussée.
