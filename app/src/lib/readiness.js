// Pure, deterministic release-readiness logic. No Forge imports -> unit-testable anywhere.
const DONE = new Set(['done','closed','resolved','complete','completed','released']);
const BLOCKER_PRIORITIES = new Set(['blocker','highest','critical']);
function norm(s){return String(s||'').trim().toLowerCase();}
function isDone(i){return DONE.has(norm(i.statusCategory))||DONE.has(norm(i.status));}
function isBlocker(i){return BLOCKER_PRIORITIES.has(norm(i.priority));}
function ageDays(iso, now){ if(!iso) return null; const t=new Date(iso).getTime(); if(Number.isNaN(t)) return null; return Math.max(0, Math.floor((now-t)/86400000)); }
function assess(issues, now=new Date()){
  const total=issues.length;
  const done=issues.filter(isDone).length;
  const open=issues.filter(i=>!isDone(i));
  const blockers=open.filter(isBlocker);
  const unassigned=open.filter(i=>!i.assignee);
  const overdue=open.filter(i=>i.duedate && new Date(i.duedate).getTime()<now.getTime());
  const pctDone= total? Math.round(done/total*100):0;
  let score= total? pctDone:0;
  score-= Math.min(40, blockers.length*10);
  score-= Math.min(20, unassigned.length*2);
  score-= Math.min(20, overdue.length*3);
  score=Math.max(0,Math.min(100,score));
  const verdict= total===0? 'NO DATA' : (blockers.length>0||score<50)? 'NOT READY' : score>=85? 'READY':'AT RISK';
  return { total, done, open: open.length, blockers: blockers.length, unassigned: unassigned.length, overdue: overdue.length, pctDone, score, verdict };
}
function staleBlockers(issues, days=3, now=new Date()){
  return issues.filter(i=>!isDone(i)&&isBlocker(i))
    .map(i=>({...i, daysSinceUpdate: ageDays(i.updated, now)}))
    .filter(i=>i.daysSinceUpdate===null||i.daysSinceUpdate>=days)
    .sort((a,b)=>(b.daysSinceUpdate??1e9)-(a.daysSinceUpdate??1e9));
}
function summarise(issues){
  const by=(k)=>{const m={}; for(const i of issues){const v=i[k]||'Unknown'; m[v]=(m[v]||0)+1;} return m;};
  const total=issues.length, done=issues.filter(isDone).length;
  return { total, done, pctDone: total?Math.round(done/total*100):0, byStatus:by('status'), byPriority:by('priority'), byType:by('type') };
}
module.exports={assess, staleBlockers, summarise, isDone, isBlocker, ageDays};
