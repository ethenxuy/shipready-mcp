# Demo video script — ShipReady MCP (target 4:10, hard cap 4:55, public YouTube)

## Recording steps (human, ~20 min)
1. Finish SUBMISSION.md parked steps 1–4 (tenant, forge login, deploy, install, seed project `SHIP` with ~12 issues: 7 Done, 1 open Blocker untouched 10+ days, 1 unassigned, 1 overdue).
2. Screen-record at 1080p (phone is fine if desktop unavailable; desktop preferred). Record voiceover live or add captions with the lines below verbatim.
3. Upload to YouTube, visibility **Public**, title: `ShipReady MCP — Release readiness for Jira via Atlassian MCP | Codegeist 2026`. Paste the URL into SUBMISSION.md and Devpost.

## Storyboard
| Time | Screen | Narration |
|---|---|---|
| 0:00–0:25 | Jira board of project SHIP, messy/in-progress | "Every release meeting starts with the same question: are we ready to ship? The answer is in Jira — but nobody wants to count it by hand." |
| 0:25–0:50 | `manifest.yml` in editor, highlight `rovo:mcp` + 4 tools | "ShipReady MCP is a Forge app that exposes release-readiness as an Atlassian MCP server — four read-only tools any agent can call." |
| 0:50–1:40 | Rovo Studio / Rovo Chat with ShipReady Assistant: ask "Are we ready to ship project SHIP?" | Show the tool call, then the answer: score, verdict NOT READY, counts. "No vibes. A deterministic score: percent done, minus blockers, unassigned and overdue work." |
| 1:40–2:30 | Ask "What are the stale blockers in SHIP?" | Show the 10-day-old blocker named. "It names the exact blocker holding the release — and how long it has sat untouched." |
| 2:30–3:10 | Ask "Summarise project SHIP" + "Tell me about SHIP-3" (get-issue) | Show status/priority breakdown and single-issue lookup. |
| 3:10–3:50 | Terminal: `npm test` (5 passing) + code of `readiness.js` scoring | "The scoring is plain deterministic code with unit tests — agents quote it, they never invent it. Read-only, runs as you, no LLM bill." |
| 3:50–4:10 | GitHub repo + Devpost page | "ShipReady MCP — software teams category, built for the Atlassian MCP bonus track. Install link and code are in the description." |
