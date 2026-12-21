#!/usr/bin/env bash
set -euo pipefail

IMAGE="${1:?Usage: rollout.sh IMAGE}"

k() {
    sudo k3s kubectl -n infratwin "$@"
}

DEPLOYMENT=deployment/infratwin-api

k rollout status "$DEPLOYMENT" --timeout=120s

REVISION=$(k get "$DEPLOYMENT" \
-o jsonpath='{.metadata.annotations.deployment\.kubernetes\.io/revision}')

CONTAINER=$(k get "$DEPLOYMENT" \
-o jsonpath='{.spec.template.spec.containers[0].name}')

SERVICE_IP=$(k get svc infratwin-api \
-o jsonpath='{.spec.clusterIP}')

health_check() {
    curl --max-time 10 -fsS \
    "http://${SERVICE_IP}:8000/health/ready"
}

health_check

echo "Previous revision: $REVISION"
echo "Deploying image: $IMAGE"

k set image "$DEPLOYMENT" "$CONTAINER=$IMAGE"

if k rollout status "$DEPLOYMENT" --timeout=90s && health_check; then
    echo "Deployment successful"
else
    echo "Deployment failed. Initiating rollback."

    k rollout undo "$DEPLOYMENT" --to-revision="$REVISION"
    k rollout status "$DEPLOYMENT" --timeout=120s
    health_check

    echo "Rollback successful. Application recovered."
    exit 1
fi
