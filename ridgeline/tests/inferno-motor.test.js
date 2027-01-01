import {observeBattle} from './observe-battle.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {deploymentWorld,checkMission} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {presentBattle} from '../src/inferno/presentation.js'

test('unassisted armor exchanges fire and carriers return after delivering a section',()=>{
  const world=deploymentWorld(infernoMap())
  const s=new Mission(world.map,{world,battleSeed:7}),b=s.battlefield
  observeBattle(s)
  const fire=new Set(),events=new Set(),effects=[],audio=[]
  const view={sim:s,side:0,inferno:{trigger:(id,e)=>effects.push(id)},event(){}}
  const weapons={event:e=>audio.push(e.kind),shot:(p,u)=>audio.push(u.kind)}
  for(let i=0;i<3600;i++){
    s.step(1/30)
    for(const e of s.events)if(e.event?.startsWith('vehicle.')){
      events.add(e.event)
      const v=b.vehicles[e.vehicle]
      if(e.event==='vehicle.fire')fire.add(v.kind+v.f)
      presentBattle(view,weapons,e)
    }
    s.events.length=0
    assert(b.salvos.length+b.freeSalvos.length<=32)
    for(const v of b.vehicles)assert([v.x,v.y,v.z,v.yaw,v.turret].every(Number.isFinite))
  }
  assert.equal(s.stats.shots,0)
  assert.equal(s.status,'live')
  assert(b.stats.vehicles.delivered>0)
  assert(b.stats.vehicles.deployed>8)
  for(const event of ['arrival','fire','hit','loss','unload'])assert(events.has('vehicle.'+event))
  for(const kind of ['tank','heli','mg','apc'])assert(fire.has(kind+0)||fire.has(kind+1),kind)
  assert(fire.has('tank0')&&fire.has('tank1'))
  for(const effect of ['combat.round','combat.blast','combat.muzzle'])assert(effects.includes(effect))
  assert(audio.includes('heavyrocket')&&audio.includes('mg'))
})
test('support routes are optional, bounded and checked against scenery',()=>{
  for(const change of [
    v=>v.push(...v),v=>v[0].kind='prototype',v=>v[0].f=-1,
    v=>v[0].from=v[0].to,v=>v[0].to={x:4,z:-5},v=>v[0].delay=-5
  ]){
    const m=infernoMap()
    change(m.battlefield.vehicles)
    assert.throws(()=>checkMission(m))
  }
  const map=infernoMap()
  delete map.battlefield.vehicles
  const s=new Mission(checkMission(map))
  s.step(1/30)
  assert.equal(s.battlefield.vehicles.length,0)
  assert.equal(s.world.mobiles,undefined)
})
test('a falling helicopter cannot pin a soldier inside its new wreck',()=>{
  const map=infernoMap()
  map.battlefield.vehicles=[{kind:'heli',f:1,from:{x:-5,z:50},to:{x:28,z:0},delay:0,respawn:44}]
  const sim=new Mission(map,{battleSeed:5})
  const b=sim.battlefield,v=b.vehicles[0],p=sim.players[0]
  b.hitVehicle(v,2,p)
  for(let i=0;i<90;i++)sim.step(1/30)
  assert(v.crashed)
  assert(!sim.world.blocked(p.x,p.z,.35))
  assert.equal(sim.environmentFx.sites.filter(site=>site.kind==='wreck').length,1)
})
