import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Mission,up} from '../src/sim.js'
import {alpine,checkMission,emptyMap,item} from '../src/world.js'
import {applyCommand} from '../src/commands.js'
import {isTracerMission,loadFor,TRACER} from '../src/ammunition.js'
import {advanceReload} from '../src/firing.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {aimPitch} from '../src/trajectory.js'
import {Replica,snapshot} from '../src/network.js'
import {infernoMap} from '../src/inferno/map.js'
import {presentBattle} from '../src/inferno/presentation.js'

const cycle=(s,side=0)=>applyCommand(s,side,'ammo',[])
test('load changes use a single reload, respect interruptions and never create rounds',()=>{
  const s=new Mission(emptyMap()),p=s.players[0],total=p.ammo+p.reserve
  assert(!applyCommand(s,0,'ammo',[3]))
  assert(cycle(s))
  assert.equal(p.nextLoad,TRACER)
  advanceReload(s,p,.4)
  assert(cycle(s))
  assert.equal(p.reload,p.primary.reload-.4)
  assert.equal(loadFor(p),0)
  s.shoot(0)
  assert.equal(s.rounds.length,0)
  advanceReload(s,p,p.reload)
  assert.equal(loadFor(p),2)
  assert.equal(total,p.ammo+p.reserve)
  assert(cycle(s))
  s.swapWeapon(0)
  assert.equal(loadFor(p),0)
  assert.equal(p.nextLoad,null)
  p.ammo-=3
  const pistol=p.ammo+p.reserve
  assert(cycle(s))
  advanceReload(s,p,p.reload)
  assert.equal(loadFor(p),TRACER)
  assert.equal(p.ammo,p.sidearm.mag)
  assert.equal(pistol,p.ammo+p.reserve)
  s.swapWeapon(0)
  assert.equal(loadFor(p),2)
  p.ammo=p.reserve=0
  assert(!cycle(s))
  assert(!p.reload)
})

function lane(load,distance=20,x=0){
  const map=emptyMap()
  map.terrain={...alpine,bound:192,sight:260,height:()=>0}
  map.items.push(item('guard',x,-distance/2))
  const s=new Mission(map),p=s.players[0],g=s.guards[0]
  Object.assign(p,{x:0,z:distance/2,primaryLoad:load,yaw:0,pitch:aimPitch(p.primary,distance,1.2-up(p))})
  s.random=()=>.5
  return {s,p,g}
}
function resolve(s){
  for(let i=0;s.rounds.length&&i<125;i++)advanceRounds(s,1/30)
  assert.equal(s.rounds.length,0)
}
test('match ammunition narrows both dispersion and near-miss suppression',()=>{
  function shot(load){
    const {s,p,g}=lane(load,10,1)
    s.random=()=>.85
    s.shoot(0)
    const error=Math.abs(s.rounds[0].velocity.x)
    advanceRounds(s,1/30)
    return {error,stress:g.stress}
  }
  const standard=shot(0),match=shot(2)
  assert(match.error<standard.error*.75)
  assert(standard.stress>0&&Math.abs(match.stress-standard.stress*.64)<1e-8)
})
test('CQB ammunition trades impact at range for close damage, even across a draw',()=>{
  function damage(load,distance){
    const {s,g}=lane(load,distance),hp=g.hp
    s.shoot(0)
    s.swapWeapon(0)
    resolve(s)
    return hp-g.hp
  }
  assert(damage(3,9)>damage(0,9))
  assert(damage(3,60)<damage(0,60))
})
test('Cinder Lane rescue and Ash Crossing on Inferno still issue Standard ammunition',()=>{
  const cinder=checkMission(JSON.parse(readFileSync(new URL('../../ghost-studio/examples/cinder-lane.json',import.meta.url))))
  for(const map of [cinder,infernoMap('inferno')]){
    const s=new Mission(map,{coop:true,battleSeed:66})
    assert(s.combatants.every(u=>loadFor(u)===0&&u.sideLoad===0))
  }
})
test('Cinder Lane: Inferno issues team tracers to both armies, including territorial reinforcements',()=>{
  const map=checkMission(JSON.parse(readFileSync(new URL('../missions/cinder-inferno.json',import.meta.url))))
  assert(isTracerMission({name:'Cinder Lane Inferno'}))
  const s=new Mission(map,{coop:true,battleSeed:66}),b=s.battlefield
  assert(s.combatants.every(u=>loadFor(u)===TRACER&&u.sideLoad===TRACER))
  const waiting=new Set(b.units.filter(u=>u.waiting))
  s.time=Math.max(...b.nextWave)-1/30
  s.step(1/30)
  assert.deepEqual(b.stats.waves,[1,1])
  for(const team of b.teams)assert(team.some(u=>waiting.has(u)&&u.hp))
  resolve(s)
  for(const u of s.combatants.filter(u=>u.hp)){
    s.events.length=0
    launch(s,u,0,-1.2)
    u.primaryLoad=0 // Changing the magazine cannot recolor a round already in flight.
    resolve(s)
    assert.equal(s.events.find(e=>e.type==='impact'&&e.id===u.id).tracer,u.side===2?2:1)
  }
  for(const v of b.vehicles.filter(v=>v.kind!=='tank')){
    let impact
    const view={sim:s,side:0,inferno:{trigger:(key,event)=>impact=event}}
    presentBattle(view,null,{event:'vehicle.round',vehicle:v.index,start:{x:0,y:1,z:0},x:0,y:0,z:10})
    assert.equal(impact.tracer,v.f+1)
  }
})
test('co-op preserves each load and a pending choice across a handoff, rejecting malformed data',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const client=new Replica(guest),p=host.players[1]
  cycle(host,1)
  advanceReload(host,p,p.reload)
  host.swapWeapon(1)
  cycle(host,1);cycle(host,1)
  host.switchSoldier(1)
  const packet=snapshot(host,1)
  assert(client.accept(packet))
  const remote=guest.units[p.id]
  assert.equal(remote.primaryLoad,TRACER)
  assert.equal(remote.sideLoad,0)
  assert.equal(remote.nextLoad,2)
  assert.equal(guest.players[1].primaryLoad,0)
  for(const value of [null,3.2,-1,80]){
    packet.loads[0]=value
    assert(!client.accept(packet))
  }
})
