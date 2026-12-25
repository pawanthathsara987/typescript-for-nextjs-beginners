#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
npx --no-install tsc -p practicals/phase-03/tsconfig.json
tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT
for folder in practicals/phase-03/lesson-*; do
    name="$(basename "$folder")"
    entry="dist/practicals/phase-03/$name/solution.js"
    if [[ -d "$folder/solution" ]]; then
        entry="dist/practicals/phase-03/$name/solution/main.js"
    fi
    node "$entry" > "$tmp"
    diff -u "$folder/expected-output.txt" "$tmp"
    printf 'PASS %s\n' "$name"
done
echo "All 7 Phase 03 solutions passed."
