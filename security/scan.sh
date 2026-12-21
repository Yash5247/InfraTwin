#!/usr/bin/env bash

set -euo pipefail
umask 077

cd "$(dirname "$0")/.."

STATUS=0
TEMP_DIR=$(mktemp -d)
trap 'rm -rf -- "$TEMP_DIR"' EXIT

echo "========== VULNERABILITY AND CONFIGURATION SCAN =========="

trivy fs \
    --scanners vuln,misconfig \
    --severity HIGH,CRITICAL \
    --exit-code 1 \
    --skip-dirs .git \
    --skip-dirs application/backend/.venv \
    . || STATUS=1

echo "========== SECRET SCAN =========="

if trivy fs \
    --scanners secret \
    --exit-code 1 \
    --skip-dirs .git \
    --skip-dirs application/backend/.venv \
    --format json \
    --output "$TEMP_DIR/secrets.json" \
    .; then
    echo "Secret scan passed"
else
    echo "Secret scan failed: investigate locally"
    STATUS=1
fi

echo "========== PYTHON DEPENDENCY AUDIT =========="

"${UV_BIN:-uv}" tool run --python 3.12 pip-audit \
    --progress-spinner off \
    -r application/backend/requirements.txt \
    -r application/backend/requirements-dev.txt || STATUS=1

if [ "$STATUS" -eq 0 ]; then
    echo "InfraTwin security checks passed"
else
    echo "InfraTwin security checks failed"
fi

exit "$STATUS"
