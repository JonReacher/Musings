import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {emptyMap,item} from '../src/world.js'
import {applyCommand} from '../src/commands.js'
import {grenades,advanceGrenades,grenadePreview,fullBelt,nextGrenade} from '../src/grenades.js'
import {advanceSites,placeSite} from '../src/environment-sites.js'
import {smokeBlocks} from '../src/environment-smoke.js'
import {Replica,snapshot} from '../src/network.js'
import {FieldEffects} from '../src/field-effects.js'
import {MeshBasicMaterial} from 'three'

const [frag,smoke,incendiary,phosphorus]=grenades.map((_,i)=>i)
const position=(u,x,z)=>Object.assign(u,{x,z})
const advance=(sim,n)=>{for(let i=0;i<n;i++)advanceGrenades(sim,1/30)}
function setup(...items){
  const map=emptyMap()
  map.items.push(...items)
  const sim=new Mission(map,{coop:true})
  position(sim.prisoner,45,45)
  position(sim.players[0],0,10)
  return sim
}

test('the host validates aim, availability and the active soldier’s belt independently of role equipment',()=>{
  const sim=setup(),u=sim.players[0]
  for(const args of [[],[0,0],[0,0,0,0],[1.2,0,0],['0',0,0],[4,0,0],[0,NaN,0],[0,0,1.3],[0,7,0]])
    assert.equal(applyCommand(sim,0,'throw',args),false)
  const toss=()=>applyCommand(sim,0,'throw',[frag,0,0])
  u.reload=.1
  assert(!toss())
  u.reload=0;u.charges=0
  assert.equal(u.grenades,fullBelt)
  assert(toss())
  assert.equal(u.charges,0)
  assert(!applyCommand(sim,0,'throw',[smoke,0,0]),'recovery prevents a second immediate throw')
  u.cool=0
  assert(!toss(),'cannot use a spent grenade twice')
  assert.equal(nextGrenade(u.grenades),smoke)
  assert.equal(nextGrenade(u.grenades,smoke,-1),phosphorus)
  assert.equal(nextGrenade(0),null)
  assert(sim.switchSoldier(0))
  assert.equal(sim.players[0].grenades,fullBelt)
  assert.equal(sim.thrown[0].owner,u.id)
  assert.equal(sim.thrown.length,1)
})

test('banking off cover, the live fuse bursts at the preview and walls shield combatants',()=>{
  const sim=setup(item('wall',0,0),item('guard',0,.9),item('guard',0,-.9)),u=sim.players[0]
  const preview=()=>grenadePreview(sim,u,frag,0,-.2)
  const p=preview()
  assert(p.range>9&&p.range<10&&p.path.some(q=>q.z<p.z))
  position(sim.prisoner,p.x,p.z)
  assert.match(preview().reason,/Scout/)
  assert(!applyCommand(sim,0,'throw',[frag,0,-.2]))
  position(sim.prisoner,35,45)
  position(sim.squads[1][0],p.x,p.z)
  assert.match(preview().warning,/Friendly/)
  assert(applyCommand(sim,0,'throw',[frag,0,-.2]))
  advance(sim,30)
  assert.equal(sim.guards[0].hp,60,'the fuse has not opened yet')
  advance(sim,30)
  const e=sim.events.find(e=>e.type==='blast')
  assert(e.thrown)
  assert.deepEqual([e.x,e.y,e.z],[p.x,p.y,p.z])
  assert.equal(sim.squads[1][0].hp,0)
  assert.deepEqual(sim.guards.map(g=>g.hp),[0,60])
  assert.equal(sim.stats.blastKills,1)
  assert.equal(sim.thrown.length,0)
})

test('smoke screens sight and fades without damaging soldiers',()=>{
  const sim=setup(item('guard',0,-8)),u=sim.players[0]
  assert(applyCommand(sim,0,'throw',[smoke,0,0]))
  advance(sim,90)
  assert.equal(sim.thrown.length,0)
  const fx=sim.environmentFx,cloud=fx.smoke[0]
  assert.equal(sim.guards[0].hp,60)
  assert.equal(sim.stats.blastKills,0)
  advanceSites(fx,1,sim)
  const blocked=()=>smokeBlocks(sim.world.smoke,sim.wind,
    {x:cloud.x-9,z:cloud.z},{x:cloud.x+9,z:cloud.z},cloud.y+1,cloud.y+1)
  assert(blocked())
  for(let i=0;i<12;i++)placeSite(fx,'environment.smoke',{x:30+i,y:2,z:30})
  assert.equal(fx.smoke.length,6)
  assert(blocked(),'an artillery barrage should not evict the deployed screen')
  advanceSites(fx,15,sim)
  assert(!blocked())
})

test('incendiary persists longer, phosphorus combines burns with a smoke screen, neither heats through walls',()=>{
  for(const index of [incendiary,phosphorus]){
    const sim=setup(item('wall',0,0),item('guard',0,-.9),item('guard',-6,5))
    assert(applyCommand(sim,0,'throw',[index,0,-.2]))
    advance(sim,70)
    assert(sim.thrown[0].burning)
    assert.equal(sim.environmentFx.smoke.length,index===phosphorus?1:0)
    assert.deepEqual(sim.guards.map(g=>g.hp),[60,60])
    position(sim.guards[1],0,.9)
    advance(sim,15)
    assert(sim.guards[1].hp>0&&sim.guards[1].hp<60)
    advance(sim,90)
    assert.deepEqual(sim.guards.map(g=>g.hp),[60,0])
    assert.equal(sim.thrown.length,index===phosphorus?0:1)
    advance(sim,150)
    assert.equal(sim.thrown.length,0)
  }
})

test('Bravo rejoins in flight or during a burn without accepting malformed state',()=>{
  const sim=setup(),guest=setup(),replica=new Replica(guest)
  const u=position(sim.players[1],0,10)
  assert(applyCommand(sim,1,'throw',[phosphorus,0,0]))
  advance(sim,15)
  assert(replica.accept(snapshot(sim,0)))
  assert.equal(guest.players[1].grenades,u.grenades)
  assert.equal(guest.thrown[0].index,phosphorus)
  assert(!guest.thrown[0].burning)
  const corrupt=snapshot(sim,0)
  corrupt.grenades.push(corrupt.grenades[1])
  assert(!replica.accept(corrupt))
  assert.equal(guest.thrown.length,1)
  advance(sim,75)
  assert(replica.accept(snapshot(sim,0)))
  assert(guest.thrown[0].burning)
  assert.equal(guest.world.smoke.length,1)
  for(let i=0;i<150;i++){
    advance(sim,1)
    assert(replica.accept(snapshot(sim,0)),'every burn tick, including expiry, must be accepted')
  }
  assert.equal(guest.thrown.length,0)
  assert.equal(guest.players[1].grenades,u.grenades)
})

test('a lone airborne canister renders, then the visible fire respects the same wall as burn damage',()=>{
  const sim=setup(item('wall',0,0)),fx=new FieldEffects(new MeshBasicMaterial())
  assert(applyCommand(sim,0,'throw',[incendiary,0,-.2]))
  advance(sim,10)
  fx.update(sim,0,null,0)
  assert(fx.solids.visible&&fx.canisters[incendiary][0].visible)
  advance(sim,60)
  fx.update(sim,0,null,0)
  assert(!fx.canisters[incendiary][0].visible)
  assert(fx.cloud.visible,'active damage stays visible at minimum visual intensity')
  assert(fx.burns[incendiary].points.every(q=>q.z>0))
  advance(sim,250)
  fx.update(sim,0,null,0)
  assert(!fx.solids.visible&&!fx.cloud.visible)
})
