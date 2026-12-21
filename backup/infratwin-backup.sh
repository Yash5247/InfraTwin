#!/usr/bin/env bash

set -euo pipefail
umask 077

cd /var/backups/infratwin

exec 9>.backup.lock
flock -n 9

FILE="infratwin-$(date -u +%Y%m%dT%H%M%SZ).dump"

trap 'rm -f -- "$FILE.tmp" "$FILE.sha256.tmp"' EXIT

pg_dump -Fc -d infratwin -f "$FILE.tmp"

pg_restore --list "$FILE.tmp" > /dev/null

mv "$FILE.tmp" "$FILE"

sha256sum "$FILE" > "$FILE.sha256.tmp"
mv "$FILE.sha256.tmp" "$FILE.sha256"

sha256sum -c "$FILE.sha256"

find . -maxdepth 1 -type f \
    \( -name 'infratwin-*.dump' -o -name 'infratwin-*.dump.sha256' \) \
    -mtime +6 -delete

echo "InfraTwin database backup successful: $FILE"
