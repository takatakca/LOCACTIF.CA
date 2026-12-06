# RELÈVE ACTUELLE — LOCACTIF.CA — 5 décembre 2026, 23 h (HNE)

**Source de vérité :** GitHub `main` et les notes Drive existantes ; préserver l'historique ci-dessous. Dernier SHA de **code** validé avant cette relève : `e8dbf53d6e0f5cc994a6e7d2affa122a340cc786`. La SHA exacte du commit documentaire ultérieur doit être relue dans GitHub.

**Mission exécutée :** correction du monitoring LIVE qui retournait vert alors que le domaine était suspendu. `scripts/source-audit.mjs` classifie séparément DNS, accueil HTTP et vraie Store API WooCommerce; son statut de sortie devient non nul lorsque l'origine ne fonctionne pas. `scripts/domain-rdap.mjs` distingue `client hold`/`server hold` d'une simple période auto-renouvelée et échoue sur hold/état inconnu. `.github/workflows/source-audit.yml` exécute la sonde CIRA même si la sonde WordPress échoue, suit les changements des scripts et conserve uniquement les droits `contents: read`. Nouveaux tests `scripts/source-health.mjs`, `tests/source-health.test.mjs` et tests RDAP additionnels, `package.json` ajusté.

**Preuves LIVE :**
- GitHub [validation + smoke `47606620860`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) = **SUCCESS**, `validate` et `smoke` verts sur `e8dbf53`. Le smoke compare 17 fichiers publics de https://locactif-ca.vercel.app au checkout du SHA Git (ne prouve pas les réservations).
- GitHub [audit LIVE de l'origine `47606620907`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) = **FAILURE attendue et réelle** : apex + www `ENOTFOUND`, accueil et Store API inaccessibles ; CIRA RDAP `client hold`, `auto renew period`, échéance administrative `2027-11-03T23:44:59Z`.
- Vercel `list_deployments` reste **403 sur le scope d'équipe** ; aucune déclaration READY/API/alias provider sur le nouveau SHA. Les **octets publics**, eux, sont bien vérifiés par GitHub Actions.
- Google Drive, « Liste maître des domaines clients MochaHost », dernière revue de portail datée du 3 novembre : `locactif.ca` actif alors, date commerciale `14/12/2026`; l'état CIRA de décembre est plus récent et prioritaire pour DNS.

**Blocage P0 actuel :** [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4) — registrar doit expliquer et lever `client hold`. La période auto-renouvelée ne prouve aucun paiement. Puis restaurer/récupérer l'ancien WordPress et ses sauvegardes/transactions avant tout changement d'hébergement. Contrat OIDC TAKATAK tenant-scoped encore non vérifié ; aucune réservation ou paiement réel. `site/catalog.json` reste vide intentionnellement.

**Règles propriétaire :** LIVE uniquement ; aucun environnement de test présenté comme production ; aucun achat, renouvellement, changement DNS, message à MochaHost/registraire/client ou autre envoi externe sans **oui explicite de Matt, par item**. Les commits GitHub pour le dépôt et lectures publiques de diagnostic sont les seules actions techniques effectuées ici. Pas de secrets dans les notes, pas de force push.

**Accès nécessaires :** panneau officiel du registraire (réactivation par personne autorisée), accès lecture MochaHost au DocumentRoot/backup fichiers+DB et commandes WooCommerce/YITH, contrat central TAKATAK Auth product=locactif, autorisation équipe Vercel pour l'API des déploiements.

**Prochaine action exacte :** vérifier l'état de l'[issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4), faire constater au registraire la cause de `client hold` **sans contact externe ni paiement non autorisé** ; lorsque le domaine résout, relancer le workflow read-only et vérifier une Store API réelle, puis inventorier les sauvegardes et commandes avant import. Ensuite, seulement avec contrat approuvé, intégrer l'identité TAKATAK, les créneaux, réservations, paiements et permissions, sans fausse donnée.

---
# Relève prioritaire — 5 décembre 2026

**Dépôt :** `takatakca/LOCACTIF.CA`, publication `main`. **Dernier commit technique vérifié :** `b9ff53637e5a5d7426f3260432e71e84b34ea20c` ; GitHub CI `47593883643` SUCCESS (`validate` + smoke HTTP avec intégrité SHA-256 de 17 fichiers). Audit `47593883680` exécuté avec succès, **mais domaine en panne**.

**Tâche terminée :** ajout de `scripts/live-integrity.mjs` et ses tests, `scripts/domain-rdap.mjs` et ses tests, surveillance GitHub hebdomadaire read-only dans `source-audit.yml`. Les 17 fichiers publics correspondent exactement au code checkout de la branche Git. Tous les produits restent absents du catalogue publié.

**Incident P0 et tâche en cours :** [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4). L'audit du 5 décembre (20 h 36 EST, [preuves](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883680)) montre `locactif.ca` et `www.locactif.ca` en `ENOTFOUND`. RDAP officiel CIRA renvoie `client hold`, `auto renew period`, expiration administrative `2027-11-03T23:44:59Z` et NS `ns1`–`ns4.mysecurecloudhost.com`. **Le client hold bloque la publication DNS au registre : intervention chez le registraire nécessaire.** L'état Apache 403/404 d'octobre ne décrit plus l'incident actuel. Date MochaHost relevée le 3 novembre : `14/12/2026` ; avis plus ancien `03/11/2026` : ne pas assimiler à la date CIRA ou à une preuve de paiement.

**Déploiement :** https://locactif-ca.vercel.app répond en HTTPS, smoke + 17 empreintes SHA-256 réussis. Le connecteur Vercel `list_deployments` renvoie 403 d'autorisation pour `takatakcas-projects`. **READY fournisseur et SHA de déploiement via API non revérifiés dans cette session**. Accès Vercel à réautoriser dans le panneau, sans secrets transmis.

**Accès requis :** compte du registraire autorisé pour résoudre `client hold`; ensuite accès en lecture aux chemins DocumentRoot, sauvegardes fichiers+DB et logs de l'ancien WordPress/WooCommerce; enfin contrat TAKATAK Auth discovery/JWKS/PKCE, audience LOCACTIF et entitlements/tenant côté serveur. Aucune modification de DNS, WooCommerce, paiement, données clients ni sauvegarde.

**Fichiers modifiés :** `scripts/live-integrity.mjs`, `tests/live-integrity.test.mjs`, `scripts/smoke.mjs`, `scripts/domain-rdap.mjs`, `tests/domain-rdap.test.mjs`, `package.json`, `.github/workflows/source-audit.yml`, docs de relève et statuts.

**Actions exactes à la reprise :** (1) vérifier SHA actuel `main`, dernière CI/smoke, puis lire issue #4 ; (2) faire lever `client hold` par le registraire après confirmation de la cause, et vérifier que DNS apex/www redevient accessible ; (3) retrouver l'ancien WordPress et ses commandes/sauvegardes avant tout changement d'hébergement ; (4) inspecter uniquement la Store API autorisée, importer catégories approuvées ; (5) relier TAKATAK Auth et construire réservations/paiements selon un contrat vérifié ; (6) ne déclarer 100 % que quand toutes les transactions réelles sont prouvées. Un workflow GitHub programmé n'est pas un redémarrage de l'agent ChatGPT.

---

# AGENT_HANDOFF — LOCACTIF.CA

**Date :** 16 octobre 2026. **Dépôt :** `takatakca/LOCACTIF.CA`. **Branche de publication :** `main`.

## Dernière tâche terminée
- Ajout de `scripts/catalog-publish.mjs` : revue des suppressions/du changement d'origine, validation avant écriture, mise à jour atomique de `site/catalog.json`.
- Refactorisation de `scripts/woocommerce-import.mjs` pour utiliser cette transaction locale, sans écriture dans le WordPress historique. Tests `tests/catalog-publish.test.mjs` comprenant échec de renommage et conservation du fichier précédent.
- Amélioration du smoke HTTPS : confirmation des modules et assets JS/CSS réellement accessibles en production, au-delà des pages HTML.
- Audit read-only de `locactif.ca` et `www.locactif.ca` : DNS et routes d'origine. Création du runbook `docs/WORDPRESS_RECOVERY.md`.

## État des preuves avant ce commit documentaire
- Dernier commit technique avec vérifications terminées : `59864e54d624a25737867c73d5d7088eb3be9e70`.
- GitHub Actions `38942915068` : **SUCCESS** (`validate` et `smoke`).
- Déploiement Vercel `dpl_4R23MsvrZ71gDMWxVhgJczJQHXcV` : **READY** pour exactement le même SHA.
- Audit historique `38942774369` : `completed/success` = le diagnostic a réussi, **pas** WordPress. Sous GitHub Actions, apex et www pointent vers `209.42.24.127`, NS `mysecurecloudhost.com`, serveur Apache ; `/` 403, `/index.php` et `/wp-login.php` 404, WooCommerce Store API 404.
- **Le commit documentaire courant reçoit un nouveau SHA.** Avant de le déclarer publié, relire `main` et confirmer GitHub Actions/Vercel sur ce nouveau SHA.
- URL Vercel : https://locactif-ca.vercel.app. Domaine commercial `locactif.ca` distinct, **non basculé**.

## Fichiers modifiés durant cette reprise
`scripts/catalog-publish.mjs` (nouveau), `scripts/woocommerce-import.mjs`, `tests/catalog-publish.test.mjs` (nouveau), `package.json`, `scripts/source-audit.mjs`, `scripts/smoke.mjs`, `docs/WORDPRESS_RECOVERY.md` (nouveau), `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DECISIONS.md`, `docs/DEPLOYMENT.md`, `docs/AGENT_HANDOFF.md`, `AGENTS.md`, `README.md`.

## Vérifications et commandes
- GitHub API : main SHA, arbres, PR/issues ouvertes (0/0), GitHub Actions jobs/logs, Vercel deployments et SHA source.
- GitHub Actions `npm run check`, tests de régression d'E/S et `node scripts/smoke.mjs https://locactif-ca.vercel.app` : réussite pour `59864e5`.
- Audit public read-only depuis runner GitHub ; dernière sonde `node scripts/source-audit.mjs` effectuée dans le workflow `38942774369`.
- **Aucun import WooCommerce réel** ni aucune modification du DNS/WordPress/commandes/clients. Les produits des tests sont des fixtures locales non publiées.

## Blocages actuels
1. Origine WordPress : `403` racine et `404` fichiers PHP/Store API. Le **DocumentRoot réel**, les sauvegardes et la base WooCommerce nécessitent des accès au panneau d'hébergement autorisé. La dernière IP publique n'est pas une preuve de propriétaire ou d'emplacement de la DB.
2. Contrat TAKATAK Auth, entitlements produit LOCACTIF, isolation entreprises vérifiée côté serveur : non disponibles dans ce repository.
3. Créneaux, réservations, commandes, paiements, abonnements, remboursements et administration : non implémentés. **Le produit n'est pas achevé.**
4. Domaine commercial non migré. Renouvellement signalé pour le **3 novembre 2026** ; statut de registraire à vérifier.

## Accès nécessaires (sans partager de secrets)
- Lecture du panneau d'hébergement du site WordPress historique, chemins des domaines, état de backups fichiers+DB et WordPress Store API vérifiée.
- Contrat technique d'identité TAKATAK autorisé : issuer, audience, droits `product=locactif`, tenant isolation, API et flux de réservation.

## Tâche en cours et prochaine action exacte
1. Vérifier `main`, CI complète et Vercel READY **pour le SHA documentaire de cette session** ; corriger tout échec avant de conclure.
2. Avec accès autorisé à l'hébergement historique, relever DocumentRoot, confirmer présence de `index.php`/`wp-content`, sauvegardes et logs Apache ; consulter `docs/WORDPRESS_RECOVERY.md`. **Ne pas écraser WordPress ni déplacer les DNS.**
3. Une fois une véritable origine WooCommerce disponible, lancer **d'abord** `LOCACTIF_WP_STORE_BASE_URL=https://ORIGINE_APPROUVEE npm run inspect:catalog` ; confirmer les catégories et règles de réservation ; importer les **vraies** offres selon les protections existantes.
4. Ajouter TAKATAK Auth/entitlements et les réservations réelles seulement après vérification du contrat et de l'isolation côté serveur. Reprendre QA mobile et transactionnelle.

## Préservation
Ne jamais forcer les pushs ni créer d'offres fictives. Seules les opérations en cours de session sont exécutées ; le prompt seul ne redémarre pas un agent. Cette relève est suffisante pour une reprise guidée par un orchestrateur externe autorisé.
