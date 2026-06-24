#!/usr/bin/env bash
# Upload site/assets/img references via Higgsfield presigned URLs (called from campaign script).
set -euo pipefail
MANIFEST="$1"
while IFS=$'\t' read -r local_path media_id upload_url content_type; do
  [[ -z "${local_path:-}" ]] && continue
  curl -sfS -X PUT -H "Content-Type: ${content_type}" --data-binary "@${local_path}" "${upload_url}" >/dev/null
  echo "uploaded ${local_path}"
done < "$MANIFEST"
