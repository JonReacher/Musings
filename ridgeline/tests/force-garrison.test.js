import test from 'node:test'
import assert from 'node:assert/strict'
import {emptyMap,at,checkMission,dist2,item,pos} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {Replica,snapshot} from '../src/network.js'
import {WEAPONS} from '../src/kits.js'
import {forceStatus} from '../src/forces/deployment.js'
import {exposed} from '../src/forces/access.js'
import {reinforce} from '../src/inferno/front.js'

function village(){
  const m=emptyMap()
  Object.assign(at(m,'prisoner'),pos(65,50))
  Object.assign(at(m,'alpha'),pos(0,54))
  Object.assign(at(m,'bravo'),pos(-9,54))
  for(const [forceId,x] of [['mill',-13],['cottage',13],['east',64]])
    m.items.push({...item('casa',x,0),forceId})
  m.forces={version:1,cap:10,groups:[
    {id:'green',policy:'garrison',area:{x:0,z:0,radius:33},response:65,reserve:6,interval:3,
      posts:[{x:0,z:15,r:0},{x:-30,z:0,r:3,to:pos(-28,-8)}],
      shelters:[{building:'mill',count:3},{building:'cottage',count:3}]},
    {id:'hill',policy:'garrison',area:{x:64,z:0,radius:12},response:22,reserve:2,
      shelters:[{building:'east',count:2}]}
  ]}
  return m
}
const game=(m=village(),coop=false)=>new Mission(m,{coop,forceDebug:true,jeeps:false})
const step=(sim,seconds)=>{for(let i=0;i<Math.round(seconds*30);i++)sim.step(1/30)}
function loud(s,side=0){
  const p=s.players[side]
  p.primary=WEAPONS.lmg;p.kit='support';p.ammo=p.primary.mag;p.pitch=.7
  s.shoot(side)
}
test('unobserved takedown and minor noises leave reserves dormant, real alarm mobilizes',()=>{
  const s=game(),[p]=s.players,[g]=s.guards,[a,b]=s.forces.groups
  Object.assign(p,pos(g.x,g.z+1.3))
  assert(s.takedown(0,0))
  s.soundAt(pos(13,6),11)
  s.emit('battle',{event:'barrage.impact',x:0,z:0,cosmetic:true})
  step(s,5)
  assert.equal(a.remaining,6)
  assert.equal(a.awareness,'suspicious')
  assert(!s.seen)
  const patrol=s.guards[1]
  s.alarm(patrol,p)
  step(s,4)
  assert(a.remaining<6)
  assert.equal(b.remaining,2)
  assert.equal(b.awareness,'unaware')
  assert(!s.events.some(e=>/reserve|reinforcements/i.test(e.text)))
})
test('a witness can raise a local alert without identifying a hidden shooter',()=>{
  const m=village()
  m.forces.groups[0].posts.push({x:0,z:20,r:0})
  const s=game(m)
  s.damage(s.players[0],s.guards[0],100,true)
  assert.equal(s.guards[2].target,null)
  assert.deepEqual(s.guards[2].last,pos(0,15))
  assert.equal(s.forces.groups[0].awareness,'alerted')
  assert.equal(s.forces.groups[1].awareness,'unaware')
})
test('loud fire activates multiple concealed rooms, walks doors, then keeps spent reserves spent',()=>{
  const s=game(),[a,b]=s.forces.groups,patrol=a.units[1],assigned={...patrol.patrol}
  const groups=new Set(),entries=[],orders=structuredClone(s.teams),n=s.units.length
  loud(s)
  assert.equal(a.awareness,'alerted')
  assert.equal(a.remaining,6)
  assert.equal(b.remaining,2)
  assert(!reinforce(s,1,pos(0,0)))
  for(let i=0;i<30*19;i++){
    s.step(1/30)
    // A blocked door can delay the next wave long enough to reuse a
    // fallen soldier's slot. Check every admission, including reused IDs.
    for(const record of s.forces.trace)if(record.reason==='activated'&&record.time===s.time){
      const u=s.units[record.slot]
      assert(record.time>=2&&dist2(u,record)<.25)
      assert(!exposed(s,record,a.spec.clearance,'infantry'))
      assert.equal(s.world.roomAt(record.x,record.z).forceId,u.source)
      assert(u.group.units.includes(u)&&u.group.force===a)
      assert.equal(u.target,null)
      groups.add(u.source)
      entries.push(u)
    }
  }
  assert.deepEqual(groups,new Set(['mill','cottage']))
  assert.equal(entries.length,6)
  assert(entries.some(u=>u.march===2&&!s.world.roomAt(u.x,u.z)))
  assert.equal(a.remaining,0)
  assert.equal(a.deployed,8)
  assert.equal(b.remaining,2)
  assert.deepEqual(patrol.patrol,assigned)
  assert.equal(s.units.length,n)
  assert.deepEqual(s.teams,orders)
  for(const u of new Set(entries))s.damage(s.players[0],u,1000)
  s.players[0].z=75;step(s,4);s.players[0].z=54
  loud(s);step(s,8)
  assert.equal(a.deployed,8)
  assert.equal(game().forces.groups[0].remaining,6)
})
test('response is measured from the event to each building, with no sector-wide debit',()=>{
  const m=village(),g=m.forces.groups[0]
  g.response=12;g.posts=[];g.area.x=11;g.area.radius=40
  const s=game(m),[a,b]=s.forces.groups
  s.soundAt(pos(-14,7),40,'blast')
  step(s,8)
  assert(a.sources[0].remaining<3)
  assert.equal(a.sources[1].remaining,3)
  // A casualty outside the mill can defer the last admission by nine seconds.
  step(s,8)
  assert.deepEqual(a.sources.map(v=>v.remaining),[0,3])
  assert.equal(b.remaining,2)
  assert.equal(a.remaining,3)
})
test('co-op guest blocks activation, late join reproduces poses without a second admission',()=>{
  const m=village(),g=m.forces.groups[0]
  g.shelters.length=1;g.reserve=3;g.posts=[];g.clearance=12
  const s=game(m,true),[a]=s.forces.groups
  Object.assign(s.players[1],pos(-13,5))
  loud(s)
  step(s,5)
  assert.equal(a.remaining,3)
  assert(s.forces.trace.some(v=>v.reason==='observable'))
  Object.assign(s.players[1],pos(3,59))
  step(s,6)
  assert(a.remaining<3)
  const guest=game(m,true),replica=new Replica(guest),packet=snapshot(s,0)
  assert(!Object.hasOwn(packet,'forces'))
  assert(replica.accept(packet))
  const actors=sim=>sim.guards.map(u=>[u.id,u.force.spec.id,u.hp,!!u.waiting])
  assert.deepEqual(actors(guest),actors(s))
  const after=forceStatus(s)
  assert(replica.accept(packet))
  assert.deepEqual(forceStatus(s),after)
  assert.equal(guest.forces.trace.length,0)
})
test('missing references, duplicate allocation, blocked exits and impossible capacity fail validation',()=>{
  const m=village(),g=m.forces.groups[0]
  const check=(code)=>assert.throws(()=>checkMission(m),e=>e.issue?.code==='force.'+code)
  g.shelters[0].building='gone'
  check('missing')
  g.shelters[0].building='mill'
  g.shelters[0].count=13;g.reserve=16
  check('capacity')
  g.shelters[0].count=3;g.reserve=6
  g.shelters[1].building='mill'
  check('owner')
  g.shelters[1].building='cottage'
  for(const z of [-4,4])m.items.push(item('wall',-13,z))
  check('exit')
})

test('a remote post holds its assignment through a village fight and engages a later sighting',()=>{
  const m=village()
  m.forces.groups[1].posts=[{x:64,z:10,r:2}]
  const s=game(m),[green,hill]=s.forces.locals,[guard]=hill.units
  const start=pos(guard.x,guard.z)
  loud(s)
  step(s,4)
  assert(green.remaining<6)
  assert.equal(hill.remaining,2)
  assert.equal(hill.awareness,'unaware')
  assert.equal(dist2(guard,start),0)
  assert.equal(guard.target,null)
  Object.assign(s.players[0],pos(64,13))
  step(s,1)
  assert.equal(guard.target,s.players[0].id)
  assert.equal(guard.phase,'engage')
  assert.equal(hill.awareness,'alerted')
  assert.equal(dist2(guard.home,start),0)
})

test('blocking all real exits holds a wave until a route out of the room reopens',()=>{
  const m=village(),g=m.forces.groups[0]
  g.posts=[];g.shelters.length=1;g.reserve=3
  const s=game(m),[p]=s.forces.locals,[source]=p.sources
  assert(source.exits.length>=2)
  const trucks=source.exits.map(({exit})=>({...exit,kind:'apc',yaw:0,y:0,hp:2,active:true}))
  s.world.mobiles=trucks
  loud(s)
  step(s,5)
  assert.equal(p.remaining,3)
  assert.equal(p.deployed,0)
  assert.equal(p.pending,2)
  trucks[0].active=false
  step(s,3)
  assert(p.deployed>0)
  for(const u of p.units.filter(u=>u.hp)){
    assert.deepEqual(u.approach[1],source.exits[0].exit)
    assert.equal(u.source,source.building)
  }
})

test('reserves follow uncertain bearings, spread out and keep walking after contact is lost',()=>{
  const s=game(),[pool]=s.forces.groups
  s.fogOverride=25
  loud(s)
  const source=pool.sources[0],report={...source.alert}
  assert.notDeepEqual(report,pos(s.players[0].x,s.players[0].z))
  assert(report.z>30)
  s.players[0].x=21
  assert.deepEqual(source.alert,report)
  step(s,12)
  const deployed=pool.units.filter(u=>u.battle&&u.hp)
  assert.equal(deployed.length,6)
  assert(deployed.every(u=>u.target==null))
  const initial=deployed.map(u=>u.goal)
  assert(initial.some(p=>dist2(p,initial[0])>18**2))
  const g=deployed[0],loss=pos(g.goal.x,g.goal.z)
  // A new death at a planned stop forces an alternate search position.
  const victim=pool.units[0]
  Object.assign(victim,loss)
  s.damage(s.players[0],victim,100)
  step(s,2)
  assert(dist2(g.goal,loss)>=6**2)
  assert(g.hp>0)
  const last=g.watch
  s.soundAt(s.players[0],95,'shot')
  assert.notEqual(g.watch,last)
  assert.equal(g.target,null)
  step(s,37)
  assert(deployed.filter((u,i)=>u.hp&&dist2(initial[i],u.goal)>6**2).length>=4)
  assert(deployed.some(u=>u.moving>1&&!u.crouch))
  assert.equal(pool.remaining,0)
})

test('a loss just outside a door sends the next wave through another exit',()=>{
  const s=game(),[pool]=s.forces.groups
  s.fogOverride=25
  const [source]=pool.sources,door=source.exits[source.door].exit
  const loss=pos(door.x,door.z+Math.sign(door.z)*4)
  Object.assign(pool.units[0],loss)
  s.damage(s.players[0],pool.units[0],100)
  loud(s)
  step(s,5)
  const first=pool.units.filter(u=>u.battle&&u.hp&&u.source===source.building)
  assert(first.length)
  for(const u of first){
    assert(dist2(u.base,loss)>=6**2)
    assert(dist2(u.goal,loss)>=6**2)
  }
})

test('repeated shots update the bearing without holding the searchers in place',()=>{
  const s=game(),[pool]=s.forces.groups
  s.fogOverride=25
  loud(s)
  step(s,13)
  const active=pool.units.filter(u=>u.battle&&u.hp)
  const before=active.map(u=>pos(u.x,u.z))
  for(let i=0;i<36;i++){
    s.soundAt(s.players[0],95,'shot')
    step(s,.5)
  }
  assert.equal(pool.remaining,0)
  assert(active.every(u=>u.target==null&&u.reported>s.time-2))
  assert(active.filter((u,i)=>dist2(u,before[i])>8**2).length>=3)
})

test('a casualty covering all entry points defers the room without spending its reserves',()=>{
  const s=game(),[pool]=s.forces.groups
  s.fogOverride=25
  const [source,other]=pool.sources
  const loss=source.exits[source.door].exit
  Object.assign(pool.units[0],loss)
  s.damage(s.players[0],pool.units[0],100)
  loud(s)
  step(s,8)
  assert.equal(source.remaining,3)
  assert.equal(other.remaining,0)
  step(s,6)
  assert.equal(source.remaining,0)
  assert(pool.units.filter(u=>u.hp&&u.source===source.building).every(u=>dist2(u.goal,loss)>=6**2))
})

test('village call for support refreshes a local bearing without bypassing entry delay or spending a seat',()=>{
  const s=game(),[green,hill]=s.forces.groups
  s.fogOverride=15
  const p=s.players[0],post=green.units[0]
  for(let i=0;i<3;i++)s.soundAt(p,40,'shot')
  step(s,.3)
  assert.equal(post.suspected.count,3)
  assert.equal(s.forces.trace.filter(r=>r.reason==='support requested').length,1)
  assert.deepEqual(green.sources[0].alert,post.report.point)
  assert(dist2(green.sources[0].alert,p)>1)
  assert.equal(green.remaining,6)
  assert.equal(green.pending,0)
  assert.equal(hill.awareness,'unaware')
  step(s,4)
  assert(green.remaining<6)
  assert.equal(green.remaining+green.deployed-green.starting,6)
  assert.equal(hill.remaining,2)
})
