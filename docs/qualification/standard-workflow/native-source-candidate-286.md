# STANDARD — qualification source et installée du candidat #286

Le parcours source COMMITTING atteint son terminal public et la synchronisation post-fusion sur un pilote externe réel, avec PostgreSQL en mode `db-only`. Le SDK produit reste figé pendant ce parcours. Une correction de l’observateur externe de qualification a été nécessaire ; cet essai ne constitue donc pas la référence de performance complète avec outillage inchangé. Le GO P0 reste non prononcé.

Ce rapport est un constat de qualification du candidat indiqué. Il ne modifie ni les critères d’acceptation, ni le catalogue, ni les activités restant à démontrer. Les preuves brutes, les coordonnées du pilote privé, les clés et les réponses capturées restent hors du dépôt public.

## Candidat et composition

| Élément | Valeur vérifiée |
| --- | --- |
| PR produit | [#286](https://github.com/leuzeus/aidn/pull/286) |
| SHA testé | `fdb4ccd8f76db8ee9aea7dcaf85c4fde8c77f48f` |
| Archive npm conservée | `aidn-workflow-0.20.0.tgz` |
| SHA-256 de l’archive | `401893234f41a4727ec46529110ea4e0c56981d52a2926c9898f5a21893e9224` |
| Hôte | Windows x64, Node.js `v24.13.1` |
| État canonique | PostgreSQL, `db-only`, projet et périmètre explicites |
| Modèle Native | `gpt-6.2-sol`, effort `medium`, client Codex officiel |
| Connecteur de cette campagne source | version locale figée `0.20.52`, enrôlement logiciel existant |
| Sujet | petit changement déterministe d’intervalle, avec validation automatisée |

Le SDK, les modèles, les bindings, les providers, la configuration Native, les exécutables et les auxiliaires gelés n’ont pas changé. L’archive installée contient les mêmes octets que les 2480 fichiers vérifiés du paquet. Cette parité de fichiers n’est pas présentée comme l’exécution d’un nominal installé.

## Résultats du parcours source

| Contrôle | Verdict | Observation |
| --- | --- | --- |
| Entrée publique | PASS | `aidn runtime workflow-run`, configuration STANDARD, même instance jusqu’à `COMPLETED` |
| Session et cycle | PASS | COMMITTING conservé ; cycle terminé et rattaché à sa session clôturée |
| Plan et produit | PASS | plan accepté, implémentation et checkpoint Git observés |
| Validation | PASS | sept contrôles fonctionnels réussis dans la frontière Windows qualifiée |
| Audit indépendant | PASS | auditeur non contributeur, contexte et fil Native distincts, permissions de lecture du produit ; quatre exigences et trois usages confirmés |
| Décisions | PASS | mode, rétention, promotion, clôture, consentement de fusion et choix de synchronisation acceptés une fois, sans signature manuelle |
| Livraison GitHub | PASS | véritable PR privée, contrôle produit réussi, revue du provider au HEAD exact puis analyse Native R08 acceptée |
| Fusion | PASS | consentement conservé sur le sujet exact et fusion réelle vérifiée indépendamment du journal |
| R09 | PASS | checkout source et fetch effectués par les opérations du workflow, avance rapide, alignement et clôture canonique confirmés |
| Convergence indépendante | PASS | checkout propre, HEAD local égal au commit de fusion et à la branche GitHub réelle ; octets du produit identiques au checkpoint validé |
| Deuxième checkout | PASS | autre répertoire Git, même identité logique et mêmes contenus et métadonnées canoniques de session, cycle et baseline sur PostgreSQL |
| Fermeture Native | PASS | neuf allocations fermées avec checkpoints ; aucun Job restant |
| GO P0 | SKIP | exigences de reprise, de refus, d’effet interrompu et de nominal installé encore ouvertes |

Le second checkout prouve une lecture de l’autorité partagée. Il ne démontre pas une continuation depuis une projection périmée, une base indisponible ou une reprise après interruption.

La qualification de la frontière Windows porte sur la protection contre les écritures et la fermeture des descendants. Elle ne constitue pas une preuve générale d’isolation des lectures ou du réseau. Le résultat positif de l’audit indépendant ne remplace pas le contre-exemple d’un auditeur contributeur refusé.

## Intervention d’outillage conservée

Pendant la campagne, l’observateur externe ne pouvait pas lire `Process.StartTime` pour un PID réutilisé par un service Windows. La première lecture indisponible est conservée. Aucun grant ni acteur supplémentaire n’a été créé à ce point ; le journal et les consommations n’ont pas été réécrits.

L’observateur de qualification a ensuite utilisé `Win32_Process.CreationDate`, avec vérification de l’absence du Job d’origine. Un PID vivant sans identité de création vérifiable, un Job encore présent ou une identité correspondant au processus d’origine restent des refus. La lecture ultérieure établit la réutilisation du PID et la fermeture, sans arrêter le service ni réduire le contrôle.

Cette correction reste distincte du SDK produit et de ses auxiliaires gelés. Elle est néanmoins une modification de la composition externe en cours de campagne : la durée totale observée ne peut pas servir de référence propre avant optimisation. La prochaine exécution complète requise doit figer cet observateur avant son entrée publique.

## Mesures observées

| Mesure | Valeur et portée |
| --- | --- |
| Entrée publique à convergence indépendante | 1470,87 minutes, attentes et diagnostic d’outillage inclus |
| Appels publics | 277 ; somme des durées CLI : 206,80 minutes |
| Aperçus | 148 appels ; 62,04 minutes |
| Exécutions Native | neuf appels ; 22,85 minutes, orchestration Windows incluse |
| Validation produit | 4,30 minutes, frontière Windows incluse |
| Autres contrôles et écritures publics | 117,61 minutes |
| Intervalles observés après les questions | 1242,39 minutes ; interface, hôte et préparation inclus, ventilation humaine exacte inconnue |
| Réponses Native | 17 |
| Sorties et preuves Native débitées | 134454137 octets |
| Tokens déclarés par le client | 649762 au total ; 631372 en entrée, dont 272640 en cache ; 18390 en sortie |
| Tokens du provider de revue GitHub | inconnus |
| Référence de performance avec outillage inchangé | UNAVAILABLE pour cet essai |

Les intervalles englobants d’auxiliaires ne sont pas ajoutés aux durées CLI. Les sous-compteurs de cache et de raisonnement ne sont pas ajoutés aux totaux. Les compteurs du client ne sont pas une facture. Les intervalles entre appels ne sont pas attribués intégralement à l’utilisateur, à PostgreSQL ou au runtime. Aucune cause dominante ni amélioration de performance n’est déduite de ces seuls chiffres.

## Preuves conservées et obligations ouvertes

Les empreintes suivantes désignent les octets des preuves locales restreintes au périmètre opérateur. Les chemins, secrets et traces brutes ne sont pas publiés. Elles permettent une comparaison avec ces preuves lorsqu’un accès autorisé est disponible ; elles ne remplacent pas cet accès.

| Preuve | SHA-256 |
| --- | --- |
| Manifeste gelé avant l’entrée | `ad13e6eae7dc4e94a0dd06f3f7e30aceb242973d3acd8eed57a9389e1f8cd109` |
| Vérification indépendante finale | `458ac3a96fb57385bc4cf5e73ac63626c91190c53a15f70d75dc6f95d64f6410` |
| Mesures de la campagne | `9c34bb1ba4dd11d67047016c17f0efb3f8b8aea00f7d3f62f639860aa1581958` |
| Lecture du deuxième checkout | `587aedbb481bcb1f8b98ad884629c5e4bd18d36f5ae4a6fe9ee50577a481199e` |

Au terme du périmètre source décrit ici, les scénarios dédiés de reprise à une attente humaine, d’acteur sans capacité, d’auditeur contributeur et d’effet `UNKNOWN` réconcilié sur la même occurrence restent à qualifier sur ce candidat. Les tests sur transport doublé ou journal de fichiers ne remplacent pas la preuve réelle PostgreSQL.

Le nominal complet et la reprise depuis l’archive restent des obligations distinctes. La lecture terminale d’événements par `--replay` est synthétique ; elle ne prouve pas un nouveau parcours Native. Les rapports ultérieurs doivent publier leurs propres verdicts, sans réécrire les premiers échecs ni agréger des fragments de plusieurs candidats en GO P0.

`complete_standard_workflow` reste `false`. Aucune entrée `remaining_activities` n’est retirée par ce rapport.

## Rejeu installé interrompu le 12 décembre 2026

L'archive conservée est installée dans un client distinct, avec vérification des 2480 fichiers et observation des modules chargés. Le parcours installé emprunte l'entrée publique avec le SDK installé, PostgreSQL et COMMITTING. Son plan et son implémentation sont enregistrés ; les sept contrôles fonctionnels réussissent. Quatre allocations Native disposent de leurs checkpoints et preuves de fermeture. Leurs huit réponses et 57969205 octets restent comptabilisés.

La mise à jour de Codex Desktop interrompt la cinquième allocation pendant la préparation de l'audit indépendant. Son dispatch signé reste en cours et son allocation réservée, sans résultat, checkpoint ni reçu de fermeture. L'instance canonique est identique à celle du début de cette allocation ; le produit est inchangé. La consommation de cette allocation reste inconnue.

Après redémarrage, l'admission retrouve la même session, son cycle et COMMITTING sur PostgreSQL. Le créateur original est terminé et l'observation actuelle ne trouve aucun processus correspondant aux exécutables et chemins contrôlés. Cette observation ne constitue pas la preuve de fermeture Native manquante. L'aperçu public refuse la reprise avec `STANDARD_ENTRY_NATIVE_NO_ASSIGNMENT_REQUIRED`, `written=false`. La configuration locale Codex a également changé ; le lanceur figé refuse ce changement.

L'audit indépendant et le nominal installé restent `UNAVAILABLE`. La livraison et R09 de cette session restent `NOT_RUN`. L'interruption est classée environnementale ; les sept tests du produit restent `PASS`. Aucun checkpoint n'est reconstruit, aucun journal ancien modifié, aucun compteur remis à zéro et aucun nouvel acteur lancé par le diagnostic. Aucun correctif de récupération n'est présenté comme implémenté ou qualifié.

Le bilan local d'interruption porte l'empreinte `c5202ccdc61b3592d4f71c027ba152443915c491f79f8d8f63db547d66a39f38`. Le manifeste installé figé porte `0818f161b8652f5cd31ad351332b5ad838908a23fccc34129a0e238038d7dc27`. La récupération devra traiter la réservation interrompue et sa consommation avant toute nouvelle allocation, puis revalider les prérequis réellement modifiés. L'absence de processus seule ne donne aucun GO technique à cette reprise. Ce résultat conserve le GO P0 ouvert et ne constitue pas une référence complète de performance.
