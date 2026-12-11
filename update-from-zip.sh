#!/bin/sh
set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$SCRIPT_DIR"

if ! command -v node >/dev/null 2>&1; then
  echo "[Slightly iOS] Node.js was not found in PATH. Install Node.js 18+ and retry." >&2
  exit 1
fi

exec node "$SCRIPT_DIR/scripts/update-from-zip.mjs" "$@"
