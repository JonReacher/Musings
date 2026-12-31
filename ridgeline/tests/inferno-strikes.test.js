import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {advanceMotor} from '../src/inferno/motor.js'

function setup(kind='mg',target,wall=false){
  const map=infernoMap()
  map.battlefield.vehicles=[{kind,f:0,from:{x:-12,z:34},to:{x:-12,z:16},delay:0,respawn:20}]
  if(target)map.battlefield.vehicles.push({kind:target,f:1,from:{x:-12,z:0},to:{x:-12,z:10},delay:0,respawn:50})
  if(wall)map.items.push(item('wall',-12,10))
  const sim=new Mission(checkMission(map),{battleSeed:7}),b=sim.battlefield
  for(const u of b.units)u.hp=0
  for(const v of b.vehicles)v.scan=Infinity
  sim.events.length=0
  return sim
}
function strike(sim,z,y=1.4){
  const b=sim.battlefield,v=b.vehicles[0]
  const start={x:v.x,z:v.z,y},end={x:v.x,y,z}
  sim.events.length=0
  b.salvos.push({v,start,end,cannon:v.kind==='tank',arrival:sim.time})
  advanceMotor(sim,0)
  return sim.events.filter(e=>e.event?.startsWith('vehicle.'))
}

test('a gun burst carries the wall material and outward normal with the actual first contact',()=>{
  const s=setup('mg',null,true)
  const [e]=strike(s,0)
  assert.equal(e.event,'vehicle.round')
  assert.deepEqual(e.start,{x:-12,y:1.4,z:34})
  assert(e.solid&&!e.hit&&e.z>10&&e.z<11)
  assert.equal(e.material,'stone')
  assert.deepEqual(e.normal,[0,0,1])
  assert(!('sourceMobile' in e))
})

test('a hull at the endpoint counts, a hull beyond the ray does not, and a soldier hit is distinct from both',()=>{
  const s=setup('mg','mg'),b=s.battlefield
  b.random=()=>.5
  const [metal]=strike(s,.8)
  assert(metal.solid&&!metal.hit)
  assert.equal(metal.material,'metal')
  assert.equal(metal.sourceMobile,1)
  assert(Math.abs(metal.normal[2]-1)<1e-6)
  const [air]=strike(s,2)
  assert(!air.solid&&!air.hit)
  assert.equal(air.material,null)
  assert.equal(air.normal,null)
  assert(!('sourceMobile' in air))
  const u=b.teams[1][0]
  Object.assign(u,{x:-12,z:8,hp:50,dead:false})
  const [body]=strike(s,8)
  assert(!body.solid&&body.hit)
  assert.equal(body.material,null)
  assert.equal(u.hp,33)
})

test('a gun rechecks the actual flight when an intervening hull moves after the muzzle cue',()=>{
  const s=setup('mg','mg'),b=s.battlefield,[gun,target]=b.vehicles
  gun.z=30 // Bring the hull inside the friendly engagement radius.
  b.random=()=>0
  gun.target=target;gun.fire=0
  advanceMotor(s,1/30)
  const launch=s.events.find(e=>e.event==='vehicle.fire')
  assert(launch&&launch.end.z>0)
  assert(!s.events.some(e=>e.event==='vehicle.round'))
  target.x+=5
  s.time+=1/15
  advanceMotor(s,1/30)
  const e=s.events.find(e=>e.event==='vehicle.round')
  assert(e&&!e.hit&&!e.solid)
  assert.equal(e.z,0)
  assert(launch.end.z>0)
  assert.deepEqual(e.start,{x:launch.x,y:launch.y,z:launch.z})
})

test('tank impacts name the struck vehicle, and the lethal strike emits just its loss',()=>{
  const s=setup('tank','tank')
  const first=strike(s,0)
  assert.deepEqual(first.map(e=>[e.event,e.vehicle,e.sourceMobile]),[['vehicle.hit',0,1]])
  const last=strike(s,0)
  assert.deepEqual(last.map(e=>[e.event,e.vehicle]),[['vehicle.loss',1]])
  const [road]=strike(s,14)
  assert.equal(road.event,'vehicle.hit')
  assert(!('sourceMobile' in road))
})

test('the crash blast identifies its own wreck when a helicopter reaches the ground',()=>{
  const s=setup('mg','heli'),b=s.battlefield,v=b.vehicles[1]
  b.hitVehicle(v,v.hp)
  for(let i=0;i<90;i++){
    s.time+=1/30
    advanceMotor(s,1/30)
  }
  assert(v.crashed)
  assert.deepEqual(s.events.filter(e=>e.event==='vehicle.hit').map(e=>[e.vehicle,e.sourceMobile]),[[1,1]])
})

test('mounted shots use one transient trace and one surface response, never a second muzzle impact',async()=>{
  const {presentBattle}=await import('../src/inferno/presentation.js')
  const sim=setup('mg','tank'),effects=[],sounds=[],response=[]
  const view={sim,side:0,inferno:{trigger:(id,e)=>effects.push([id,e])},event:e=>response.push(e)}
  const weapons={shot:(_p,_v,e)=>sounds.push(e),event:e=>sounds.push(e)}
  const [e]=strike(sim,0)
  presentBattle(view,weapons,{...e,event:'vehicle.fire',...e.start,end:{x:e.x,y:e.y,z:e.z}})
  assert.equal(sounds[0].start.sourceMobile,0)
  assert.deepEqual(effects.map(([id])=>id),['combat.muzzle'])
  presentBattle(view,weapons,e)
  assert.deepEqual(effects.map(([id])=>id),['combat.muzzle','combat.round'])
  assert.equal(response.length,1)
  assert.equal(response[0],sounds[1])
  assert.equal(response[0].sourceMobile,1)
  assert.equal(response[0].material,'metal')
  assert.equal(response[0].end.z,e.z)
  presentBattle(view,weapons,{...e,event:'vehicle.loss',vehicle:1})
  assert.equal(response[1].sourceMobile,1)
  assert.equal(effects[2][0],'combat.blast')
  presentBattle(view,weapons,{...e,event:'vehicle.loss',vehicle:1,silent:true})
  assert.equal(response.length,2)
})
