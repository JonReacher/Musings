import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {emptyMap,item} from '../src/world.js'
import {advanceSites,placeSite,packSites,validSites} from '../src/environment-sites.js'
import {environmentCatalog} from '../src/effect-catalog.js'

function town(night=true){
  const map=emptyMap()
  map.items.push(item('barn',0,0),item('truck',11,0))
  return new Mission(map,{night})
}
test('heavy shell selects the struck facade and lights the sky only on a night alert or blast',()=>{
  const sim=town(),fx=sim.environmentFx
  const e={x:1,z:3.56,y:sim.world.height(1,3.56)+1.5,id:0,kind:'rocket'}
  sim.emit('blast',e)
  sim.emit('blast',e)
  const fire=fx.sites.find(s=>s.kind==='structure')
  assert.deepEqual(fire.normal,[0,0,1])
  assert(fire.z>3.5&&fire.z<4)
  assert.equal(fx.sites.filter(s=>s.kind==='structure').length,1)
  assert.equal(fx.smoke.length,2)
  assert.equal(fx.sites.filter(s=>s.kind==='flare').length,1)
  advanceSites(fx,15,sim)
  sim.time+=15
  sim.emit('alarm',{x:0,z:0})
  assert.deepEqual(fx.sites,[fire])
  assert.equal(fx.smoke.length,0)
  sim.time+=51
  sim.emit('alarm',{x:0,z:0})
  assert.equal(fx.sites.at(-1).kind,'flare')
  const day=town(false)
  day.emit('alarm',e)
  day.emit('blast',{...e,kind:'grenade'})
  assert.deepEqual(day.environmentFx.sites.map(s=>s.kind),['smoke'])
})
test('a disabled vehicle burns at the bonnet and cooks off once without altering combat',()=>{
  const sim=town(),fx=sim.environmentFx
  const v=sim.vehicles[0]
  v.integrity=0
  const before=JSON.stringify([sim.stats,sim.map,sim.units.map(u=>u.hp)])
  sim.emit('blast',{x:v.x,y:v.y+1,z:v.z,kind:'truck',id:0})
  const fire=fx.sites.find(s=>s.kind==='wreck')
  assert.equal(fire.vehicle,0)
  assert(fire.y>v.y&&Math.hypot(fire.x-v.x,fire.z-v.z)>2)
  for(let i=0;i<240;i++)advanceSites(fx,1/30,sim)
  assert.equal(sim.events.filter(e=>e.type==='cookoff').length,1)
  assert.equal(JSON.stringify([sim.stats,sim.map,sim.units.map(u=>u.hp)]),before)
  assert.equal(fx.smoke.length,0)
  assert(fx.sites.includes(fire))
  advanceSites(fx,180,sim)
  assert.equal(fx.sites.length,0)
})
test('site capacity is per kind, with bounded parameters and no preview dust on the wire',()=>{
  const sim=town(),fx=sim.environmentFx
  assert(!placeSite(fx,'environment.smoke',{x:NaN,y:0,z:0}))
  assert(!placeSite(fx,'constructor',{x:0,y:0,z:0}))
  for(const [id,spec] of Object.entries(environmentCatalog)){
    if(!spec.limit)continue
    for(let i=0;i<13;i++)placeSite(fx,id,{x:i*4,y:0,z:0,scale:5,duration:1400,radius:NaN})
    const sites=fx.sites.filter(s=>s.kind===spec.kind)
    assert.equal(sites.length,spec.limit)
    assert(sites.every(s=>s.scale===2&&s.duration===240&&s.radius===spec.radius))
  }
  const packed=packSites(fx)
  assert.equal(packed.length,15)
  assert(validSites(packed,sim))
  assert.equal(sim.world.smoke.length,6)
  assert(fx.smoke.every(s=>fx.sites.includes(s)))
})
test('airborne losses wait for ground impact and mobile wreck slots stay separate from static vehicles',()=>{
  const sim=town()
  const heli={kind:'heli',crashed:false}
  sim.battlefield={vehicles:[heli]}
  const e={event:'vehicle.loss',vehicle:0,x:1,y:30,z:2}
  sim.emit('battle',e)
  assert.equal(sim.environmentFx.sites.length,0)
  heli.crashed=true
  sim.emit('battle',{...e,event:'vehicle.hit',y:sim.world.height(1,2)+.65})
  const wreck=sim.environmentFx.sites.find(s=>s.kind==='wreck')
  assert(wreck&&wreck.y<5&&wreck.vehicle===-1)
  assert(validSites(packSites(sim.environmentFx),sim))
})
