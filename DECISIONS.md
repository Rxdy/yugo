# Yugo : décisions

Journal des décisions, de la plus récente à la plus ancienne. Une décision n'est écrite ici que si Rudy l'a validée.

## 2026-12-03

| # | Décision | Pourquoi |
|---|---|---|
| D1 | Web en **Vue** (pas React). | Tous les projets existants sont en Vue 3 + Vite + vitest : compétences et composants réutilisables. |
| D2 | Reverse proxy : **Traefik** (pas Caddy). | Traefik v3.6 tourne déjà sur meliodas avec CrowdSec et limitation de débit. Un second proxy serait inutile. |
| D3 | **V1 sur meliodas** (Raspberry Pi 5), puis **migration vers un vrai NAS** (pas Diane). | Démarrer avec le matériel disponible ; le NAS est la cible. |
| D4 | Besoin de fond : stocker photos et vidéos sur un serveur à soi, ne plus dépendre des offres (payantes ou limitées) d'Apple, Microsoft et Google. | Indépendance vis-à-vis des géants. |
| D5 | Connexion par passkeys : acceptée. La **récupération de compte** (perte d'un téléphone) est une exigence à prévoir. | Sans mot de passe, la perte d'un appareil bloquerait l'accès. |
| D6 | Direction artistique : couleurs de Yugo (Wakfu). Seules les couleurs sont reprises, aucune illustration ni logo Ankama dans le dépôt. | Dépôt public, droits d'auteur. Palette à extraire d'images de référence fournies par Rudy. |
| D7 | Le dépôt suit la pipeline de référence `bam` (`/home/rxdy/dev/bam/README.md`) : branches `dev`, `staging`, `main`, images construites une fois, promotion par digest, version `vX.Y.Z` sur `main`. | Tout projet de Rudy s'aligne dessus. |
| D8 | Dépôt GitHub **public**, souhaité par Rudy. Création en attente de confirmation (nom, propriétaire, licence). | Voir « Dépôt public » dans [ANALYSE.md](ANALYSE.md). |
| D9 | Web et mobile en **PWA Vue** (installable sur iPhone et Android). Yugo repart de zéro, **indépendant d'abflow** : abflow sert de retour d'expérience, pas de base de code. | abflow est déjà une PWA Vue self-hosted sur Pi (timeline, doublons SHA-256, EXIF, quotas), mais mono-utilisateur, auth maison (bcrypt + JWT), Express en JavaScript : incompatible avec les règles de Yugo. |
| D10 | Dépôt : `Rxdy/yugo`, public, open source, licence **AGPL-3.0**. | Les services de Rudy (abatelier, abvigie, Abdns, abvance) sont en AGPL-3.0 ; le 0BSD est réservé aux bibliothèques (abui). Licence validée par Rudy le 2026-12-03. |
| D16 | **Comptes créés uniquement par l'administrateur** : pas d'inscription libre. L'administrateur donne à chaque utilisateur un espace limité (quota), qu'il peut augmenter à tout moment. | Cloisonner l'usage et éviter que n'importe qui utilise le service. |
| D17 | **Confidentialité : l'administrateur ne voit rien du contenu des autres** (ni fichiers, ni noms, ni dossiers). Il ne voit que ce qu'il faut pour administrer (existence du compte, quota et espace utilisé : à confirmer). | Chacun garde son intimité. Exigence forte, à tester. |
| D18 | **Sauvegarde et restitution par utilisateur** : l'administrateur peut produire un export (dump) d'un seul utilisateur et le lui remettre, sans mélanger avec les autres. | Pouvoir rendre à quelqu'un ses données, et seulement les siennes. Doit être compatible avec D17 (l'export ne doit pas révéler le contenu à l'administrateur, ou l'accès doit être explicite). |
| D11 | **Sauvegarde automatique : on commence par l'envoi manuel**, on verra plus tard. Usage personnel d'abord. | Répond à Q5 pour la V1 et la V2. |
| D12 | Yugo est un **service à part** : pas d'API, de clés ni de code partagés avec abflow ou abview. abflow continue de servir abview. | Ne pas mélanger les outils et les services. |
| D13 | Yugo est un **« drive »** : chaque utilisateur a son compte, crée ses dossiers comme il veut, envoie **tout type de fichier** (photos, vidéos, documents), les prévisualise et les lit dans l'application. La **galerie** est une vue qui rassemble ses photos et vidéos de tous ses dossiers. | Expérience de type Google Drive, avec galerie en plus. |
| D14 | **Espaces de stockage dédiés** (idée à préciser) : une personne qui veut de la place achète un disque, Rudy l'ajoute au NAS, et cet espace et sa capacité lui sont réservés. | Voir les difficultés dans ANALYSE.md. |
| D15 | Ce qui plaît dans abflow à garder : envoi de tout, aperçu, lecture dans l'application. À améliorer : l'interface et surtout le visuel. | Retour de Rudy, abflow fonctionne toujours. |

## Tâches pour Rudy

| # | Tâche |
|---|---|
| T1 | Inventaire des appareils de la famille (modèle, version d'iOS ou d'Android) pour vérifier la compatibilité des passkeys. |
| T2 | Retrouver un SSD externe pour le Pi (capacité à indiquer, Q2). |
| T3 | Fournir 2 ou 3 images de référence de Yugo pour extraire la palette. |

## Décisions en attente

| # | Question | Éléments |
|---|---|---|
| Q1 | Réduction de taille à l'entrée, qualité restituée à la sortie : quelle politique ? | Voir [ANALYSE.md](ANALYSE.md), section 4. Recommandation : originaux intacts + aperçus légers dérivés. |
| Q2 | Disque externe pour le Pi (SSD USB) : existe-t-il, quelle capacité ? | La carte SD ne convient pas pour les originaux. |
| Q3 | Famille : nombre de personnes, iPhone/Android, volume actuel en Go. | Dimensionne stockage, quotas, mobile. |
| Q4 | Pocket ID hébergé sur le Pi (un service de plus) ? | Mémoire du Pi : 4 Go partagés avec environ 17 sites. |
| Q5 | Sauvegarde automatique (V3), à décider plus tard (voir D11) : une PWA ne peut pas lire la photothèque en arrière-plan, surtout sur iPhone. | Piste : enveloppe native Capacitor réutilisant le code Vue (à vérifier). Flutter et React Native ne sont plus retenus par défaut. |
| Q6 | Exposition : publique (`*.rxdy.fr` pointe déjà sur le Pi) ou Tailscale seul ? | Tailscale seul impose de l'installer chez chaque membre de la famille. |

## Chantier séparé

- **Watchtower** ne met rien à jour (403 sur ghcr pour les images privées). Le plan d'infra est de le remplacer par des images versionnées et un `deploy.sh` (`infra/.perso/TODO.md:29-33`, issue #19). Hors périmètre Yugo, non commencé. Yugo sera déployé par `deploy.sh`.
