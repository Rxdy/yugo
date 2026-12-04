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
| D19 | **Export et restitution** : l'administrateur peut produire et remettre une sauvegarde, mais **seul l'utilisateur concerné peut la télécharger**. Pour restaurer, l'administrateur remet le dump **sans le lire**. Le chiffrement avec une clé détenue par l'utilisateur est une piste, à trancher dans le cahier des charges (complexité). | Réponse de Rudy à la question sur D18. |
| D20 | **Anti force brute** : nombre d'essais de connexion limité (verrouillage temporaire, limitation par compte et par adresse, alertes à l'administrateur). | Exigence de Rudy. Les passkeys réduisent le risque mais ne le suppriment pas (page d'invitation, récupération de compte). |
| D21 | Interface : **navigation latérale** (barre à gauche sur ordinateur, barre du bas sur mobile). Maquettes validées dans leur organisation ; couleurs provisoires. | Validé par Rudy le 2026-12-03. |
| D22 | Le cahier des charges est écrit **pour un agent qui code et pour garder une trace**, pas pour être lu par Rudy : précis, structuré, testable, sans prose. | Demande de Rudy. |
| D23 | Contenu du cahier des charges : **tous les processus**, décrits **un par un dans l'ordre logique** (connexion d'abord), puis l'évolution client : V0 socle, connexion et comptes, drive, galerie, administration, sauvegardes, mobile. Chaque processus donne des exigences numérotées avec un critère de test. | Demande de Rudy. Servira ensuite aux issues, puis aux BPMN. |
| D24 | **Les diagrammes BPMN sont faits avant les issues**, pour voir l'évolution et la couverture des processus. Les issues sont ensuite créées d'après le cahier (16 issues, voir ordre dans la session) avec le découpage laissé à Claude. | Demande de Rudy, 2026-12-03. |
| D25 | **Tests : toute l'application est couverte** (tous les fichiers, toutes les lignes), seuil bloquant en CI (EX-TRA-14). | Demande de Rudy. |
| D26 | Copie hors site provisoire : restic vers **merlin** (portable de Rudy, qui voyage), avec alerte e-mail après 14 jours sans copie (EX-SAU-07). Cible : le Pi ou le NAS sur un second site après le déménagement (Q7, Q8). Doublons : aucune gestion (EX-DRI-05). Même nom : fenêtre de choix (EX-DRI-02). Corbeille 30 jours, session 30 jours / 7 jours d'inactivité. | Validé par Rudy le 2026-12-03. |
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
| Q7 | Déménagement de Rudy plus tard : le Pi sera un **serveur distant**. Il peut devenir la destination hors site (restic via Tailscale) pendant que le NAS devient le serveur principal. | Voir EX-SAU-02. Impacts : IP publique et DNS des sites du Pi, si le Pi change de lieu. |
| Q8 | Date du déménagement, lieu du Pi, qui l'héberge, SSD pour les sauvegardes. En attendant : copie hors site provisoire à choisir avant d'ouvrir à la famille. | Destination retenue : un second site à soi (option 3, validée par Rudy le 2026-12-03). |

## Reprise de la session (après `/clear`)

État au 2026-12-03 : dépôt `Rxdy/yugo` créé (public, AGPL-3.0, branches `main`, `dev`, `staging`). Ce fichier et `ANALYSE.md` sont à jour mais **pas encore poussés** (modifications locales sur `main`). Maquettes : canevas Claude privé « Yugo maquettes ». Images de référence de Yugo (T3) pas encore fournies.

Prochaines étapes, dans l'ordre :
1. Fait : `docs/cahier-des-charges.md` rédigé, validé par `conseiller`, relu par `relecteur`, corrigé (branche `docs/cahier-des-charges`).
2. Fait : diagrammes BPMN (25 processus, 120 étapes, tout « non implémenté ») dans `docs/bpmn/`, relus par `relecteur` (D24). Les EX-TRA-01, 05, 06, 07 et 13 n'ont pas d'étape propre (citées par `livraison` ou portées par les autres) ; EX-MOB-05, EX-EXP-05 et EX-GAL-08 (V3, V4) ne sont pas dessinées.
3. Préparer les issues (16, voir cahier ; texte validé par Rudy avant publication) : socle `bam` d'abord, puis essai Pocket ID, puis une issue par processus.
4. Pousser les documents sur GitHub via une branche `docs/...` et une PR vers `dev` (jamais de push direct, voir D7).

## Chantier séparé

- **Watchtower** ne met rien à jour (403 sur ghcr pour les images privées). Le plan d'infra est de le remplacer par des images versionnées et un `deploy.sh` (`infra/.perso/TODO.md:29-33`, issue #19). Hors périmètre Yugo, non commencé. Yugo sera déployé par `deploy.sh`.
