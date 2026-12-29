import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {CombatLights} from '../src/combat-light.js'
import {combatLight} from '../src/combat-raster.js'
import {budgets} from '../src/effect-catalog.js'

const w=161,h=101,cx=w/2,cy=h/2
const camera=new PerspectiveCamera(68,w/h,.055,420)
const shot={type:'shot',start:{x:0,y:0,z:0},yaw:0}
const blast={type:'blast',x:0,y:0,z:-13}
const blank=0xff301710
function screen(){
  return {w,h,cx,cy,rgb:new Uint32Array(w*h).fill(blank),depth:new Float32Array(w*h).fill(.5)}
}
test('The light pool prioritizes nearby events, rejects hidden shots and clears pending flashes on restart',()=>{
  const fx=new CombatLights()
  fx.update(0,camera)
  fx.event(shot,0)
  for(let i=0;i<50;i++)fx.event({...shot,start:{x:5,y:0,z:-57}},0)
  fx.update(.03,camera)
  assert.equal(fx.count,budgets.lights)
  assert.ok(fx.sources.some((v,i)=>i%4===2&&v<1))
  fx.event(blast,.04)
  fx.reset()
  fx.update(0,camera)
  assert.equal(fx.active,0)
  let rays=0
  fx.event({...shot,start:{x:0,y:0,z:-10}},0)
  const world={trace(){rays++;return .35}}
  fx.update(.01,camera,1,world)
  fx.update(.02,camera,1,world)
  assert.equal(rays,1)
  assert.equal(fx.count,0)
  fx.event(blast,.1)
  fx.update(.12,camera,0)
  assert.equal(fx.active,0)
  fx.update(1,camera)
  assert.equal(fx.active,0)
})

test('Flash falloff reaches nearby receivers but leaves sky, distant walls and depth intact',()=>{
  const r=screen(),fx=new CombatLights(),center=w*(h>>1)+(w>>1)
  r.depth[center+1]=0
  r.depth[center+2]=.01
  const depth=r.depth.slice()
  fx.event(shot,0)
  fx.update(.05,camera)
  combatLight(r,camera,fx)
  assert.deepEqual(r.depth,depth)
  assert.equal(r.rgb[center+1],blank)
  assert.equal(r.rgb[center+2],blank)
  assert.ok((r.rgb[center]&255)>(r.rgb[center+70]&255))
  const first=r.rgb[center]
  r.rgb.fill(blank)
  fx.update(.08,camera)
  combatLight(r,camera,fx)
  assert.ok((r.rgb[center]&255)<(first&255))
})

test('The expanding wave refracts the background only, with bounded lifetime and concurrency',()=>{
  const r=screen(),fx=new CombatLights()
  for(let i=0;i<20;i++)fx.wave(blast,0,1)
  fx.update(.1,camera)
  assert.equal(fx.waveCount,budgets.waves)
  const radius=fx.waves[2]
  fx.update(.15,camera)
  assert.ok(fx.waves[2]>radius)
  const before=r.rgb.map((_,i)=>0xff000000|i)
  r.depth.fill(.05)
  r.rgb.set(before)
  combatLight(r,camera,fx)
  assert.notDeepEqual(r.rgb,before)
  r.depth.fill(1)
  r.rgb.set(before)
  combatLight(r,camera,fx)
  assert.deepEqual(r.rgb,before)
  fx.update(1,camera)
  assert.equal(fx.active,0)
})
