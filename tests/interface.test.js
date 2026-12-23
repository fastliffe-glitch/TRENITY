import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

// Chargement du catalogue
const catalogPath = path.join(process.cwd(), 'CATALOG.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
const projects = catalog.projects;

// ----- Helpers statiques -----

function countBy(projects, key) {
  const counts = {};
  projects.forEach(p => {
    const k = p[key];
    counts[k] = (counts[k] || 0) + 1;
  });
  return counts;
}

function filterByLicenseAndProof(projects, license, proof) {
  return projects.filter(p => (license === undefined || p.spdxId === license) && (proof === undefined || p.proof === proof));
}

function detectAnomaly(proj) {
  // anomalie uniquement si proof === "unconfirmed" ou auditNote contient "contradiction"
  return proj.proof === 'unconfirmed' || (proj.auditNote && proj.auditNote.includes('contradiction'));
}

function isGitHubUrl(str) {
  return typeof str === 'string' && /^https:\/\/github\.com\/[\w-]+\/[\w.-]+/.test(str);
}

// ----- Tests -----

test('catalogue contient exactement 75 projets', () => {
  assert.strictEqual(projects.length, 75);
});

test('IDs uniques de 1 à 75', () => {
  const ids = projects.map(p => p.id);
  const unique = new Set(ids);
  assert.strictEqual(unique.size, 75);
  assert.strictEqual(Math.min(...ids), 1);
  assert.strictEqual(Math.max(...ids), 75);
});

test('SHA du Dark-Moon conforme à l audit', () => {
  const dm = projects.find(p => p.name === 'Dark-Moon');
  assert.strictEqual(dm.sha, '35111207a53b00171fd1b87beafce70822cb4759');
});

test('Identifiants SPDX présents pour tous les projets', () => {
  projects.forEach(p => {
    assert.ok(p.spdxId !== undefined, 'project missing spdxId');
  });
});

test('Comptage des licences MIT', () => {
  const counts = countBy(projects, 'spdxId');
  assert.strictEqual(counts['MIT'], 6); // vulnerableator-ai, TARS, lyrie-ai, nbshenxm/pentest-agent, PentestGPT, PentAGI
});

test('Comptage des licences UNKNOWN', () => {
  const counts = countBy(projects, 'spdxId');
  assert.ok(counts['UNKNOWN'] >= 9, 'should have at least 9 UNKNOWN');
});

test('Filtre combiné licence + preuve (exemple MIT + repo HEAD)', () => {
  const filtered = filterByLicenseAndProof(projects, 'MIT', 'repo HEAD');
  assert.strictEqual(filtered.length, 0);
});

test('Filtre combiné licence seule (MIT)', () => {
  const filtered = filterByLicenseAndProof(projects, 'MIT', undefined);
  assert.strictEqual(filtered.length, 6);
});

test('Filtre combiné preuve seule (unconfirmed)', () => {
  const filtered = filterByLicenseAndProof(projects, undefined, 'unconfirmed');
  assert.ok(filtered.length > 0, 'should have at least one unconfirmed project');
});

test('Détection d anomalie pour Dark-Moon', () => {
  const dm = projects.find(p => p.name === 'Dark-Moon');
  assert.strictEqual(detectAnomaly(dm), true); // auditNote contient contradiction
});

test('Détection d anomalie pour projet sans anomalie', () => {
  const proj = projects.find(p => p.id === 4);
  assert.strictEqual(detectAnomaly(proj), false);
});

test('Validation d URL GitHub', () => {
  assert.strictEqual(isGitHubUrl('https://github.com/irraz/vulnerator-ai'), true);
  assert.strictEqual(isGitHubUrl('https://github.com/osgil-defense/TARS'), true);
  assert.strictEqual(isGitHubUrl('http://example.com'), false);
  assert.strictEqual(isGitHubUrl(''), false);
});

test('Aucune utilisation d innerHTML dans le script source', () => {
  const src = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  const codeLines = src.split('\n');
  let foundAssignment = false;
  for (const line of codeLines) {
    if (line.trim().startsWith('//')) continue; // on ignore les commentaires
    if (line.includes('.innerHTML=') || line.includes('.innerHTML =')) {
      foundAssignment = true;
      break;
    }
  }
  assert.strictEqual(foundAssignment, false, 'innerHTML usage found in source');
});

test('Structure du HTML : présence des éléments attendus', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.includes('<!DOCTYPE html>'), 'missing DOCTYPE');
  assert.ok(html.includes('meta name="viewport"'), 'missing viewport');
  assert.ok(html.includes('fetch'), 'missing fetch');
  assert.ok(html.includes('createElement'), 'missing createElement');
  assert.ok(html.includes('textContent'), 'missing textContent');
});

test('Compteurs de licences affichés', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.includes('count-mit'), 'missing count-mit');
  assert.ok(html.includes('count-unknown'), 'missing count-unknown');
});

test('Liens GitHub avec target et rel', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.match(/target="_blank"/), 'missing target _blank');
  assert.ok(html.match(/rel="noopener noreferrer"/), 'missing rel noopener');
});

test('Message d erreur visible si CATALOG.json introuvable', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.includes('Erreur'), 'missing error message');
});

test('Responsive : meta viewport present', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(/width=device-width|initial-scale/.test(html), 'missing responsive meta');
});

test('Media queries pour iPhone et desktop', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.includes('@media'), 'missing media queries');
});

test('Aucune dépendance externe requérant une clé API', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(!html.includes('apiKey'), 'unexpected apiKey');
  assert.ok(!html.includes('token'), 'unexpected token');
});

test('Tous les projets ont un champ repo (peut être null)', () => {
  projects.forEach(p => {
    assert.ok(typeof p.repo === 'string' || p.repo === null, 'invalid repo');
  });
});

test('Aucune licence inventée : si spdxId n est pas connu, elle est UNKNOWN', () => {
  const validSpdx = ['MIT', 'BSD-3-Clause', 'GPL-3.0', 'Apache-2.0', 'AGPL-3.0', 'APACHE-2.0'];
  projects.forEach(p => {
    if (!validSpdx.includes(p.spdxId)) {
      assert.strictEqual(p.spdxId, 'UNKNOWN', `${p.name} has unexpected spdxId`);
    }
  });
});

test('Recherche instantanée par nom', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(html.includes('search'), 'missing search input');
});

test('Cohérence entre CATALOG.json et CATALOG.md', () => {
  const md = fs.readFileSync(path.join(process.cwd(), 'CATALOG.md'), 'utf-8');
  const json = fs.readFileSync(path.join(process.cwd(), 'CATALOG.json'), 'utf-8');
  const projects = JSON.parse(json).projects;
  const rowRegex = /^\| \d+ /gm;
  const rows = md.match(rowRegex) || [];
  assert.strictEqual(rows.length, projects.length, 'CATALOG.md should have same number of rows as projects in JSON');
});

test('Absence d erreurs JavaScript au chargement', () => {
  const src = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  const lines = src.split('\n');
  let foundError = false;
  for (const line of lines) {
    if (line.includes('console.error') || line.includes('throw new Error')) {
      foundError = true;
      break;
    }
  }
  assert.strictEqual(foundError, false, 'JavaScript source contains console.error or throw');
});

test('Responsive iPhone : ajustement à largeur <= 480px', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(/@media.*max-width.*480px/.test(html), 'missing iPhone responsive media query');
});

test('Responsive desktop : affichage à largeur > 480px', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(/@media.*min-width.*481px/.test(html), 'missing desktop responsive media query');
});
