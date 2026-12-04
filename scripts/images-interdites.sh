#!/usr/bin/env bash
# EX-TRA-03 : aucune illustration, logo ni capture dans le dépôt (les images d'Ankama sont protégées).
# Échoue si un fichier image est suivi par Git, hors des dossiers autorisés (schémas BPMN : du texte SVG).
# Usage : scripts/images-interdites.sh
set -euo pipefail

autorises='^docs/bpmn/'
interdits=$(git -c core.quotePath=false ls-files | grep -iE '\.(png|jpe?g|gif|webp|avif|bmp|tiff?|ico|icns|psd|svg)$' | grep -vE "$autorises" || true)

if [ -n "$interdits" ]; then
  echo "::error::Fichiers image interdits (EX-TRA-03) :" >&2
  echo "$interdits" >&2
  exit 1
fi
echo "Aucun fichier image interdit."
