#!/usr/bin/env bash
# Renders days/DATE/og.png (1200 x 630) from docs/og-day.html with headless Chrome or Edge.
# Usage: bash scripts/make-og.sh 2026-12-20
set -euo pipefail
DATE="${1:?usage: make-og.sh YYYY-MM-DD}"
cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"
for c in "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "$(command -v google-chrome || true)" "$(command -v chromium || true)"; do
  if [ -n "$c" ] && [ -x "$c" ]; then BROWSER="$c"; break; fi
done
: "${BROWSER:?no Chrome or Edge found}"
URL="file:///${ROOT// /%20}/docs/og-day.html?date=$DATE"
OUT="$ROOT/days/$DATE/og.png"
"$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=10000 --screenshot="$OUT" "$URL" >/dev/null 2>&1
echo "wrote days/$DATE/og.png"
