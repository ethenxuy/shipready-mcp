#!/usr/bin/env bash
# ShipReady MCP — register, deploy, install, share. Run AFTER `forge login`.
# Prereqs: npm i -g @forge/cli@latest (needs >=13.3.0 for rovo:mcp); an Atlassian Cloud site with Jira + Rovo activated.
set -euo pipefail
cd "$(dirname "$0")"
npm install
# 1) Register the app: replaces the placeholder app.id in manifest.yml with a real one (interactive, once only).
#    If manifest.yml already has a real app id, skip this line.
forge register --name "ShipReady MCP" || true
# 2) Validate + deploy
forge lint
forge deploy --non-interactive -e production
# 3) Install on your site (replace with your site)
forge install --non-interactive -e production -s YOUR-SITE.atlassian.net -p Jira
# 4) Create the judge installation link: Developer Console > your app > Distribution > Sharing > copy installation link.
echo "Now: open https://developer.atlassian.com/console/myapps/ -> ShipReady MCP -> Distribution -> Sharing, copy the installation link into ../SUBMISSION.md"
