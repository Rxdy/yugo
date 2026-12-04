#!/usr/bin/env bash
# Tests des scripts de la CI, dans un dépôt temporaire. Usage : scripts/tests.sh
set -euo pipefail

racine="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -r "$tmp"' EXIT

cd "$tmp"
git init -q -b dev
git config user.email t@t && git config user.name t
mkdir -p .github/images scripts api web docs/bpmn
cp "$racine/.github/images/services.json" .github/images/
cp "$racine"/scripts/*.sh scripts/
echo '{}' > package.json && echo '{}' > package-lock.json
echo a > api/a.ts && echo w > web/w.ts && echo d > api/Dockerfile && echo d > web/Dockerfile
git add -A && git commit -q -m base && base=$(git rev-parse HEAD)

echecs=0
verifie() { if [ "$2" = "$3" ]; then echo "ok   $1"; else echo "ECHEC $1 : attendu « $3 », obtenu « $2 »"; echecs=$((echecs + 1)); fi; }

# Empreinte : stable, propre à chaque service, sensible au code et à la configuration de build.
f_api=$(scripts/empreinte.sh api); f_web=$(scripts/empreinte.sh web)
verifie "empreinte stable" "$(scripts/empreinte.sh api)" "$f_api"
verifie "empreinte distincte par service" "$([ "$f_api" != "$f_web" ] && echo oui)" "oui"
verifie "empreinte de 16 caractères" "${#f_api}" "16"
verifie "service inconnu refusé" "$(scripts/empreinte.sh nope 2>/dev/null || echo refuse)" "refuse"

echo b >> api/a.ts && git commit -qam "api"
verifie "le code d'api change son empreinte" "$([ "$(scripts/empreinte.sh api)" != "$f_api" ] && echo oui)" "oui"
verifie "le code d'api ne change pas celle du web" "$(scripts/empreinte.sh web)" "$f_web"

# Un changement de sante (route de santé) ne change pas l'empreinte ; un changement de plateforme, si.
sed -i 's#"/api/health"#"/api/sante"#' .github/images/services.json
verifie "la route de santé hors empreinte" "$(scripts/empreinte.sh api)" "$(git stash -q && scripts/empreinte.sh api; git stash pop -q)"
git checkout -q .github/images/services.json
sed -i 's#linux/arm64#linux/amd64#' .github/images/services.json
verifie "la plateforme change l'empreinte" "$([ "$(scripts/empreinte.sh web)" != "$f_web" ] && echo oui)" "oui"
git checkout -q .github/images/services.json

# Services impactés.
verifie "api seul" "$(scripts/impactes.sh "$base")" "api"
echo x > web/x.ts && git add -A && git commit -qm web
verifie "api et web" "$(scripts/impactes.sh "$base" | tr '\n' ' ')" "api web "
echo '{"a":1}' > package.json && git commit -qam dep && base2=$(git rev-parse HEAD)
echo '{"a":2}' > package.json && git commit -qam dep2
verifie "un fichier partagé impacte tous les services" "$(scripts/impactes.sh "$base2" | tr '\n' ' ')" "api web "
echo '#' >> scripts/tests.sh && git commit -qam ci
verifie "un changement de CI les impacte tous" "$(scripts/impactes.sh HEAD~1 | tr '\n' ' ')" "api web "
echo '-' > docs/note.md && git add -A && git commit -qm doc
verifie "la documentation n'impacte aucun service" "$(scripts/impactes.sh HEAD~1)" ""
verifie "sans base valide, tous les services" "$(scripts/impactes.sh '' | tr '\n' ' ')" "api web "

# Noms accentués et renommages (git met les noms non ASCII entre guillemets, et cache l'ancien chemin d'un renommage).
git tag avant-accent
echo r > "api/réglages.ts" && git add -A && git commit -qm accent
verifie "un fichier accentué impacte son service" "$(scripts/impactes.sh avant-accent)" "api"
git tag avant-renom
git mv api/a.ts docs/a.ts && git commit -qm renom
verifie "un renommage hors du service l'impacte" "$(scripts/impactes.sh avant-renom)" "api"

# Images interdites.
verifie "dépôt sans image" "$(scripts/images-interdites.sh >/dev/null 2>&1 && echo ok)" "ok"
echo '<svg/>' > docs/bpmn/schema.svg && git add -A && git commit -qm svg
verifie "SVG de BPMN autorisé" "$(scripts/images-interdites.sh >/dev/null 2>&1 && echo ok)" "ok"
echo x > web/logo.png && git add -A && git commit -qm png
verifie "PNG refusé" "$(scripts/images-interdites.sh >/dev/null 2>&1 || echo refuse)" "refuse"
echo x > "web/café.png" && git add -A && git commit -qm png-accent
verifie "PNG accentué refusé" "$(scripts/images-interdites.sh >/dev/null 2>&1 || echo refuse)" "refuse"

[ "$echecs" -eq 0 ] || { echo "$echecs échec(s)"; exit 1; }
echo "Tous les tests des scripts passent."
