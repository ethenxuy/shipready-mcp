---
name: release-readiness
description: Assess whether a Jira project or release is ready to ship using live Jira data. Use for release-readiness, blocker and project-overview questions.
allowed-tools: assess-release-readiness, find-stale-blockers, summarise-project
---
# Release readiness
1. Identify the project key (ask if missing). Call `assess-release-readiness` (pass fixVersion if the user named a release).
2. If the verdict is not READY, call `find-stale-blockers` to name the specific blockers holding the release.
3. Call `summarise-project` for the status/priority breakdown if the user wants detail.
4. Report: score, verdict, done/open/blocker/unassigned/overdue counts, then the top stale blockers. Quote tool output exactly; never invent numbers.
