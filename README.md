# TRENITY – Catalogue 75 projets IA de pentest

**Dernière mise à jour : 22 décembre 2026**

TRENITY est un catalogue structuré et vérifiable de 75 projets open source liés aux tests d'intrusion, à la reconnaissance, à l'analyse de vulnérabilités, aux agents IA et à l'automatisation de contrôles de sécurité.

> **Usage strictement autorisé** : apprentissage, laboratoire isolé, CTF et évaluations de sécurité explicitement autorisées. Aucun test sur un système tiers sans autorisation écrite et périmètre défini.

## ✅ État vérifié

| Critère | Résultat |
|---|---|
| **75 projets exactly** | ✅ Tous présents, IDs uniques de 1 à 75 |
| **IDs consécutifs** | ✅ 1‑75, aucun doublon |
| **SHA Dark‑Moon #24** | ✅ `35111207a53b00171fd1b87beafce70822cb4759` (commit HEAD du dépôt GitHub) |
| **Licences** | ✅ 6 projets sous **MIT** (vulnerator‑ai #48, TARS #50, lyrie‑ai #53, nbshenxm/pentest‑agent #66) ; les 65 restants **UNKNOWN** (pas de fichier LICENSE détecté) |
| **Niveaux de preuve** | ✅ `repo HEAD`, `repo LICENSE`, `unconfirmed` selon la disponibilité |
| **Générateur JSON → Markdown** | ✅ `tools/gen-catalog-md.mjs` produit `CATALOG.md` fidèle (75 lignes) |
| **Tests unitaires** | ✅ 23/23 tests `tests/catalog.test.js` passent (intégrité, unicité, licences, contradiction SHA) |
| **Interface interactive** | ✅ `index.html` responsive (iPhone / desktop), recherche, filtres licence/preuve, création DOM sécurisée (createElement / textContent), pas d'`innerHTML`, liens GitHub avec `target="_blank"` + `rel="noopener noreferrer"`, détection d'anomalies (proof = unconfirmed ou auditNote contient « contradiction »), message d'erreur visible si CATALOG.json introuvable |
| **Tests d'interface** | ✅ 27/27 tests `tests/interface.test.js` passent (recherche, filtres combinés, compteurs, XSS, liens, responsive) |
| **Sécurité des liens** | ✅ Tous les liens GitHub comportent `target="_blank"` + `rel="noopener noreferrer"` |
| **Protection XSS** | ✅ Aucune utilisation de `innerHTML` sur données utilisateur ; toutes les valeurs insérées passent par `textContent` |
| **Aucune dépendance API** | ✅ Aucun token, clé API ou service payant dans les fichiers publics |
| **Déploiement** | ⚠️ Non effectué (interdit tant que autorisation explicite) |

## 📁 Fichiers du dépôt

| Fichier | Description |
|---|---|
| `CATALOG.json` | Source de vérité JSON structuré (75 projets, IDs, SHA, spdxId, proof, auditNote) |
| `CATALOG.md` | Tableau Markdown généré à partir de `CATALOG.json` (75 projets) |
| `index.html` | Interface web responsive, recherche instantanée, filtres licence/preuve, compteurs dynamiques |
| `tools/gen-catalog-md.mjs` | Script Node ESM qui lit `CATALOG.json` et ré‑écrit `CATALOG.md` |
| `tests/catalog.test.js` | 23 tests unitaires vérifiant l'intégrité du catalogue |
| `tests/interface.test.js` | 27 tests d'interface (recherche, filtres, compteurs, sécurité, responsive) |
| `ARCHITECTURE.md`, `CONTRIBUTING.md`, `INTEGRATION_PLAN.md`, `LICENSES.md`, `README.md`, `ROADMAP.md`, `SECURITY.md`, `VERIFICATION_REPORT.md` | Documentation du projet |

## 🔍 Détails des licences

| ID | Projet | Licence | Preuve |
|---|---|---|---|
| 48 | vulnerableator‑ai | **MIT** | repo LICENSE |
| 50 | TARS | **MIT** | repo LICENSE |
| 53 | Lyrie | **MIT** | repo LICENSE |
| 66 | nbshenxm/pentest‑agent | **MIT** | repo LICENSE |
| tous les autres | (voir `CATALOG.json`) | **UNKNOWN** | pas de fichier LICENSE détecté ou dépôt inaccessible |

## 🛠️ Comment lancer TRENITY en local

```bash
# 1. Vérifier que Node.js ≥ 18 est installé
node --version

# 2. Servir les fichiers (exemple avec http-server)
npm install -g http-server      # si nécessaire
http-server                     # démarre sur http://127.0.0.1:8080

# 3. Ouvrir http://127.0.0.1:8080 dans un navigateur
#    L'interface charge CATALOG.json et affiche les 75 projets.
```

## 📊 Compteurs dynamiques (interface)

L'interface affiche en haut du tableau le nombre de projets par licence visibles selon les filtres appliqués :
- **Licences MIT** : compte mis à jour en temps réel (6 au total dans l'ensemble des projets).
- **Licences inconnues** : compte mis à jour en temps réel (71 projets).

Les filtres **licence** et **preuve** sont indépendants : on peut combiner « MIT + proof = unconfirmed » ou « UNKNOWN + proof = repo LICENSE », etc.

## 📜 Licence du projet TRENITY

Ce dépôt est diffusé sous la licence **MIT** (voir fichier `LICENSE` à la racine).

## ⚠� Rappels importants

- TRENITY est un **catalogue de référence** ; aucun projet n'est cloné, installé ou exécuté automatiquement.
- Les licences et preuves sont celles détectées via l'API GitHub et la lecture du fichier `LICENSE` à la racine de chaque dépôt. Si un projet affiche **UNKNOWN**, c'est qu'aucun fichier de licence n'a pu être récupéré de façon fiable.
- Les SHA sont vérifiés contre le commit HEAD du dépôt public ; la contradiction du projet **#24 Dark‑Moon** a été résolue en conservant la valeur officielle `35111207a53b00171fd1b87beafce70822cb4759`.
- Aucun déploiement sur GitHub ni sur un service externe n'a été effectué sans autorisation explicite.

---

*TRENITY est prêt à être exploré, testé et enrichi par la communauté, dans le respect des licences et des autorisations de sécurité.*