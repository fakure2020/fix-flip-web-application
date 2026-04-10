#!/usr/bin/env bash
set -euo pipefail

ROOT="/Users/newusername/Downloads/FIx-flip-web/smart-fix-flip-website-1"
cd "$ROOT" || { echo "Project root not found: $ROOT"; exit 1; }

TS=$(date +%Y%m%d-%H%M%S)
BACKUP_PARENT="$(dirname "$ROOT")"
BACKUP="$BACKUP_PARENT/smart-fix-flip-website-1-backup-$TS"
mkdir -p "$BACKUP"

# Items to keep (exact names)
KEEP=( \
  "package.json" "package-lock.json" "tsconfig.json" "index.html" \
  "src" "public" "README.md" "vite.config.cjs" "vite.config.ts" ".git" "scripts" \
)

echo "Backup folder: $BACKUP"
shopt -s dotglob nullglob
for item in "$ROOT"/* "$ROOT"/.[!.]* "$ROOT"/..?*; do
  name="$(basename "$item")"
  [ "$name" = "." ] && continue
  [ "$name" = ".." ] && continue

  keep=false
  for k in "${KEEP[@]}"; do
    if [ "$name" = "$k" ]; then keep=true; break; fi
  done

  if [ "$keep" = true ]; then
    echo "Keeping: $name"
  else
    echo "Moving: $name -> $BACKUP/"
    mv -v "$item" "$BACKUP/" || echo "Failed to move $name"
  fi
done

# Ensure minimal files exist
if [ ! -f index.html ]; then
  cat > index.html <<'HTML'
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Smart Fix & Flip</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
HTML
  echo "Created minimal index.html"
fi

mkdir -p src/styles
if [ ! -f src/main.tsx ]; then
  cat > src/main.tsx <<'TS'
import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/services.css";
const App = () => <div style={{padding:20,fontFamily:'sans-serif'}}>Smart Fix & Flip — open src/pages/Home.tsx to edit.</div>;
const el = document.getElementById("root");
if (el) createRoot(el).render(<App />);
TS
  echo "Created minimal src/main.tsx"
fi

# create minimal CSS if missing
if [ ! -f src/styles/services.css ]; then
  cat > src/styles/services.css <<'CSS'
body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; }
CSS
  echo "Created minimal src/styles/services.css"
fi

echo
echo "Cleanup complete. Files moved to: $BACKUP"
du -sh "$BACKUP" || true
echo
echo "If node_modules was moved, run in project root to reinstall:"
echo "  cd '$ROOT' && npm install --legacy-peer-deps"
echo "Start dev server:"
echo "  cd '$ROOT' && npm run dev"
