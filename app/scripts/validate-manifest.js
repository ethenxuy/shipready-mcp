// Offline manifest sanity check (forge lint still recommended after login).
const fs=require('fs'); const m=fs.readFileSync(__dirname+'/../manifest.yml','utf8');
const need=['rovo:mcp:','shipready-mcp','get-issue','assess-release-readiness','find-stale-blockers','summarise-project','rovo:agent:','rovo:skill:','read:jira-work','nodejs22.x'];
const missing=need.filter(s=>!m.includes(s)); if(missing.length){console.error('MISSING',missing);process.exit(1);}
if(!fs.existsSync(__dirname+'/../skills/release-readiness/SKILL.md')){console.error('SKILL.md missing');process.exit(1);}
console.log('manifest OK: rovo:mcp + 4 tools + agent + skill + read:jira-work');
