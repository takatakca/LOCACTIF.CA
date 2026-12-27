# C5 — 25 décembre 2026 : entités HTML à l'import WooCommerce

2026-12-25, lane C4 : les aria-label de explore/experience suivent maintenant la langue (PR fix/c4-aria-labels-20261225). Prochaine action : confirmer la CI smoke sur main après fusion. #4 (client hold) reste au propriétaire.

- Base : `main` 433122c2b7fbd75e3b585817a8b9ff68fcaeb95f, aucune PR ouverte. Réclamation : note Drive « LANE C5 — CLAIM takatakca/LOCACTIF.CA ».
- Défaut : `&amp;`, `&#8217;`, etc. restaient dans les noms, descriptions et catégories importés (affichés tels quels, le texte passant par `textContent`).
- Correctif : `plainText` dans `site/catalog-utils.mjs` (balises retirées, puis un seul décodage). Test ajouté ; `npm run check` 45/45.
- Effet visible actuel : aucun, `site/catalog.json` est vide. Domaine `locactif.ca` (issue #4), DNS et `noindex` inchangés.
- Suite : preuve du déploiement Vercel dans la PR (statut + SHA-256 des fichiers publics contre `main`).

— signé : Claude Sonnet 5.6, lane C5 @ Claude cloud · 2026-12-25 16:12 EST

---

# Rotation handoff — 11 décembre 2026, 09 h 15 HNE

**Projet retenu pour la rotation :** `takatakca/LOCACTIF.CA`. Le dépôt a été confirmé dans la liste des 95 dépôts accessibles du compte GitHub, public, non archivé, avec droits de lecture/écriture. Son nom ne fait pas partie de la liste d'exclusion de la rotation. Le dépôt `deli-aden-online` a également été écarté conformément à l'interdiction Délices d'Aden.

**Revue GitHub :**
- Branche : `main`; SHA examiné avant cette note : `e270c0f0601bb5a3373881570b2a51c53b216514` (6 décembre).
- PR #1 et #2 : fermées et fusionnées ; aucune PR ouverte lors de la revue.
- CI principale : [run 47668163302](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47668163302), SUCCESS sur ce SHA.
- Audit public de la source : [run 47981350979](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47981350979), FAILURE intentionnelle du contrôle de santé le 8 décembre. Les journaux indiquent `ENOTFOUND` pour apex/www et CIRA RDAP `client hold`; ce résultat ne doit pas être maquillé en CI verte.
- Issue de suivi existante : [P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4), laissée ouverte.

**Vitrine et données :** le catalogue `site/catalog.json` est toujours vide (`items: []`), sans offres synthétiques. La dernière CI principale atteste le succès des validations et du smoke HTTPS de l'alias Vercel ; elle ne prouve ni le rétablissement du domaine commercial ni le fonctionnement d'une réservation/paiement. Une tentative HTTP directe depuis l'environnement d'exécution ChatGPT le 11 décembre n'a pas pu résoudre les hôtes testés, y compris l'alias Vercel ; ce test local est donc non concluant et ne remplace pas les journaux GitHub Actions.

**Concurrence — contrôle documentaire du 11 décembre :** les pages officielles de [GetYourGuide — Montréal](https://www.getyourguide.com/pointe-a-calliere-museum-l89438/) et de [Viator — Montréal](https://www.viator.com/en-CA/Montreal/d625) exposent un catalogue concurrent actif, avec filtres et informations de réservation, prix/durée et avis selon les offres. Le comparateur LOCACTIF ne doit afficher que des offres réelles validées ; en l'absence de catalogue, il reste masqué.

**Actions de cette reprise :** revue dépôt, issue, PR, CI, audit public, catalogue et repères concurrentiels ; aucune modification de code fonctionnel, aucun déploiement manuel, achat, paiement, contact externe, reset ou changement DNS. Cette note est documentaire uniquement. Reprendre les actions métier selon `docs/TASK_QUEUE.md` et l'issue P0 #4 lorsque les conditions d'accès/autorisation seront réunies.

**Accès Drive :** aucune modification Drive n'a été exécutée dans cette session ; le connecteur Google Drive est déclaré `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`.

---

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

---
# RELÈVE SUCCESSOR — 14 décembre 2026, 08 h 20 HNE

## Sélection et périmètre
Le chantier FESTIICE n'a pas été touché : GitHub montre les PR #5 et #6 ouvertes et les notes de relève identifient la PR #5 comme chantier actif. Pour éviter le doublon demandé, cette passe est exécutée sur le dépôt indépendant `takatakca/LOCACTIF.CA`. Aucune modification n'est faite à FESTIICE.

## État relu avant écriture
- `main` confirmé : `6cb8a997f0bef1f1d834361ca574d08aad4247a7` (11 décembre).
- Aucune PR ouverte avant cette passe; issues #4 (P0 registrar/DNS) et #5 (contrat listing/réservation) ouvertes.
- Dernière CI principale disponible : run [48801089979](https://github.com/takatakca/LOCACTIF.CA/actions/runs/48801089979), SUCCESS sur le SHA main ci-dessus (11 décembre).
- Dernier audit public source disponible : [47981350979](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47981350979), FAILURE attendue le 8 décembre; aucun audit plus récent dans les dix derniers runs consultés.
- `site/catalog.json` relu : `items=[]`, `imported_at=null`, `source_origin=https://locactif.ca`.
- `WORKLOG.md` n'existe pas dans l'arbre actuel; la relève est tenue dans ce fichier et dans `docs/TASK_QUEUE.md`.
- Les tentatives de lecture HTTP directe de locactif.ca, www, de l'alias Vercel et de CIRA RDAP via l'outil web ont été refusées par l'environnement. Cela est **non concluant**, pas une nouvelle preuve de panne ou de disponibilité.

## Trois volets indépendants exécutés sur une branche isolée
1. **Devise ISO 4217** : le code n'acceptait qu'une expression régulière de trois lettres; des valeurs inconnues comme `ZZZ` pouvaient donc passer. Ajout d'une liste stable de codes reconnus partagée par normalisation, schéma et tri; un produit avec code inconnu est rejeté au lieu de devenir une offre publiée sans prix. Test ajouté.
2. **Changement d'origine du catalogue** : la protection précédente ne s'appliquait que si l'ancien catalogue contenait des items. Le garde exige maintenant `CONFIRM_CATALOG_ORIGIN_CHANGE=true` pour toute migration d'origine, même si le catalogue courant est vide. Le CLI transmet ce consentement explicite; test ajouté.
3. **Contrat métier** : création de `docs/LISTING_BOOKING_CONTRACT.md`, brouillon non approuvé décrivant listing, provenance, devise, disponibilité, devis, réservation, tenant, idempotence, confidentialité et critères d'acceptation. Aucun endpoint ni flux transactionnel n'est prétendu existant.

## Publication et vérification
- Branche isolée : `fix/catalog-guards-and-booking-contract-20261214`, basée sur le SHA main confirmé ci-dessus.
- Les changements ne sont pas sur `main`, ne sont pas déployés et ne sont pas LIVE. CI de la PR à venir; ne pas annoncer les corrections comme livrées en production.
- Les tests automatisés visés sont `npm run check` (syntaxe, validation du catalogue et suite Node). Les résultats seront consignés après le contrôle GitHub Actions.

## Blocages externes inchangés
- Issue #4 : `clientHold`/DNS et intervention du registraire; aucun accès au panneau, paiement, renouvellement, contact ou modification DNS effectué.
- WordPress/WooCommerce : DocumentRoot, sauvegardes fichiers+DB, commandes/abonnements et source API non retrouvés; aucune écriture/import.
- Vercel : autorisation API fournisseur 403 dans les relevés précédents; aucune preuve READY fournisseur récente.
- TAKATAK Auth, contrat fournisseurs, disponibilité, réservation, PSP et politique de taxes/remboursements non approuvés.

Aucun merge, déploiement, achat, paiement, email, envoi externe, reset, déconnexion, changement de compte ou modification de production. Le statut global reste **NON LIVE / NON TERMINÉ**.

## VÉRIFICATION APRÈS CORRECTION — 14 décembre 2026, 08 h 36 HNE
- PR [#6](https://github.com/takatakca/LOCACTIF.CA/pull/6) ouverte en brouillon, base `main` à `6cb8a997f0bef1f1d834361ca574d08aad4247a7`, tête vérifiée `220f1b66afe258c95c5700508fde4fc9cafd759b`.
- Première CI [49298505112](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49298505112) en échec : expression de séparation de la liste ISO mal échappée; le journal a identifié les assertions affectées.
- Correctif appliqué dans `site/catalog-utils.mjs` (séparation déterministe par espace), puis relecture de la branche.
- CI fraîche [49298724157](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49298724157) SUCCESS sur le SHA exact `220f1b66...`; job `validate` SUCCESS, `npm run check`, 44 tests réussis / 0 échec. Les jobs `smoke` et `publish` sont SKIPPED sur l'événement pull_request.
- La PR reste DRAFT et NON fusionnée; `main` est inchangé. Aucun déploiement ni contrôle HTTP public frais n'a été obtenu dans cette passe. Les corrections sont **CI-VALIDÉES SUR BRANCHE, PAS LIVE**.
- Les blocages #4 (registrar/DNS), WordPress/sauvegardes, Vercel fournisseur, contrats Auth et réservation restent ouverts.

## RECONTRÔLE FINAL APRÈS MISE À JOUR DES NOTES — 14 décembre 2026, 08 h 37 HNE
- Tête actuelle de la branche (après synchronisation des notes) : `ccfb2fb7d31ad590956f9cd2fc07589865e4dfaa`.
- CI [49299071839](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299071839) SUCCESS sur cette tête exacte; job `validate` SUCCESS, `npm run check`, 44 tests réussis / 0 échec. `smoke` et `publish` SKIPPED pour le pull_request.
- PR [#6](https://github.com/takatakca/LOCACTIF.CA/pull/6) toujours DRAFT / OPEN / NON MERGÉE; base `main` `6cb8a997f0bef1f1d834361ca574d08aad4247a7` inchangée.
- Ce contrôle confirme le code et les notes de la branche uniquement; aucun octet de production n'a été modifié ni contrôlé par ce run.

## RÉCONCILIATION DE LA RÉGRESSION DE BRANCHE — 14 décembre 2026, 08 h 40 HNE
- Après la mise à jour des notes par arbre Git, le commit documentaire `09e3112` avait été construit sur un arbre de base antérieur et a réintroduit l'ancienne expression `split(/\\s+/)`; la CI [49299308868](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299308868) a correctement échoué (38/44 tests). Aucun changement n'a atteint `main`.
- Correction réappliquée directement sur la branche via le commit `7e79caab8ce0b6e9d184fbe76f211b2164450c6c`; lecture de la source confirmant `.split(" ")`.
- Revalidation fraîche [49299495478](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299495478) SUCCESS sur ce SHA exact; `validate` SUCCESS, 44 tests réussis / 0 échec. `smoke` et `publish` SKIPPED sur pull_request.
- La PR #6 demeure DRAFT, non fusionnée; `main` demeure `6cb8a997f0bef1f1d834361ca574d08aad4247a7`. CI-VALIDÉ SUR BRANCHE, PAS LIVE.

## 26 décembre 2026 · Suivi de la PR 8

Le contrôle proposé exige la révision Git complète avant et après les 18 fichiers publics, y compris `404.html`. Pour la procédure et les deux racines de construction, voir `docs/DEPLOYMENT.md`. Confirmer la prévisualisation et les contrôles sur la tête exacte avant fusion, puis le SHA servi contre la branche principale après livraison. Aucune bascule commerciale. Conserver le catalogue et les règles d’indexation.

Signé KLEAN · ChatGPT · Écran 4
