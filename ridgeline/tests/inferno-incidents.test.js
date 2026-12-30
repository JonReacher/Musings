import test from 'node:test'
import assert from 'node:assert/strict'
import {infernoMap} from '../src/inferno/map.js'
import {checkMission} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {advanceIncidents,triggerIncident} from '../src/inferno/incidents.js'
import {syncOutage} from '../src/inferno/presentation.js'

function run(kind,point=1){
  const m=infernoMap()
  m.battlefield.events=[{kind,point,delay:600,interval:0}]
  return new Mission(checkMission(m),{battleSeed:3,night:true})
}
function tick(s,n){
  for(let i=0;i<n;i++){s.time+=1/30;advanceIncidents(s,1/30)}
}

test('events opt in on version 4 and reject out-of-bounds references and unrecognized triggers',()=>{
  const m=infernoMap(),b=m.battlefield
  for(const change of [{kind:'win'},{delay:-1},{interval:3.2},{point:3},{point:-1}]){
    b.events=[{kind:'crash',delay:0,interval:30,...change}]
    assert.throws(()=>checkMission(m))
  }
  b.events=Array(25).fill({kind:'smoke',delay:1,interval:1})
  assert.throws(()=>checkMission(m))
  delete b.events
  const s=new Mission(checkMission(m))
  assert(!s.battlefield.scenario)
  assert.equal(triggerIncident(s,0),false)
})
test('only real losses and enemy contact can trigger overrun and contested objectives',()=>{
  const s=run('overrun'),b=s.battlefield,p=b.points[1]
  assert(!triggerIncident(s,0))
  p.owner=0;tick(s,18)
  assert(!triggerIncident(s,0))
  p.owner=1;tick(s,18)
  assert(triggerIncident(s,0))
  assert.equal(b.task.kind,'recover')
  assert.equal(p.owner,1)
  p.owner=0;p.count=[2,0]
  tick(s,151)
  assert.equal(b.task.status,'secured')
  assert(s.events.some(e=>e.event==='objective.secured'))
  assert.equal(s.status,'live')
  assert.equal(s.intel.filter(i=>i.done).length,0)
  s.time+=60
  assert(!triggerIncident(s,0))
  const c=run('contested'),q=c.battlefield.points[1]
  q.owner=0;q.count=[1,0]
  assert(!triggerIncident(c,0))
  q.count=[1,1]
  assert(triggerIncident(c,0))
  assert.equal(c.battlefield.task.kind,'defend')
  tick(c,60)
  assert(c.battlefield.task.progress>0)
  q.owner=1;tick(c,1)
  assert.equal(c.battlefield.task.status,'lost')
  assert.equal(c.status,'live')
})
test('a real ammunition shortage opens a local delivery, interrupted on leaving the area',()=>{
  const s=run('resupply'),b=s.battlefield,u=s.players[0],p=b.points[1]
  assert(!triggerIncident(s,0))
  s.drawOther(u);u.spare=0
  const mag=u.ammo
  assert(triggerIncident(s,0))
  assert.equal(b.task.kind,'resupply')
  tick(s,120)
  assert.equal(u.spare,0)
  u.x=p.x;u.z=p.z;tick(s,61)
  assert(b.task.progress>.6)
  u.z+=13;tick(s,1)
  assert.equal(b.task.progress,0)
  u.z=p.z;tick(s,90)
  assert.equal(b.task.status,'secured')
  assert.equal(u.spare,u.primary.reserve)
  assert.equal(u.ammo,mag)
  assert(u.drawn)
})
test('night outages reuse local lighting on each peer and honour the remaining time on a new view',()=>{
  const s=run('outage')
  s.night=false
  assert(!triggerIncident(s,0))
  s.night=true
  assert(triggerIncident(s,0))
  const calls=[],view={sim:s,inferno:{trigger:(id,data)=>calls.push({id,...data})}}
  syncOutage(view);syncOutage(view)
  assert.equal(calls.length,1)
  assert.equal(calls[0].id,'environment.power')
  tick(s,150)
  syncOutage({sim:s,inferno:view.inferno})
  assert(Math.abs(calls[1].duration-25)<.01)
  tick(s,780)
  assert.equal(s.battlefield.outage,null)
  assert.equal(s.battlefield.task.kind,'respond')
  tick(s,180)
  assert.equal(s.battlefield.task.status,'lost')
})
test('smoke, shelling, counterattacks and relief consume existing host systems',()=>{
  const s=run('smoke')
  s.battlefield.points[1].count=[1,2]
  assert(triggerIncident(s,0))
  assert(s.world.smoke.length)
  const r=run('barrage',2)
  assert(triggerIncident(r,0))
  assert(r.battlefield.batteries[1].remaining>0)
  const c=run('counterattack')
  assert(triggerIncident(c,0))
  assert(c.battlefield.groups[1].some(g=>g.change===14&&g.point===1))
  const e=run('emergency'),b=e.battlefield
  b.points[1].count=[1,2]
  assert(!triggerIncident(e,0))
  b.teams[0][4].hp=0
  assert(triggerIncident(e,0))
  assert.equal(b.task.kind,'advance')
  assert.equal(b.stats.waves[0],1)
  assert.equal(b.teams[0].filter(u=>u.hp).length,12)
})
test('objective schedule respects mission state and leaves original intel completion intact',()=>{
  const s=run('counterattack'),b=s.battlefield
  b.scenario.rules[0].next=0
  b.director.events=0
  tick(s,180)
  assert(!b.task&&!b.incident)
  b.director.events=1
  s.intel[0].search={lead:0}
  tick(s,30)
  assert(!b.task&&!b.incident)
  s.intel[0].search=null
  tick(s,30)
  assert.equal(b.task.kind,'capture')
  assert.equal(b.incident.kind,'counterattack')
  assert(!triggerIncident(s,0))
  s.status='won'
  assert(!triggerIncident(s,0))
})
