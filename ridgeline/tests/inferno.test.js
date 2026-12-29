import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Inferno} from '../src/inferno.js'
import {budgets} from '../src/effect-catalog.js'
import {emptyMap,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {launch,advanceRounds} from '../src/ballistics.js'

function field(){
  const map=emptyMap()
  map.items.push(item('wall',0,0))
  const sim=new Mission(map),p=sim.players[0]
  Object.assign(p,{x:0,z:5})
  const scene=new T.Scene(),env={mobile:new T.MeshBasicMaterial()}
  const camera=new T.PerspectiveCamera(63,1,.05,250)
  camera.position.set(0,sim.world.height(0,5)+1.6,5)
  camera.updateMatrixWorld()
  const effects={blast(){},launch(){},impact(){}}
  const director=new Inferno({sim,env,scene,camera,effects,clock:0,side:0,settings:{}})
  return {sim,p,camera,director}
}
test('projectile marks follow the actual entry face, ignoring an invalid preview',()=>{
  const {sim,p,director}=field()
  launch(sim,p,0,-.14)
  advanceRounds(sim,1/30)
  const e=sim.events.find(e=>e.type==='impact')
  assert(e.solid)
  assert(e.normal[2]>.99)
  director.event(e)
  director.update()
  const {scars}=director.marks
  assert.equal(scars.mesh.count,1)
  assert(Math.abs(scars.slots[0].elements[14]-e.end.z-.004)<.001)
  assert.equal(director.trigger('constructor'),false)
  assert.equal(director.trigger('combat.blast',{...e.end,x:NaN}),false)
  assert.equal(director.trigger('combat.round',{}),false)
  assert.equal(scars.used,1)
})
test('bounded, terrain-aligned scars are view-local, culled, pooled and reset',()=>{
  const {sim,camera,director}=field(),{craters}=director.marks
  const before=JSON.stringify(sim.map),origin={x:0,y:sim.world.meshGround(0,1),z:1}
  const slot=craters.slots[0]
  for(let i=0;i<100;i++)director.trigger('combat.blast',{...origin,scale:i*.25})
  director.trigger('combat.blast',{...origin,y:origin.y+20})
  director.update()
  assert.equal(craters.mesh.count,budgets.craters)
  assert.equal(craters.next,100%budgets.craters)
  assert.equal(slot,craters.slots[0])
  assert(director.lights.count<=budgets.lights&&director.lights.waveCount<=budgets.waves)
  camera.position.z=200
  director.update()
  assert.equal(craters.mesh.count,0)
  camera.position.z=5
  director.update()
  assert.equal(craters.mesh.count,budgets.craters)
  director.reset()
  director.update()
  assert.equal(craters.mesh.count,0)
  assert.equal(director.lights.count,0)
  assert.equal(JSON.stringify(sim.map),before)
  assert.equal(sim.events.length,0)
})
