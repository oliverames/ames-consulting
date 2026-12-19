#!/bin/bash
# Fast pre-PR checks. Runs on macOS and on Linux cloud sessions from a fresh clone.
# Mirrors npm run check:all; check:ship (full rebuild and Playwright) stays a pre-deploy step.
set -uo pipefail
cd "$(dirname "$0")/.."

FAILED=()
run() { local name="$1"; shift; echo "== $name"; "$@" || FAILED+=("$name"); }

[ -d node_modules ] || run "npm ci" npm ci --no-audit --no-fund --loglevel=error

for s in check:build-inputs check:publication-boundary check:site-consistency check:functions \
  check:security-headers check:js-syntax lint:js check:html check:structured-data \
  check:image-loading check:event-galleries check:gallery-order-modes check:project-order \
  check:media-provenance; do
  run "$s" npm run --silent "$s"
done

if [ ${#FAILED[@]} -gt 0 ]; then
  printf 'Failed checks:\n'; printf '  - %s\n' "${FAILED[@]}"; exit 1
fi
echo "All checks passed"
