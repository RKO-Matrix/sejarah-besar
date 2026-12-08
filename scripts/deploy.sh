#!/usr/bin/env bash
# Build and publish the site to https://bighistory.rkomatrix.com (nginx on this server).
set -euo pipefail
cd "$(dirname "$0")/.."
DEST=${DEST:-/var/www/bighistory}
npx astro build
mkdir -p "$DEST"
rsync -a --delete dist/ "$DEST/"
chmod -R a+rX "$DEST"
echo "Deployed → $DEST"
