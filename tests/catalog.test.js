import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const catalogPath = path.join(process.cwd(), 'CATALOG.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
const projects = catalog.projects;

test('catalog has 75 projects', () => {
  assert.strictEqual(projects.length, 75);
});

test('project IDs are unique and range from 1 to 75', () => {
  const ids = projects.map(p => p.id);
  const unique = new Set(ids);
  assert.strictEqual(unique.size, 75);
  assert.strictEqual(Math.min(...ids), 1);
  assert.strictEqual(Math.max(...ids), 75);
});

test('no duplicate IDs', () => {
  const ids = projects.map(p => p.id);
  const dups = ids.filter((i, idx) => ids.indexOf(i) !== idx);
  assert.strictEqual(dups.length, 0);
});

test('each project has an id field', () => {
  projects.forEach(p => {
    assert.ok(p.id !== undefined, 'project missing id');
  });
});

test('each project has a name field', () => {
  projects.forEach(p => {
    assert.ok(p.name !== undefined, 'project missing name');
  });
});

test('each project has a repo field (may be null)', () => {
  projects.forEach(p => {
    assert.ok(typeof p.repo === 'string' || p.repo === null, 'invalid repo');
  });
});

test('each project has a sha field (may be null)', () => {
  projects.forEach(p => {
    assert.ok(typeof p.sha === 'string' || p.sha === null, 'invalid sha');
  });
});

test('SPDX license IDs are present', () => {
  projects.forEach(p => {
    assert.ok(p.spdxId !== undefined, 'project missing spdxId');
  });
});

test('spdxVerified is a boolean', () => {
  projects.forEach(p => {
    assert.ok(typeof p.spdxVerified === 'boolean', 'spdxVerified not boolean');
  });
});

test('proof level is one of the expected values', () => {
  const valid = ['repo HEAD', 'repo LICENSE', 'unconfirmed', 'none'];
  projects.forEach(p => {
    assert.ok(valid.includes(p.proof), `invalid proof: ${p.proof}`);
  });
});

test('Dark-Moon SHA matches known value', () => {
  const dm = projects.find(p => p.name === 'Dark-Moon');
  assert.strictEqual(dm.sha, '35111207a53b00171fd1b87beafce70822cb4759');
});

test('Dark-Moon audit note mentions contradiction', () => {
  const dm = projects.find(p => p.name === 'Dark-Moon');
  assert.ok(dm.auditNote.includes('contradiction'), 'missing contradiction note');
});

test('vulnerator-ai license is MIT', () => {
  const v = projects.find(p => p.id === 48);
  assert.strictEqual(v.spdxId, 'MIT');
});

test('TARS license is MIT', () => {
  const t = projects.find(p => p.id === 50);
  assert.strictEqual(t.spdxId, 'MIT');
});

test('lyrie-ai license is MIT', () => {
  const l = projects.find(p => p.id === 53);
  assert.strictEqual(l.spdxId, 'MIT');
});

test('nbshenxm/pentest-agent license is MIT', () => {
  const n = projects.find(p => p.id === 66);
  assert.strictEqual(n.spdxId, 'MIT');
});

test('deadend-cli has unknown license', () => {
  const d = projects.find(p => p.id === 51);
  assert.strictEqual(d.spdxId, 'UNKNOWN');
});

test('AutoPentester has unknown license', () => {
  const a = projects.find(p => p.id === 71);
  assert.strictEqual(a.spdxId, 'UNKNOWN');
});

test('CATALOG.md is generated and contains 75 project rows', () => {
  const mdPath = path.join(process.cwd(), 'CATALOG.md');
  const md = fs.readFileSync(mdPath, 'utf-8');
  const rowCount = (md.match(/^\| \d/gm) || []).length;
  assert.strictEqual(rowCount, 75, `expected 75 rows, got ${rowCount}`);
});

test('CATALOG.md contains Dark-Moon entry', () => {
  const md = fs.readFileSync(path.join(process.cwd(), 'CATALOG.md'), 'utf-8');
  assert.ok(md.includes('Dark-Moon'), 'missing Dark-Moon');
});

test('CATALOG.md contains contradiction note for #24', () => {
  const md = fs.readFileSync(path.join(process.cwd(), 'CATALOG.md'), 'utf-8');
  assert.ok(md.includes('contradiction'), 'missing contradiction note in markdown');
});

test('Counter of MIT licences in markdown >= number in JSON', () => {
  const md = fs.readFileSync(path.join(process.cwd(), 'CATALOG.md'), 'utf-8');
  const mitInMd = (md.match(/MIT/gi) || []).length;
  const jsonMit = projects.filter(p => p.spdxId === 'MIT').length;
  assert.ok(mitInMd >= jsonMit, 'MIT count in markdown lower than JSON');
});

test('iPhone viewport meta present in index.html (if exists)', () => {
  const idxPath = path.join(process.cwd(), 'index.html');
  if (fs.existsSync(idxPath)) {
    const idx = fs.readFileSync(idxPath, 'utf-8');
    assert.ok(idx.includes('viewport'), 'missing viewport meta');
  } else {
    test.skip('index.html not yet created');
  }
});
