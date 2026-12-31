import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {FieldEffects} from '../src/field-effects.js'
import {budgets} from '../src/effect-catalog.js'
import {drawTracers} from '../src/tracers.js'
import {shapeFlash} from '../src/flash.js'
import {configure} from '../src/arsenal.js'

const field=()=>new FieldEffects(new T.MeshBasicMaterial())
const scene={mines:[],vehicles:[],shells:[]}
const camera=new T.PerspectiveCamera(60,2,.055,420)
camera.updateMatrixWorld()
const start={x:-4,y:0,z:-5},end={x:4,y:0,z:-5}

test('friendly and hostile tracers retain their tint beyond the standard round wake',()=>{
  const fx=field(),w=360,h=180
  for(const tracer of [0,1,2]){
    fx.reset()
    fx.impact({id:4,start,end,tracer},1,false)
    fx.update(scene,1.09,camera,1,h)
    const g=fx.traces.geometry
    assert.equal(g.instanceCount,tracer?1:0)
    if(!tracer)continue
    const rgb=new Uint32Array(w*h),depth=new Float32Array(w*h)
    drawTracers({w,h,rgb,depth},g)
    const green=tracer===1
    assert.equal(g.attributes.tint.getY(0)>g.attributes.tint.getX(0),green)
    assert(rgb.some(c=>green?(c>>8&255)-(c&255)>40:(c&255)-(c>>8&255)>40))
    fx.update(scene,1.09,camera,0,h)
    assert(!fx.traces.visible)
  }
})

test('one moving wake for an entire shell, with a depth-tested hot core in software',()=>{
  const fx=field()
  for(let i=0;i<8;i++)fx.impact({id:4,start,end},1,false,.42)
  fx.update(scene,1.036,camera,1,180)
  assert.equal(fx.traces.geometry.instanceCount,1)
  const w=360,h=180,rgb=new Uint32Array(w*h),depth=new Float32Array(w*h)
  for(let i=0;i<rgb.length;i++)if(i%w<145)depth[i]=1/4
  drawTracers({w,h,rgb,depth},fx.traces.geometry)
  assert(!rgb.some((c,i)=>c&&i%w<145))
  assert(rgb.some(c=>(c&255)>135))
  assert(rgb.filter(Boolean).length>120)
  const first=fx.traces.geometry.attributes.path.getX(0)
  fx.update(scene,1.066,camera,1,180)
  assert(fx.traces.geometry.attributes.path.getX(0)>first)
  fx.update(scene,1.12,camera)
  assert(!fx.cloud.visible&&!fx.traces.visible)
})

test('local fire and incoming near-plane crossings draw finite geometry and respect intensity',()=>{
  const fx=field()
  fx.impact({start:{x:0,y:-.05,z:0},end:{x:0,y:0,z:-41}},0,true)
  fx.impact({start:{x:-2,y:0,z:-12},end:{x:1,y:0,z:9}},0,false)
  fx.update(scene,.032,camera,.34)
  const g=fx.traces.geometry
  assert.equal(g.instanceCount,2)
  assert(g.attributes.path.array.every(Number.isFinite))
  assert(Math.abs(g.attributes.profile.getW(0)-.34)<1e-5)
  fx.update(scene,.045,camera,0)
  assert(!fx.cloud.visible)
})

test('collision materials, oriented debris, distance reduction and release',()=>{
  const samples=new Set()
  for(const material of ['metal','stone','dirt','wood','glass']){
    const fx=field(),g=fx.cloud.geometry
    fx.impact({start,end,solid:true,material,normal:[0,0,1]},0,false)
    fx.update(scene,.09,camera)
    const count=g.instanceCount
    assert(count>2)
    assert(g.attributes.centerSize.getZ(0)>end.z)
    samples.add(g.attributes.tone.getX(0))
    const distant=camera.clone()
    distant.position.z=123;distant.updateMatrixWorld()
    fx.update(scene,.1,distant)
    assert(g.instanceCount>0&&g.instanceCount<count)
    fx.update(scene,.85,camera)
    assert(!fx.cloud.visible)
  }
  assert.equal(samples.size,5)
})

test('the launch and detonation alone leave a trail between sparse co-op snapshots',()=>{
  const fx=field()
  fx.launch({kind:'rocket',id:3},0,{x:0,z:0,hp:60,ground:()=>-1.62})
  fx.blast({kind:'truck',x:0,y:0,z:-10,id:3},.09)
  fx.update(scene,.1,camera)
  const g=fx.cloud.geometry
  const smoke=()=>Array.from({length:g.instanceCount},(_,i)=>g.attributes.centerSize.getZ(i)).some(z=>z>-4&&z<-2)
  assert(smoke())
  fx.update(scene,1.8,camera)
  assert(!smoke()&&fx.cloud.visible)
  fx.update(scene,2.6,camera)
  assert(!fx.cloud.visible)
})

test('overloaded emitters, blast scale, instance limits, reuse and reset',()=>{
  const fx=field(),g=fx.cloud.geometry
  const radii=[]
  for(const kind of ['grenade','heavyrocket','armor']){
    fx.reset()
    fx.blast({...end,kind},0)
    fx.update(scene,.15)
    radii.push(g.attributes.centerSize.getW(0))
  }
  assert(radii[0]<radii[1]&&radii[1]<radii[2])
  const slot=fx.rounds.pool[0],buffer=g.attributes.tone.array
  for(let i=0;i<200;i++){
    fx.blast({...end,kind:'truck'},1)
    fx.impact({start,end,solid:true,material:'metal'},1,false)
  }
  fx.update(scene,1.05,camera)
  assert.equal(fx.traces.geometry.instanceCount,budgets.traces)
  assert.equal(fx.hits.count,budgets.impacts)
  assert.equal(fx.bursts.count,budgets.blasts)
  assert.equal(g.instanceCount,budgets.particles)
  fx.reset()
  fx.update(scene,1.06,camera)
  assert(!fx.cloud.visible&&!fx.traces.visible)
  assert.equal(fx.rounds.pool[0],slot)
  assert.equal(g.attributes.tone.array,buffer)
})

test('brake, suppressor and belt feed retain distinct gas envelopes',()=>{
  const mesh=new T.Object3D()
  function size(gun){
    shapeFlash(mesh,gun,gun.flash,0)
    return mesh.scale.clone()
  }
  const brake=size(configure('carbine',{muzzle:'brake'}))
  const can=size(configure('carbine',{muzzle:'rc2'}))
  const belt=size(configure('lmg'))
  assert(brake.x>brake.z&&belt.z>belt.x&&can.z<brake.z*.3)
})
