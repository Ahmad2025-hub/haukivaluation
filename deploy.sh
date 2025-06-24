#!/bin/bash
set -euo pipefail

if [[ -z "${DOCKER_BIN:-}" ]]; then
  dockerbin="podman"
else
  dockerbin="${DOCKER_BIN}"
fi

cd /opt/haukivaluation

echo "Bereinige alte Container..."
$dockerbin compose down || true

echo "Starte neue Container..."
$dockerbin compose -f docker-compose.yaml up -d --build

echo "Warte auf Healthcheck..."

HAUKIVALUATION_CONTAINER="haukivaluation-prod"

for i in {1..10}; do
    if $dockerbin inspect "$HAUKIVALUATION_CONTAINER" >/dev/null 2>&1; then
        echo "Container $HAUKIVALUATION_CONTAINER gefunden"
        break
    fi
    echo "Warte auf Container..."
    sleep 3
done

if ! $dockerbin inspect "$HAUKIVALUATION_CONTAINER" >/dev/null 2>&1; then
    echo "Fehler: Container $HAUKIVALUATION_CONTAINER nicht gefunden"
    $dockerbin ps -a
    exit 1
fi

for i in {1..30}; do
    status=$($dockerbin inspect --format="{{.State.Health.Status}}" "$HAUKIVALUATION_CONTAINER" 2>/dev/null || echo "none")
    echo "Healthcheck-Status: $status"
    
    if [ "$status" = "healthy" ]; then
        echo "Backend ist healthy"
        break
    elif [ "$status" = "unhealthy" ]; then
        echo "Backend ist unhealthy"
        $dockerbin logs "$HAUKIVALUATION_CONTAINER"
        exit 1
    fi
    sleep 4
done

if [ "$status" != "healthy" ]; then
    echo "Healthcheck timed out"
    echo "Container Status:"
    $dockerbin ps
    echo "Container Logs:"
    $dockerbin logs "$HAUKIVALUATION_CONTAINER" || true
    exit 1
fi

echo "Deployment erfolgreich"

echo "Lösche nicht verwendete Container/Images..."
$dockerbin container prune -f || true
$dockerbin image prune -f || true
