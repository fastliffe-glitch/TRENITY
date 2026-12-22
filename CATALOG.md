# Catalogue TRENITY — audit des sources

**Date de contrôle : 22 décembre 2026**  
**Périmètre :** les 75 noms de l'inventaire initial. Les URL sont ajoutées uniquement lorsqu'une source publique permet d'identifier le dépôt de façon suffisamment crédible. « À confirmer » signifie qu'aucune URL canonique n'a été validée pendant cet audit — ce n'est pas une preuve d'inexistence.

## Statuts

- **Lien identifié** : dépôt GitHub correspondant trouvé ; cela ne signifie pas que le code a été audité.
- **Fork / continuation** : le dépôt n'est pas l'upstream d'origine.
- **Ambigu / à confirmer** : homonymes, index incomplet ou URL non confirmée.
- **Source retirée / indisponible** : l'upstream annoncé n'est plus publiquement accessible selon les sources consultées.

## Inventaire des 75 projets

| # | Projet | Dépôt identifié | Statut / remarque |
|---:|---|---|---|
| 1 | ARTEX (archive retrouvée sur le GitHub du propriétaire) | [fastliffe-glitch/artex_nouveau-](https://github.com/fastliffe-glitch/artex_nouveau-) ; [fastliffe-glitch/artex](https://github.com/fastliffe-glitch/artex) ; [artex-private-mirror](https://github.com/fastliffe-glitch/artex-private-mirror) | **Archive la plus probante :** `artex_nouveau-` est un fork public de `Hinln/ARTEX`, décrit comme une sauvegarde basée sur `Autumn-27/ARTEX v0.3.15`, avec licence AGPL-3.0 et historique de commits conservé. Vérification des 5 derniers commits : plusieurs commits portent les auteurs `Autumn-27`/`Autumn` (dont le commit de version 0.3.15 du 7 octobre 2026), puis un commit de Hinln du 8 octobre. Le parent GitHub est `Hinln/ARTEX`. `artex` est une continuation communautaire renvoyant à BaaRai/ARTEX ; ne pas la confondre avec l'archive historique. `artex-private-mirror` est privé et distinct. L'archive retrouvée est donc une copie historique crédible, mais pas un dépôt upstream officiel actuellement maintenu par Autumn-27.
| 2 | Cairn | [oritera/Cairn](https://github.com/oritera/Cairn) | Lien identifié ; vérifier licence, sandbox et maintenance avant test. |
| 3 | CyberStrikeAI | [Ed1s0nZ/CyberStrikeAI](https://github.com/Ed1s0nZ/CyberStrikeAI) | Lien historique identifié, mais dépôt signalé comme indisponible ; ne pas supposer que le miroir/fork est officiel. |
| 4 | PentestGPT | [GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT) | Lien identifié ; MIT affichée sur GitHub. |
| 5 | PentAGI | [vxcontrol/pentagi](https://github.com/vxcontrol/pentagi) | Lien identifié ; MIT signalée par les index consultés. |
| 6 | Strix | [usestrix/strix](https://github.com/usestrix/strix) | Lien identifié. |
| 7 | AntiFox | À confirmer | Identité / URL canonique non validée. |
| 8 | CyberStrike | [CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) | Lien identifié dans les sources de veille ; vérifier qu'il s'agit bien de l'entrée initiale. |
| 9 | HalberdStrike | À confirmer | Identité / URL canonique non validée. |
| 10 | Shannon | [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | Lien identifié ; distinguer édition Lite et offre Pro, licences différentes. |
| 11 | Decepticon | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | Lien identifié ; Apache-2.0 signalée dans un index tiers. |
| 12 | T3MP3ST | À confirmer | Identité / URL canonique non validée. |
| 13 | METATRON | [sooryathejas/METATRON](https://github.com/sooryathejas/METATRON) | Lien identifié par recherche de dépôt ; revue du contenu et licence encore requise. |
| 14 | VulnClaw | [unclecheng-li/vulnclaw](https://github.com/unclecheng-li/vulnclaw) | Lien identifié dans la documentation CI du projet. |
| 15 | RedAmon | [samugit83/redamon](https://github.com/samugit83/redamon) | Lien identifié. |
| 16 | Pentest-Swarm-AI | [Armur-Ai/Pentest-Swarm-AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) | Lien identifié ; AGPL-3.0 signalée ; projet offensif à isoler strictement. |
| 17 | PentestAgent | [GH05TCREW/pentestagent](https://github.com/GH05TCREW/pentestagent) | Lien identifié ; ne pas confondre avec l'entrée nbshenxm plus bas. |
| 18 | SAPPER | À confirmer | Identité / URL canonique non validée. |
| 19 | Deep Eye | À confirmer | Plusieurs homonymes possibles ; URL canonique non validée. |
| 20 | pentest-ai | [0xSteph/pentest-ai](https://github.com/0xSteph/pentest-ai) | Lien identifié. |
| 21 | NeuroSploit | [CyberSecurityUP/NeuroSploit](https://github.com/CyberSecurityUP/NeuroSploit) | Lien identifié ; redirection/renommage depuis JoasASantos/NeuroSploit observé. |
| 22 | Xalgorix | [xalgorix/xalgorix](https://github.com/xalgorix/xalgorix) | Lien identifié par index ; vérifier la relation avec l'ancien owner xalgord. |
| 23 | LuaN1aoAgent | [SanMuzZzZz/LuaN1aoAgent](https://github.com/SanMuzZzZz/LuaN1aoAgent) | Lien identifié. |
| 24 | Dark-Moon | [ASCIT31/Dark-Moon](https://github.com/ASCIT31/Dark-Moon) | Lien trouvé dans un index de projets ; vérifier le dépôt et la licence. |
| 25 | PentesterFlow | À confirmer | Un dépôt opencrawler homonyme est apparu ; identité du projet initial non établie. |
| 26 | PentestCode | À confirmer | Nom présent dans des règles de détection ; dépôt source canonique non confirmé. |
| 27 | Vigolium | [vigolium/vigolium](https://github.com/vigolium/vigolium) | Lien identifié. |
| 28 | AIRecon | À confirmer | URL canonique non validée. |
| 29 | Clearwing | [lazarus-ai/clearwing](https://github.com/lazarus-ai/clearwing) | Lien identifié. |
| 30 | Z3r0 | À confirmer | Nom trop ambigu pour attribuer un dépôt. |
| 31 | Cain | À confirmer | Plusieurs projets portent ce nom ; URL canonique non validée. |
| 32 | numasec | [francescostabile/numasec](https://github.com/francescostabile/numasec) | Lien identifié. |
| 33 | Pojun | À confirmer | URL canonique non validée. |
| 34 | StrikeAgent | À confirmer | URL canonique non validée. |
| 35 | Muteki | À confirmer | Nom ambigu ; URL canonique non validée. |
| 36 | Pentest Harness | À confirmer | Intitulé générique ; dépôt précis non validé. |
| 37 | Cyber-AutoAgent | À confirmer | Nom repéré dans des règles de détection ; dépôt source non confirmé. |
| 38 | Mitsu | À confirmer | Nom ambigu ; URL canonique non validée. |
| 39 | Zen-Ai-Pentest | [shadd0wtaka/zen-ai-pentest](https://github.com/shadd0wtaka/zen-ai-pentest) | Lien identifié. |
| 40 | AIDA | [Vasco0x4/AIDA](https://github.com/Vasco0x4/AIDA) | Lien identifié ; AGPL-3.0 signalée par index tiers. |
| 41 | AdStrike | À confirmer | URL canonique non validée. |
| 42 | RedCell | À confirmer | Nom ambigu ; URL canonique non validée. |
| 43 | cyber-harness | À confirmer | Nom repéré dans des règles de détection ; dépôt source non confirmé. |
| 44 | Rogue | À confirmer | Nom trop générique ; URL canonique non validée. |
| 45 | BugTraceAI | À confirmer | URL canonique non validée. |
| 46 | Vibe Pentest | À confirmer | URL canonique non validée. |
| 47 | Halberd | À confirmer | Nom ambigu avec HalberdStrike ; URL canonique non validée. |
| 48 | vulnerator-ai | [irraz/vulnerator-ai](https://github.com/irraz/vulnerator-ai) | Lien identifié. |
| 49 | RedAI | À confirmer | Nom trop générique ; URL canonique non validée. |
| 50 | TARS | [osgil-defense/TARS](https://github.com/osgil-defense/TARS) | Lien identifié dans l'index de projets. |
| 51 | deadend-cli | [xoxruns/deadend-cli](https://github.com/xoxruns/deadend-cli) | Lien identifié. |
| 52 | Apex | À confirmer | Nom trop générique ; URL canonique non validée. |
| 53 | Lyrie | [OTT-Cybersecurity-LLC/lyrie-ai](https://github.com/OTT-Cybersecurity-LLC/lyrie-ai) | Lien identifié. |
| 54 | SecGPT | À confirmer | Plusieurs projets/homonymes possibles ; URL canonique non validée. |
| 55 | BlacksmithAI | [yohannesgk/blacksmith](https://github.com/yohannesgk/blacksmith) | Lien identifié dans un index ; vérifier le nom exact du produit et la licence. |
| 56 | AgntX-Hunter | À confirmer | URL canonique non validée. |
| 57 | Watchtower | À confirmer | Nom très générique ; URL canonique non validée. |
| 58 | Zypheron | À confirmer | URL canonique non validée. |
| 59 | RedWitness | À confirmer | URL canonique non validée. |
| 60 | agent-smith | À confirmer | Nom générique ; URL canonique non validée. |
| 61 | cochise | À confirmer | Mentionné dans un contexte de recherche ; dépôt logiciel canonique non établi. |
| 62 | Phalanx | À confirmer | Nom très générique ; URL canonique non validée. |
| 63 | Incalmo | À confirmer | URL canonique non validée. |
| 64 | Executioner | À confirmer | Nom générique ; URL canonique non validée. |
| 65 | claude-pentest | À confirmer | URL canonique non validée. |
| 66 | PentestAgent (nbshenxm) | [nbshenxm/pentest-agent](https://github.com/nbshenxm/pentest-agent) | Lien identifié dans une liste de références de code. |
| 67 | PentestAssistant | À confirmer | Plusieurs homonymes possibles ; URL canonique non validée. |
| 68 | Moxy | À confirmer | Nom trop générique ; URL canonique non validée. |
| 69 | pentestkit | À confirmer | Nom générique ; URL canonique non validée. |
| 70 | Zack AI Scanner | À confirmer | URL canonique non validée. |
| 71 | AutoPentester | [YasodGinige/AutoPentester](https://github.com/YasodGinige/AutoPentester) | Lien identifié. |
| 72 | HEAVEN | À confirmer | Nom ambigu ; URL canonique non validée. |
| 73 | Ares | À confirmer | Nom très générique ; URL canonique non validée. |
| 74 | SQLMap Skynet | À confirmer | URL canonique non validée. |
| 75 | CyberSentry | À confirmer | Nom ambigu ; URL canonique non validée. |

## Projets pertinents repérés en complément

Ces projets n'étaient pas dans les 75 noms initiaux, mais apparaissent dans des listes de référence spécialisées. Ils élargissent la couverture sans prétendre à l'exhaustivité.

| Projet | Dépôt | Type / remarque |
|---|---|---|
| HexStrike AI | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | Serveur MCP d'orchestration de nombreux outils ; surface d'exécution élevée, revue sécurité obligatoire. |
| CAI (Cybersecurity AI) | [aliasrobotics/cai](https://github.com/aliasrobotics/cai) | Framework IA sécurité ; dépôt archivé le 28 août 2026 selon GitHub, donc non maintenu en amont. |
| Pentest Copilot | [bugbasesecurity/pentest-copilot](https://github.com/bugbasesecurity/pentest-copilot) | Assistant de pentest dans le navigateur. |
| Reaper | [ghostsecurity/reaper](https://github.com/ghostsecurity/reaper) | Proxy de validation de vulnérabilités web ; outil de test, pas nécessairement un agent autonome. |
| AutoPentest | [JuliusHenke/autopentest](https://github.com/JuliusHenke/autopentest) | CLI de tests black-box assistés par LLM. À distinguer d'AutoPentester (#71). |
| Nebula | [berylliumsec/nebula](https://github.com/berylliumsec/nebula) | Harness cybersécurité ; vérifier l'adéquation exacte au périmètre TRENITY. |
| AI-OPS | [antoninoLorenzo/AI-OPS](https://github.com/antoninoLorenzo/AI-OPS) | Assistant de pentest fondé sur des LLM open source. |
| Floki | [Cyb3rWard0g/floki](https://github.com/Cyb3rWard0g/floki) | Framework de workflows agentiques pour la cybersécurité. |
| D-CIPHER / NYU CTF agents | [NYU-LLM-CTF/nyuctf_agents](https://github.com/NYU-LLM-CTF/nyuctf_agents) | Agents orientés CTF et benchmark, pas un pentester généraliste de production. |

Cette liste complémentaire n'est pas exhaustive. Les catalogues communautaires évoluent rapidement et mélangent parfois outils, forks, benchmarks, projets de recherche et produits commerciaux.

## Limites de l'audit

- Les liens ci-dessus sont des candidats de dépôt canonique, pas une validation complète du code.
- Les entrées « À confirmer » ne doivent pas être intégrées ou téléchargées tant que leur identité n'est pas établie.
- Les liens, licences, branches, tags et dépendances doivent être revérifiés au moment de toute adoption.
- Aucun outil n'a été cloné, installé ou exécuté pendant cet audit.

## Sources de veille consultées

- [insidetrust/awesome-ai-pentest](https://github.com/insidetrust/awesome-ai-pentest)
- [scadastrangelove/awesome-ai-security-tools](https://github.com/scadastrangelove/awesome-ai-security-tools)
- [evanthomasluke/awesome-ai-hacking-agents](https://github.com/evanthomasluke/awesome-ai-hacking-agents)
- [Profil GitHub de l'auteur original ARTEX — Autumn-27](https://github.com/Autumn-27) (le dépôt ARTEX n'est plus public)
- [Reuters — retrait d'ARTEX et passage en source fermée, 9 octobre 2026](https://www.reuters.com/world/china/chinese-developer-makes-artex-ai-agent-closed-source-after-korean-bank-hack-2026-10-09/)
- [FBI — FLASH sur ARTEX, 13 novembre 2026](https://www.ic3.gov/CSA/2026/261113.Pdf)
- [PentestGPT — dépôt officiel](https://github.com/GreyDGL/PentestGPT)
- [PentAGI — dépôt officiel](https://github.com/vxcontrol/pentagi)
