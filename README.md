# Sample Node.js Project for Domain-Aware Review Demo

This repo is purposely tiny. It has a “good” baseline and a script that creates a branch with “bad” changes that violate the domain checks (no timeout, no reqId, no idempotency). Use it to test the **domain-aware-review** kits you downloaded.

## Requirements
- Node 18+
- Git
- A GitHub repo you can push to

## Quick start
```bash
# 1) Initialize & install
npm install

# 2) Initialize git, create GitHub repo, push main
git init
git add -A && git commit -m "init good baseline"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main

# 3) Unzip the domain-aware-review kit (v2 or v3) into this repo root and commit the files
#    Ensure .pr_agent.toml and circles_knowledge/* are on your repo.
git add -A && git commit -m "add domain-aware review kit"
git push

# 4) Create a 'bad' branch with violations and push
bash scripts/introduce_bad_changes.sh
# Open a PR in GitHub from 'feature/bad-pr' to 'main'

# 5) Run the local review workflow (in a separate terminal)
#    Export your env vars and target the PR URL
export OPENAI_API_KEY=sk-...     # or PPLX_API_KEY with OPENAI_BASE_URL=https://api.perplexity.ai
export GITHUB_PAT=ghp_...
export PR_URL=https://github.com/<org>/<repo>/pull/<number>

# 5a) Generate PR context
npm run context        # or npm run context:ai/context:openai if your kit supports both

# 5b) (Optional) Deterministic checks
npm run checks

# 5c) Qodo PR review (Docker)
npm run qodo
```
## What the “bad” branch changes
- Removes `timeout` from an HTTP call (uses `got` without timeout).  
- Writes logs **without** `reqId/trace_id/request_id`.  
- Simulates a job/worker write **without** idempotency guard.

This should trigger:
- `HTTP call without explicit timeout`,
- `logs missing reqId/trace_id`,
- `job/worker without idempotency guard`.
