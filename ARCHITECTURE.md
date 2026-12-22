# Architecture cible

## Positionnement

TRENITY commence comme un catalogue documentaire. Toute évolution vers un outil logiciel doit préserver une séparation stricte entre inventaire, analyse passive, validation humaine et tests autorisés.

## Couches proposées

1. **Catalogue** — métadonnées, sources, licences, versions et notes de revue.
2. **Analyse statique** — lecture du code, inventaire des dépendances, détection de secrets et analyse de configuration.
3. **Laboratoire** — environnement isolé, données synthétiques, cibles volontairement vulnérables et réseau contrôlé.
4. **Orchestration supervisée** — tâches bornées, approbation explicite et arrêt d'urgence.
5. **Rapports** — preuves minimales, résultats reproductibles, limites et recommandations de correction.

## Flux de référence

`Inventaire → Revue de provenance/licence → Analyse statique → Validation humaine → Labo isolé → Rapport`

## Contrôles non négociables

- Aucune cible réelle ajoutée sans preuve d'autorisation et périmètre.
- Pas d'exécution automatique à l'import d'un projet.
- Pas d'accès réseau sortant par défaut depuis le laboratoire.
- Pas de secrets réels dans les jeux de tests.
- Journal d'audit horodaté et exportable.
- Limites de ressources, durée et volume.
- Arrêt immédiat disponible par l'opérateur.

## Hors périmètre

TRENITY ne doit pas fournir de fonctions de furtivité, persistance, vol d'identifiants, exfiltration, déploiement de malware, commande et contrôle ou exploitation autonome de cibles publiques.
