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

# ACTUALISATION — LOCACTIF.CA — 5 décembre 2026, 23 h HNE

**Statut LIVE du site commercial : INDISPONIBLE.** L'audit [47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) **échoue à dessein** : DNS apex et www `ENOTFOUND`, source WordPress et Store API non accessibles ; CIRA indique `client hold` et `auto renew period`. La panne est au registre/délégation DNS, non réparée par Vercel. Voir [issue P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4).

**Statut LIVE du socle Vercel indépendant : VALIDÉ PAR HTTP.** Commit technique `e8dbf53d6e0f5cc994a6e7d2affa122a340cc786` ; [CI 47606620860](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) **SUCCESS**, tests + smoke HTTPS, empreintes exactes des 17 assets. La lecture du statut fournisseur Vercel reste bloquée par un 403 de scope, donc aucun READY fournisseur récent attesté.

**Corrections :** audit WordPress fail-closed lorsque DNS, accueil ou Store API indisponibles ; audit CIRA fail-closed sur hold/indéterminé, avec exécution même après échec HTTP ; tests nouveaux. Aucune offre, réservation ou transaction fictive publiée. Les notes Google Drive ont été consultées : dernière confirmation MochaHost du 3 novembre indiquait `14/12/2026`, non équivalente à l'expiration auto-renouvelée CIRA `03/11/2027`.

**Objectif 100 % non atteint :** réactivation du domaine par le registraire, préservation WordPress/commandes/abonnements, source réelle WooCommerce, TAKATAK Auth et autorisations serveur, créneaux, paiements et support restent bloqués/non construits. Ne pas changer DNS ni envoyer de message externe sans consentement explicite par action.

---
# Actualisation au 5 décembre 2026

**LOCACTIF n'est pas achevé.** La vitrine FR/EN, recherche/favoris locaux et fiches de catalogue sont fonctionnelles sur l'alias Vercel, mais le catalogue est vide, sans réservation, paiement, admin, ni identité TAKATAK vérifiée.

**Incident principal P0 :** [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4). Audit GitHub Actions [`47593883680`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883680) : domaine apex et www en `ENOTFOUND`. Registre CIRA : `client hold` + `auto renew period`, expiration `2027-11-03T23:44:59Z`. Les anciens résultats Apache 403/404 du 16 octobre restent des preuves historiques, mais ne sont plus l'état DNS du 5 décembre. Aucun changement DNS ni paiement lancé.

**Tests réussis :** code `b9ff53637e5a5d7426f3260432e71e84b34ea20c`, Actions `47593883643` SUCCESS, vérification HTTP en HTTPS + correspondance SHA-256 de 17 fichiers de `site/` au contenu effectivement servi par `https://locactif-ca.vercel.app`. Audit public périodique en lecture seule. Connecteur Vercel bloqué par 403 de scope équipe ; pas de nouveau READY attesté par fournisseur.

**Échéance à vérifier :** relevé MochaHost du 3 novembre `14/12/2026`, ancien avis `03/11/2026`, expiration CIRA auto-renouvelée `03/11/2027` — les trois dates peuvent désigner des mécanismes distincts et ne prouvent pas l'activation. Ne jamais basculer `locactif.ca` sur Vercel tant que les sauvegardes WordPress et réservations historiques ne sont pas inventoriées.

---

# PROJECT_STATUS — LOCACTIF.CA

Dernière inspection : 16 octobre 2026. **Socle statique de découverte publié, testé, sécurisé ; produit de réservation et intégration TAKATAK non terminés.**

## Source de vérité et état vérifié

- GitHub : `takatakca/LOCACTIF.CA` ; branche de publication `main`; aucune PR ou issue ouverte à la reprise.
- Dernier **commit technique confirmé** avant cette mise à jour : `59864e54d624a25737867c73d5d7088eb3be9e70`. GitHub Actions run `38942915068` : **SUCCESS** (tests + smoke HTTP).
- Vercel projet `locactif-ca`, `prj_w4GSNu30m0PkDrQ0vQ74GSCY5bFj` ; déploiement `dpl_4R23MsvrZ71gDMWxVhgJczJQHXcV` READY sur le SHA `59864e5...`.
- Alias Vercel : https://locactif-ca.vercel.app. Le domaine commercial `locactif.ca` n'est **pas** associé à ce déploiement ; ne pas remplacer le site historique aveuglément.
- Pour tout commit ultérieur (documentation comprise), **recontrôler** `main`, GitHub Actions et `meta.githubCommitSha` Vercel.

## Fonctionnel

- Accueil et navigation FR/EN responsive ; explorer avec recherche, catégories, favoris locaux et conservation de filtres ; fiches de présentation avec prix importé seulement si réel et horodatage.
- `site/catalog.json` reste **vide volontairement**. Pas d'expériences fictives ou de créneaux simulés.
- Contrôle partagé du schéma du catalogue entre importateur, tests CI et navigateur.
- `npm run inspect:catalog` en lecture seule ; `npm run sync:catalog` sous approbation de catégories, uniquement après découverte du WordPress autorisé.
- **Nouveau le 16 octobre :** revue des changements de catalogue dans `scripts/catalog-publish.mjs`, refus des suppressions massives ou du changement d'origine ; écriture atomique en fichier temporaire suivie d'un renommage. Test vérifiant qu'une erreur d'E/S ne tronque pas `catalog.json`.
- CI `npm run check` et tests HTTP réels des pages, headers de sécurité, CSS, modules JS, catalogue, robots et indicateur statique de santé.
- Politique CSP, `X-Robots-Tag`, `nosniff` et protection iframe vérifiées sur la racine Vercel active `site/vercel.json`.

## Nouveau constat sur l'ancien WordPress (audit 16 octobre)

- `locactif.ca` et `www.locactif.ca` : DNS A `209.42.24.127` ; NS `ns1`–`ns4.mysecurecloudhost.com` ; serveur Apache.
- Accueil HTTP **403** ; `index.php` et `wp-login.php` HTTP **404** ; API REST/WooCommerce HTTP **404** ; variante REST HTTP **403**.
- Source et commandes non confirmées : aucun import WordPress possible depuis ces URLs actuellement.
- Lire `docs/WORDPRESS_RECOVERY.md` et `docs/SOURCE_AUDIT.md` ; ne pas modifier DNS, les réservations, abonnements ni les fichiers du serveur sans inventaire.
- Renouvellement du domaine : avis mentionnant le **3 novembre 2026**, statut du registraire non vérifié.

## Blocages majeurs

1. WordPress réel/document root, sauvegardes, inventaire d'expériences publiées et règles de réservation.
2. TAKATAK Auth centrale, entitlements du produit, isolation entreprise/tenant vérifiée côté serveur ; aucun contrat d'API validé.
3. Disponibilités réelles, réservations, commandes, paiements, abonnements, remboursements, opérateurs et administration non réalisés.
4. Bascule contrôlée de `locactif.ca`, QA navigateur mobile et transactions end-to-end.

Le site statique est **pré-lancement** et reste `noindex`. Le statut Vercel READY et la CI verte ne prouvent pas l'achèvement du produit métier.

---
# ÉTAT SUCCESSOR — 14 décembre 2026, 08 h 36 HNE

**Code proposé, non LIVE :** PR brouillon [#6](https://github.com/takatakca/LOCACTIF.CA/pull/6), tête `220f1b66afe258c95c5700508fde4fc9cafd759b`, base `main` `6cb8a997f0bef1f1d834361ca574d08aad4247a7`. Elle renforce la validation ISO 4217, la confirmation explicite des changements d'origine et documente un contrat listing/réservation en brouillon.

**CI de branche :** [run 49298724157](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49298724157) SUCCESS; `npm run check`, 44 tests réussis, 0 échec. Le smoke HTTP de production et la publication sont SKIPPED sur pull_request. Ne pas assimiler cette réussite à une mise en production.

**Production et source commerciale :** aucun nouveau HTTP/RDAP concluant obtenu dans cette session; le dernier audit source connu [47981350979](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47981350979) date du 8 décembre et échoue conformément à la panne observée à cette date. Issue P0 [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4) reste ouverte. `site/catalog.json` reste vide intentionnellement. Aucune fusion, aucun déploiement, aucun changement DNS, aucun import ou paiement.

## RECONTRÔLE FINAL DE LA PR — 14 décembre 2026, 08 h 37 HNE
La tête courante de la PR brouillon #6 est `ccfb2fb7d31ad590956f9cd2fc07589865e4dfaa`. GitHub Actions [49299071839](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299071839) est SUCCESS sur ce SHA, avec 44 tests réussis et 0 échec. Les jobs `smoke` et `publish` sont SKIPPED sur pull_request. La base `main` reste `6cb8a997f0bef1f1d834361ca574d08aad4247a7`; PR #6 est DRAFT et non fusionnée. **Statut : CI-VALIDÉ SUR BRANCHE, NON LIVE.**

## RÉGRESSION DE BRANCHE CORRIGÉE — 14 décembre 2026, 08 h 40 HNE
Un commit documentaire avait été construit sur un arbre de base obsolète et avait réintroduit l'ancienne séparation de la liste de devises; la CI [49299308868](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299308868) l'a détecté (38/44). Correction réappliquée dans `7e79caab8ce0b6e9d184fbe76f211b2164450c6c`; la CI [49299495478](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299495478) SUCCESS sur ce SHA exact, 44/44 tests. Aucun changement sur `main`; smoke/publish sautés sur pull_request. La PR #6 reste DRAFT, NON LIVE.
