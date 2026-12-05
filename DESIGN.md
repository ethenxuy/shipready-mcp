# DESIGN — ShipReady MCP for Codegeist 2026

## Verified facts (2026-12-05, official Devpost page codegeist2026.devpost.com)
- Build a Forge app integrating >=1 of Jira / Confluence / JSM / Bitbucket / Teamwork Graph / Rovo.
- Categories (pick 1): Software Teams / Business Teams / Specialized Industries — $15k/$8k/$5k x3 each.
- Bonus tracks, $1,500 x 6 winners each: (a) Best Agents — needs `rovo:agent`, `rovo:agentConnector`, or reusable `rovo:skill`/`action`; (b) Best App with Atlassian MCP — needs a Forge app exposing an MCP server (`rovo:mcp`); (c) Best Teamwork Graph — connects/consumes TWG API; (d) Best Marketplace Published — must be published or submitted for listing, link to listing/review ticket required.
- Submit: Forge installation link + instructions, public YouTube demo <5 min, category + bonus selection, explanation of tech requirement. Deadline in task brief: 2026-12-23 04:00 CST (= 2026-12-22 12:00 PT on Devpost).
- Judging 20% each: Technological Implementation, Design, Potential Impact, Innovation, Presentation.
- Forge LLMs optional / not required; no credits provided. This app uses NO Forge LLM calls (0-credit LLM allowance avoided).
- Forge free tier (developer.atlassian.com/platform/forge/forge-platform-pricing): per app/month 200,000 GB-s Functions, 0.1 GB KVS reads + 0.1 GB writes, 1 GB logs, 100k SQL requests / 730 GB-h SQL storage. This app uses only short Functions + tiny logs — comfortably free. No payment/card needed if usage stays in allowance; do NOT enable LLM/Containers (0 free allowance).

## Chosen track: Best App with Atlassian MCP (primary)
Why: (1) Criterion is mechanically verifiable — one `rovo:mcp` module listing action keys; official tutorials exist ("Build a Rovo MCP hello world app", "Read Jira issues with a Rovo MCP tool", CLI >=13.3.0). (2) No external dependency: Marketplace track needs Atlassian review timing we don't control; TWG track needs Teamwork Graph API access/permissions that are harder to demo without an org tenant; Agents track is crowded and judged more subjectively on agent behaviour. (3) MCP tools are also consumable by Rovo Studio custom agents AND third-party MCP clients — a strong demo story.
Secondary eligibility built in for free: the same actions back a `rovo:agent` + `rovo:skill`, so the app also literally satisfies the Best Agents module criterion if judges/entrant switch the bonus selection before submitting. SUBMISSION.md declares MCP as the selected bonus (one bonus per submission can be won).

## App: ShipReady MCP
Problem: release managers ask "are we ready to ship?" and get vibes. The data is in Jira but scattered.
Solution: 4 read-only, deterministic tools any MCP client / Rovo agent can call:
1. `get-issue` — one issue's summary, status, priority, assignee, due date.
2. `assess-release-readiness` — project (+ optional version/label) -> readiness score 0-100, counts, blockers, unassigned, overdue, verdict (READY / AT RISK / NOT READY). Deterministic scoring in `src/lib/readiness.js`, unit-tested.
3. `find-stale-blockers` — open blockers/highest-priority issues older than N days.
4. `summarise-project` — counts by status / priority / type for a project.
Plus: `rovo:agent` "ShipReady Assistant" whose prompt instructs it to use these tools and never invent numbers; `rovo:skill` packaging the release-readiness playbook; a `jira:projectPage`-free design (no UI build step — keeps `forge lint`/deploy simple and the demo focused on MCP).
Category: **Apps for Software Teams**.
Safety: all tools are GET/read-only (`read:jira-work` only), run as the invoking user (`api.asUser()`), no writes, no external egress (Runs-on-Atlassian friendly), no LLM cost.

## Architecture
manifest.yml -> rovo:mcp (tools = 4 action keys) -> action modules -> function handlers in src/index.js -> Jira REST via @forge/api -> pure scoring in src/lib/readiness.js (tested with node:test, no Forge runtime needed).
