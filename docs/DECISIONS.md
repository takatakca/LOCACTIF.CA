# DECISIONS — LOCACTIF.CA

## D-001 — Activités et expériences locales (orientation retrouvée)
**2026-10-15.** Des échanges antérieurs (mars 2026) décrivent LOCACTIF comme une plateforme mobile-first de découverte et de réservation d'activités locales, d'expériences, d'ateliers, de dégustations, de visites, d'événements et de services. Montréal était la première ville prévue. Un site WordPress avec WooCommerce, réservations, abonnements et adhésions a également été utilisé sur locactif.ca durant 2026. Le dépôt GitHub initial ne contenait aucune de ces spécifications. Ces éléments justifient une base de catalogue, **pas l'invention de vendeurs, prix ou disponibilités**.

## D-002 — Indépendance et données réelles
Le présent front consomme exclusivement `site/catalog.json` ; il n'affiche ni réservation fictive ni prix synthétique. L'importateur utilise une boutique HTTPS explicitement configurée et ses produits publiés via le WooCommerce Store API. Les réservations restent sur la source d'origine jusqu'à une migration contrôlée.

## D-003 — Authentification future
Le site de découverte peut être consulté en visiteur et proposer des favoris **locaux** sans compte, explicitement décrits comme non synchronisés. Les comptes, historiques, messages et droits d'achat devront être servis par l'identité centralisée TAKATAK, avec entitlements produit, jamais par un deuxième système sans autorisation.

## D-004 — Infrastructure
Vercel `locactif-ca` publie la nouvelle vitrine depuis `site/` via `vercel.json`; GitHub Actions teste `main`. GitHub Pages est optionnel car une tentative précédente a échoué sur les permissions. Ne pas associer `locactif.ca` à Vercel avant vérification et plan de migration : des systèmes WordPress/WooCommerce historiques peuvent dépendre de ce domaine.

## D-005 — Protection et publication
`noindex` et `robots.txt` bloquent l'indexation prématurée ; liens de réservation validés HTTPS même origine ; pas de clés d'API côté navigateur. Aucune collecte de données de compte. Conserver ces restrictions jusqu'au lancement approuvé.

## D-006 — Règles de migration
Les produits et leurs liens peuvent être lus depuis une API publique WooCommerce. **Ne pas écrire dans WooCommerce**, transférer abonnements/commandes/réservations, déplacer les DNS ou traiter des paiements sans inventaire approuvé, APIs vérifiées et trajectoire de conservation des données.

## D-007 — Fiches produit sans disponibilité fictive
**2026-10-15.** `experience.html?id=<id>` présente une offre uniquement si l'identifiant et le lien appartiennent à un enregistrement validé du catalogue importé. Le prix affiché est celui du dernier import et peut varier. Le bouton mène vers la page WooCommerce d'origine ; aucune étape de réservation simulée n'est intégrée.

## D-008 — Vérification du site public
**2026-10-15.** Après chaque push main, le job CI `smoke` vérifie les véritables réponses HTTPS de l'alias Vercel, au lieu de se satisfaire du statut READY. Le job vérifie les pages et assets de préparation. Il ne peut pas prouver la version SHA seul, ni les transactions absentes.

## D-009 — Routage sans cleanUrls
**2026-10-15.** L'audit HTTP GitHub Actions a montré `/explore` et `/experience` HTTP 200, mais `/explore.html` et `/experience.html` HTTP 404 lorsque `cleanUrls=true`. Les liens du projet et le serveur local utilisent explicitement `.html`. Le paramètre Vercel est donc `cleanUrls=false` ; CI smoke HTTP a ensuite réussi sur les URLs réelles.

## D-010 — WordPress historique à retrouver, sans migration forcée
**2026-10-15.** Audit en lecture seule des domaines apex et www : DNS OK, accueil HTTP 403, endpoints REST/Store API HTTP 404. Cela **ne prouve pas** qu'il n'existe plus de WordPress. On n'importe pas de catalogue fictif, ne réattribue pas le DNS et ne manipule aucune commande/abonnement. Voir `docs/SOURCE_AUDIT.md`.

## D-011 — Smoke sur preuves HTTP
**2026-10-15.** GitHub Actions utilise `scripts/smoke.mjs` pour interroger l'alias Vercel en HTTPS. Les en-têtes `X-Robots-Tag` sont absents malgré leur déclaration ; la protection de pré-lancement est donc contrôlée au moyen de la balise `noindex` des pages HTML et de `robots.txt` tant que la configuration des headers Vercel reste à investiguer. On n'assimile pas READY à un test métier.

## D-012 — Publication de catégories WooCommerce uniquement après approbation
**2026-10-15, reprise nocturne.** L'API Store expose les produits publics mais n'identifie pas nécessairement toutes les offres comme de vraies **activités réservable**s. La commande `npm run inspect:catalog` ne fait qu'inventorier en lecture seule. `sync:catalog` requiert `LOCACTIF_CATEGORY_IDS` explicitement autorisés. Déduire une disponibilité de stock, d'un prix ou d'un plugin WordPress sans contrat vérifié est interdit. Les données passent par une validation identique dans la CI et dans le navigateur.

## D-013 — Protection contre la perte de catalogue
Un import public se termine sans écriture en cas d'erreur d'API, de JSON, de redirection, de doublons, d'inventaire tronqué, de source différente ou de forte baisse de produits. Une suppression de plus de 50 % des fiches existantes nécessite l'approbation explicite `CONFIRM_CATALOG_SHRINK=true`. Un import vide nécessite `ALLOW_EMPTY_CATALOG=true`. Aucun des deux ne doit être automatisé sans revue.

## D-014 — Rechercher puis consulter sans perdre l'état
La recherche et la catégorie sont transportées dans le lien de la fiche et du retour, sans informations sensibles ; un lien direct avec catégorie conserve le filtre au premier chargement. Les pages montrent la date d'import seulement si elle est réellement enregistrée.

## D-015 — Configuration Vercel active dans site/
**2026-10-15/16.** Les premières mesures HTTP montraient **tous** les en-têtes personnalisés absents malgré leur déclaration dans `vercel.json` à la racine. Une configuration parallèle dans `site/vercel.json` a fait apparaître les en-têtes en production, prouvant que le projet Vercel existant lit ce dossier comme racine effective. Le diagnostic temporaire `X-Locactif-Config` a ensuite été retiré.

La politique définitive ajoute `Content-Security-Policy` incluant `frame-ancestors 'none'`, qui doit être envoyée comme **en-tête** (une balise meta n'offre pas cette protection). Les réponses publiques `/`, `/explore.html` et `/experience.html` doivent porter les mêmes protections. La CI vérifie désormais les en-têtes réellement reçus, en plus des balises noindex et de `robots.txt`.

## D-016 — Écriture atomique du catalogue WooCommerce
**2026-10-16.** Après une inspection de source approuvée, le catalogue importé est vérifié avec le schéma commun. L'ancien catalogue est lu et validé ; l'agent exige une revue explicite de l'origine et d'une réduction de plus de 50 %. La nouvelle version est écrite dans un fichier temporaire du même répertoire puis renommée atomiquement vers `site/catalog.json`. Une erreur d'écriture/renommage ne doit pas détruire le fichier historique ; tests de régression dans `tests/catalog-publish.test.mjs`. Aucune écriture dans WordPress.

## D-017 — Diagnostiquer avant de restaurer WordPress
**2026-10-16.** Les deux noms apex/www partagent l'IP publique `209.42.24.127` et les NS `mysecurecloudhost.com`. Apache retourne 403 à la racine et 404 sur `index.php`, `wp-login.php` et Store API ; le problème est compatible avec un docroot ou des fichiers absents mais ne confirme pas la disparition des données. L'agent n'édite ni `.htaccess`, ni DNS, ni DB ni sauvegarde sans constater les chemins et les commandes actives. Procédure dans `docs/WORDPRESS_RECOVERY.md`.

## D-018 — Smoke des dépendances JavaScript réellement livrées
**2026-10-16.** Le job HTTPS public vérifie aussi les modules `catalog-schema.mjs`, `catalog-utils.mjs` et `translations.mjs`, ainsi que favicon et styles des pages d'erreur : la simple présence des pages HTML n'est pas une preuve que le navigateur peut charger les imports.

## D-019 — Intégrité des fichiers publics
**2026-12-05.** `scripts/live-integrity.mjs` compare en SHA-256 17 fichiers statiques Vercel avec le checkout Git courant. Les jobs CI `47593739265` et `47593883643` ont réussi. Ceci établit la correspondance du **contenu** sans confirmer à lui seul l'état fournisseur READY (connecteur Vercel 403 d'autorisation).
## D-020 — Réactivation registraire avant restauration WordPress
**2026-12-05.** L'audit CIRA [`47593883680`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883680) révèle `client hold` et `auto renew period` pour `locactif.ca`, expiration du registre `2027-11-03T23:44:59Z` et DNS `ENOTFOUND`. Les anciens 403/404 Apache ne suffisent plus pour décrire l'état actuel. La levée du blocage par le registraire est prioritaire, issue [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4). Ni la date du registre ni celle du relevé MochaHost `14/12/2026` ne prouvent un renouvellement payé.
## D-021 — Audit hebdomadaire public, sans intervention fournisseur
`.github/workflows/source-audit.yml` est programmé le lundi à 14:37 UTC, avec lecture seule des enregistrements DNS, HTTP historiques et RDAP officiel CIRA. Aucun secret, paiement, modification DNS ou relance d'agent ChatGPT n'est impliqué.

## D-022 — État réel de la source commerciale distinct de la CI applicative (2026-12-05)
Une sonde exécutée ne doit jamais afficher `SUCCESS` quand l'ancien domaine ne résout plus, que l'accueil ou l'API Store est inaccessible, ou que CIRA retourne `client hold`/`server hold`. `scripts/source-health.mjs` juge séparément DNS, HTTP et API WooCommerce ; `domain-rdap.mjs` signale les holds. [Audit 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) échoue **conformément à la panne LIVE**, tandis que [CI prototype 47606620860](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) demeure verte sur `e8dbf53`. Sonde CIRA exécutée malgré panne HTTP et sans données personnelles.
## D-023 — Autorisation par intervention externe, LIVE seulement
Toute action de paiement/achat/renouvellement ou communication sortante vers fournisseur, registraire, client ou tiers nécessite un **oui explicite de Matt pour cet item**. Le mandat autorise les commits GitHub sûrs et la vérification read-only ; aucune écriture sur le registrar, DNS, WordPress ou boutique sans inventaire et approbation spécifiques. Ni l'enregistrement CIRA auto-renouvelé ni l'échéance affichée dans le relevé historique MochaHost ne prouvent le règlement. Le statut Vercel fournisseur récent ne peut pas être affirmé tant que le connecteur retourne 403 scope.

## D-024 — Écart concurrentiel : GetYourGuide et transparence des métadonnées (2026-12-06)
Un concurrent direct a été vérifié sur son site officiel, GetYourGuide. Le nouveau tri Explorer par nom et prix publié (FR/EN) n'invente ni devises équivalentes, ni avis, ni horaires ni politiques d'annulation. La navigation fiche conserve le tri. L'import en écriture requiert les catégories approuvées avant tout fetch. Sources et matrice : `docs/COMPETITOR_GETYOURGUIDE_2026-12-06.md`. Les réservations, paiements et droits restent des fonctionnalités manquantes tant que WordPress, TAKATAK Auth et les contrats commerciaux ne sont pas vérifiés.
## D-025 — Alerte de renouvellement fournisseur sans action financière (2026-12-06)
Le rappel MochaHost du 14 novembre décrit `locactif.ca` expiré le 3 novembre, auto-renouvellement désactivé (`N`). C'est plus spécifique que l'ancienne note Drive « prochaine échéance 14 décembre », mais ne prouve pas la facture actuelle ni une obligation de paiement. Le hold CIRA constaté au 5 décembre nécessite une démarche côté fournisseur. Aucun achat, paiement, email ou message externe sans oui du propriétaire pour l'action concernée.

## D-026 — Comparaison locale d'expériences sans avis ni transactions fictives (2026-12-06)
Par rapport à GetYourGuide, LOCACTIF ajoute un comparateur de 1 à 3 fiches **réelles et validées**, côté navigateur uniquement, sans persistance serveur, avec prix inchangés, descriptions et catégories de la source et liens officiels. Limite : absence de catalogue réel actuellement, donc aucune comparaison de données clients en production ; les fonctionnalités opérateurs, disponibilités et paiements restent non implémentées. Commit `857f821`, [CI/smoke 47668073872](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47668073872) SUCCESS.

## D-027 — Codes de devise ISO 4217 reconnus
**2026-12-14, branche de correction.** Une regex de trois lettres ne suffit pas à distinguer un code de devise reconnu d'une valeur inconnue. L'importateur, le schéma et le tri partagent désormais une liste stable de codes ISO 4217 reconnus; un produit avec code non reconnu est rejeté. La CI de la PR doit confirmer la correction avant toute intégration à main.

## D-028 — Revue explicite de toute migration d'origine catalogue
**2026-12-14, branche de correction.** Toute différence entre `existing.source_origin` et `incoming.source_origin` requiert `CONFIRM_CATALOG_ORIGIN_CHANGE=true`, même si le catalogue précédent est vide. L'approbation ne remplace pas l'inspection de la source, l'approbation des catégories ni la revue du diff. Aucun changement de source n'est exécuté dans cette passe.

## D-029 — Contrat listing/réservation en brouillon
**2026-12-14.** `docs/LISTING_BOOKING_CONTRACT.md` est une proposition pour l'issue #5, pas une API ni une autorisation d'implémentation. Les contrats fournisseur, TAKATAK Auth, disponibilité, PSP et règles métier doivent être confirmés avant tout checkout ou paiement. Le domaine et la source WordPress restent bloqués.

## D-031 — Revalidation après régression de l'arbre Git
**2026-12-14.** Un arbre documentaire construit à partir d'une base obsolète a réintroduit temporairement l'ancienne expression de split du code devise; la CI [49299308868](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299308868) l'a détectée. La correction a été réappliquée par le commit `7e79caab8ce0b6e9d184fbe76f211b2164450c6c`; [CI 49299495478](https://github.com/takatakca/LOCACTIF.CA/actions/runs/49299495478) SUCCESS, 44/44 tests. `main` inchangé, PR #6 en brouillon, aucun smoke/publish; pas de preuve LIVE.
