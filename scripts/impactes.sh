#!/usr/bin/env bash
# Services impactés par un changement (bam) : ceux dont une source déclarée a changé.
# Un changement de CI ou de scripts les impacte tous.
# Usage : scripts/impactes.sh <base>     (compare <base>...HEAD ; sans base valide, tous les services)
set -euo pipefail

base="${1:-}"
config=".github/images/services.json"
tous=$(jq -r '.services | keys[]' "$config")

if [ -z "$base" ] || ! git rev-parse --verify --quiet "$base^{commit}" > /dev/null; then
  echo "$tous"
  exit 0
fi

# quotePath=false : pas de guillemets autour des noms accentués ; --no-renames : l'ancien chemin d'un renommage compte.
changes=$(git -c core.quotePath=false diff --name-only --no-renames "$base"...HEAD)

if grep -qE '^(\.github/|scripts/)' <<< "$changes"; then
  echo "$tous"
  exit 0
fi

for service in $tous; do
  while IFS= read -r source; do
    if grep -qE "^${source//./\\.}(/|$)" <<< "$changes"; then
      echo "$service"
      break
    fi
  done < <(jq -r --arg s "$service" '.services[$s] | .sources[], .dockerfile' "$config")
done
