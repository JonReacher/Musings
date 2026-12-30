import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {advanceMotor,dispatchMotor} from '../src/inferno/motor.js'

function setup(vehicles,wall=false){
  const map=infernoMap()
  map.battlefield.vehicles=vehicles
  if(wall)map.items.push(item('wall',-12,1))
  const s=new Mission(checkMission(map),{battleSeed:91})
  // Exercise the vehicle loop without secondary attacks or random obstructions.
  for(const u of s.battlefield.units)u.hp=0
  return s
}
function drive(s,seconds){
  for(const v of s.battlefield.vehicles)v.scan=Infinity
  for(let i=0;i<seconds*30;i++){
    s.time+=1/30
    advanceMotor(s,1/30)
  }
}
const enemy={kind:'tank',f:1,from:{x:-12,z:-37},to:{x:-12,z:-7},delay:0,respawn:16}
test('breakthrough moves an enemy vehicle past its stop once, yields to infantry and resets on replacement',()=>{
  const s=setup([enemy]),b=s.battlefield,v=b.vehicles[0]
  drive(s,12)
  assert.equal(v.progress,1)
  assert(!dispatchMotor(s,'breakthrough',2))
  assert(dispatchMotor(s,'breakthrough',0))
  assert(!dispatchMotor(s,'breakthrough',0))
  assert.equal(v.z,-7)
  const u=s.players[0]
  Object.assign(u,{x:-12,z:0})
  drive(s,5)
  assert(v.z>-7&&v.z<=-4)
  u.x=0
  drive(s,5)
  assert(v.z>0)
  assert.deepEqual(s.map.battlefield.vehicles[0].to,enemy.to)
  b.hitVehicle(v,v.hp)
  drive(s,29)
  assert.equal(v.hp,2)
  assert.equal(v.z,-7)
})
test('a blocked street, protected objective or a lull cancels the order without changing the lane',()=>{
  const s=setup([enemy],true)
  assert(!dispatchMotor(s,'breakthrough',1))
  const clear=setup([enemy]),b=clear.battlefield
  b.director.armor=0
  assert(!dispatchMotor(clear,'breakthrough',1))
  b.director.armor=1
  b.sanctuaries.push({x:-12,z:1})
  assert(!dispatchMotor(clear,'breakthrough',1))
  assert.deepEqual(b.vehicles[0].to,enemy.to)
})
test('convoy launches both existing slots together only when both lanes can accept the vehicles',()=>{
  const pair=infernoMap().battlefield.vehicles.slice(0,2).map(v=>({...v,delay:120}))
  const s=setup(pair),b=s.battlefield,[tank,apc]=b.vehicles
  Object.assign(s.players[0],apc.from)
  assert(!dispatchMotor(s,'convoy',1))
  assert.equal(b.stats.vehicles.deployed,0)
  s.players[0].x=0
  assert(dispatchMotor(s,'convoy',1))
  assert(!dispatchMotor(s,'convoy',1))
  assert.equal(b.vehicles.length,2)
  assert.equal(b.stats.vehicles.deployed,2)
  drive(s,5)
  assert(tank.progress>0&&apc.progress>0)
  assert(Math.abs(tank.z-apc.z+1)<.01)
  drive(s,8)
  assert(apc.delivered)
  assert(b.stats.vehicles.delivered>0)
  assert.equal(s.events.find(e=>e.event==='infantry.wave').point,1)
})
test('crash requires a real pass and a safe landing area, then uses the standard fall and wreck',()=>{
  const s=setup([{kind:'heli',f:1,from:{x:12,z:0},to:{x:-33,z:0},delay:0,respawn:45}])
  const b=s.battlefield,v=b.vehicles[0],p=s.players[0]
  Object.assign(p,{x:15,z:0})
  assert(!dispatchMotor(s,'crash',1))
  p.z=50
  assert(!dispatchMotor(s,'crash',0))
  assert(dispatchMotor(s,'crash',1))
  assert(!dispatchMotor(s,'crash',1))
  assert(!v.hp&&!v.crashed)
  drive(s,3)
  assert(v.crashed)
  assert.equal(s.environmentFx.sites.filter(site=>site.kind==='wreck').length,1)
  assert.equal(b.stats.vehicles.kills,1)
})
