#!/usr/bin/env bash
# Renders days/DATE/og.png (1200 x 630) from docs/og-day.html and days/DATE/ig.jpg
# (1080 x 1350, for Instagram) from docs/ig-day.html with headless Chrome or Edge.
# Usage: bash scripts/make-og.sh 2026-12-20
set -euo pipefail
DATE="${1:?usage: make-og.sh YYYY-MM-DD}"
cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "$(command -v google-chrome || true)" "$(command -v chromium || true)"; do
  if [ -n "$c" ] && [ -x "$c" ]; then BROWSER="$c"; break; fi
done
: "${BROWSER:?no Chrome or Edge found}"
render() { # template width height output
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size="$2,$3" --virtual-time-budget=10000 --screenshot="$4" \
    "file:///${ROOT// /%20}/docs/$1?date=$DATE" >/dev/null 2>&1
}
render og-day.html 1200 630 "$ROOT/days/$DATE/og.png"
echo "wrote days/$DATE/og.png"
render ig-day.html 1080 1350 "$ROOT/days/$DATE/ig.jpg"
echo "wrote days/$DATE/ig.jpg"
