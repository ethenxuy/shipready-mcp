# SUBMISSION — Atlassian Codegeist 2026 (Devpost) — ShipReady MCP

Deadline: **2026-12-23 04:00 CST** (Devpost: Dec 22, 12:00 PT). Submit at https://codegeist2026.devpost.com/

## Selections
- **Category:** Apps for Software Teams
- **Bonus track:** Best App with Atlassian MCP
- **Integrates:** Jira, Rovo

## Text fields (paste-ready)
**Project name:** ShipReady MCP

**Tagline:** Are we ready to ship? Any AI agent can now answer — from live Jira data, via Atlassian MCP.

**Description:**
Release meetings run on vibes because the real answer is scattered across a Jira project. ShipReady MCP turns release readiness into four read-only tools exposed as an Atlassian MCP server (Forge `rovo:mcp` module), callable by Rovo Studio custom agents and third-party MCP clients:
• assess-release-readiness — a deterministic 0–100 score and READY / AT RISK / NOT READY verdict for a project or fixVersion, with done/open/blocker/unassigned/overdue counts;
• find-stale-blockers — open Blocker/Highest issues untouched for N+ days, oldest first;
• summarise-project — counts by status, priority and type, plus % done;
• get-issue — a single issue's key facts.
The score is plain, unit-tested code (percent done, minus blockers/unassigned/overdue) — the bundled ShipReady Assistant Rovo agent and release-readiness skill are instructed to quote tool output and never invent numbers. The app is read-only (`read:jira-work`), runs as the invoking user, makes no Forge LLM calls and has no external egress, so it stays inside Forge's free monthly allowance.

**How it meets the technology requirement:** Built on Atlassian Forge (nodejs22.x runtime). `manifest.yml` declares a `rovo:mcp` module ("ShipReady MCP") exposing four `action` modules as MCP tools, backed by one Forge function that queries the Jira REST API via `@forge/api` (`api.asUser().requestJira`). It also declares a `rovo:agent` and a `rovo:skill` that reuse the same actions. Integrates with Jira and Rovo.

**Built with:** Atlassian Forge, Node.js, @forge/api, Jira REST API, Rovo MCP, Rovo Agent, Rovo Skill

## Links (fill after parked steps)
- Installation link: `<PASTE FORGE SHARING/INSTALLATION LINK>`
- Demo video (public YouTube, <5 min): `<PASTE YOUTUBE URL>` — script in DEMO_SCRIPT.md
- Public repo: `<PASTE GITHUB URL>` (repo-ready locally; see parked step 6)

## Judge instructions
1. Open the installation link above and install ShipReady MCP on a Jira Cloud site where you have access (Rovo must be activated on the site).
2. Create or open any Jira project with a mix of Done / in-progress / Blocker issues (a fresh Scrum project with sample data works).
3. In Rovo Studio, create a custom agent and add tools from **Connected apps → ShipReady MCP** (all four), or open the bundled **ShipReady Assistant** agent.
4. Ask: "Are we ready to ship project <KEY>?" — expect a score, verdict and counts. Then: "What are the stale blockers in <KEY>?", "Summarise project <KEY>", "Tell me about <KEY>-1".
5. (Optional, third-party MCP) Enable the app's tools in admin.atlassian.com → Apps → Connected apps → ShipReady MCP → Tools, then connect an MCP client to `https://mcp.atlassian.com/forge/<appId>` where `<appId>` is the UUID in `app/manifest.yml`.

## Parked steps (exact, in order — need the user's Atlassian login / a browser; NOT done by the agent)
1. **Create Atlassian account + free dev site** (email only, no card): go to https://developer.atlassian.com/ → sign up with ethenxuy@gmail.com → create a free Atlassian Cloud site (e.g. `ethenxuy-dev.atlassian.net`) with Jira; activate Rovo on the site (admin.atlassian.com → Rovo). ~10 min.
2. **Forge login:** on any computer/Termux: `npm i -g @forge/cli@latest`, then create an API token at https://id.atlassian.com/manage-profile/security/api-tokens and run `forge login` (email + token). In this workspace afterwards: `HOME=<normal> forge login` then `cd app && forge lint`.
3. **Register + deploy + install:** `cd app && bash deploy.sh` (registers the app — replaces the placeholder `app.id` — lints, deploys to production, installs on the site). Seed a demo project per DEMO_SCRIPT.md step 1.
4. **Installation link:** Developer Console (developer.atlassian.com/console/myapps) → ShipReady MCP → Distribution → Sharing → copy link → paste above.
5. **Demo video:** record per DEMO_SCRIPT.md, upload public to YouTube, paste URL above. (Not faked — no video exists yet.)
6. **GitHub repo:** `gh` is not authenticated in this environment (`gh auth status`: not logged in). Repo is git-initialised locally. To publish: `gh auth login` (as ethenxuy) then `cd ~/workspace/earning-sweep-dec5/codegeist && gh repo create ethenxuy/shipready-mcp --public --source=. --push`.
7. **Devpost submit:** log in to Devpost, start a Codegeist 2026 submission, paste the fields above, select category + MCP bonus, add links, submit before 2026-12-23 04:00 CST.

## Status / blockers
- Code complete; unit tests 5/5 pass; offline manifest validator passes. Forge CLI 16.0.0 verified installable, but `forge lint` itself requires login ("Not logged in") — so lint/deploy/install are parked, not failed.
- Placeholder `app.id` in manifest.yml is intentional; `forge register` replaces it. Do NOT hand-edit a random UUID and deploy someone else's id.
- No payment/card used or needed; Forge LLM and Containers (0 free allowance) are not used.
