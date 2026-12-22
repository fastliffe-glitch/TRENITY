# Plan d'intégration

La stratégie retenue est **catalogue uniquement** : référencer les dépôts, ne pas les ajouter comme sous-modules et ne pas recopier leur code.

## Phase 0 — Assainir l'inventaire

- Confirmer l'URL de chaque projet.
- Vérifier que le dépôt est bien celui du projet recherché.
- Relever licence, date de mise à jour, releases et mainteneurs.
- Identifier les dépendances, modèles et services externes.
- Signaler les dépôts archivés, miroirs ou homonymes.

## Phase 1 — Évaluer

- Lire README, documentation et fichiers de configuration.
- Examiner les permissions et actions réseau.
- Rechercher les secrets accidentels et dépendances à risque.
- Distinguer les capacités documentées des capacités réellement observées.
- Produire une fiche de revue par projet.

## Phase 2 — Sélectionner

Établir une matrice de comparaison : cas d'usage défensif, maturité, facilité d'installation, licence, coût, isolation, qualité des rapports et risque opérationnel.

## Phase 3 — Laboratoire contrôlé

Toute expérimentation future doit se dérouler sur des machines de test dédiées, avec cibles volontairement vulnérables, données synthétiques, accès réseau restreint et supervision humaine.

## Phase 4 — Documentation des résultats

Publier les versions testées, les configurations reproductibles, les limites connues et les mesures de mitigation. Ne pas publier de secrets ni de données issues de systèmes tiers.

## Règle de changement

Aucun outil tiers ne devient une dépendance du projet sans revue technique, revue de licence et validation explicite du responsable TRENITY.
