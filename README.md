# ShipReady MCP — Codegeist 2026

**"Are we ready to ship?" — answered from live Jira data, by any AI agent.**

ShipReady MCP is an Atlassian Forge app that exposes four read-only release-readiness
tools as an **Atlassian MCP server** (`rovo:mcp`), so Rovo Studio custom agents and
third-party MCP clients can answer release questions with real numbers instead of vibes.

- **Category:** Apps for Software Teams
- **Bonus track:** Best App with Atlassian MCP (also includes `rovo:agent` + `rovo:skill`)
- **Integrates:** Jira + Rovo. Read-only, `read:jira-work` only, runs as the invoking user, no Forge LLM calls, no external egress.

## Tools (MCP = actions)
| Tool | Verb | What it returns |
|---|---|---|
| `get-issue` | GET | One issue: summary, status, priority, assignee, reporter, due date, age |
| `assess-release-readiness` | GET | Score 0–100 + verdict READY / AT RISK / NOT READY, done/open/blocker/unassigned/overdue counts (optional `fixVersion` scope) |
| `find-stale-blockers` | GET | Open Blocker/Highest issues untouched for ≥ N days (default 3), oldest first |
| `summarise-project` | GET | Counts by status / priority / type, total, % done |

Scoring is deterministic code (`app/src/lib/readiness.js`), not an LLM guess:
start at % done, −10 per open blocker (cap −40), −2 per unassigned open issue (cap −20),
−3 per overdue open issue (cap −20); any open blocker or score <50 ⇒ NOT READY.

## Repo layout
- `DESIGN.md` — verified rules, track choice + justification, architecture
- `app/` — the Forge app: `manifest.yml`, `src/index.js` (handlers), `src/lib/readiness.js` (pure logic), `skills/release-readiness/SKILL.md`, `test/` (unit tests)
- `SUBMISSION.md` — complete Devpost submission package + remaining steps
- `DEMO_SCRIPT.md` — <5 min YouTube demo script/storyboard + exact recording steps
- `app/deploy.sh` — one-shot register/deploy/install/share script (needs Atlassian login)

## Local validation (no Atlassian account needed)
```bash
cd app && npm install && npm test        # 5/5 unit tests pass (node:test)
node scripts/validate-manifest.js        # manifest OK: rovo:mcp + 4 tools + agent + skill
```
`forge lint` / `forge deploy` require `forge login` — see SUBMISSION.md "Parked steps".

## Judge install instructions
See SUBMISSION.md § Judge instructions (installation link placeholder to be filled after deploy).
