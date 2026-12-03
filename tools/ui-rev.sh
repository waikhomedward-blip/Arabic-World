#!/bin/sh
# One UI cycle measurement: capture every UI state on three phones, then count rule breaks. Usage: sh tools/ui-rev.sh UI-NNN "what changed"
set -e
cd "$(dirname "$0")/.."
rm -rf lab/results/ui
AW_UI=1 npx playwright test tests/e2e/ui.spec.ts --project=iphone-webkit --project=iphone-se-webkit --project=android-chromium --workers=1 > /tmp/aw-ui-rev.log 2>&1 || { tail -20 /tmp/aw-ui-rev.log; echo "UI CAPTURE FAILED"; exit 1; }
research-private/.venv/bin/python tools/ui-judge.py "$@"
