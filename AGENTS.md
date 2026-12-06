# DIRECTIVES PRIORITAIRES — 5 décembre 2026

**LIVE seulement.** Vérifier `main`, les notes Google Drive et les réponses HTTPS réelles. Aucun achat, renouvellement, paiement, message externe ou prise de contact tiers sans **oui explicite de Matt par item**. Ne pas inventer un environnement staging comme preuve de production ; ne jamais utiliser de données clients dans les tests ni de produits synthétiques sur le site.

L'incident registrar [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4) reste P0 : le registre CIRA renvoie `client hold`; `locactif.ca` ne résout plus. Le pipeline `source-audit.yml` **doit échouer** en présence de DNS/Store API indisponible ou de hold registre (l'échec signifie panne LIVE détectée, non erreur CI du prototype). La CI `site.yml` doit au contraire valider indépendamment les assets de l'alias Vercel, sans masquer le domaine commercial en panne. Conserver WordPress, données historiques, DNS et `noindex`.

---

## Reprise prioritaire — 5 décembre 2026
Lire d'abord [l'issue P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4) et `docs/AGENT_HANDOFF.md`. Le registre CIRA annonce `client hold` et les deux noms `locactif.ca` ne résolvent pas ; les anciens 403/404 Apache datent d'octobre et ne représentent plus le dernier état. **Aucun changement Git, DNS ou Vercel ne réactive `client hold`**. Vérifier l'accès au registraire et préserver les WordPress/DB historiques. `site/catalog.json` demeure vide ; ne pas fabriquer d'offres.
La CI vérifie désormais 17 fichiers publics par hash SHA-256 contre `main`. La connexion Vercel aux déploiements est à réautoriser (403 scope d'équipe) ; ne pas annoncer READY fournisseur sans nouvelle preuve.
# AGENTS — LOCACTIF.CA

## Reprise obligatoire
1. Lire `docs/WORDPRESS_RECOVERY.md` et `docs/SOURCE_AUDIT.md` puis `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DECISIONS.md` et `docs/DEPLOYMENT.md`.
2. Comparer le SHA documenté avec `git rev-parse HEAD` et GitHub `main`; contrôler les commits, PR et issues avant toute écriture.
3. Conserver les modifications des autres agents. Ne jamais forcer une branche.
4. Exécuter `npm run check` et vérifier le workflow Actions avant de considérer une modification comme fonctionnelle.
5. Mettre à jour les fichiers de relève après les changements et préciser la prochaine action exécutable.

## Architecture confirmée
- Le service actuellement implémenté est un front statique FR/EN de découverte d'expériences locales (accueil, explorer, fiche, favoris locaux) sans base de données, paiement ou système d'authentification. Le catalogue est vide tant que la source WordPress/WooCommerce historique n'est pas vérifiée.
- Code publié : `site/`. Test/CI : Node.js, sans dépendance tierce. L'hébergement Git est lié à Vercel (`locactif-ca`).
- Configuration Vercel versionnée dans `vercel.json` avec `outputDirectory: site`, **mais** le projet Vercel lié a sa racine active dans `site/` : c'est `site/vercel.json` qui contrôle effectivement les headers publics. Garder les deux politiques identiques (test automatique).
- Catalogue importé par remplacement atomique et revue de pertes via `scripts/catalog-publish.mjs` ; catalogue vérifié via `npm run verify:catalog` ; CI teste `npm run check` et le site HTTP réel sur l'alias Vercel via `scripts/smoke.mjs`.
- GitHub Pages est optionnel, désactivé si `ENABLE_GITHUB_PAGES` n'est pas `true`.

## Contraintes
- LOCACTIF est orienté vers la découverte et réservation d'activités locales. Les spécifications complètes (créneaux, prix, marchands, paiements) et les API WordPress ne sont pas confirmées ; ne rien inventer.
- Les futures intégrations à GROUPE TAKATAK utilisent l'identité centrale TAKATAK et des droits explicites par produit/entreprise ; aucun système d'identité parallèle.
- Ne jamais exposer de secrets ni ajouter de données fictives présentées comme de vraies données.
- Ne pas modifier le DNS `locactif.ca` sans preuve de propriété, de destination et de disponibilité du contenu attendu.
- Ne pas retirer `noindex` tant que le site public final n'est pas approuvé.
- Éviter toute modification côté hébergeur sans vérification préalable du projet et du périmètre.
