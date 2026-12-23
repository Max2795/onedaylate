#!/usr/bin/env bash
# Makes days/DATE/og.png and days/DATE/ig.jpg from the first screen of the day's page.
# Usage: bash scripts/make-og.sh 2026-12-20
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/make-cards.mjs "$@"
