# Yugo

Cloud personnel de fichiers, photos et vidéos : un « portail vers la maison ».
Chaque personne a son compte, ses dossiers et son espace, hébergés chez soi,
sans dépendre des offres d'Apple, de Microsoft ou de Google.

**État : socle en cours** (API et web minimaux, `/health`, navigation).

- [DECISIONS.md](DECISIONS.md) : décisions prises et questions en attente
- [ANALYSE.md](ANALYSE.md) : analyse de faisabilité
- [docs/plan-initial.md](docs/plan-initial.md) : plan de départ

## Principes

- Comptes créés par l'administrateur uniquement, avec un espace limité par personne.
- Chacun garde son intimité : l'administrateur ne voit pas le contenu des autres.
- Originaux jamais modifiés.
- Pas de mot de passe maison : connexion par OIDC et passkeys.

## Développer

```bash
npm install
# Les tests de l'API ont besoin d'un PostgreSQL (CI : conteneur de service)
docker run -d --name yugo-test-pg -e POSTGRES_USER=yugo -e POSTGRES_PASSWORD=yugo -e POSTGRES_DB=yugo -p 55432:5432 postgres:17-alpine
npm test            # API et web, couverture à 100 % exigée (EX-TRA-14)
npm run e2e -w @yugo/web   # navigation, deux largeurs (EX-TRA-05)
```

`YUGO_TEST_DATABASE_URL` remplace l'adresse de base de test par défaut. Les secrets sont lus dans des fichiers, jamais dans l'environnement (voir `.env.example`).

## Déploiement (Docker Compose)

`compose.yaml` ne lance ni Traefik ni CrowdSec : il rejoint le réseau externe `web` du Traefik existant (EX-TRA-01), qui applique déjà CrowdSec, la limitation de débit et les en-têtes de sécurité.

```bash
mkdir -p secrets && openssl rand -base64 24 | tr -d '\n' > secrets/db_password && chmod 644 secrets/db_password
YUGO_DOMAIN=yugo.example.org docker compose up -d --build
```

- Le fichier du secret est monté avec les droits de l'hôte : il doit être lisible par `node` (uid 1000) et par PostgreSQL. `644` le rend lisible par tout compte local de meliodas ; en production, préférer `640` avec un groupe dédié ajouté aux services (`group_add`), à régler au déploiement.
- `YUGO_COMMIT` est fourni au lancement ; il sera inscrit dans l'image avec la promotion par digest (PR suivante).
- `https://<domaine>/health` répond pour le web, `https://<domaine>/api/health` pour l'API ; les deux renvoient le commit (`YUGO_COMMIT`).
- Journaux (EX-TRA-08) : l'API n'écrit que la méthode et le motif de la route, jamais l'URL, la query ni le message des erreurs ; nginx n'a pas de journal d'accès. Écart assumé : le journal d'accès du Traefik existant est global et garde les chemins, donc les URLs de Yugo ne doivent contenir que des identifiants opaques.

## Licence

[GNU AGPL v3](LICENSE).
