const { test } = require('node:test'); const assert = require('node:assert');
const { assess, staleBlockers, summarise } = require('../src/lib/readiness');
const NOW = new Date('2026-12-05T00:00:00Z');
const issues=[
 {key:'P-1',status:'Done',statusCategory:'done',priority:'High',assignee:'A',updated:'2026-12-01T00:00:00Z'},
 {key:'P-2',status:'In Progress',statusCategory:'indeterminate',priority:'Blocker',assignee:'B',updated:'2026-11-20T00:00:00Z'},
 {key:'P-3',status:'To Do',statusCategory:'new',priority:'Medium',assignee:null,duedate:'2026-11-01',updated:'2026-12-04T00:00:00Z'},
];
test('assess: counts and NOT READY with an open blocker',()=>{ const r=assess(issues,NOW); assert.equal(r.total,3); assert.equal(r.done,1); assert.equal(r.blockers,1); assert.equal(r.unassigned,1); assert.equal(r.overdue,1); assert.equal(r.verdict,'NOT READY'); assert.ok(r.score<50); });
test('assess: all done = READY 100',()=>{ const r=assess([{status:'Done',statusCategory:'done',priority:'Low',assignee:'A'}],NOW); assert.equal(r.score,100); assert.equal(r.verdict,'READY'); });
test('assess: empty = NO DATA',()=>{ assert.equal(assess([],NOW).verdict,'NO DATA'); });
test('staleBlockers: only old open blockers',()=>{ const s=staleBlockers(issues,3,NOW); assert.equal(s.length,1); assert.equal(s[0].key,'P-2'); assert.equal(s[0].daysSinceUpdate,15); });
test('summarise: groupings',()=>{ const s=summarise(issues); assert.equal(s.total,3); assert.equal(s.byStatus['Done'],1); assert.equal(s.byPriority['Blocker'],1); assert.equal(s.pctDone,33); });
