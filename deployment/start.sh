
#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

echo "===================================="
echo "Starting Travel Mystery Box"
echo "===================================="

if [ ! -f ".env" ]; then

    echo "Missing .env configuration."

    exit 1

fi

if [ ! -d "node_modules" ]; then

    echo "Dependencies are not installed."

    echo "Run bash deployment/install.sh first."

    exit 1

fi

export NODE_ENV=production

export HARDWARE_MODE=simulation

echo "Hardware mode: simulation"

echo "Physical GPIO is not required."

exec node server/server.js
