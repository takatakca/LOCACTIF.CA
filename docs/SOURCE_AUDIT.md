# AUDIT LIVE — 5 décembre 2026, 23 h HNE

Nouveau comportement intentionnel : un audit exécuté n'est **pas** un site sain. [Run 47606620907](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620907) : **FAILURE** après lecture complète, car `locactif.ca` et `www.locactif.ca` affichent `ENOTFOUND` et toutes les lectures WordPress/Store API échouent ; RDAP CIRA retourne `client hold` et `auto renew period`. La date auto-renouvelée `2027-11-03T23:44:59Z` n'est pas une preuve de règlement. `scripts/source-audit.mjs` et `scripts/domain-rdap.mjs` signalent désormais ces dégradations par code de sortie non nul et annotations GitHub Actions. La sonde RDAP tourne même après échec du WordPress grâce à `if: always()`.

La [CI applicative distincte 47606620860](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47606620860) reste verte, avec 17 octets/fichiers de la vitrine Vercel vérifiés contre `main`. Cela ne permet pas de déclarer la source WordPress rétablie.

Toutes les requêtes d'audit sont des lectures publiques sans secret ni écriture. **Aucun achat ou envoi externe sans oui exprès de Matt par item.** Issue P0 [#4](https://github.com/takatakca/LOCACTIF.CA/issues/4) reste bloquée jusqu'à action au registraire.

---
# Réévaluation officielle — 5 décembre 2026

**ATTENTION : les mesures HTTP 403/404 d'octobre sont désormais obsolètes pour l'état DNS courant.**

[GitHub Actions audit `47593883680`](https://github.com/takatakca/LOCACTIF.CA/actions/runs/47593883680), exécution `2026-12-06T01:36Z` (5 décembre à Montréal) :
- `locactif.ca`, `www.locactif.ca` : `DNS ENOTFOUND` depuis runner GitHub Actions ; les sondes HTTP échouent sans rejoindre Apache.
- RDAP officiel CIRA `https://rdap.ca.fury.ca/rdap/domain/locactif.ca` : statuts `client hold`, `auto renew period`, `expiration=2027-11-03T23:44:59Z`, NS ns1 à ns4.mysecurecloudhost.com.
- `client hold` empêche la résolution DNS : intervention au **registraire**, voir [incident P0 #4](https://github.com/takatakca/LOCACTIF.CA/issues/4). Une expiration auto-renouvelée n'atteste ni facture payée ni domaine rétabli.
- MochaHost au 3 novembre : échéance `14/12/2026` ; avis antérieur `03/11/2026`. Reconciliation dans le panneau du registraire obligatoire.
- Nouveau `scripts/domain-rdap.mjs` et calendrier hebdomadaire read-only `.github/workflows/source-audit.yml` chaque lundi 14:37 UTC.

**Ne pas modifier le DNS ni prétendre que le WordPress a été supprimé.** Après levée du `client hold`, relancer DNS, HTTP, inventaire DocumentRoot et sauvegardes historiques.

---

# SOURCE_AUDIT — Historique WordPress/WooCommerce LOCACTIF

Vérification du 15 octobre 2026, depuis les serveurs GitHub Actions (et non par supposition). Audit **lecture seule**.

## Preuves
- Workflow : [Public source audit](https://github.com/takatakca/LOCACTIF.CA/actions/runs/38792613363) ; statut `success` = **exécution de la sonde terminée**, pas fonctionnement de WordPress.
- Commit testé : `6973794c74bdcaf6e31948c95392a95132f1bb73`.
- Fichier : `scripts/source-audit.mjs`.
- DNS : les deux noms `locactif.ca` et `www.locactif.ca` se résolvent depuis GitHub Actions.

| Endpoint | locactif.ca | www.locactif.ca |
|---|---|---|
| Accueil `/` | HTTP 403 | HTTP 403 |
| WordPress REST `/wp-json/` | HTTP 404 | HTTP 404 |
| WooCommerce public `/wp-json/wc/store/v1/products?per_page=1` | HTTP 404 | HTTP 404 |

Les pages HTTP retournent du contenu `text/html; charset=iso-8859-1`. Aucun marqueur WordPress n'a été détecté dans les réponses d'accueil consultables, ce qui ne démontre **pas** que les données WordPress ont disparu : il peut s'agir d'une protection, d'un autre docroot ou d'un WordPress ailleurs.

## Conséquences
- Ne pas lancer `npm run sync:catalog` sur ces URLs en l'état : la Store API publique ne répond pas.
- Ne pas créer un faux inventaire, copier des données clients, ni basculer le DNS.
- Identifier l'hébergement et le chemin WordPress d'origine, puis vérifier s'il est encore utilisé pour les réservations et abonnements.
- Confirmer l'origine correcte et son endpoint public autorisé avant import ; utiliser uniquement une lecture de produits publiés.
- Si la boutique WooCommerce a été retirée ou abandonnée, établir d'abord un inventaire de fichiers, DB, sauvegardes et contrats avant migration.

## Reprendre l'audit
Workflow GitHub : `LOCACTIF - Public source audit (read-only)` → `Run workflow`, ou `node scripts/source-audit.mjs` dans un environnement autorisant DNS/HTTPS. La sonde n'utilise aucun secret ni ne modifie la boutique.

## Limites
Cet audit n'identifie pas le propriétaire DNS, le fournisseur d'hébergement, la configuration PHP, le panneau WordPress, le contenu des commandes, les extensions Booking ou le contrat API TAKATAK. Ces informations nécessitent un accès d'administration explicitement autorisé et approprié.

## Corroboration chronologique (messages de surveillance, pas accès au serveur)
- Des notifications Wordfence et WooCommerce reçues entre le 5 et le 8 octobre 2026 identifiaient encore `locactif.ca` comme site WordPress avec extensions liées à WooCommerce, réservations YITH et abonnements. C'est une preuve **historique**, pas une preuve de fonctionnement le 15 octobre.
- Un avis de renouvellement reçu le 5 octobre 2026 indique pour `locactif.ca` une échéance **2026-11-03**. Vérifier le statut d'enregistrement/auto-renouvellement chez le registraire avant cette date ; ne pas tenter de renouveler sans procédure autorisée.
- Aucune preuve d'un docroot, hôte SSH, sauvegarde exploitable, compte de commerce actif ou API accessible n'est fournie par ces messages. Aucun identifiant ni secret ne doit être ajouté au dépôt.
