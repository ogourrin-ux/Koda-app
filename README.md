# KODA Academy — V1 démonstrateur

Cette V1 est un site web responsive et installable (PWA) qui valide l’expérience produit de KODA Academy avant raccordement au backend.

## Fonctionnalités déjà actives

- GPS / mind map de Jiu-Jitsu avec trois systèmes : garde fermée, demi-garde dessous et side control dessous.
- Navigation par objectif : attaque, sortie ou transition.
- Fiches techniques et réactions adverses.
- Espace membre : progression, série, recommandations, parcours, favoris et historique.
- Lecteur de leçon simulé avec progression vidéo.
- Favoris et leçons terminées sauvegardés localement dans le navigateur.
- Modales d’inscription et de connexion.
- PWA installable sur iPhone, iPad et Android.

## Limites volontaires de cette version

Cette livraison est un démonstrateur front-end. Les comptes, paiements et vidéos ne sont pas encore connectés à des services réels. Les données sont stockées dans `localStorage` pour permettre une démonstration complète sans serveur.

## Mise en ligne immédiate

Le dossier peut être déposé tel quel sur GitHub Pages, Netlify ou Cloudflare Pages. Le fichier d’entrée est `index.html`.

## Passage à la V1 de production

Architecture conseillée :

- Next.js / React pour l’interface ;
- React Flow pour le graphe à grande échelle ;
- Supabase pour authentification, PostgreSQL et back-office ;
- Mux ou Cloudflare Stream pour la vidéo ;
- Stripe Billing pour le site ;
- RevenueCat + StoreKit / Google Play Billing pour les applications ;
- Capacitor pour générer les applications iOS et Android à partir du même socle.

## Modèle de données minimal

- `users`
- `subscriptions`
- `systems`
- `nodes`
- `connections`
- `lessons`
- `progress`
- `favorites`
- `watch_history`

## Prochaine étape

Migrer ce démonstrateur vers Next.js puis connecter Supabase. La structure éditoriale et l’expérience sont déjà validables avec cette V1.
