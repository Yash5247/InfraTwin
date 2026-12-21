#!/usr/bin/env bash
set -euo pipefail
umask 077

read -r SHA

[[ "$SHA" =~ ^[a-f0-9]{40}$ ]] || {
    echo "Invalid commit SHA"
    exit 1
}

exec 9>/run/lock/infratwin-deploy.lock
flock -n 9

WORK=$(mktemp -d)
trap 'rm -rf -- "$WORK"' EXIT

export GIT_TERMINAL_PROMPT=0

git clone --depth 1 --branch main --single-branch \
    https://github.com/Yash5247/InfraTwin.git \
    "$WORK/source"

ACTUAL_SHA=$(git -C "$WORK/source" rev-parse HEAD)

[[ "$SHA" == "$ACTUAL_SHA" ]] || {
    echo "Commit does not match trusted main branch"
    exit 1
}

IMAGE="infratwin-backend:$SHA"
REPORT="/var/lib/infratwin-releases/$SHA"

mkdir -p "$REPORT"

echo "========== BUILD IMAGE =========="

if ! docker image inspect "$IMAGE" >/dev/null 2>&1; then
    docker build \
        --target runtime \
        -t "$IMAGE" \
        "$WORK/source/application/backend"
fi

echo "========== GENERATE SBOM =========="

trivy image --image-src docker \
    --format cyclonedx \
    --output "$REPORT/sbom.json" \
    "$IMAGE"

echo "========== IMAGE SECURITY GATE =========="

trivy image --image-src docker \
    --scanners vuln \
    --severity HIGH,CRITICAL \
    --exit-code 1 \
    "$IMAGE" | tee "$REPORT/vulnerabilities.txt"

echo "========== KUBERNETES DEPLOYMENT =========="

/usr/local/sbin/infratwin-rollout "$IMAGE"

echo "Release $SHA successfully deployed"
