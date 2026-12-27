import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {WEAPONS,TOOLS} from '../src/kits.js'
import {itemModel} from '../src/weapon-models.js'
import {FieldEffects} from '../src/field-effects.js'
import {height,item,size} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'

test('every primary, tool and knife has a standalone indexed model for the preview and both renderers',()=>{
  const material=new T.ShaderMaterial()
  for(const id of [...Object.keys(WEAPONS),...Object.keys(TOOLS),'knife']){
    const model=itemModel(id,material)
    assert.equal(model.name,id)
    assert.equal(model.parent,null)
    const bounds=new T.Box3().setFromObject(model)
    assert.ok(!bounds.isEmpty())
    model.traverse(part=>{
      if(!part.isMesh)return
      assert.equal(part.material,material)
      const g=part.geometry,n=g.attributes.position.count
      for(const [name,size] of Object.entries({position:3,color:3,normal:3,surface:2})){
        const attr=g.attributes[name]
        assert.equal(attr.itemSize,size)
        assert.equal(attr.count,n)
        assert.ok(attr.array.every(Number.isFinite),id+' '+name)
      }
      assert.ok(g.index.count>0&&g.index.count%3===0)
      assert.ok(g.index.array.every(i=>i<n))
    })
    if(WEAPONS[id]){
      const magazine=model.getObjectByName('Magazine')
      assert.equal(magazine?.parent,model)
      assert.ok(Math.abs(bounds.min.z-model.userData.muzzle)<.05)
      // A reload in the mission must leave the preview pose intact.
      magazine.position.y=-.2
      assert.equal(itemModel(id).getObjectByName('Magazine').position.y,0)
    }
  }
})

test('carrier geometry fits its footprint and exposes solid outward-facing armor',()=>{
  for(const rotation of [0,1]){
    const batch=new Batch(),vehicle=item('armor',0,0,rotation)
    batch.use=()=>batch
    populate({items:[vehicle]},()=>.5,()=>batch)
    const mesh=batch.mesh(new T.MeshBasicMaterial())
    const box=new T.Box3().setFromObject(mesh),{w,d,h}=size(vehicle)
    const dimensions=box.getSize(new T.Vector3())
    assert.ok(dimensions.distanceTo(new T.Vector3(w,h,d))<.001)
    for(const [x,z] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const ray=new T.Raycaster(new T.Vector3(6*x,height(0,0)+1.35,6*z),new T.Vector3(-x,0,-z))
      assert.ok(ray.intersectObject(mesh)[0]?.distance<6)
    }
  }
})

test('field effects can be rebuilt from a co-op snapshot and reused across scene restarts',()=>{
  const fx=new FieldEffects(new T.ShaderMaterial())
  const mine={x:6,z:-1,arm:1}
  const truck={...item('truck',0,10,1,1.2),y:0,integrity:1}
  const armor={...item('armor',10,10),y:0,integrity:2}
  const shot={kind:'rocket',x:3,y:2,z:1}
  const sim={mines:[mine,{...mine,x:10}],vehicles:[truck,armor],shells:[shot]}
  fx.update(sim,0)
  const g=fx.cloud.geometry
  assert.ok(fx.solids.visible&&fx.cloud.visible)
  assert.equal(fx.mines[0].geometry,fx.mines[1].geometry)
  assert.ok(fx.mines[0].position.y>height(mine.x,mine.z))
  assert.equal(fx.vehicles.truck.length,0)
  assert.equal(fx.vehicles.armor.length,0)
  assert.deepEqual(Array.from(g.attributes.centerSize.array.slice(0,3)),[shot.x,shot.y,shot.z])
  sim.shells=[];sim.mines=[];truck.integrity=0
  fx.blast({...shot,kind:'truck'},1)
  fx.update(sim,1.1)
  assert.equal(fx.mines[0].visible,false)
  const wreck=fx.vehicles.truck[0]
  assert.equal(wreck.rotation.y,-Math.PI/2)
  assert.equal(wreck.scale.x,1.2)
  const burstCount=g.instanceCount
  fx.update(sim,3)
  assert.ok(g.instanceCount>0&&g.instanceCount<burstCount)
  armor.integrity=1
  fx.update(sim,4)
  const damage=fx.vehicles.damaged[0]
  assert.ok(damage.visible)
  assert.equal(fx.vehicles.armor.length,0)
  armor.integrity=0
  fx.blast({...shot,kind:'armor'},4)
  fx.update(sim,4.1)
  const disabled=fx.vehicles.armor[0]
  assert.ok(disabled.visible&&!damage.visible)
  assert.notEqual(disabled.geometry,damage.geometry)
  fx.reset()
  assert.ok(!fx.cloud.visible&&!fx.solids.visible&&!wreck.visible&&!disabled.visible)
  assert.equal(g.instanceCount,0)
  fx.update(sim,0)
  assert.equal(fx.vehicles.truck[0],wreck)
  assert.ok(wreck.visible&&disabled.visible)
  armor.integrity=2;truck.integrity=1
  fx.update(sim,1)
  assert.ok(!fx.cloud.visible&&!fx.solids.visible)
})
