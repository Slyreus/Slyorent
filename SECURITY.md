# Signaler une faille

Pour une faille, utilise « Security > Report a vulnerability » sur GitHub plutôt qu’une issue publique.

Indique la version de Slyorrent et de Windows, les étapes pour reproduire le problème et ce qui se passe. Ne joins pas de torrent privé, de magnet réel, de passkey, de média personnel ni de journal non nettoyé.

Un problème qui expose un fichier, une adresse, un chemin personnel ou permet l’exécution de code doit rester privé pendant sa correction.

La branche 1.x reçoit les corrections de sécurité critiques.

## Composants de la 1.1.13

Electron 45.7.0 embarque Chromium 156.0.8078.129 et Node.js 24.23.0. Le moteur P2P passe à Transmission 4.1.5 et le lecteur utilise FFmpeg et FFprobe 9.1. [Notes de Transmission](https://github.com/transmission/transmission/releases/tag/4.1.5) · [Notes d’Electron](https://releases.electronjs.org/release/v45.7.0)

Le moteur utilise OpenSSL 3.5.10 LTS et libcurl 8.24.0 avec zlib 1.4 intégré. Les archives officielles et chaque DLL sont vérifiées par SHA-256. Les scripts `scripts/build-openssl.ps1` et `scripts/build-curl.ps1` permettent de les recompiler. [Compilation et attestations](https://github.com/Slyreus/Slyorent/actions/runs/49849761159)

Le moteur reçoit un environnement réduit et OpenSSL ne charge pas automatiquement le fichier global `openssl.cnf`. Le contrôle TLS vérifie aussi la décompression d’une réponse gzip et le refus d’un certificat non approuvé.

La CI lance `npm audit` sur toutes les dépendances, y compris les outils de compilation. Tout avis de sécurité signalé bloque la vérification.

ESLint 9 et TypeScript 6 restent les versions compatibles avec les plugins de vérification du projet.
