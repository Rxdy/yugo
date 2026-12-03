# Yugo : analyse de faisabilité

Date : 2026-12-03. Base : `test.txt` (plan initial) et lecture des projets et de l'infra de Rudy sous `/home/rxdy/dev`. Chemins cités relatifs à ce dossier. Rien ici n'est exhaustif : les extraits lus sont ciblés.

## 1. Verdict

Faisable. La stack actuelle couvre environ 70 % du besoin. Le nouveau pour Rudy : le mobile, la vidéo (ffmpeg), l'envoi de gros fichiers en flux, Pocket ID.

## 2. Existant utile

**Back et données**
- Node/TypeScript + Fastify + PostgreSQL dans 6 projets : abatelier, traintracks, duck, abyss2, Abyss, abvance.
- Meilleur modèle : `abatelier` (api Fastify + drizzle, migrations numérotées `api/drizzle/`, vitest + Playwright, Makefile, hooks `.githooks/`, secrets en fichiers).
- Upload : `abnd/server/src/tools/multer.ts` (multer, disque). Stockage abstrait : `abflow/backend/storage/index.js`.
- Images : sharp dans `abnd/server/src/tools/multer.ts` et `abview-bpmn/server/app/services/photos.ts` (rotation EXIF). Regroupement par date de prise de vue testé dans `abflow/frontend/tests/views/TimelineView.spec.ts`.
- OIDC : Google, code d'autorisation + PKCE (`abatelier/api/src/google-oauth.ts`, `traintracks/server/src/google.ts`). Pas Pocket ID, pas de découverte de fournisseur, pas de passkeys (celles-ci viendront de Pocket ID).

**Infra**
- Traefik v3.6 sur meliodas : découverte par labels Docker, `socket-proxy` en lecture seule, Let's Encrypt (HTTP-challenge), CrowdSec, limitation de débit (`infra/docker-compose.yml`, `infra/traefik/dynamic/middlewares.yml`).
- Domaine `rxdy.fr` chez OVH, wildcard vers l'IP publique, ports 80/443 redirigés vers le Pi (`infra/README.md:21-45`).
- SMTP : OVH, Brevo en secours ; paquet `rxdy-mail` (`rxdy-mail/src/index.ts`).
- Sauvegarde : `abatelier/scripts/backup/backup.sh` (14 quotidiennes, 8 hebdomadaires, `verify` qui restaure dans une base temporaire) ; CI testant une restauration réelle (`abatelier/.github/workflows/ci.yml:197-231`).
- Conventions : Makefile (`help`, `dev`, `check`, `lint`, `test`, `prod`), AGENTS.md, CONTRIBUTING.md, branches dev, staging, main avec promotion des images, titres de PR `feat:` `fix:` `chore:` `docs:`.

**Machines** (`tailscale/docs/appareils.md`)
- meliodas : Pi 5, 4 Go, carte SD, Traefik + environ 17 sites, chez Rudy.
- diane : HP Z440, Linux. OS, disques et rôle non documentés.
- escanor : PC fixe Windows 11. merlin : poste de développement Linux.
- Aucun NAS existant.

## 3. Écarts pour Yugo

- Aucun React (donc Vue retenu), aucun Flutter/React Native/Expo, aucune trace de ffmpeg, aucun WebAuthn.
- Upload actuel : multer sur disque, pas de flux ni de reprise pour les gros fichiers.
- **Aucune copie hors site** (ni restic, borg, rclone). `letsencrypt/acme.json` n'est pas sauvegardé hors du Pi (`infra/.perso/TODO.md:9`). Aucun test de restauration sur une autre machine.
- Watchtower cassé (voir DECISIONS.md).
- Contraintes du Pi 5 : stockage SD (il faut un SSD USB), 4 Go de mémoire partagés avec les autres sites, pas d'encodeur matériel H.264 (de mémoire, à vérifier dans la documentation officielle).

## 4. Réduire à l'entrée, restituer à la sortie

Réduire un fichier puis lui rendre sa qualité d'origine n'est possible que sans perte.

| Cas | Sans perte (original restitué à l'octet près) | Avec perte (irréversible) |
|---|---|---|
| JPEG | JPEG XL en mode réversible, environ 20 % de gain | Réencodage plus faible |
| HEIC/HEIF, vidéos H.264/HEVC | Quasi rien (déjà compressés) | Transcodage plus léger, original perdu |
| Doublons | Détection par SHA-256 : gain réel | |
| Affichage | Miniatures et aperçus dérivés, original intact | |

La règle « originaux jamais modifiés » interdit la colonne de droite. Recommandation : originaux intacts, aperçus légers servis à l'écran, compression sans perte envisagée plus tard. Décision en attente (Q1).

## 5. Remarques sur le plan initial (`test.txt`)

1. Caddy remplacé par Traefik (D2).
2. Meliodas est sur carte SD : les originaux exigent un SSD externe (Q2).
3. Copie hors site : plus gros trou à combler, à traiter dès la V1.
4. Mobile : le risque principal est l'envoi en arrière-plan sur iOS et les originaux dans iCloud. Proposition : un essai technique dès la V1 plutôt qu'en V3.
5. Manques du plan : vidéos (miniatures, conversion HEIC), envoi reprenable, tables d'invitations, de sessions et de tâches en file, métadonnées EXIF/GPS, interaction corbeille et unicité `(propriétaire, SHA-256)`, supervision.
6. Exposition publique ou Tailscale seul (Q6).
7. Migration vers le NAS : la couche de stockage doit utiliser des chemins relatifs et un identifiant de support dans la base.

## 6. Dépôt public

À vérifier avant de publier :
- Aucun secret, aucune adresse IP ni adresse Tailscale, aucun `.env` (seulement `.env.example`). Les détails d'infrastructure de ce dossier se limitent à des noms de machines et de domaine ; à relire avant publication.
- Aucune illustration, logo ni capture de Wakfu ou d'Ankama : seules les couleurs sont reprises.
- Choisir une licence.
- Pipeline `bam` : protections de branches (rulesets), `.github/images/services.json`, dependabot vers `dev`, route de santé par service.
- Hypothèse à vérifier : le 403 de Watchtower vient des images **privées** sur ghcr. Des images publiques n'exigeraient pas d'authentification, et `bam` déploie de toute façon par digest.

## 7. Suite prévue

1. Réponses aux questions Q1 à Q6.
2. Plan validé par Opus (`conseiller`).
3. Cahier des charges : besoins puis exigences, rédigés avec Rudy.
4. Relecture par `relecteur` avant de le déclarer terminé.
