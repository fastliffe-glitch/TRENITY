import fs from 'fs';
import path from 'path';

const catalogPath = path.join(process.cwd(), 'CATALOG.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
const projects = catalog.projects;

function formatRow(p) {
  const repoLink = p.repo ? `[${p.repo}](https://github.com/${p.repo})` : 'À confirmer';
  const sha = p.sha ? `SHA: \`${p.sha}\`` : 'Non disponible';
  const spdx = p.spxdId || 'Inconnu';
  const proof = p.proof || 'inconnu';
  const audit = p.auditNote ? `_(${p.auditNote})_` : '';
  return `| ${p.id} | ${p.name} | ${repoLink} | ${sha} | ${spdx} | ${proof} ${audit} |`;
}

// Header
let md = `# Catalogue TRENITY — audit des sources\n\n**Date de contrôle :** ${new Date().toISOString().split('T')[0]}\n**Périmètre :** les 75 noms de l'inventaire initial. Les URL sont ajoutées uniquement lorsqu'une source publique permet d'identifier le dépôt de façon suffisamment crédible. « À confirmer » signifie qu'aucune URL canonique n'a été validée pendant cet audit — ce n'est pas une preuve d'inexistence.\n\n## Statuts\n\n- **Lien identifié** : dépôt GitHub correspondant trouvé ; cela ne signifie pas que le code a été audité.\n- **Fork / continuation** : le dépôt n'est pas l'upstream d'origine.\n- **Ambigu / à confirmer** : homonymes, index incomplet ou URL non confirmée.\n- **Source retirée / indisponible** : l'upstream annoncé n'est plus publiquement accessible selon les sources consultées.\n\n## Inventaire des 75 projets\n\n| # | Projet | Dépôt identifié | Statut / remarque |\n|---:|---|---|---|\n`;

for (const p of projects) {
  md += formatRow(p) + '\n';
}

// Footer with complementary projects (optional) – we keep it minimal
md += `\n## Projets pertinents repérés en complément\n\nCes projets n'étaient pas dans les 75 noms initiaux, mais apparaissent dans des listes de référence spécialisées. Ils élargissent la couverture sans prétendre à l'exhaustivité.\n\n| Projet | Dépôt | Type / remarque |\n|---|---|---|\n| HexStrike AI | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | Serveur MCP d'orchestration de nombreux outils ; surface d'exécution élevée, revue sécurité obligatoire. |\n| CAI (Cybersecurity AI) | [aliasrobotics/cai](https://github.com/aliasrobotics/cai) | Framework IA sécurité ; dépôt archivé le 28 août 2026 selon GitHub, donc non maintenu en amont. |\n| Pentest Copilot | [bugbasesecurity/pentest-copilot](https://github.com/bugbasesecurity/pentest-copilot) | Assistant de pentest dans le navigateur. |\n| Reaper | [ghostsecurity/reaper](https://github.com/ghostsecurity/reaper) | Proxy de validation de vulnérabilités web ; outil de test, pas nécessairement un agent autonome. |\n| AutoPentest | [JuliusHenke/autopentest](https://github.com/JuliusHenke/autopentest) | CLI de tests black-box assistés par LLM. À distinguer d'AutoPentester (#71). |\n| Nebula | [berylliumsec/nebula](https://github.com/berylliumsec/nebula) | Harness cybersécurité ; vérifier l'adéquation exacte au périmètre TRENITY. |\n| AI-OPS | [antoninoLorenzo/AI-OPS](https://github.com/antoninoLorenzo/AI-OPS) | Assistant de pentest fondé sur des LLM open source. |\n| Floki | [Cyb3rWard0g/floki](https://github.com/Cyb3rWard0g/floki) | Framework de workflows agentiques pour la cybersécurité. |\n| D-CIPHER / NYU CTF agents | [NYU-LLM-CTF/nyuctf_agents](https://github.com/NYU-LLM-CTF/nyuctf_agents) | Agents orientés CTF et benchmark, pas un pentester généraliste de production. |\n\n## Limites de l'audit\n\n- Les liens ci-dessus sont des candidats de dépôt canonique, pas une validation complète du code.\n- Les entrées « À confirmer » ne doivent pas être intégrées ou téléchargées tant que leur identité n'est pas établie.\n- Les liens, licences, branches, tags et dépendances doivent être revérifiés au moment de toute adoption.\n- Aucun outil n'a été cloné, installé ou exécuté pendant cet audit.\n\n## Sources de veille consultées\n- [insidetrust/awesome-ai-pentest](https://github.com/insidetrust/awesome-ai-pentest)\n- [scadastrangelove/awesome-ai-security-tools](https://github.com/scadastrangelove/awesome-ai-security-tools)\n- [evanthomasluke/awesome-ai-hacking-agents](https://github.com/evanthomasluke/awesome-ai-hacking-agents)\n- [PentestGPT — dépôt officiel](https://github.com/GreyDGL/PentestGPT)\n- [PentAGI — dépôt officiel](https://github.com/vxcontrol/pentagi)`;

const outPath = path.resolve(process.cwd(), 'CATALOG.md');
fs.writeFileSync(outPath, md, 'utf-8');
console.log(`CATALOG.md généré avec ${projects.length} projets vers ${outPath}`);
