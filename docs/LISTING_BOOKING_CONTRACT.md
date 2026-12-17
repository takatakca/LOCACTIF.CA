# LOCACTIF — contrat de données listing, disponibilité et réservation

> **Statut : BROUILLON POUR APPROBATION — non implémenté, non contractuel.**
> Ce document prépare l'issue [#5](https://github.com/takatakca/LOCACTIF.CA/issues/5). Il ne prouve ni l'accès à la source WordPress, ni l'existence d'un fournisseur de créneaux, ni l'autorisation d'accepter des réservations ou paiements.

## 1. Périmètre et ordre des dépendances

LOCACTIF peut présenter une fiche découverte à partir d'une offre publique vérifiée. Une fiche n'est pas automatiquement réservable. Les capacités de disponibilité, devis, réservation, annulation et paiement restent désactivées jusqu'à ce que leurs sources et contrats soient prouvés.

Ordre préalable obligatoire :

1. Lever le blocage registrar/DNS de l'issue P0 [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4) par la personne autorisée.
2. Localiser l'ancien WordPress, le DocumentRoot, les sauvegardes fichiers et base, WooCommerce/YITH, commandes, abonnements et réservations; vérifier la restaurabilité sans exposer de données personnelles.
3. Confirmer une origine Store API publique et autorisée. Faire approuver les identifiants de catégories réelles avant import.
4. Obtenir les contrats fournisseur de listing, disponibilité et réservation, puis le contrat officiel TAKATAK Auth (issuer, audience, JWKS, PKCE, tenant et entitlements).
5. Définir le PSP, les règles de taxes, remboursements, annulations et rapprochement. Aucun paiement réel avant approbation distincte.

## 2. Listing et provenance

Chaque listing doit contenir au minimum :

- `listing_id` : identifiant interne stable, jamais réutilisé.
- `source_system`, `source_record_id` : système et identifiant source vérifiables.
- `provider_id` : fournisseur vérifié; pas de valeur inventée.
- `canonical_url` : URL HTTPS canonique, origine approuvée uniquement.
- `schema_version`, `imported_at`, `source_updated_at`.
- `publication_state` : `draft`, `published`, `withdrawn` ou `source_unavailable`.
- `title_fr`, `title_en`, descriptions FR/EN, catégories approuvées et médias issus de la source.
- Localisation, lieu de rencontre, durée et unités uniquement si ces valeurs existent dans la source vérifiée.

La provenance doit être conservée pour chaque champ commercial. Un retrait de la source désactive le listing pour les nouvelles réservations sans effacer l'historique transactionnel.

## 3. Prix et devise

- Stocker un montant décimal exact (ou des unités mineures entières), un code devise ISO 4217 reconnu et une unité de tarification explicite.
- Conserver le statut des taxes : `included`, `excluded` ou `unknown`; ne jamais inférer les taxes.
- Conserver la période de validité et l'horodatage de la source.
- Ne jamais convertir entre devises ni comparer des prix de devises différentes sans source FX autorisée, horodatée et explicitement approuvée.
- Une devise absente ou inconnue invalide le prix; elle ne doit jamais être normalisée en une offre tarifée.

## 4. Disponibilité et créneaux

Un stock WooCommerce générique n'est pas un créneau réservable. Toute disponibilité exige une réponse fraîche du fournisseur avec :

- `resource_id`, `slot_id`, `source_status` (`available`, `unavailable`, `unknown`).
- `starts_at`, `ends_at` au format RFC 3339 avec décalage, plus le fuseau IANA de la ressource.
- `capacity`, `remaining_capacity`, `inventory_checked_at` et identifiant de source.
- Une règle de fraîcheur approuvée et un comportement fail-closed lorsque la source est lente, indisponible, ambiguë ou périmée.

Aucun bouton ou libellé « disponible » / « réservable » ne peut être affiché sur la seule base de `is_in_stock`, d'un prix ou d'un ancien import.

## 5. Devis et réservation

Un devis doit lier listing, fournisseur, créneau, quantité/participants, montant, devise, taxes, version des conditions, expiration et clé d'idempotence. Le fournisseur doit confirmer le devis et sa durée de validité.

Une réservation doit conserver :

- `booking_id`, `quote_id`, `tenant_id`, `provider_id`, `slot_id`.
- Référence client minimale et pseudonymisée lorsque possible.
- `external_confirmation_id`, état, horodatages et journal d'audit.
- États proposés : `pending`, `confirmed`, `cancel_requested`, `cancelled`, `expired`, `failed`.
- État de remboursement distinct : `not_applicable`, `pending`, `partial`, `refunded`, `failed`.

La capacité doit être réservée atomiquement côté fournisseur ou service autorisé. Les doubles soumissions et webhooks répétés doivent être idempotents. Une réponse locale HTTP 200 ne remplace pas une confirmation externe vérifiable.

## 6. Identité, tenant et confidentialité

- Aucun compte ni système d'identité parallèle dans LOCACTIF.
- L'authentification future dépend du contrat TAKATAK Auth officiel et d'une vérification côté serveur de signature, issuer, audience, rotation JWKS, PKCE, produit et tenant.
- Chaque lecture/écriture métier doit être limitée au tenant autorisé; tester explicitement les accès croisés.
- Ne jamais stocker les données de carte; utiliser le PSP approuvé et ses références de transaction.
- Minimiser les données client, journaliser les actions utiles sans secrets, jetons ou données personnelles excessives.
- Les demandes d'accès/suppression et obligations de conservation doivent respecter les règles applicables et les historiques de commandes.

## 7. Invariants de publication

1. Aucun listing commercial sans source et fournisseur vérifiés.
2. Aucun prix affiché comme certain sans montant, devise ISO et provenance.
3. Aucun créneau ou disponibilité déduit d'un stock générique.
4. Aucun listing réservable sans prix/devise, disponibilité fraîche, conditions et fournisseur confirmés.
5. Aucune importation depuis une nouvelle origine sans revue et approbation explicites.
6. Aucun catalogue fictif, aucune donnée synthétique publiée, aucune suppression d'historique.
7. La vitrine reste `noindex` jusqu'à l'approbation du lancement.

## 8. Plan de tests d'acceptation

- IDs dupliqués, source ou URL modifiée, redirection hors origine, pagination incomplète, catalogue vide ou réduction excessive.
- Devise ISO inconnue, montant négatif, devise manquante, taxes inconnues et prix périmé.
- API indisponible, créneau complet, capacité concurrente, fuseau absent, transition DST et devis expiré.
- Double soumission, webhook répété, annulation tardive, remboursement partiel et échec fournisseur.
- Jeton expiré, mauvaise audience, rotation JWKS, tenant incorrect et accès croisé.
- Retrait d'une offre source avec conservation de l'historique de réservation.
- FR/EN, mobile, clavier, lecteurs d'écran et messages d'erreur accessibles.

## 9. Éléments qui restent à approuver

Ce brouillon ne choisit ni fournisseur de créneaux, ni endpoints API, ni PSP, ni politique de frais/taxes, ni délai de fraîcheur, ni états juridiques de réservation. Ces décisions requièrent les contrats réels, la restauration de la source historique et l'approbation du propriétaire. Aucune implémentation de checkout, d'authentification ou de paiement n'est autorisée par ce document.
