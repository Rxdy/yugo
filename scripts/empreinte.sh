#!/usr/bin/env bash
# Empreinte d'un service (bam) : hash de ses sources et de sa configuration de build.
# Même code et même configuration, même empreinte : l'image `c-<empreinte>` est donc réutilisée telle quelle.
# Usage : scripts/empreinte.sh <service>      (à lancer à la racine du dépôt)
set -euo pipefail

service="${1:?service requis}"
config=".github/images/services.json"

jq -e --arg s "$service" '.services[$s]' "$config" > /dev/null || { echo "Service inconnu : $service" >&2; exit 1; }

mapfile -t chemins < <(jq -r --arg s "$service" '.services[$s] | .sources[], .dockerfile' "$config")
{
  # Configuration de build : image, Dockerfile, contexte, plateforme (mais pas la route de santé).
  jq -cS --arg s "$service" '{plateforme: .plateforme, build: (.services[$s] | del(.sante))}' "$config"
  # Contenu des sources suivies par Git : mode, blob et chemin de chaque fichier.
  git ls-files -s -- "${chemins[@]}"
} | sha256sum | cut -c1-16
