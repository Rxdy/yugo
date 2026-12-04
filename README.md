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

## Licence

[GNU AGPL v3](LICENSE).
