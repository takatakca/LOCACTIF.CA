## Vérification additionnelle — 6 décembre 2026, 10 h 40 HNE

**Évolution LIVE livrée :** comparateur bilingue d'au plus **trois offres réellement importées** dans Explorer, sélection et retrait accessibles depuis les fiches de liste, comparaison côté navigateur des noms, catégories, descriptions et prix publiés, liens sortants vers l'origine officielle uniquement. Aucune comparaison de notes, durée, calendrier, conditions d'annulation ou réservation n'est affichée si l'information n'existe pas. Le comparateur demeure caché tant que `site/catalog.json` ne contient aucune offre.

**Commits :** `52e3b7d93b108a27cf5431f1005a587eec986142`, correctif final des descriptions et liens sortants `857f8210a54ea54464e1d5fea62b995acfadacbd`. CI [47668073872](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47668073872) **SUCCESS**, `validate` et `smoke` sur les 17 fichiers HTTPS exacts. **Aucune vente ou réservation réelle effectuée** ; aucune donnée fictive publiée.

**État officiel du domaine (dernier audit read-only du 6 décembre à 10 h 35 HNE) :** [run 47606620907 tentative 2](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907/attempts/2) **FAILURE** : `client hold` CIRA, `ENOTFOUND` sur apex et www ; source WooCommerce injoignable. L'avis MochaHost du 14 novembre donne date expirée `03/11/2026` avec auto-renouvellement `N`. Les factures et la réactivation nécessitent un constat propriétaire et **son oui pour chaque achat/contact**.

**Preuves et comparaison :** [benchmark GetYourGuide](COMPETITOR_GETYOURGUIDE_2026-12-06.md), [issue P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4), note Drive du 6 décembre « LOCACTIF — Finalisation LIVE, concurrence et blocages » dans `00 — Opérations TAKATAK`. En dépit des améliorations, **statut métier : NON 100 %** sans WordPress, vraies offres, TAKATAK Auth, disponibilité/commandes/paiements et remise en service du domaine.

---
# FILE DE TÂCHES — MISE À JOUR FINALISATION — 6 décembre 2026

**Ordre propriétaire « MODE FINALISATION » lu.** Tous les changements qui peuvent fonctionner sans les accès du registraire, les sauvegardes WordPress, un contrat central TAKATAK Auth et des règles métier réelles doivent être livrés sur la vitrine LIVE. Le mot « 100 % » est réservé à une mise en service transactionnelle prouvée ; il n'est **pas** atteint aujourd'hui.

**Dernier code vérifié :** commit `d31bb5011e76272f631759b4041f7679ef39c4db` (après `3c98303`), CI GitHub [47667580543](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47667580543) **SUCCESS** (`validate` et `smoke` HTTPS : 17 fichiers du site Vercel égaux à leur source). Publication provider API Vercel encore **403**, aucune preuve READY fournisseur contemporaine. Domaine commercial toujours en `client hold` lors de [l'audit 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) (non testé à nouveau dans cette note).

**Concurrent direct unique analysé : GetYourGuide**, sources site officiel du 6 décembre. Voir [COMPETITOR_GETYOURGUIDE_2026-12-06.md](COMPETITOR_GETYOURGUIDE_2026-12-06.md). LOCACTIF a maintenant un tri bilingue par nom/prix publié, avec aucune comparaison trompeuse entre devises, retour fiche conservant le tri, et date d'import FR corrigée. Aucun inventaire fictif, prix/avis/annulation inventés ou plugin payant.

**Nouvelle preuve fournisseur :** email MochaHost du **14 novembre 2026** concernant `locactif.ca` : « 10 Days Past Due Renewal Reminder 2026-11-03 », `Expiry Date 2026-11-03`, `Autorenew Enabled N`. Le relevé Google Drive datant du 3 novembre donne `14/12/2026`, mais ne prouve pas le renouvellement du domaine ; la situation actuelle d'une facture est inconnue. L'issue [P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4) est actualisée. **Sans un oui de Matt par item, aucun achat, contact externe ou transfert.**

**Ce qui manque pour pouvoir déclarer 100 % :** levée du hold par le registraire, sauvegardes et commandes WordPress/WooCommerce retrouvées, catalogue réel, contrat OIDC TAKATAK product/tenant, disponibilités/réservations/commandes/paiements/annulations, outil opérateur, vérifications live transactionnelles. Ces points demeurent explicitement **BLOQUÉS/NON LIVRÉS**, pas « en cours de déploiement ».

---


| LOC-025 | FINI — tri par vrai prix/nom FR/EN, navigation et provenance | CI 47667580543 ; vrai catalogue absent |
| LOC-026 | FINI — audit d'un concurrent direct GetYourGuide | Document `docs/COMPETITOR_GETYOURGUIDE_2026-12-06.md` |
| LOC-027 | BLOQUÉ propriétaire/fournisseur — renouvellement domaine | Email MochaHost 14 novembre : expiré 3 novembre, auto-renew N ; hold CIRA actif au dernier audit |
| LOC-028 | BLOQUÉ externe — réservations, paiements et back-office réels | Ne pas simuler ni annoncer disponibilité/transactions |

# PRIORITÉS ACTUELLES — 5 décembre 2026 (LIVE uniquement)

| Tâche | État vérifié | Action suivante |
|---|---|---|
| LOC-023 — Monitoring LIVE honnête | **TERMINÉ code, CI verte** | `e8dbf53` ; [CI 47606620860](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) SUCCESS ; sondes indépendantes échouent si domaine/registre dégradés |
| LOC-022 / incident #4 — `client hold` | **BLOQUÉ externe** | [audit 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) FAILURE conforme au LIVE ; diagnostiquer et lever la suspension via registraire autorisé |
| LOC-009 — Ancien WordPress | **BLOQUÉ DNS et accès hosting** | Rétablir le DNS puis valider DocumentRoot, sauvegardes fichiers+DB et commandes WooCommerce |
| LOC-010 — TAKATAK Auth | **BLOQUÉ contrat vérifié** | Exiger discovery OIDC/JWKS/PKCE, audience, tenant et entitlements côté serveur |
| LOC-008/011 — Réservations/paiements/admin | **NON RÉALISÉ** | Modèle métier et intégrations réelles, pas de commandes simulées |
| LOC-024 — Contrôle Vercel fournisseur | **403 scope** | Réautoriser le projet team pour preuve Vercel READY sur SHA récent ; le smoke HTTPS est déjà vert |

**Règle propriétaire :** aucun achat, renouvellement, message au registraire/client ou autre envoi externe, changement DNS ou démarche facturable sans oui explicite de Matt **par item**. Code/diagnostics en LIVE, pas de fausse staging. Conserver la vitrine `noindex` et les données WordPress.

---
# Priorités actualisées — 5 décembre 2026

| ID | État actuel | Prochaine action prouvable |
|---|---|---|
| LOC-022 / [P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4) | **BLOQUÉ REGISTRAIRE** | Lever `client hold`, retrouver DNS ; audit CIRA du 5 décembre : `ENOTFOUND`, `auto renew period` |
| LOC-009 WordPress historique | **BLOQUÉ** | Après DNS rétabli : localiser DocumentRoot, sauvegardes et commandes WooCommerce/YITH |
| LOC-015 Domaine, échéance | **À RÉCONCILIER** | MochaHost `14/12/2026`, avis ancien `03/11/2026`, RDAP expiration `03/11/2027` |
| LOC-020 Intégrité publique | **TERMINÉ** | 17 empreintes SHA-256 site Git/HTTPS identiques, CI `47593883643` SUCCESS |
| LOC-021 Registre CIRA | **TERMINÉ (SONDE)** | Nouveau module RDAP read-only, audit programmé lundi 14:37 UTC, issue P0 créée |
| LOC-010 TAKATAK Auth | **BLOQUÉ CONTRAT OIDC** | Vérifier discovery/JWKS/PKCE/tenant et audience LOCACTIF avant sessions |
| LOC-008 / LOC-011 Réservations / paiements / admin | **NON TERMINÉ** | Exiger données source, règles métier et contrôles transactionnels réels |

Le registre `client hold` empêchant la résolution DNS est l'intervention prioritaire. Le socle Vercel indépendant reste `noindex` ; aucun changement DNS, paiement ou import fictif n'est autorisé. La réussite d'un audit GitHub signifie que la sonde a fonctionné, **pas** que le WordPress fonctionne.

---

# TASK_QUEUE — LOCACTIF.CA

État du 2026-10-15 fondé sur Actions GitHub, déploiements Vercel et GET réels.

| Tâche | État | Priorité | Critère de clôture |
|---|---|---|---|
| LOC-001 Audit dépôt et décisions | TERMINÉ | P0 | Main, arbre, PR/issues, dernier SHA vérifiés |
| LOC-002 Accueil bilingue responsive | TERMINÉ | P0 | UI FR/EN et tests intégrés |
| LOC-003 Sécurité statique / Vercel | TERMINÉ POUR LE SOCLE | P0 | `site/` publié, .html fonctionne ; sécurité HTTP, CSP, noindex vérifiés depuis Actions |
| LOC-004 Journaux de relève | TERMINÉ | P1 | Cinq documents et AGENTS.md |
| LOC-005 CI et vérification HTTP | TERMINÉ pour le site de préparation | P0 | GitHub CI et smoke HTTP SUCCESS, Vercel READY même SHA |
| LOC-006 Catalogue Explorer | TERMINÉ côté front | P0 | Recherche/filtres/favoris locaux |
| LOC-007 Importer offres WooCommerce réelles | OUTIL PRÊT, SOURCE BLOQUÉE | P0 | Inspection publique sans écriture, catégories approuvées, import contrôlé ; source WooCommerce valide et catalogue réel encore requis |
| LOC-008 Fiches et réservation | PARTIEL | P0 | Fiche/renvoi HTTPS livrés ; slots, commande et paiement non opérationnels |
| LOC-009 Source WordPress historique | BLOQUÉ, DIAGNOSTIC APPROFONDI | P0 | DNS A 209.42.24.127, Apache 403/404 ; identifier docroot et sauvegardes, voir WORDPRESS_RECOVERY.md |
| LOC-010 TAKATAK Auth & permissions | BLOQUÉ CONTRAT API | P0 | SSO autorisé, entitlements produit, isolation tenant démontrés côté serveur |
| LOC-011 Admin opérateurs, paiements, support | NON DÉMARRÉ | P1 | Modèles, API et fonctionnalités selon exigences approuvées |
| LOC-012 Domaine locactif.ca | BLOQUÉ | P0 | Inventaire WordPress, DNS/HTTPS validés et bascule sans interruption |
| LOC-013 QA end-to-end | PARTIEL | P1 | Smoke HTTP + tests d'import isolé ; navigateur et réservations réelles à vérifier après accès métier |
| LOC-014 En-têtes HTTP Vercel | TERMINÉ | P1 | Config active déplacée dans `site/vercel.json`, CSP stricte, tests HTTP confirmés |
| LOC-015 Renouvellement du domaine | À VÉRIFIER | P0 | Avis de renouvellement : 2026-11-03 ; confirmer le statut auprès du registraire pour éviter une rupture de service |

| LOC-016 Intégrité et navigation du catalogue | TERMINÉ | P1 | Schéma commun serveur/navigateur, filtres et date d'import |

| LOC-017 Écriture atomique du catalogue | TERMINÉ | P0 | Tests de panne disque, refus des réductions de catalogue et mise à jour atomique ; CI validée |
| LOC-018 Diagnostic du WordPress historique | TERMINÉ POUR L'AUDIT PUBLIC | P0 | NS, IP, Apache, index.php, wp-login, Store API constatés ; suite demande accès hébergement |
| LOC-019 Smoke des modules JS publics | TERMINÉ | P1 | CI vérifie catalog-schema, catalog-utils, translations et assets en HTTPS |

## Ordre exact
Priorité 1 : retrouver la source WordPress historique ou une sauvegarde et confirmer que les commandes/réservations sont protégées. Priorité 2 : importer des offres publiques réelles et vérifier leurs liens. Priorité 3 : fonctionnalités de réservation et identité TAKATAK conforme au contrat. Priorité 4 : domaine, QA mobile et migration contrôlée.

## Accès requis
Administrateur de l'hébergement du WordPress historique (lecture fichiers/config sans exposer les secrets), informations WordPress/Store API, puis contrat TAKATAK Auth (issuer, audience, entitlements et permissions) pour les futurs parcours authentifiés. Les API publiques testées ne répondent pas actuellement.

---
# REPRISE SUCCESSOR — 14 décembre 2026

| ID | État sur la branche `fix/catalog-guards-and-booking-contract-20261214` | Vérification / suite |
|---|---|---|
| LOC-029 — Devise ISO 4217 | CORRECTION PROPOSÉE; validation stricte partagée par import, schéma et tri; codes inconnus rejetés | Test ajouté; attendre CI de la PR; non LIVE |
| LOC-030 — Changement d'origine | GARDE RENFORCÉ; approbation explicite `CONFIRM_CATALOG_ORIGIN_CHANGE=true` même pour catalogue vide | Test ajouté; ne pas changer l'origine de production sans revue |
| LOC-031 — Contrat listing/réservation | BROUILLON créé dans `docs/LISTING_BOOKING_CONTRACT.md` | Approbation propriétaire et contrats fournisseur/TAKATAK Auth requis; aucune fonctionnalité transactionnelle implémentée |

**Priorité bloquante toujours P0 :** issue [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4), statut registrar/DNS. Le domaine et l'origine WordPress ne sont pas certifiés; préserver `site/catalog.json` vide et `noindex`. Les travaux de cette branche ne changent ni `main` ni la production. CI PR à vérifier avant toute conclusion.

## ACTUALISATION DE BRANCHE — 14 décembre 2026, 08 h 36 HNE

| ID | État vérifié | Preuve / prochaine action |
|---|---|---|
| LOC-029 — Devise ISO 4217 | CI VALIDÉE SUR PR #6, NON LIVE | [run 49298724157](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49298724157), 44/44 tests; attendre revue et décision de fusion |
| LOC-030 — Changement d'origine catalogue | CI VALIDÉE SUR PR #6, NON LIVE | `CONFIRM_CATALOG_ORIGIN_CHANGE=true` requis même si le catalogue est vide; aucun changement d'origine exécuté |
| LOC-031 — Contrat listing/réservation | BROUILLON DOCUMENTAIRE | `docs/LISTING_BOOKING_CONTRACT.md`; approbation propriétaire et contrats réels requis |

La PR [#6](https://github.com/takatakca/LOCACTIF.CA/pull/6) reste en brouillon, non fusionnée. `main` reste à `6cb8a997...`; aucun smoke HTTP de production n'a été exécuté par cette PR. LOC-022/#4, LOC-009, LOC-010 et LOC-008/011 demeurent bloqués/non réalisés.
