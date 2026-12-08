#!/usr/bin/env bash
# Tarik perubahan terbaru dari GitHub (cabang main); bila ada yang baru, build & publikasikan.
# Dijalankan berkala oleh cron di server. Aman dijalankan kapan saja: tanpa perubahan → tidak melakukan apa-apa.
set -euo pipefail
cd "$(dirname "$0")/.."
exec 9>/tmp/sejarahbesar-deploy.lock
flock -n 9 || exit 0
git fetch -q origin main
LAMA=$(git rev-parse HEAD); BARU=$(git rev-parse origin/main)
[ "$LAMA" = "$BARU" ] && exit 0
git merge --ff-only -q origin/main
if git diff --name-only "$LAMA" "$BARU" | grep -qE '^package(-lock)?\.json$'; then npm ci --no-audit --no-fund; fi
./scripts/deploy.sh
echo "$(date '+%F %T') terbit: $(git log -1 --format='%h %s')"
