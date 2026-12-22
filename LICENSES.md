# Suivi des licences — état de l'audit

**Date : 22 décembre 2026**

Une entrée du catalogue ne confère aucun droit sur le code tiers. La licence doit être vérifiée dans le dépôt canonique, au commit/tag réellement utilisé, ainsi que pour les dépendances, modèles, images et outils embarqués.

## Licences repérées dans les sources consultées

| Projet | Licence rapportée | État |
|---|---|---|
| PentestGPT | MIT | Confirmée sur la page GitHub consultée ; vérifier le fichier du tag retenu. |
| PentAGI | MIT | Rapportée par l'index de veille ; confirmation directe du fichier LICENSE à faire. |
| Strix | Apache-2.0 | Rapportée par une comparaison de projets ; confirmation directe à faire. |
| Decepticon | Apache-2.0 | Rapportée par l'index de veille ; confirmation directe à faire. |
| Cairn | AGPL-3.0 | Rapportée par un index de veille ; vérifier aussi les conditions commerciales indiquées par le projet. |
| Pentest-Swarm-AI | AGPL-3.0-only | Rapportée par le manifeste npm du projet ; vérifier les sous-composants. |
| NeuroSploit | MIT | Rapportée par l'index de veille ; confirmer au dépôt canonique courant. |
| Xalgorix | Apache-2.0 | Rapportée par l'index de veille ; confirmer au dépôt canonique courant. |
| AIDA | AGPL-3.0 | Rapportée par l'index de veille ; confirmer au dépôt canonique courant. |
| ARTEX (fork BaaRai) | AGPL-3.0 | Rapportée pour la continuation communautaire ; ne pas l'attribuer à l'upstream retiré sans preuve. |
| Shannon | Lite AGPL-3.0 ; Pro commercial | Séparation rapportée par l'index ; lire les conditions propres à chaque édition. |
| Tous les autres | Inconnue | Ne pas supposer open source ou compatible. |

## Règles d'acceptation

1. Vérifier le fichier LICENSE/COPYING sur le dépôt et la révision précise.
2. Confirmer que le code réellement utilisé est couvert par cette licence.
3. Vérifier les licences des dépendances, modèles, datasets, images Docker et outils appelés.
4. Distinguer open source, source-available, freeware et service commercial.
5. Pour une licence absente ou ambiguë, classer **non approuvé** jusqu'à clarification.
6. Faire valider les obligations copyleft, attribution, brevets et restrictions commerciales avant redistribution ou intégration.

**Important :** ce tableau est une préqualification issue de sources publiques secondaires et de quelques pages officielles. Il ne constitue pas un avis juridique ni un audit de conformité.
