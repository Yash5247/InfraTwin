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
    for attempt in $(seq 1 12); do
        echo "Health check attempt $attempt/12"

        if curl --max-time 5 -fsS \
            "http://${SERVICE_IP}:8000/health/ready"; then
            echo
            return 0
        fi

        sleep 3
    done

    return 1
}

health_check

echo "Previous revision: $REVISION"
echo "Deploying image: $IMAGE"

k set image "$DEPLOYMENT" "$CONTAINER=$IMAGE"

if k rollout status "$DEPLOYMENT" --timeout=180s && health_check; then
    echo "Deployment successful"
else
    echo "Deployment failed. Initiating rollback."

    k rollout undo "$DEPLOYMENT" --to-revision="$REVISION"
    k rollout status "$DEPLOYMENT" --timeout=120s
    health_check

    echo "Rollback successful. Application recovered."
    exit 1
fi
