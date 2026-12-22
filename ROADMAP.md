# Feuille de route TRENITY

## État au 22 décembre 2026

- [x] Dépôt GitHub créé et accessible.
- [x] Huit fichiers documentaires présents sur `main`.
- [x] Inventaire initial des 75 noms conservé.
- [x] Première résolution de liens et revue de sources publiques.
- [ ] Confirmer les URL canoniques des entrées restantes.
- [ ] Vérifier directement les fichiers LICENSE des 75 dépôts.
- [ ] Contrôler les versions, dépendances, commits récents et dépôts archivés.
- [ ] Établir une matrice de risques et de compatibilité laboratoire.
- [ ] Choisir les projets qui seront seulement documentés ou éventuellement testés.
- [ ] Écrire et tester le code applicatif TRENITY, si le projet devient une application.
- [ ] Ajouter CI, tests, configuration, secrets et procédure de déploiement.
- [ ] Effectuer une revue de sécurité avant toute mise en service.

## Phase 1 — Inventaire vérifié

Utiliser [CATALOG.md](CATALOG.md). Les lignes « À confirmer » restent hors intégration. Les forks, miroirs et projets archivés doivent être explicitement distingués de leur upstream.

## Phase 2 — Conformité et sécurité

Utiliser [LICENSES.md](LICENSES.md) et [SECURITY.md](SECURITY.md). Vérifier la provenance, les licences, les dépendances, les permissions et les flux réseau.

## Phase 3 — Prototype de catalogue

Créer une application de gestion documentaire et de métadonnées, sans exécuter les outils tiers. Ajouter recherche, filtres, fiches, sources et statut de vérification.

## Phase 4 — Déploiement

Aucun déploiement logiciel n'est possible à ce stade : le dépôt contient des documents Markdown, pas encore une application, une API, des tests ou une configuration d'hébergement. La mise en ligne du dépôt GitHub est distincte du déploiement d'une application.

## Conditions minimales avant production

- Code applicatif et tests présents.
- CI verte et dépendances verrouillées.
- Aucun secret dans le dépôt.
- Authentification et contrôle d'accès testés.
- Journaux d'audit et politique de conservation définis.
- Cibles de laboratoire explicitement autorisées.
- Revue de sécurité et validation humaine.
