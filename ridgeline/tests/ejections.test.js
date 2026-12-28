import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,ShaderMaterial,Quaternion,Vector3} from 'three'
import {ARMORY} from '../src/arsenal.js'
import {Ejections} from '../src/ejections.js'

function bench(gun){
  const view=new PerspectiveCamera(),cases=new Ejections(new ShaderMaterial())
  const rig={key:gun.key,rifle:{position:new Vector3(),quaternion:new Quaternion()},
    main:{userData:{muzzleHeight:-.085}}}
  const step=(t,enabled=true,owner=0)=>cases.update(view,rig,gun,owner,t,enabled)
  return {view,cases,rig,step}
}
test('one empty case follows a discharge, with a delayed release for bolt actions',()=>{
  for(const gun of Object.values(ARMORY)){
    if(gun.role==='guard')continue
    const {cases,step}=bench(gun)
    assert.equal(cases.root.visible,false)
    cases.fire(gun,0,0)
    assert.equal(cases.slots.length,1)
    const {mesh,at,type}=cases.slots[0]
    assert.equal(type==='shell',gun.id==='m1014')
    assert.equal(at>.25,gun.mode==='bolt')
    step(at-.001)
    assert.equal(mesh.visible,false)
    step(at)
    assert.equal(mesh.visible,true)
    const start=mesh.position.clone()
    step(at+.066)
    const delta=mesh.position.clone().sub(start)
    if(['p90','m240','mg5'].includes(gun.id))assert(delta.y<-.1)
    else assert(delta.x>.07)
    assert(Math.abs(mesh.quaternion.length()-1)<1e-6)
    assert(mesh.geometry.index.count%3===0)
    step(at+.31)
    assert(!mesh.visible&&!cases.root.visible)
  }
})
test('the ejection path stays in world space through movement and camera rotation',()=>{
  const gun=ARMORY.m17
  const {cases,view,step}=bench(gun)
  view.position.set(1,1.75,-19)
  view.rotation.set(.18,2.16,.03)
  cases.fire(gun,0,0)
  const s=cases.slots[0]
  step(s.at)
  view.rotation.y+=.31
  view.position.x+=.13
  step(s.at+.08)
  const result=s.mesh.position.clone().applyQuaternion(view.quaternion).add(view.position)
  const expected=s.origin.clone().addScaledVector(s.velocity,.08)
  expected.y-=.5*9.81*.08**2
  assert(result.distanceTo(expected)<1e-6)
})
test('automatic fire reuses the visual pool and a switch clears both pending and active cases',()=>{
  const gun=ARMORY.mk46
  const {cases,rig,step}=bench(gun)
  for(let i=0;i<100;i++){
    cases.fire(gun,0,i*gun.cool)
    step(i*gun.cool+.03)
  }
  assert(cases.slots.length<=4)
  assert.equal(new Set(cases.slots.map(s=>s.mesh.geometry)).size,1)
  step(100*gun.cool,true,1)
  assert(!cases.root.visible)
  cases.fire(gun,0,50)
  step(50,false)
  assert(!cases.root.visible)
  cases.fire(gun,0,51)
  rig.key=ARMORY.m17.key
  step(51.01)
  assert(!cases.root.visible)
})
