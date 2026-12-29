import test from 'node:test'
import assert from 'node:assert/strict'
import {MeshBasicMaterial,PerspectiveCamera,Scene,Vector3} from 'three'
import {emptyMap,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {Damage} from '../src/environment-damage.js'
import {CombatLights} from '../src/combat-light.js'
import {ImpactMarks} from '../src/impact-marks.js'
import {voltage} from '../src/moonlight.js'
import {budgets} from '../src/effect-catalog.js'

const lamp={kind:'road',x:0,y:4.33,z:0}
function trial(){
  const map=emptyMap()
  map.items.push(item('cabin',0,0))
  const sim=new Mission(map)
  sim.world.prepareSurfaces()
  const camera=new PerspectiveCamera(),scene=new Scene(),mobile=new MeshBasicMaterial()
  const marks=new ImpactMarks(scene,mobile),puffs=[]
  const env={mobile,combatLights:new CombatLights(),night:{lights:[lamp]}}
  const view={scene,sim,env,camera,settings:{},clock:0,effects:{puff:(...args)=>puffs.push(args)}}
  const fx=new Damage(view,marks)
  return {view,marks,fx,puffs,sim,camera}
}
test('Direct window damage fits both faces once and preserves the original cover',()=>{
  const {fx,marks,puffs,sim,camera}=trial()
  const pane=[...new Set(sim.world.surfaces.cells.flat())].flatMap(g=>g.parts).find(p=>p.material==='glass')
  const end=pane.bounds.getCenter(new Vector3())
  const before=JSON.stringify(sim.map),sight=sim.world.trace({x:0,z:-8},end,end.y,end.y)
  for(let i=0;i<6;i++)fx.event({type:'impact',solid:true,material:'glass',end})
  marks.update(camera,1)
  fx.draw()
  assert.equal(fx.panes.mesh.count,1)
  assert.equal(puffs.length,15)
  assert.equal(sight,sim.world.trace({x:0,z:-8},end,end.y,end.y))
  assert.equal(before,JSON.stringify(sim.map))
  assert.equal(sim.events.length,0)
  fx.reset()
  assert.equal(fx.panes.mesh.count,0)
  assert.equal(fx.shards.count,0)
})

test('A shell against a facade breaks nearby glass and throws fragments that fall and expire',()=>{
  const {fx,view,puffs}=trial()
  fx.event({type:'blast',kind:'rocket',x:0,y:2.45,z:4.9,normal:[0,0,1]})
  assert(fx.panes.used>=1&&fx.panes.used<=5)
  fx.draw()
  assert(puffs.length>0&&puffs.length<=budgets.shards)
  assert(puffs.some(p=>p[4]===0x776454))
  puffs.length=0
  view.clock=2.1
  fx.draw()
  assert.equal(puffs.length,0)
  assert.equal(fx.shards.count,0)
})

test('Damaged electrical fixtures spark, flicker and lose local power without changing the bake',()=>{
  const {view,fx,puffs}=trial()
  fx.event({type:'impact',solid:true,material:'metal',end:lamp})
  fx.update();fx.draw()
  assert.equal(voltage(fx.grid,0,0),0)
  assert.equal(voltage(fx.grid,17,0),1)
  assert(puffs.length>0&&puffs.some(p=>p[4]===0xff8c28))
  view.clock=.16
  fx.update()
  assert(voltage(fx.grid,0,0)>.5)
  view.settings.combatEffects=0
  fx.update()
  assert.equal(voltage(fx.grid,0,0),0)
  view.clock=33
  fx.update()
  assert.equal(voltage(fx.grid,0,0),1)
  assert.deepEqual(view.env.night.lights,[lamp])
})

test('Power and shard previews reject invalid coordinates and respect separate fixed budgets',()=>{
  const {fx}=trial()
  assert.equal(fx.trigger('environment.power',{...lamp,x:NaN}),false)
  assert.equal(fx.trigger('environment.unknown',lamp),false)
  for(let x=0;x<60;x+=3){
    assert(fx.trigger('environment.power',{...lamp,x,duration:40,radius:5}))
    assert(fx.trigger('environment.sparks',{...lamp,x}))
    assert(fx.trigger('environment.glass',{...lamp,x}))
  }
  fx.update()
  assert.equal(fx.grid.count,budgets.circuits)
  assert.equal(fx.shards.count,budgets.shards)
  fx.dispose()
  assert.equal(fx.grid.count,0)
  assert.equal(fx.shards.count,0)
})
