// ShipReady MCP handlers. One Forge function backs all four actions (and therefore all four MCP tools).
let api, route;
try { const f=require('@forge/api'); api=f.default||f; route=f.route; } catch(e){ api=null; }
const { assess, staleBlockers, summarise } = require('./lib/readiness');

function mapIssue(raw){
  const f=(raw&&raw.fields)||{};
  return { key: raw.key, summary: f.summary||'', status: f.status&&f.status.name,
    statusCategory: f.status&&f.status.statusCategory&&f.status.statusCategory.key,
    priority: f.priority&&f.priority.name, type: f.issuetype&&f.issuetype.name,
    assignee: f.assignee&&f.assignee.displayName, reporter: f.reporter&&f.reporter.displayName,
    duedate: f.duedate||null, created: f.created, updated: f.updated };
}
async function searchJira(jql, max=200){
  if(!api) throw new Error('Forge API unavailable outside a Forge runtime; logic is covered by unit tests.');
  const res=await api.asUser().requestJira(route`/rest/api/3/search/jql?jql=${jql}&maxResults=${max}&fields=summary,status,priority,issuetype,assignee,reporter,duedate,created,updated`);
  if(!res.ok) throw new Error(`Jira search failed: HTTP ${res.status}`);
  const body=await res.json();
  return (body.issues||[]).map(mapIssue);
}
function esc(v){ return String(v).replace(/["\\]/g,''); }
async function getIssue({issueKey}){
  if(!api) throw new Error('Forge API unavailable outside a Forge runtime.');
  const res=await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,status,priority,issuetype,assignee,reporter,duedate,created,updated`);
  if(!res.ok) throw new Error(`Issue ${issueKey} not found or not visible (HTTP ${res.status})`);
  const i=mapIssue(await res.json());
  return { ...i, ageDays: i.created? Math.floor((Date.now()-new Date(i.created).getTime())/86400000):null };
}
// Forge action/MCP invocation: payload arrives as { ...inputs } (Rovo action convention varies by surface; accept both)
exports.run = async (payload) => {
  const p = payload||{}; const action = p.actionKey||p.action||p.tool||''; const args = p.inputs||p;
  try{
    if(String(action).includes('get-issue')||args.issueKey && !args.projectKey) return await getIssue(args);
    if(String(action).includes('stale')) { const list=await searchJira(`project = "${esc(args.projectKey)}" ORDER BY updated ASC`); return { projectKey:args.projectKey, staleBlockers: staleBlockers(list, Number(args.days||3)) }; }
    if(String(action).includes('summarise')) { const list=await searchJira(`project = "${esc(args.projectKey)}"`); return { projectKey:args.projectKey, ...summarise(list) }; }
    // default: assess-release-readiness
    let jql=`project = "${esc(args.projectKey)}"`;
    if(args.fixVersion) jql+=` AND fixVersion = "${esc(args.fixVersion)}"`;
    const list=await searchJira(jql);
    return { projectKey:args.projectKey, fixVersion:args.fixVersion||null, ...assess(list) };
  }catch(e){ return { error: String(e.message||e) }; }
};
exports.getIssue=getIssue; exports.searchJira=searchJira; exports.mapIssue=mapIssue;
