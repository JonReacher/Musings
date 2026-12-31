import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {REVIVE_TIME} from '../src/combat.js'
import {applyCommand} from '../src/commands.js'
import {routeRule,routes,squadRoutes,unavailable} from '../src/orders.js'
import {emptyMap,item,pos} from '../src/world.js'

const plan=(s,group,rule)=>applyCommand(s,0,'planRoe',[group,rule])
const stage=(s,group)=>applyCommand(s,0,'standby',[group,'moveRoute'])
const first=pos(-9,46),last=pos(-9,34),watch={...last,recon:true}

test('A full draft can change its last stop without moving the pin or editing a staged copy',()=>{
  const s=new Mission(emptyMap()),o=s.teams[0][0]
  for(let i=0;i<6;i++)assert(s.order(0,1,'route',pos(-9,49-i*3)))
  assert(stage(s,1))
  assert(s.order(0,1,'recon',pos(-9,34.2)))
  assert.deepEqual(o.draft.at(-1),watch)
  assert.deepEqual(o.staged.points.at(-1),last)
  assert.equal(o.draft.length,6)
  assert(!s.order(0,1,'recon',last))
  assert(!s.order(0,1,'route',pos(-9,37)))
  assert(s.order(0,1,'route',last))
  assert.deepEqual(o.draft,o.staged.points)
})
function run(s,seconds){
  for(let i=0;i<seconds*30;i++)s.step(1/30)
}

test('Choose travel fire before or after the stops, then send both pairs down the same route',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(s.order(0,0,'hold'))
  assert(plan(s,1,'hold'))
  assert(s.order(0,0,'route',first))
  assert(s.order(0,0,'recon',last))
  assert(plan(s,2,'sync'))
  assert.deepEqual([a,b].map(routeRule),['hold','sync'])
  assert.deepEqual(squadRoutes([a,b]),[{kind:'draft',points:[first,watch],first:1,pair:0}])
  for(const o of [a,b]){
    assert.equal(o.roe,'return')
    assert.equal(o.mode,'hold')
    assert.deepEqual(o.points,[])
  }
  assert(s.order(0,0,'moveRoute'))
  assert.match(s.events.at(-1).text,/Pair 1.*Hold fire.*Pair 2.*On my shot/)
  assert.deepEqual([a.roe,b.roe],['hold','sync'])
  assert.notEqual(a.points,b.points)
  for(const o of [a,b]){
    assert.deepEqual(o.points,[first,watch])
    assert.deepEqual(o.draft,[])
    assert.equal(o.draftRoe,null)
  }
  run(s,1)
  assert(s.squads[0].every(u=>u.moving>0))
  s.shoot(0)
  assert.deepEqual([a.roe,b.roe],['hold','free'])
  run(s,10)
  assert([a,b].every(o=>o.mode==='recon'&&o.completed===2))
})

test('A field fire order changes targeting now and leaves the draft travel rule alone',()=>{
  const map=emptyMap()
  map.items.push(item('guard',-9,35))
  const s=new Mission(map),[o]=s.teams[0],[rifle]=s.squads[0]
  assert(s.order(0,1,'silent'))
  assert(s.order(0,1,'route',first))
  assert(s.order(0,1,'free'))
  assert.equal(s.squadTarget(rifle,o),s.guards[0])
  assert.equal(routeRule(o),'hold')
  assert(s.order(0,1,'route',last))
  assert.equal(routeRule(o),'hold')
  assert(s.order(0,1,'moveRoute'))
  assert.equal(o.roe,'hold')
  assert.equal(s.squadTarget(rifle,o),null)
  assert(plan(s,1,'free'))
  assert.equal(s.squadTarget(rifle,o),null)
  assert(s.order(0,1,'return'))
  assert.equal(o.roe,'return')
  assert.equal(routeRule(o),'free')
  assert.deepEqual(o.points,[first,last])
})

test('Changing only the travel rule or stop type preserves the staged copy and the edited draft',()=>{
  const s=new Mission(emptyMap(),{coop:true}),[a,b]=s.teams[0]
  assert(s.order(0,0,'route',first))
  assert(s.order(0,0,'route',last))
  assert(plan(s,0,'hold'))
  assert(stage(s,0))
  for(const o of [a,b]){
    assert.notEqual(o.staged.points,o.draft)
    assert.notEqual(o.staged.points[0],o.draft[0])
  }
  assert(plan(s,1,'free'))
  assert(s.order(0,2,'undoPoint'))
  assert(s.order(0,2,'recon',last))
  assert.deepEqual(routes(a).map(r=>r.kind),['staged'])
  assert.deepEqual(routes(b).map(r=>r.kind),['staged','draft'])
  for(const o of [a,b]){
    assert.deepEqual(o.staged.points,[first,last])
    assert.equal(o.staged.roe,'hold')
    assert.equal(o.roe,'return')
  }
  assert(s.order(1,0,'go'))
  for(const o of [a,b]){
    assert.deepEqual(o.points,[first,last])
    assert.equal(o.roe,'hold')
    assert.equal(o.staged,null)
  }
  assert.deepEqual([a.draft,b.draft],[[first,last],[first,watch]])
  assert.deepEqual([a.draftRoe,b.draftRoe],['free','hold'])
  assert(s.order(0,0,'moveRoute'))
  assert.deepEqual([a.points,b.points],[[first,last],[first,watch]])
  assert.deepEqual([a.roe,b.roe],['free','hold'])
  assert([a,b].every(o=>!o.draft.length&&o.draftRoe===null))
})

test('Sending an edited route immediately retires only the selected pair’s older standby route',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(plan(s,0,'free'))
  assert(s.order(0,0,'route',first))
  assert(stage(s,0))
  assert(s.order(0,1,'clearDraft'))
  assert(!s.order(0,1,'moveRoute'))
  assert.deepEqual(a.staged.points,[first])
  assert(plan(s,1,'hold'))
  assert(s.order(0,1,'recon',last))
  assert(s.order(0,1,'moveRoute'))
  assert.equal(a.staged,null)
  assert.deepEqual(b.staged.points,[first])
  assert(s.order(0,0,'go'))
  assert.deepEqual([a.points,b.points],[[watch],[first]])
  assert.deepEqual([a.roe,b.roe],['hold','free'])
})

test('Stand by waits for dispatch while adding stops or changing travel rules for all four',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(s.order(0,1,'stage'))
  assert(plan(s,0,'hold'))
  assert(s.order(0,0,'route',first))
  assert(plan(s,2,'free'))
  assert(a.ready&&!a.staged)
  assert(s.order(0,0,'moveRoute'))
  assert.equal(a.roe,'return')
  assert.equal(a.staged.roe,'hold')
  assert.deepEqual(a.points,[])
  assert.equal(b.roe,'free')
  assert.deepEqual(b.points,[first])
  run(s,5)
  assert.equal(b.completed,1)
  assert(s.order(0,0,'go'))
  assert.equal(a.roe,'hold')
  assert.deepEqual(a.points,[first])
  assert.equal(b.completed,1)
  assert.deepEqual(b.points,[])
})

test('A route staged during target identification inherits the underlying travel rule',()=>{
  const map=emptyMap()
  map.items.push(item('guard',-9,35))
  const s=new Mission(map),[o]=s.teams[0]
  assert(s.order(0,1,'silent'))
  assert(applyCommand(s,0,'identify',[1,null,s.guards[0]]))
  assert.equal(o.roe,'sync')
  assert(s.order(0,1,'route',first))
  assert(stage(s,1))
  assert.equal(o.staged.roe,'hold')
  assert(plan(s,1,'free'))
  assert(s.order(0,0,'go'))
  assert.equal(o.roe,'sync')
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  s.shoot(0)
  assert.equal(o.roe,'hold')
  assert.deepEqual(o.points,[first])
  assert.equal(o.draftRoe,'free')
  assert.deepEqual(o.draft,[first])
})

test('Undo keeps the selected travel rule, clear draft and cancel standby affect separate plans',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(plan(s,0,'sync'))
  assert(s.order(0,0,'recon',last))
  assert(stage(s,0))
  assert(s.order(0,1,'undoPoint'))
  assert.deepEqual(a.draft,[])
  assert.equal(a.draftRoe,'sync')
  assert(unavailable('moveRoute',[a]))
  assert(unavailable('undoPoint',[a]))
  assert(!unavailable('clearDraft',[a]))
  assert(!s.order(0,1,'undoPoint'))
  assert(!stage(s,1))
  assert(s.order(0,1,'clearDraft'))
  assert.equal(a.draftRoe,null)
  assert.equal(routeRule(a),'return')
  assert(unavailable('clearDraft',[a]))
  assert(s.order(0,2,'clear'))
  assert.equal(b.staged,null)
  assert(s.order(0,0,'go'))
  assert.deepEqual(a.points,[watch])
  assert.equal(a.roe,'sync')
  assert.equal(b.mode,'follow')
  assert.deepEqual(b.draft,[watch])
  assert.equal(b.draftRoe,'sync')
})

test('Planning a second route keeps the original pause, waypoint number and fire rule until dispatch',()=>{
  const s=new Mission(emptyMap()),[o]=s.teams[0],far=pos(-9,15)
  assert(plan(s,1,'hold'))
  assert(s.order(0,1,'route',first))
  assert(s.order(0,1,'route',far))
  assert(s.order(0,1,'moveRoute'))
  run(s,5)
  assert.equal(o.completed,1)
  assert(s.order(0,1,'pauseRoute'))
  const positions=()=>s.squads[0].slice(0,2).map(u=>pos(u.x,u.z))
  const waiting=positions()
  assert(plan(s,1,'free'))
  assert(s.order(0,1,'recon',last))
  assert(!s.order(0,1,'recon',last))
  assert(stage(s,1))
  run(s,2)
  assert.deepEqual(positions(),waiting)
  assert.equal(o.roe,'hold')
  assert.deepEqual(routes(o),[
    {kind:'paused',points:[far],first:2},
    {kind:'staged',points:[watch],first:1}
  ])
  assert(s.order(0,0,'go'))
  assert(!o.paused)
  assert.equal(o.completed,0)
  assert.equal(o.roe,'free')
  assert.deepEqual(routes(o),[{kind:'active',points:[watch],first:1}])
  run(s,1)
  assert.notDeepEqual(positions(),waiting)
})

test('A live pair with one survivor can route while an unavailable pair keeps its older orders',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(s.order(0,1,'move',first))
  assert(plan(s,1,'free'))
  assert(s.order(0,1,'route',last))
  assert(stage(s,1))
  const prior=structuredClone(a)
  for(const u of s.squads[0].slice(0,3))u.hp=0
  assert(!plan(s,1,'hold'))
  assert(plan(s,0,'hold'))
  assert.match(s.events.findLast(e=>e.type==='msg').text,/Pair 2.*Hold fire/)
  assert(s.order(0,0,'recon',last))
  assert(stage(s,0))
  assert(s.order(0,0,'go'))
  assert.deepEqual(a,prior)
  assert.deepEqual(b.points,[watch])
  assert.equal(b.roe,'hold')
  const patient=s.squads[0][0],lead=s.players[0]
  Object.assign(patient,pos(lead.x+1,lead.z))
  s.inputs[0].revive=patient.id
  run(s,REVIVE_TIME)
  assert(patient.hp>0)
  assert(s.order(0,0,'go'))
  assert.deepEqual(a.points,[last])
  assert.equal(a.roe,'free')
  assert.equal(a.staged,null)
  assert.deepEqual(b.points,[watch])
})

test('Invalid rule requests and a downed leader leave all three plans untouched',()=>{
  const s=new Mission(emptyMap())
  assert(s.order(0,0,'move',first))
  assert(s.order(0,0,'recon',last))
  assert(stage(s,0))
  assert(plan(s,0,'free'))
  const prior=structuredClone(s.teams)
  for(const value of [null,{},'constructor','silent','follow'])assert(!plan(s,0,value))
  assert(!plan(s,3,'sync'))
  s.players[0].hp=0
  assert(!plan(s,0,'hold'))
  assert(!s.order(0,0,'go'))
  assert.deepEqual(s.teams,prior)
})
