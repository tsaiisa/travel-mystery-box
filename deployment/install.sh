
#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

echo "===================================="
echo "Travel Mystery Box Installation"
echo "===================================="

# Check operating system

if [ "$(uname -s)" != "Linux" ]; then
    echo "This script requires Linux."
    exit 1
fi

# Check Node.js

if ! command -v node >/dev/null 2>&1; then
    echo "Node.js is not installed."
    echo "Please install a supported Node.js LTS version."
    exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
    echo "npm is not installed."
    exit 1
fi

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"

if [ "$NODE_MAJOR" -lt 22 ]; then
    echo "Node.js 22 or newer is required."
    exit 1
fi

echo "Node.js version:"
node --version

echo "npm version:"
npm --version

echo "Architecture:"
uname -m

# Install dependencies

echo "Installing project dependencies..."

npm ci

# Prepare environment configuration

if [ ! -f ".env" ]; then

    cp .env.example .env

    chmod 600 .env

    echo "Created .env configuration."
    echo "Please configure GEMINI_API_KEY and GEMINI_MODEL."
    echo "Then run this script again."

    exit 1

fi

chmod 600 .env

# Check deployment configuration

echo "Running deployment checks..."

node deployment/check-deployment.js

echo "===================================="
echo "Installation completed."
echo "Start the server with:"
echo "bash deployment/start.sh"
echo "===================================="
