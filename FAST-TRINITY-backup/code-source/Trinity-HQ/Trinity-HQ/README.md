# FAST TRINITY • prototype Mac et iPhone

Dossier autonome, sans dépendance npm. Node.js 22 ou 24 recommandé. Ouvrir ce dossier dans Codex en mode local. Ne pas remplacer un ancien dossier TRENITY. Conserver les changements locaux existants et les sauvegarder ailleurs avant toute fusion. Aucun commit, déploiement, achat ou push automatique.

1. Dans le terminal du dossier, vérifier avec node -v puis lancer node test.mjs avant le serveur.
2. Ouvrir Ollama sur le Mac et vérifier ollama list. Si aucun modèle Qwen local n’est présent, choisir une version adaptée à la mémoire disponible avant téléchargement. Le serveur cherche le premier modèle de conversation local dont le nom commence par qwen. Pour le sélectionner explicitement, lancer MODEL='nom-exact-de-la-liste' node server.mjs.
3. Lancer node server.mjs. Ouvrir le lien privé affiché dans le Terminal sur le Mac. Ne jamais coller ce lien dans un chat. Ctrl+C coupe le service. Un redémarrage change la clé. Le statut 503 indique que le modèle est absent ou indisponible.
4. Sur iPhone, utiliser un réseau privé Tailscale personnel avec le Mac et l’iPhone autorisés. Si Tailscale est déjà installé et configuré avec HTTPS et sa commande disponible, ouvrir un second terminal et lancer tailscale serve 3875. Vérifier la configuration existante avant tout changement. Ne pas utiliser Funnel. Ouvrir l’adresse HTTPS affichée dans Safari, puis Partager et Sur l’écran d’accueil. Ouvrir l’app, toucher Liaison, coller uniquement la clé après # depuis le Mac puis Connecter. La clé reste dans la session du navigateur. Les fiches sont accessibles sans clé aux appareils autorisés sur ce réseau. Garder le Mac réveillé pour le chat. Arrêter le partage au premier plan avec Ctrl+C.
5. Tester une question en français. Toucher Voix désactivée pour activer la lecture. Le micro prépare une dictée à relire avant envoi. À défaut, utiliser le micro du clavier. La reconnaissance vocale peut dépendre de services externes du système. Ne pas dicter de secrets.
6. Contrôler en mode avion que les 75 fiches restent consultables après un premier chargement et une réouverture en ligne. Tester la recherche, la reconnexion, la lecture et la dictée sur appareil physique.

Source des noms, numéros et remarques de l’inventaire https://github.com/fastliffe-glitch/TRENITY/blob/main/CATALOG.md . Remarques reprises sans nouvel audit des licences. Les fiches sont consultables, aucun projet tiers n’est installé ni exécuté. Les six postes lancent des fonctions locales sur demande. Les mouvements de veille sont décoratifs. La pastille verte correspond à un traitement en cours. Les contrôles très courts peuvent finir avant la prochaine image. Pas de worker ni d’agents autonomes. Le modèle reçoit les derniers échanges, sans accès direct au catalogue, aux fichiers ou au terminal. Usage personnel de développement uniquement.

Reprise Codex locale — vérifier d’abord les fichiers non suivis de l’ancien projet et créer une copie de sauvegarde vérifiée. Tester cette version sans écraser l’ancienne, contrôler le rendu mobile, Qwen et la voix. Corriger les erreurs reproductibles. Ne jamais publier de clé, ni effectuer de commit, push, création de compte, installation payante ou déploiement sans accord.

## Quartier général animé

Appuyer sur un poste ou sur Équipe. Pincer pour zoomer puis faire glisser la scène. Toucher le visage pour ouvrir les messages. La salle utilise un fond fixe et des éléments Canvas animés, sans rotation 3D libre.

- Code contrôle la syntaxe JSON.
- Data compte les statuts HTTP dans un extrait de journal collé localement.
- Recherche interroge le catalogue.
- Tests vérifie les identifiants et le format des fiches.
- Sécurité calcule une empreinte SHA-256 locale à comparer à une référence fiable.
- Mémoire relit les 50 dernières actions locales du navigateur, hors chat et données saisies.

Ces contrôles ne sont pas transmis à Qwen. La liaison avec le Mac sert au chat. La consultation du catalogue ne permet pas de lancer les projets listés. Aucun logiciel tiers du catalogue n'est installé par cette archive.
