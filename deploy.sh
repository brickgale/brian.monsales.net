#!/bin/bash
# Upload first, delete last, so the live site never points at missing files.
set -euo pipefail
cd "$(dirname "$0")"

BUCKET="gs://brian.monsales.net"

[ -f dist/index.html ] || { echo "No build found. Run: pnpm deploy:site" >&2; exit 1; }
# Windows leaves these beside downloaded files.
find dist -name '*:Zone.Identifier' -delete

echo "Uploading new files..."
gsutil -m rsync -r -c -x '^index\.html$' dist "$BUCKET"

echo "Publishing the page..."
# no-cache: Google must check for a newer page instead of serving an hour-old copy.
gsutil -h "Cache-Control:no-cache" cp dist/index.html "$BUCKET/index.html"

echo "Removing files that are no longer used..."
gsutil -m rsync -r -c -d -x '^index\.html$' dist "$BUCKET"

echo "✅ Deployment complete!"
