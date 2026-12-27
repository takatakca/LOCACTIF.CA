## Vérification additionnelle — 6 décembre 2026, 10 h 40 HNE

**Évolution LIVE livrée :** comparateur bilingue d'au plus **trois offres réellement importées** dans Explorer, sélection et retrait accessibles depuis les fiches de liste, comparaison côté navigateur des noms, catégories, descriptions et prix publiés, liens sortants vers l'origine officielle uniquement. Aucune comparaison de notes, durée, calendrier, conditions d'annulation ou réservation n'est affichée si l'information n'existe pas. Le comparateur demeure caché tant que `site/catalog.json` ne contient aucune offre.

**Commits :** `52e3b7d93b108a27cf5431f1005a587eec986142`, correctif final des descriptions et liens sortants `857f8210a54ea54464e1d5fea62b995acfadacbd`. CI [47668073872](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47668073872) **SUCCESS**, `validate` et `smoke` sur les 17 fichiers HTTPS exacts. **Aucune vente ou réservation réelle effectuée** ; aucune donnée fictive publiée.

**État officiel du domaine (dernier audit read-only du 6 décembre à 10 h 35 HNE) :** [run 47606620907 tentative 2](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907/attempts/2) **FAILURE** : `client hold` CIRA, `ENOTFOUND` sur apex et www ; source WooCommerce injoignable. L'avis MochaHost du 14 novembre donne date expirée `03/11/2026` avec auto-renouvellement `N`. Les factures et la réactivation nécessitent un constat propriétaire et **son oui pour chaque achat/contact**.

**Preuves et comparaison :** [benchmark GetYourGuide](COMPETITOR_GETYOURGUIDE_2026-12-06.md), [issue P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4), note Drive du 6 décembre « LOCACTIF — Finalisation LIVE, concurrence et blocages » dans `00 — Opérations TAKATAK`. En dépit des améliorations, **statut métier : NON 100 %** sans WordPress, vraies offres, TAKATAK Auth, disponibilité/commandes/paiements et remise en service du domaine.

---
# MISE À JOUR FINALISATION — 6 décembre 2026

**Ordre propriétaire « MODE FINALISATION » lu.** Tous les changements qui peuvent fonctionner sans les accès du registraire, les sauvegardes WordPress, un contrat central TAKATAK Auth et des règles métier réelles doivent être livrés sur la vitrine LIVE. Le mot « 100 % » est réservé à une mise en service transactionnelle prouvée ; il n'est **pas** atteint aujourd'hui.

**Dernier code vérifié :** commit `d31bb5011e76272f631759b4041f7679ef39c4db` (après `3c98303`), CI GitHub [47667580543](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47667580543) **SUCCESS** (`validate` et `smoke` HTTPS : 17 fichiers du site Vercel égaux à leur source). Publication provider API Vercel encore **403**, aucune preuve READY fournisseur contemporaine. Domaine commercial toujours en `client hold` lors de [l'audit 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) (non testé à nouveau dans cette note).

**Concurrent direct unique analysé : GetYourGuide**, sources site officiel du 6 décembre. Voir [COMPETITOR_GETYOURGUIDE_2026-12-06.md](COMPETITOR_GETYOURGUIDE_2026-12-06.md). LOCACTIF a maintenant un tri bilingue par nom/prix publié, avec aucune comparaison trompeuse entre devises, retour fiche conservant le tri, et date d'import FR corrigée. Aucun inventaire fictif, prix/avis/annulation inventés ou plugin payant.

**Nouvelle preuve fournisseur :** email MochaHost du **14 novembre 2026** concernant `locactif.ca` : « 10 Days Past Due Renewal Reminder 2026-11-03 », `Expiry Date 2026-11-03`, `Autorenew Enabled N`. Le relevé Google Drive datant du 3 novembre donne `14/12/2026`, mais ne prouve pas le renouvellement du domaine ; la situation actuelle d'une facture est inconnue. L'issue [P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4) est actualisée. **Sans un oui de Matt par item, aucun achat, contact externe ou transfert.**

**Ce qui manque pour pouvoir déclarer 100 % :** levée du hold par le registraire, sauvegardes et commandes WordPress/WooCommerce retrouvées, catalogue réel, contrat OIDC TAKATAK product/tenant, disponibilités/réservations/commandes/paiements/annulations, outil opérateur, vérifications live transactionnelles. Ces points demeurent explicitement **BLOQUÉS/NON LIVRÉS**, pas « en cours de déploiement ».

---

# MISE À JOUR LIVE — 5 décembre 2026, 23 h HNE

**Application de préparation :** https://locactif-ca.vercel.app ; [CI/smoke 47606620860](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) SUCCESS pour le commit `e8dbf53d6e0f5cc994a6e7d2affa122a340cc786` : 17 fichiers contrôlés octet par octet en HTTPS. Les fichiers frontend réellement servis correspondent au checkout GitHub `main`.

**Statut fournisseur Vercel :** lecture `list_deployments` renvoie 403 sur le scope `takatakcas-projects` ; sans autorisation rétablie, ne pas prétendre confirmer un READY fournisseur ni la SHA retournée par l'API. **Domaine commercial `locactif.ca` : indisponible** (DNS ENOTFOUND, client hold confirmé CIRA). Aucune modification DNS ni promotion de l'alias vers le domaine commercial.

**Audit indépendant :** [run 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) est **FAILURE à juste titre** pour la source WordPress et CIRA. `scripts/source-audit.mjs` rend désormais un statut d'échec lorsqu'il ne peut pas vérifier DNS, accueil et Store API ; `scripts/domain-rdap.mjs` rend échec pour hold/indéterminé. `source-audit.yml` continue sa lecture du registre même après l'échec de WordPress, sans secret ni écriture fournisseur. Ne pas supprimer ces erreurs pour rendre le workflow artificiellement vert.

**Interdictions opérationnelles :** LIVE uniquement. Sans oui de Matt par item, ne pas payer, renouveler, envoyer un email/message externe, contacter le registraire, modifier DNS/WordPress ni engager une transaction. Première action humaine : lever le `client hold` auprès du registraire, [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4), puis vérifier les sauvegardes WooCommerce/WordPress avant toute bascule.

---
# Note de déploiement — 5 décembre 2026

- `https://locactif-ca.vercel.app` fonctionne : le job GitHub Actions [`47593883643`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883643) a réussi le smoke et la comparaison SHA-256 des **17 fichiers publics** avec les sources de `main` au commit `b9ff53637e5a5d7426f3260432e71e84b34ea20c`. Il ne s'agit **pas** d'une validation de transactions.
- Le connecteur Vercel `list_deployments` répond **403 forbidden** sous scope `takatakcas-projects` dans cette session. La réautorisation par consentement d'équipe est nécessaire pour attester un nouveau statut fournisseur `READY` ; ne pas inventer une preuve de SHA Vercel.
- **Incident commercial P0 :** `locactif.ca` est `client hold` au registre CIRA et `ENOTFOUND` côté DNS selon [`47593883680`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883680). L'ancien site WordPress n'est pas servi. Voir [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4). Ce n'est **pas** résoluble par un redéploiement Vercel.
- Une sonde RDAP + HTTP **lecture seule** tourne chaque lundi 14:37 UTC pour suivre le statut ; pas d'écriture ni de renouvellement automatique par l'agent.
- Le domaine commercial ne doit pas pointer sur Vercel tant que le site WordPress, les commandes et les sauvegardes ne sont pas inventoriés.

---

# DEPLOYMENT — LOCACTIF.CA

Dernière inspection : 2026-10-15.

## Cible vérifiée par métadonnées
- Repository : `takatakca/LOCACTIF.CA`, branche `main`.
- Vercel project : `locactif-ca` / `prj_w4GSNu30m0PkDrQ0vQ74GSCY5bFj`.
- Vercel accountId : `team_5evutKT6yGLTYxyLNsFfl1eH`.
- URL d'alias connue : https://locactif-ca.vercel.app.
- Avant cette reprise : deployment `dpl_AAgjgd4mXSqY2bwH4uwiYWuK3DKH` READY lié au commit `a3d205dc90deeeed78b9382b13c39ad3268e3759`.
- Aucune preuve de rattachement du domaine officiel `locactif.ca` ; ne pas annoncer qu'il sert ce site.

## Build
Le site est statique, sans compilation. `vercel.json` fixe `outputDirectory` à `site` pour publier la véritable racine (sans exposer README/docs). `site/health.json` est un indicateur HTTP statique ; il ne teste **pas** une API ni la base de données (absentes).

## Déployer
1. Vérifier `main`, les derniers commits et les permissions.
2. Exécuter `npm run check` sous Node >=20.
3. Pousser les changements de façon non destructive sur `main`.
4. Vérifier le run CI GitHub Actions pour le SHA poussé.
5. Vérifier sur Vercel un déploiement READY en production avec `meta.githubCommitSha` identique à `main` et alias `locactif-ca.vercel.app`.
6. Vérifier que `/` retourne une page HTML LOCACTIF, que `/app.js`, `/translations.mjs`, `/styles.css`, `/favicon.svg` et `/health.json` sont servis avec succès ; vérifier aussi le comportement FR/EN et mobile.
7. Si le fournisseur retourne READY mais que les requêtes publiques ne peuvent pas être effectuées, noter « statut fournisseur READY, HTTP non vérifié » et ne pas affirmer que le site est utilisable.

## GitHub Actions
`.github/workflows/site.yml` vérifie le code sur `main` et les PR. GitHub Pages est facultatif : l'activer manuellement dans Settings > Pages, puis définir `ENABLE_GITHUB_PAGES=true`. Ne pas activer Pages par défaut après l'échec de permissions précédent.

## Blocages connus
- L'observation du projet Vercel (liste des déploiements) fonctionne, mais les opérations de logs et de fichiers associées explicitement au scope team retournent **403 Forbidden**. Aucune authentification ne doit être inventée ; corriger la connexion/scope pour ces opérations.
- La navigation HTTP du site depuis les outils de cette session ne donne pas de réponse vérifiable. READY Vercel n'est pas un test HTTP.
- Le domaine officiel `locactif.ca` et les exigences de l'application ne sont pas encore vérifiés.

## Rollback
Utiliser dans Vercel le dernier déploiement marqué READY associé à un SHA connu, seulement en cas d'incident identifié. Ne pas effectuer de force-push et ne pas utiliser le rollback pour masquer des tests en échec.

## Catalogue d'activités (ajout 2026-10-15)
- Pages à vérifier : `/explore.html`, `/explore.css`, `/explore.js`, `/catalog-utils.mjs`, `/catalog.json`, ainsi que `/` et `/health.json`.
- `site/catalog.json` est volontairement vide tant qu'aucune offre WooCommerce réelle n'a été vérifiée. Ce n'est ni une panne ni une preuve de disponibilité de produits.
- Import manuel : `LOCACTIF_WP_STORE_BASE_URL=https://ORIGINE_WP_APPROUVEE npm run sync:catalog`, puis revue des prix, catégories, permaliens, règles de réservation et commit du catalogue.
- Le connecteur n'envoie pas de commandes à WooCommerce et n'effectue aucune réservation ni paiement. Les liens de fiches pointent vers leur boutique HTTPS d'origine ; préserver le WordPress existant jusqu'à un plan de migration approuvé.
- Refaire `npm run check` avant commit. Tester en particulier recherche, catégories, favoris locaux, FR/EN, état vide, sécurité des liens, navigabilité au clavier et disposition mobile.

## Smoke HTTP automatisé ajouté le 2026-10-15
- Script : `scripts/smoke.mjs`.
- Local : `npm run smoke -- https://locactif-ca.vercel.app`.
- Workflow `.github/workflows/site.yml` : job `smoke` après la validation des tests, sur push main ; essais avec délai en attendant la publication Git->Vercel.
- Vérifie réponse HTTP 200, origine HTTPS, en-tête `X-Robots-Tag` noindex, contenu des pages `/`, `/explore.html`, `/experience.html`, fichiers JS/CSS, `/health.json` et schéma de `/catalog.json`.
- La vérification du SHA réel reste celle du **déploiement Git Vercel** (`meta.githubCommitSha`), non de l'URL seule. Le smoke ne doit pas passer pour preuve de réservations ou paiements, qui ne sont pas implémentés.
- Si smoke échoue, lire le journal Actions, diagnostiquer le chemin exact avant de toucher au DNS. Ne pas supprimer le smoke juste pour rendre la CI verte.

## Contrôles publics réellement réussis le 2026-10-15
- SHA produit vérifié : `6973794c74bdcaf6e31948c95392a95132f1bb73`.
- GitHub Actions CI + smoke : run [38792613374](https://github.com/takatakca/LOCACTIF.CA/actions/runs/38792613374), SUCCESS.
- Vercel deployment : `dpl_C22E37SKqHE8y1kBRGQzBMTxCdXA`, production READY sur ce SHA.
- `cleanUrls=false` dans `vercel.json`. Ne **pas** réactiver `cleanUrls` sans changer tous les liens `.html`, la stratégie de dev local et les tests.
- Le smoke a réellement relevé `X-Robots-Tag` absent en réponse ; la validation alternative des balises HTML noindex et du fichier robots a réussi. Les autres headers doivent être audités avant finalisation sécurité.
- Sonde historique [38792613363](https://github.com/takatakca/LOCACTIF.CA/actions/runs/38792613363) : domaine apex/www DNS disponible, accueil HTTP 403, WordPress REST HTTP 404 et WooCommerce Store API HTTP 404. Ce n'est pas une source importable : voir `docs/SOURCE_AUDIT.md`.

## Import sécurisé (mise à jour 2026-10-15, session suivante)
1. Confirmer l'instance WordPress **correcte** avant de renseigner `LOCACTIF_WP_STORE_BASE_URL`. Dernier audit apex et www : 403/404 ; aucune importation réelle possible sur ces URL en l'état.
2. `LOCACTIF_WP_STORE_BASE_URL=https://ORIGINE_APPROUVEE npm run inspect:catalog` : consultation **sans écriture**, affiche uniquement le nombre et les IDs/noms de catégories.
3. Approuver les catégories d'activités et exécuter `LOCACTIF_WP_STORE_BASE_URL=https://ORIGINE_APPROUVEE LOCACTIF_CATEGORY_IDS=12,34 npm run sync:catalog`.
4. Le programme rejette : HTTP anormal, redirections, MIME JSON invalide, réponses mal formées, doublons et plus de 500 produits potentiels. Les produits hors catégorie/hors stock et les fiches malformées ne sont pas importés.
5. Une suppression supérieure à 50 % par rapport au catalogue présent est refusée ; `CONFIRM_CATALOG_SHRINK=true` exige une vérification humaine de la source et des exclusions. `ALLOW_EMPTY_CATALOG=true` ne s'utilise qu'après approbation d'un catalogue vide.
6. `npm run check` inclut validation de `site/catalog.json` et tests de l'import avec données de test **isolées**, qui ne sont jamais publiées.
7. Examiner les permaliens, catégories, prix, règles et durées avant de committer le catalogue réel puis vérifier CI et smoke HTTPS. L'API publique ne prouve pas que des créneaux sont disponibles.
8. Les pages `explore.html` et `experience.html` annoncent la date du dernier import lorsqu'elle existe ; absence d'horaires ou transaction locale demeure explicite.

Les réponses publiques de Vercel ne comportaient pas l'en-tête `X-Robots-Tag` lors du dernier audit malgré `vercel.json` ; ne pas retirer les balises HTML `noindex` et `robots.txt`. Il reste nécessaire de comparer les en-têtes réels à la configuration.

## Résolution de la configuration active (2026-10-15/16)
- Projet Vercel `locactif-ca` : racine effective du projet Git = `site/`. La seule présence du fichier à la racine Git `vercel.json` **ne suffit pas** pour les en-têtes HTTP de ce projet.
- Nouveau `site/vercel.json` : règles actives pour tous les chemins et règles explicites pour `/`, `/explore.html` et `/experience.html`. Le fichier `vercel.json` principal conserve la politique équivalente, avec `outputDirectory: site` pour la compatibilité du dépôt racine.
- `tests/deployment.test.mjs` compare les règles des deux fichiers et exige `frame-ancestors 'none'`.
- Commit `f868b7f31bac2b28c82f207eac42216161c8d9a9` : contrôle de code et smoke HTTPS `38844937710` **SUCCESS**. Journal du job smoke `116793247261` : réponse réelle contenant `X-Robots-Tag=noindex, nofollow`, `X-Content-Type-Options=nosniff`, `X-Frame-Options=DENY`, `Referrer-Policy`, `Permissions-Policy` et `Content-Security-Policy`.
- Le marqueur temporaire `X-Locactif-Config` a été retiré. Les routes 404 utilisent maintenant `site/404.css` externe pour respecter `style-src 'self'`.
- Ne pas supprimer les tests d'en-têtes pour rendre une publication artificiellement verte. Une erreur indique un changement de racine Vercel, une régression du fichier de configuration ou une divergence HTTP à expliquer.

La mention antérieure d'en-têtes absents correspond à **l'état avant correction** ; la politique vérifiée à partir du commit indiqué ci-dessus la remplace.

## Mise à jour vérifiée du 16 octobre 2026

- Projet Vercel et branche inchangés : `locactif-ca` / `main`. La racine Vercel active reste `site/` ; ne pas perdre `site/vercel.json`.
- Commit fonctionnel `59864e54d624a25737867c73d5d7088eb3be9e70` : GitHub Actions CI/smoke run `38942915068` `completed/success` ; Vercel `dpl_4R23MsvrZ71gDMWxVhgJczJQHXcV` READY sur exactement le même SHA.
- `scripts/smoke.mjs` contrôle dorénavant les dépendances JS chargées par le navigateur : `/catalog-utils.mjs`, `/catalog-schema.mjs`, `/translations.mjs`, ainsi que les feuilles de style et le favicon.
- Nouvel import sûr : `scripts/catalog-publish.mjs` et tests de restauration après erreur. Le catalogue est écrit atomiquement dans `site/catalog.json` ; l'ancien catalogue doit être présent, valide et protégé des écrasements dangereux.
- Audit historique indépendant `38942774369` (source `f04ef4f`) : DNS `209.42.24.127`, NS `ns1`–`ns4.mysecurecloudhost.com`, Apache, 403 racine, 404 fichiers WordPress. Voir `docs/WORDPRESS_RECOVERY.md`.
- Ne jamais assimiler le `health.json` statique à une preuve de fonctionnement du système WordPress ou TAKATAK.

## Preuve de révision du site statique

La construction Vercel écrit `/revision.txt` depuis `VERCEL_GIT_COMMIT_SHA` uniquement. La racine du projet peut être `site/` (commande autonome) ou le dépôt (sortie `site/`). Le marqueur contient exactement 40 caractères hexadécimaux minuscules, sans saut de ligne. Aucun SHA par défaut. Une révision absente ou invalide ou un fichier déjà présent bloque la construction. Ne jamais ajouter ce fichier à Git.

Sur la branche principale, `npm run smoke` compare la révision servie à `GITHUB_SHA` avant et après la vérification des 18 fichiers publics. En local, utiliser une copie propre du commit attendu sans variable `GITHUB_SHA`. Vérifier que la branche principale pointe encore sur ce commit après le test. Une redirection, une révision différente ou un fichier divergent invalide la preuve. Si la prévisualisation ne produit pas le marqueur, vérifier le rattachement Git et la disponibilité des variables Git de construction avant de fusionner.

Cette preuve vaut uniquement pour la cible testée. Le catalogue, la reprise WordPress et la suspension du domaine commercial restent des contrôles distincts. Conserver le blocage de l’indexation.
