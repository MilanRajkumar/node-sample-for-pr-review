#!/usr/bin/env bash
set -euo pipefail

# Ensure git repo exists
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || {
  echo "This directory is not a git repo. Run: git init && set a remote first."
  exit 1
}

git checkout -b feature/bad-pr || git checkout feature/bad-pr

cp scripts/bad/index.js src/index.js
cp scripts/bad/client.js src/http/client.js
cp scripts/bad/subscriptionSync.js src/workers/subscriptionSync.js

git add -A
git commit -m "Introduce bad patterns (no timeout, no reqId, no idempotency)"
git push -u origin feature/bad-pr || echo "Push failed. Did you set 'origin' remote?"

echo ""
echo "Bad branch created. Now open a PR from 'feature/bad-pr' to 'main' in GitHub."
echo "Then run your domain-aware review kit against that PR URL."
