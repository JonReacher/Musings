import test from 'node:test'
import assert from 'node:assert/strict'
import {alpine,dist,emptyMap,item,pos,rng,bearing} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {reassess} from '../src/response.js'
import {Replica,snapshot} from '../src/network.js'

const step=(s,n)=>{for(let i=0;i<n;i++)s.step(1/30)}
function lane(items=[],coop=false){
  const m=emptyMap()
  m.terrain={...alpine,height:()=>0}
  m.items.push(item('guard',0,10),...items)
  const s=new Mission(m,{jeeps:false,coop})
  s.random=rng(419,true)
  for(const a of s.friendlies)Object.assign(a,pos(60,60))
  Object.assign(s.players[0],pos(0,-12))
  s.order(0,0,'hold');s.order(0,0,'silent')
  return s
}

test('open ground, sound tightens without creating an aim track and silence releases the post',()=>{
  const s=lane(),[u]=s.guards,p=s.players[0]
  s.fogOverride=12
  let previous=Infinity
  for(let i=0;i<6;i++){
    s.soundAt(p,40,'shot')
    step(s,4)
    const error=dist(u.suspected.point,p)
    assert(error<previous&&error>1)
    previous=error
    assert(u.crouch&&!u.target&&!u.lastSeen&&!u.tracks&&!s.seen)
    assert.equal(u.suspected.count,i+1)
  }
  assert(u.report&&!u.report.visual)
  const point={...u.suspected.point}
  p.x=36
  step(s,140)
  assert.deepEqual(u.suspected.point,point)
  assert(!u.report.silent)
  step(s,12)
  assert(u.report.silent)
  assert(!s.events.some(e=>e.type==='shot'))
  step(s,160)
  assert(!u.crouch&&!u.prone&&u.phase==='idle')
})

test('forest, unseen fire prompts real trunk cover and reacts to a new direction',()=>{
  const s=lane([item('fir',3,7),item('oak',-5,6),item('bush',1,0),item('fir',-4,13)])
  const [u]=s.guards,p=s.players[0]
  s.fogOverride=10
  s.soundAt(p,42,'shot')
  step(s,1)
  assert(u.crouch&&u.shelter)
  const {spot,danger}=u.shelter
  assert(s.world.protected(danger,spot,1.62,1.05))
  assert(s.world.clear(u,spot,.36))
  step(s,26)
  assert.equal(u.shelter?.spot,spot)
  const other=pos(23,11)
  s.soundAt(other,42,'shot')
  step(s,5)
  assert.equal(u.suspected.count,1)
  assert.notEqual(u.shelter?.danger,danger)
  assert(!u.lastSeen)
})

test('one local gunner suppresses a concealed lane while a patrol bounds, with no relay chain',()=>{
  const s=lane([{...item('patrol',4,10),to:pos(6,10)},item('guard',-4,10),
    item('guard',-24,10),item('bush',0,0,0,2)])
  const [u,mover,ally,far]=s.guards,p=s.players[0]
  // The shooter leaves immediately. The only evidence is the short burst.
  for(let i=0;i<3;i++)s.soundAt(p,22.1,'shot')
  Object.assign(p,pos(60,60))
  step(s,4)
  assert.equal(ally.report,u.report)
  assert(!ally.suspected&&!far.report)
  assert(mover.bound)
  const start=pos(mover.x,mover.z),goal=mover.bound.goal
  const team=[u,mover,ally]
  assert.equal(team.filter(g=>g.areaFire).length,1)
  step(s,30)
  assert(dist(start,mover)>1&&dist(mover,goal)<dist(start,goal))
  step(s,70)
  const shots=s.events.filter(e=>e.type==='shot')
  assert(shots.length>0)
  assert.equal(new Set(shots.map(e=>e.id)).size,1)
  assert(team.every(g=>!g.lastSeen&&!g.tracks))
  assert(!far.report)
})

test('urban corner, last sighting stays frozen through a new suppressed sound and Bravo correction',()=>{
  const props=[item('wall',0,0,0,1.5),item('terrace',-13,2),item('shop',14,0)]
  const s=lane(props,true),p=s.players[0],g=s.guards[0]
  Object.assign(p,pos(10,6))
  g.yaw=bearing(g,p)
  s.perceive(g,3)
  assert.equal(g.target,p.id)
  const last={...g.lastSeen.point}
  Object.assign(p,pos(0,-12))
  s.perceive(g,.2)
  assert.equal(g.target,null)
  s.soundAt(p,28,'quietShot')
  step(s,1)
  assert.notDeepEqual(g.suspected.point,pos(p.x,p.z))
  assert.deepEqual(g.lastSeen.point,last)
  assert(g.crouch)
  const guest=new Replica(lane(props,true))
  assert(guest.accept(snapshot(s,1)))
  assert(guest.sim.units[g.id].crouch)
  assert(!guest.sim.units[g.id].suspected)
})

test('nearby posts share a silent report once without waking a distant patrol',()=>{
  const s=lane([item('guard',7,10),item('guard',26,10)])
  s.firefight.silenceSeconds=3
  s.fogOverride=10
  const [u,friend,far]=s.guards
  s.soundAt(s.players[0],22,'quietShot')
  step(s,88)
  assert(!friend.report&&!friend.suspected)
  step(s,6)
  assert(u.report.silent&&u.report===friend.report&&!far.report)
  const report=u.report
  step(s,100)
  assert.equal(u.report,report)
  assert(!s.seen&&!u.areaFire&&!friend.areaFire)
})

test('a guard under intense unseen pressure goes prone and loses a stale order after suppression',()=>{
  const s=lane(),[u]=s.guards
  s.fogOverride=10
  s.soundAt(s.players[0],25,'shot')
  u.suppression=.95
  step(s,1)
  assert(u.crouch&&u.prone)
  step(s,60)
  assert(u.crouch&&!u.prone)
  step(s,240)
  assert(!u.crouch&&!u.prone)
})

test('a blocked firing lane withholds area fire even if the mark was clear when assigned',()=>{
  const s=lane([item('guard',8,10)])
  for(let i=0;i<3;i++)s.soundAt(s.players[0],23,'shot')
  const [u,other]=s.guards
  reassess(s,u)
  const gun=u.areaFire?u:other,mark=gun.areaFire.mark
  const ally=gun===u?other:u
  Object.assign(ally,pos((gun.x+mark.x)/2,(gun.z+mark.z)/2))
  gun.cool=0
  assert.equal(s.fireAI(gun,null,mark),false)
  assert.equal(s.rounds.length,0)
})
