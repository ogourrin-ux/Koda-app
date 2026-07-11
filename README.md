# KODA Academy — prototype GPS du Jiu-Jitsu

Prototype statique responsive centré sur une carte mentale interactive :
- navigation par situation ;
- relations position → réaction → technique → transition ;
- filtres par objectif ;
- fiches techniques contextuelles ;
- parcours pédagogiques ;
- abonnement mensuel prêt à connecter à Stripe.

## Tester localement

```bash
python3 -m http.server 8080
```
Puis ouvrir `http://localhost:8080`.

## Mise en production recommandée
- Front : Next.js / React Flow ou Cytoscape.js pour le graphe
- Auth et données : Supabase
- Paiement : Stripe Billing + Checkout
- Vidéo : Mux ou Cloudflare Stream
- Hébergement : Vercel
- CMS coach : interface d’administration pour relier les nœuds et vidéos
