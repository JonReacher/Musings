import test from 'node:test'
import assert from 'node:assert/strict'
import ashbrook from '../../ghost-studio/examples/forces/ashbrook.json' with {type:'json'}
import story from './fixtures/story.json' with {type:'json'}
import {Mission} from '../src/sim.js'
import {checkMission,pos} from '../src/world.js'
import {retryStage} from '../src/checkpoint.js'
import {Replica,snapshot} from '../src/network.js'

function dispatch(turn=3){
  const m=structuredClone(story)
  const area={x:-50,z:0,radius:16}
  const field=(id,faction,sign)=>({id,policy:'territorial',faction,area,start:2,cap:6,reserve:5,interval:3,wave:2,
    starts:[pos(-50,22*sign)],gates:[{x:-50,z:80*sign,radius:5}],destinations:[pos(-50,0)]})
  Object.assign(m.items.find(o=>o.k==='casa'),{forceId:'dispatch',r:turn})
  m.forces={version:1,cap:24,groups:[field('relief','friendly',1),field('line','enemy',-1),
    {id:'town',policy:'garrison',area:{x:-15,z:-15,radius:16},delay:0,interval:3,wave:1,reserve:3,
      shelters:[{building:'dispatch',count:3}]}]}
  return m
}
function tick(s,n){
  for(let i=0;i<n;i++)s.step(1/30)
}
function recover(s){
  s.soundAt(s.players[0],85,'shot')
  tick(s,30)
  const g=s.operation.stages[0].goals[0],p=s.players.at(-1)
  Object.assign(p,pos(g.x,g.z))
  s.interact(p.side)
  tick(s,60)
  assert(g.done&&s.saved&&s.operation.stage===1)
}
function ledger(s){
  return s.forces.groups.map(p=>[p.spec.id,p.random.state(),p.cursor,p.starting,p.deployed,p.remaining,
    p.waves,p.pending,p.next,p.retry,p.sources.map(q=>[q.remaining,q.cursor,q.door,q.until])])
}
test('Story checkpoint restores the exact force balances, routes, queued work and random streams',()=>{
  const s=new Mission(dispatch(),{forceDebug:true})
  recover(s)
  const before=ledger(s)
  assert.equal(s.forces.locals[0].remaining,2)
  assert(s.checkpoint)
  let next
  for(let attempt=0;attempt<3;attempt++){
    for(const p of s.forces.groups)for(const u of p.units){
      assert.equal(s.units[u.id],u)
      assert.equal(u.force,p)
      assert.equal(u.group.force,p)
      assert(u.group.units.includes(u))
    }
    tick(s,252)
    const record={ledger:ledger(s),units:s.units.map(u=>[u.x,u.z,u.hp,u.march]),log:structuredClone(s.forces.trace)}
    if(next)assert.deepEqual(record,next)
    else next=record
    assert.equal(s.forces.locals[0].remaining,0)
    assert(s.forces.fields[1].remaining<5)
    assert(s.territory.outcome)
    assert.equal(s.status,'live')
    s.status='lost'
    assert(retryStage(s))
    assert.deepEqual(ledger(s),before)
    assert.equal(s.territory.outcome,undefined)
    assert.equal(s.operation.stage,1)
  }
  assert.equal(new Mission(dispatch()).forces.locals[0].remaining,3)
})
test('both clients retain Story goals after the time limit and receive post-battle arrivals',()=>{
  // Face the dispatch house away from Bravo's initial sightline.
  const m=dispatch(2)
  m.battlefield.territory.hold=20
  m.forces.groups[1].interval=12
  // Keep the late wave behind solid cover from both commanders after the search.
  Object.assign(m.forces.groups[1].gates[0],pos(-45,-72))
  const run=()=>new Mission(m,{coop:true})
  const a=run(),b=new Replica(run())
  recover(a)
  assert.equal(a.checkpoint,undefined)
  assert(b.accept(snapshot(a,0)))
  for(let i=1;i<=12;i++){
    tick(a,30)
    assert(b.accept(snapshot(a,i)),'snapshot at '+a.time)
    assert.deepEqual(b.sim.territory.counts,a.territory.counts)
    assert.deepEqual(b.sim.territory.reserves,a.territory.reserves)
    assert.deepEqual(b.sim.notebook,a.notebook)
  }
  assert.equal(a.territory.reason,'time')
  assert.equal(a.status,'live')
  assert.equal(b.sim.territory.outcome,a.territory.outcome)
  assert(a.forces.fields[1].remaining<5)
  const slots=s=>s.units.map(u=>[u.id,u.force?.spec.id,u.hp,!!u.waiting])
  const late=new Replica(run())
  assert(late.accept(snapshot(a,12)))
  assert.deepEqual(slots(late.sim),slots(a))
  // Let each downed commander hand over to a surviving teammate.
  for(const p of a.players)if(!p.hp)a.switchSoldier(p.side)
  assert(a.players.some(p=>p.hp>0))
  for(const p of a.players)if(p.hp)Object.assign(p,pos(a.extract.x,a.extract.z))
  tick(a,60)
  assert.equal(a.status,'won')
  assert(late.accept(snapshot(a,13)))
  assert.equal(late.sim.status,'won')
  assert.deepEqual(late.sim.notebook,a.notebook)
})
test('Classic intel may use the same policies without the Story battle, time limit or strip',()=>{
  const m=dispatch(2)
  delete m.battlefield
  m.collectIntel=true
  const sim=new Mission(checkMission(m),{selection:{index:0,seed:42},coop:true})
  assert.equal(sim.territory,undefined)
  assert.equal(sim.operation,undefined)
  assert.equal(sim.intel.length,3)
  assert.equal(sim.forces.groups.length,3)
  sim.soundAt(sim.players[0],85,'shot')
  tick(sim,128)
  assert.equal(sim.forces.locals[0].remaining,1)
  assert.equal(sim.forces.fields[1].pending,2)
  assert.equal(sim.forces.fields[1].remaining,5)
  const guest=new Replica(new Mission(m,{coop:true,selection:{index:0,seed:42}}))
  assert(guest.accept(snapshot(sim,0)))
  assert.deepEqual(guest.sim.intel,sim.intel)
})

test('a watched rally delays the second pair without delaying other guarded arrivals',()=>{
  const m=structuredClone(ashbrook),op=m.operations[0]
  Object.assign(op,{support:2,rally:op.stages[0].goals[0].at,jitter:0,recovery:0})
  Object.assign(op.posts[1],{stage:2,delay:0})
  const s=new Mission(m,{selection:{index:1,seed:923}})
  const p=s.players[0],search=s.operation.stages[0].goals[0]
  const pair=s.friendlies.filter(u=>u.waiting),guard=s.guards[1]
  assert.equal(pair.length,2)
  assert(guard.waiting)
  Object.assign(p,pos(search.x,search.z))
  s.interact(0)
  tick(s,90)
  assert.equal(s.operation.stage,1)
  assert(pair.every(u=>u.waiting))
  assert(guard.hp&&!guard.waiting&&!guard.force)
  assert.equal(s.operation.posts[1].due,s.time)
  Object.assign(p,pos(s.extract.x,s.extract.z))
  tick(s,60)
  assert(pair.every(u=>!u.waiting&&u.hp))
  assert.equal(s.operation.nextSupport,Infinity)
  for(const pool of s.forces.fields)assert.equal(pool.remaining,pool.spec.reserve)
})
