# Mise à jour de la comparaison — 6 décembre, 10 h 40 HNE

LOCACTIF propose désormais un **comparateur sans compte et sans données inventées**, limité à trois expériences existant dans le catalogue validé : nom, catégorie, description, prix réel, lien source original. Cette fonction améliore la comparaison de choix sans prétendre égaler la réservation native, les avis ou la disponibilité de GetYourGuide. Composants : `site/explore.js`, `site/explore.html`, `site/explore.css`, `site/catalog-utils.mjs`. Commit source `857f8210a54ea54464e1d5fea62b995acfadacbd`, [CI + smoke LIVE 47668073872](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47668073872) SUCCESS.

---

# LOCACTIF — analyse d'un seul concurrent : GetYourGuide
**Date de vérification :** 6 décembre 2026 (Québec). **Source :** site officiel https://www.getyourguide.com/fr-fr/ et https://www.getyourguide.com/en-gb/ (pages consultées le 6 décembre), pas de données commerciales copiées.

## Positionnement
GetYourGuide est un concurrent direct pour la découverte et la réservation d'activités, visites guidées, ateliers et expériences. Sa page publique montre des activités avec prix publiés, durées, avis/notes et parfois prise en charge. Le site officiel promet aussi des options d'annulation gratuite sur la plupart des activités, paiement différé et aide 24 h/24 ; ces conditions sont spécifiques aux produits/aux réservations et ne doivent jamais être attribuées à LOCACTIF sans contrat source.

## Écart vérifié, fonctionnalité par fonctionnalité

| Capacité | GetYourGuide (site officiel) | LOCACTIF (code et API réellement vérifiés) |
|---|---|---|
| Recherche, catégories | Activités parcourables | Livrées dans le front ; catalogue réel **vide** à ce jour |
| Tri des offres | Découverte structurée avec prix et caractéristiques | **Ajouté le 6 décembre** : ordre source, nom, prix ascendant/descendant, FR/EN ; évite conversions de devises inventées |
| Note, avis clients | Visibles sur les produits officiels | Non disponibles : pas de source d'avis vérifiée, **aucune note inventée** |
| Durées, conditions d'annulation, prise en charge | Visibles selon l'activité | Non disponibles dans le schéma WooCommerce approuvé : ne pas ajouter des champs prétendant une disponibilité réelle |
| Calendrier, créneaux, panier et règlement | Parcours de réservation commercial visible sur GetYourGuide | **ABSENT** : liens sécurisés vers la source uniquement, aucune réservation locale |
| Espace fournisseur, support et remboursement | Opérations présentées chez le concurrent | **ABSENT** chez LOCACTIF, nécessite contrat marchand, règles métier, auth et transactions |
| Préservation des préférences | Découverte et compte fournisseur | Favoris locaux seulement, pas de compte synchronisé, aucune deuxième identité TAKATAK |

## Livraison décidée — sans donnée fictive
- Le catalogue Explorer de LOCACTIF accepte désormais le tri par nom et par **prix réellement publié**, avec monnaies groupées par devise, prix inconnus après prix connus et avertissement explicite si plusieurs devises sont présentes.
- Le tri et les filtres de recherche survivent à l'ouverture d'une fiche et au retour. Le paramètre `sort` est une liste fermée de valeurs admises : aucun paramètre arbitraire ni information privée.
- Correctif du texte FR : étiquette « Dernier import du catalogue ». L'import `sync:catalog` exige des catégories approuvées **avant** de solliciter l'origine réseau.
- Code `3c98303bd7328a9a3a1951d0f09ce650f97fe010`, ajustement de validation `d31bb5011e76272f631759b4041f7679ef39c4db`, [GitHub Actions 47667580543](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47667580543) : validate et smoke HTTPS **SUCCESS**, 17 assets publics correspondant au checkout.

## Ne pas revendiquer l'équivalence concurrentielle
Les prochaines fonctions concurrentielles nécessitent obligatoirement une vraie source d'offres, l'inventaire WordPress/WooCommerce et des commandes conservées, un contrat TAKATAK Auth signé et testé côté serveur, des règles créneaux/taxes/paiements/remboursements validées, et l'infrastructure de transactions live. Aucune intégration de GetYourGuide, aucun paiement fournisseur, aucune annulation/remboursement fictif, aucune nouvelle licence ni plugin payant n'a été installé.

## Blocages LIVE au 6 décembre
1. `locactif.ca` : CIRA `client hold`, DNS `ENOTFOUND` lors de [l'audit 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907), [issue #4](https://github.com/takatakca/LOCACTIF.CA/issues/4).
2. Un avis du fournisseur MochaHost du **14 novembre 2026**, objet « 10 Days Past Due Renewal Reminder 2026-11-03 », indique l'expiration de `locactif.ca` au **3 novembre 2026**, et `Autorenew Enabled N` à cette date. Le relevé Drive du 3 novembre indiquait une échéance différente au 14 décembre. Aucun paiement fait, statut courant des factures **inconnu**. Le `client hold` est une preuve plus récente de suspension.
3. Vercel provider API : 403 sur l'équipe `takatakcas-projects`, malgré CI de comparaison des octets live réussie.
4. Domaines, backups, comptes, paiements, contrats OAuth/SSO : dépendances du propriétaire ou du fournisseur ; **aucun envoi externe ni achat sans accord explicite de Matt par item**.

## Sources de la vérification
- Site officiel GetYourGuide FR : https://www.getyourguide.com/fr-fr/
- Site officiel GetYourGuide EN : https://www.getyourguide.com/en-gb/
- Code LOCACTIF : `site/explore.js`, `site/catalog-utils.mjs`, `site/catalog.json`, `scripts/woocommerce-import.mjs`.
- Preuve LIVE : https://github.com/takatakca/LOCACTIF.CA/actions/runs/47667580543
- Incident DNS : https://github.com/takatakca/LOCACTIF.CA/issues/4
