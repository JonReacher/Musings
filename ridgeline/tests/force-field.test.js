import test from 'node:test'
import assert from 'node:assert/strict'
import {at,checkMission,dist,emptyMap,item,pos} from '../src/world.js'
import {environmentDefaults} from '../src/environment.js'
import {theaterDefaults} from '../src/theater.js'
import {inside} from '../src/forces/format.js'
import {capacity,forceStatus} from '../src/forces/deployment.js'
import {exposed} from '../src/forces/access.js'
import {MAX_HP} from '../src/combat.js'
import {Mission} from '../src/sim.js'
import {Replica,snapshot} from '../src/network.js'
import {reinforce} from '../src/inferno/front.js'
import {marchGoal} from '../src/inferno/entry.js'
import {dispatchMotor} from '../src/inferno/motor.js'
import {triggerIncident} from '../src/inferno/incidents.js'
import {territoryForces} from '../src/inferno/strip.js'

const step=(s,t=1)=>{for(let i=0;i<Math.round(t*30);i++)s.step(1/30)}
const field=(f=0,sign=f?-1:1)=>({
  policy:'territorial',id:f?'north':'south',faction:f?'enemy':'friendly',area:{x:30,z:0,radius:42},
  start:3,cap:8,reserve:6,interval:4,wave:2,starts:[pos(30,60*sign)],
  gates:[{x:30,z:160*sign,radius:5},{x:55,z:155*sign,radius:5}],
  route:[pos(45,113*sign),pos(30,80*sign)],destinations:[pos(30,0),pos(10,0)]
})
function layout(...groups){
  const m={...emptyMap(),version:4,environment:{...environmentDefaults},theater:{...theaterDefaults},
    landform:{size:512,base:'flat',seed:11,relief:100},forces:{version:1,cap:32,groups}}
  Object.assign(at(m,'alpha'),pos(-171,0))
  Object.assign(at(m,'bravo'),pos(-181,0))
  Object.assign(at(m,'prisoner'),pos(-194,30))
  Object.assign(at(m,'extract'),pos(-192,59))
  return m
}
const battle=()=>({points:[10,30,55].map(x=>({x,z:0,radius:9,name:'Lane '+x})),
  bases:[pos(20,70),pos(20,-70)],squads:4,waveSeconds:6})
const victory=()=>({...battle(),territory:{x:30,z:0,radius:45,hold:60,ratio:2,minimum:2,timeLimit:20,resolution:'majority'}})
const start=(m,coop=false)=>new Mission(m,{coop,forceDebug:true,jeeps:false,battleSeed:131})
const activated=s=>s.forces.trace.filter(e=>e.reason==='activated')

test('a rescue has field orders without a Director or control zone, and retained player commands',()=>{
  const m=layout(field()),s=start(m),[p]=s.forces.fields
  assert.equal(s.territory,undefined)
  assert.equal(s.objective(),s.prisoner)
  assert.equal(s.battlefield.director,undefined)
  assert.equal(p.starting,3)
  assert(s.order(0,0,'move',pos(-160,22)))
  const order=s.teams[0][0].order
  const n=s.units.length
  step(s,3.95)
  assert.equal(p.remaining,6)
  assert.equal(activated(s).length,0)
  const entered=new Map()
  for(let i=0;i<30*33;i++){
    s.step(1/30)
    for(const record of activated(s))if(!entered.has(record.slot)){
      const u=s.units[record.slot]
      assert(dist(u,record)<.5&&record.time>=4)
      assert.equal(u.group.force,p)
      assert(u.group.units.includes(u))
      assert(p.spec.gates.some(g=>inside(u,g)))
      assert(!exposed(s,record,p.spec.clearance,'infantry'))
      entered.set(u.id,{x:u.x,z:u.z})
    }
    for(const [id,last] of entered){
      const u=s.units[id]
      assert(dist(u,last)<.3,'actor traversed too far in a single step')
      last.x=u.x;last.z=u.z
    }
    assert(capacity(s)>=0)
  }
  assert.equal(s.teams[0][0].order,order)
  assert.equal(s.units.length,n)
  assert.equal(p.remaining,1)
  assert.equal(entered.size,5)
  assert.equal(p.pending,1)
  assert.equal(new Set(activated(s).map(e=>s.units[e.slot].source)).size,2)
  const u=s.units[entered.keys().next().value]
  assert.equal(u.march,3)
  assert(inside(u,p.spec.area))
  const old=pos(u.x,u.z)
  u.goal=pos(32,15);u.failed=true;u.lastAdvance=s.time-10
  marchGoal(s,u)
  assert.notEqual(u.goal.z,15)
  assert.equal(dist(old,u),0)
  assert(s.forces.trace.some(e=>e.reason==='replanned'))
  s.damage({x:4,z:4,side:2,id:900},u,100,true)
  step(s,5)
  assert.equal(p.remaining,1,'corpse delay retained')
  step(s,2)
  assert.equal(p.remaining,0)
  assert.equal(u.hp,MAX_HP)
  assert.equal(p.deployed,p.starting+p.spec.reserve)
  step(s,13)
  assert.equal(p.waves,3)
})
test('every gate visible only to Bravo defers an entire wave even when Bravo turns away',()=>{
  const m=layout({...field(1),start:0,reserve:2,interval:2})
  Object.assign(at(m,'bravo'),pos(34,-116))
  const s=start(m,true),p=s.forces.fields[0]
  s.players[1].yaw=0;s.inputs[1].yaw=0
  step(s,6)
  assert.equal(p.remaining,2)
  assert.equal(p.pending,2)
  assert.equal(p.deployed,0)
  assert(s.forces.trace.some(e=>e.reason==='observable'))
  Object.assign(s.players[1],pos(-181,0))
  step(s,2)
  assert.equal(p.remaining,0)
  assert.equal(p.waves,1)
  assert.equal(p.deployed,2)
  const guest=start(m,true),replica=new Replica(guest)
  const packet=snapshot(s,0)
  assert(replica.accept(packet))
  assert(replica.accept(packet))
  assert.deepEqual(guest.guards.map(u=>[u.id,u.hp,u.waiting]),s.guards.map(u=>[u.id,u.hp,u.waiting]))
  assert.equal(guest.forces.fields[0].remaining,2)
  assert.equal(start(m,true).forces.fields[0].remaining,2)
})
test('the global queue is fair across a hot garrison and two busy field formations',()=>{
  const g=(id,x)=>({id,policy:'garrison',area:{x,z:15,radius:15},response:55,reserve:3,
    shelters:[{building:id,count:3}],delay:2,interval:2,wave:2})
  // Approach the west house from behind its solid wall. Looking down
  // the doorway would make the garrison wait independently of capacity.
  const m=layout(g('west',-150),g('east',176),{...field(),start:0,interval:2},{...field(1),start:0,interval:2})
  for(const [forceId,x] of [['west',-150],['east',176]])m.items.push({...item('casa',x,15),forceId})
  m.items.push(item('guard',130,55,2))
  m.forces.cap=4
  const s=start(m),[a,b,c,d]=s.forces.groups
  s.soundAt(s.players[0],95,'shot')
  step(s,4)
  assert.equal(capacity(s),0)
  assert.deepEqual([a,b,c,d].map(p=>p.deployed),[1,0,1,1])
  assert.deepEqual([a,b,c,d].map(p=>p.remaining),[2,3,5,5])
  assert.equal(b.awareness,'unaware')
  assert.equal(new Set(s.forces.groups.flatMap(p=>p.units.map(u=>u.id))).size,s.units.length-s.friendlies.length-2)
  assert.equal(reinforce(s,1,pos(0,0)),0)
  // Release exactly one seat. The cursor resumes at the next group
  // in turn, even if earlier groups also have outstanding requests.
  s.damage(s.players[0],a.units[0],100,true)
  step(s,.75)
  assert.equal(capacity(s),0)
  assert.equal(activated(s).length,4)
  assert.equal(activated(s).at(-1).group,'south')
  assert.equal(a.remaining,2)
  assert.equal(s.guards[0].force,undefined)
})
test('the control rule samples actual soldiers and reports field stock without revealing hidden budgets',()=>{
  const g={id:'watch',policy:'garrison',area:{x:27,z:0,radius:24},response:35,reserve:7,
    shelters:[{building:'hall',count:7}],posts:[{x:37,z:-10,r:1}],delay:1,wave:1,interval:4}
  const m=layout({...field(),start:8,includeSquads:true},field(1),g)
  m.items.push({...item('terrace',27,9),forceId:'hall'},item('guard',24,-12,2))
  m.battlefield=victory()
  const s=start(m,true),guest=start(m,true),replica=new Replica(guest)
  const t=s.territory
  assert.deepEqual(t.starting,[8,5])
  assert.deepEqual(t.counts,[0,2])
  assert.deepEqual(t.reserves,[6,6])
  const info=territoryForces(s.map.battlefield.territory,s.map.forces)
  assert(!info.includes('7 reserves')&&!info.includes('150 reserves'))
  assert.equal(s.prisoner,null)
  s.soundAt(pos(20,0),50,'shot')
  for(let i=0;i<20;i++){
    step(s,1)
    const packet=snapshot(s,i)
    assert(replica.accept(packet),'invalid snapshot at '+i)
    assert.deepEqual(guest.territory.counts,t.counts)
    assert.deepEqual(t.reserves,s.forces.fields.map(p=>p.remaining))
    assert.equal(t.deployed[1],s.forces.groups[1].deployed+s.forces.locals[0].deployed+1)
  }
  assert(s.forces.locals[0].remaining<7)
  assert.equal(t.reason,'time')
  assert.deepEqual(guest.territory.report.samples,t.report.samples)
  assert.equal(s.status,guest.status)
  const packet=snapshot(s,20)
  packet.territory[11]+=100
  assert.equal(replica.accept(packet),false)
})
test('support has a single owner and no incident, carrier or rally can borrow a replacement',()=>{
  const m=layout({...field(),start:1,cap:4,reserve:0,replacements:1},
    {...field(),id:'rear',start:1,starts:[pos(80,30)],reserve:0,replacements:3})
  const entry=(kind,x,force)=>({kind,f:0,force,from:pos(x,116),to:pos(x,92),delay:0,respawn:12})
  m.battlefield={...battle(),preset:'inferno',vehicles:[entry('tank',18,'south'),entry('apc',40,'south')],
    events:[{kind:'emergency',point:0,delay:1,interval:10},{kind:'counterattack',point:1,delay:1,interval:10}]}
  const bad=structuredClone(m)
  delete bad.battlefield.vehicles[0].force
  assert.throws(()=>checkMission(bad),e=>e.issue.code==='force.support')
  // The terrace screens a later sortie only after the commander moves.
  m.items.push({...item('terrace',-32,84),s:2})
  const s=start(m),b=s.battlefield,[a,rear]=s.forces.fields
  assert.equal(b.stats.vehicles.deployed,2)
  Object.assign(s.players[0],pos(30,100))
  for(const v of b.vehicles)b.hitVehicle(v,2)
  assert(!dispatchMotor(s,'convoy',1))
  assert(!triggerIncident(s,1))
  step(s,14)
  assert(s.forces.trace.some(e=>e.reason==='vehicle observable'))
  assert.equal(a.replacements,1)
  assert.equal(b.stats.vehicles.deployed,2)
  Object.assign(s.players[0],pos(-97,45))
  step(s,8)
  assert.equal(rear.replacements,3)
  assert.equal(b.stats.vehicles.delivered,0)
  assert.equal(b.stats.waves[0],0)
  assert.equal(forceStatus(s).groups[0].deployed,1)
  assert.equal(a.replacements,0)
  assert.equal(b.stats.vehicles.deployed,3)
  assert.equal(s.forces.trace.filter(e=>e.reason==='vehicle replacement').length,1)
  b.hitVehicle(b.vehicles[0],2)
  step(s,15)
  assert.equal(b.stats.vehicles.deployed,3)
  assert.equal(rear.replacements,3)
})
test('gates, assembly bounds, routes and eligible support locations are validated',()=>{
  for(const [change,code] of [
    [g=>g.gates=[],'missing'],[g=>g.gates[0].z=51,'staging'],[g=>g.gates[0].z=254,'boundary'],
    [g=>g.destinations[0].z=52,'boundary'],[g=>g.starts=[],'missing'],
    [g=>g.includeSquads=true,'owner'],[g=>g.start=9,'cap']
  ]){
    const g=field();change(g)
    assert.throws(()=>checkMission(layout(g)),e=>e.issue?.code==='force.'+code)
  }
  const m=layout(field())
  m.items.push(item('cabin',45,113))
  assert.throws(()=>checkMission(m),e=>e.issue?.code==='force.route')
})

test('a temporary obstruction on an approach invalidates a cached path without losing a ticket',()=>{
  const g={...field(1),start:0,reserve:3,interval:2,wave:1}
  g.gates.length=1
  const s=start(layout(g)),[p]=s.forces.fields
  step(s,3)
  assert.equal(p.remaining,2)
  assert(p.paths.size>0)
  const truck={...g.route[0],kind:'tank',active:true,yaw:0,y:0,hp:2}
  s.world.mobiles=[truck]
  step(s,5)
  assert.equal(p.remaining,2)
  assert.equal(p.pending,1)
  assert.equal(p.deployed,1)
  assert(s.forces.trace.some(e=>e.reason==='route'))
  truck.active=false
  step(s,1)
  assert.equal(p.remaining,1)
  assert.equal(p.deployed,2)
})
test('a gate full of actual soldiers defers until clear, with no fallback to a different area',()=>{
  const g={...field(1),start:0,reserve:1,interval:2,wave:1,gates:[{x:30,z:-160,radius:1}]}
  const m=layout(g)
  m.items.push(item('guard',30,-160))
  const s=start(m),[p]=s.forces.fields
  step(s,5)
  assert.equal(p.remaining,1)
  assert(s.forces.trace.some(e=>e.reason==='occupied'))
  Object.assign(s.guards[0],pos(50,-167))
  step(s,2)
  const [e]=activated(s)
  assert.equal(e.x,30)
  assert.equal(e.z,-160)
  assert.equal(p.remaining,0)
})

test('a Director lull pauses only participating arrivals and a rally cannot invent a wave',()=>{
  const m=layout({...field(),start:0,interval:5,director:true},{...field(1),start:0,interval:5})
  m.battlefield={...battle(),preset:'frontline'}
  const s=start(m),[south,north]=s.forces.fields,d=s.battlefield.director
  d.until=2
  step(s,7)
  assert.equal(d.phase,'lull')
  assert.equal(south.pending,2)
  assert.equal(south.deployed,0)
  assert.equal(north.deployed,2)
  d.until=s.time
  step(s,1)
  assert.equal(d.phase,'rally')
  assert.equal(south.deployed,2)
  assert.deepEqual([south,north].map(p=>[p.waves,p.remaining,p.next]),[[1,4,10],[1,4,10]])
  assert.equal(activated(s).length,4)
})

test('section orders distinguish hidden occupation from reports and a recycled seat forgets the fight',()=>{
  const s=start(layout({...field(1),start:3,cap:3,reserve:2}))
  const [pool]=s.forces.fields,[u]=pool.units,p=s.players[0],sector=pool.front.points[0]
  s.fogOverride=10
  Object.assign(p,pos(sector.x,sector.z))
  s.order(0,0,'hold')
  step(s,.3)
  assert(sector.count[0]>0)
  assert.equal(sector.contacts[1],0)
  for(let i=0;i<3;i++)s.soundAt(p,80,'shot')
  step(s,1.2)
  assert(u.crouch&&u.report&&!u.report.visual&&u.target==null)
  assert.equal(sector.contacts[1],0)
  assert.equal(pool.remaining,2)
  const life=u.life
  s.damage(p,u,100,true)
  step(s,7)
  assert.equal(u.life,life+1)
  assert.equal(pool.remaining,1)
  assert(u.approach.length>0)
  assert(!u.report&&!u.suspected&&!u.lastSeen&&!u.areaFire&&!u.bound)
})
