#!/usr/bin/env bash

set -euo pipefail

ARCHIVE="$1"
OUTPUT="$2"

umask 077
mkdir -p "$OUTPUT"

STATUS=0

echo "Scanning container image..."

trivy image \
    --input "$ARCHIVE" \
    --scanners vuln \
    --severity HIGH,CRITICAL \
    --exit-code 1 \
    --format table \
    --output "$OUTPUT/vulnerabilities.txt" || STATUS=1

echo "Generating CycloneDX SBOM..."

trivy image \
    --input "$ARCHIVE" \
    --format cyclonedx \
    --output "$OUTPUT/sbom.json"

exit "$STATUS"
