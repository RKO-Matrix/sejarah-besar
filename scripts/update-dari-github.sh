#!/usr/bin/env bash
# Tarik perubahan terbaru dari GitHub (cabang main); bila versi ini belum terbit, build & publikasikan.
# Dijalankan berkala oleh cron di server. Aman dijalankan kapan saja: tanpa perubahan → tidak melakukan apa-apa.
# Commit yang terakhir terbit dicatat di .git/terbit-terakhir, sehingga commit yang dibuat & di-push
# langsung dari server ini pun ikut terbit.
set -euo pipefail
cd "$(dirname "$0")/.."
CATATAN=.git/terbit-terakhir
exec 9>/tmp/sejarahbesar-deploy.lock
flock -n 9 || exit 0
git fetch -q origin main
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  git merge --ff-only -q origin/main
fi
SEKARANG=$(git rev-parse HEAD)
TERBIT=$(cat "$CATATAN" 2>/dev/null || true)
[ "$SEKARANG" = "$TERBIT" ] && exit 0
if [ -n "$TERBIT" ] && git diff --name-only "$TERBIT" "$SEKARANG" | grep -qE '^package(-lock)?\.json$'; then
  npm ci --no-audit --no-fund
fi
./scripts/deploy.sh
echo "$SEKARANG" > "$CATATAN"
echo "$(date '+%F %T') terbit: $(git log -1 --format='%h %s')"
