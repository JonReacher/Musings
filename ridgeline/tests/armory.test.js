import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {TOOLS} from '../src/kits.js'
import {ARMORY,configure,PARTS} from '../src/arsenal.js'
import {flipSight} from '../src/weapons/sights.js'
import {itemModel,attachmentModel} from '../src/weapon-models.js'
import {FieldEffects} from '../src/field-effects.js'
import {height,item,size} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'

test('every primary, sidearm, patrol weapon, tool and knife has a standalone indexed model for the preview and both renderers',()=>{
  const material=new T.ShaderMaterial()
  for(const id of [...Object.keys(ARMORY),...Object.keys(TOOLS),'knife','6kh5']){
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
    if(ARMORY[id]){
      const magazine=model.getObjectByName('Magazine')
      assert.equal(magazine?.parent,model)
      assert.ok(Math.abs(bounds.min.z-model.userData.muzzle)<.05)
      // A reload in the mission must leave the preview pose intact.
      magazine.position.y=-.2
      assert.equal(itemModel(id).getObjectByName('Magazine').position.y,0)
    }
  }
})


test('every detachable accessory and compatible feed renders as a centred, indexed mesh',()=>{
  const material=new T.MeshBasicMaterial()
  const counts={}
  for(const slot of ['optic','muzzle','under','rail','feed']){
    counts[slot]=0
    for(const id of Object.keys(PARTS[slot])){
      const platforms=Object.values(ARMORY).filter(w=>w.compatible[slot].includes(id))
      assert(platforms.length,'No compatible platform for '+id)
      for(const base of slot==='feed'?platforms:platforms.slice(0,1)){
        const gun=configure(base.id,{[slot]:id})
        const piece=attachmentModel(gun,slot,material)
        if(['plain','integral','bare','iron'].includes(id)){
          assert.equal(piece,null,gun.key)
          continue
        }
        assert(piece,gun.key)
        counts[slot]++
        const g=piece.geometry,n=g.attributes.position.count
        assert.ok(n>0&&g.index.count>0&&g.index.count%3===0,gun.key)
        assert.ok(g.index.array.every(i=>i<n),gun.key)
        for(const a of Object.values(g.attributes)){
          assert.equal(a.count,n,gun.key)
          assert.ok(a.array.every(Number.isFinite),gun.key)
        }
        g.computeBoundingBox()
        assert(g.boundingBox.getCenter(new T.Vector3()).length()<1e-6,gun.key)
        // Coated lens faces and paint use separate UV modes. Mixing
        // their vertices in one triangle would make rotation shimmer.
        const grain=g.attributes.grain
        if(grain)for(let k=0;k<g.index.count;k+=3){
          const layer=t=>grain.getZ(g.index.getX(k+t))
          assert.equal(layer(0),layer(1),gun.key)
          assert.equal(layer(0),layer(2),gun.key)
        }
        g.dispose()
      }
    }
  }
  assert.deepEqual(counts,{optic:18,muzzle:18,under:5,rail:8,feed:98})
  material.dispose()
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

test('every compatible player sight has an open line of aim, including both positions of the magnifier',()=>{
  const material=new T.MeshBasicMaterial()
  const ray=new T.Raycaster(new T.Vector3(0,0,-.093),new T.Vector3(0,0,-1))
  for(const base of Object.values(ARMORY)){
    if(base.role==='guard')continue
    for(const optic of base.compatible.optic){
      const rail=base.compatible.rail.includes('peq')?'peq':base.compatible.rail.at(-1)
      const w=configure(base.id,{optic,rail})
      const model=itemModel(w,material,1)
      const test=(x,y)=>{
        ray.ray.direction.set(x,y,-1).normalize()
        assert.equal(ray.intersectObject(model).length,0,w.key+' ('+x+', '+y+')')
      }
      model.updateMatrixWorld()
      test(0,0)
      if(w.sight.flip){
        flipSight(model.getObjectByName('Magnifier'),1)
        model.updateMatrixWorld()
        test(0,0)
      }
      if(optic!=='iron'){
        assert(model.userData.lens&&model.userData.lensD>0&&model.userData.lensR>0)
        for(const offset of [-.011,.011]){test(offset,0);test(0,offset)}
      }
      model.traverse(mesh=>mesh.geometry.dispose())
    }
  }
})

test('camouflage stays on the same atlas half on the moving and static meshes at all five detail levels',()=>{
  for(const base of Object.values(ARMORY)){
    if(base.role==='guard')continue
    for(let i=0;i<5;i++){
      const finish=i%2?'woodland':'desert'
      const model=itemModel(configure(base.id,{finish}),null,i)
      let painted=0,plain=0
      model.traverse(({geometry:g})=>{
        const {grain}=g.attributes
        if(grain){
          for(let j=0;j<grain.count;j++){
            if(grain.getZ(j)<0){plain++;continue}
            assert.equal(grain.getZ(j),6)
            assert(grain.getX(j)>0&&grain.getX(j)<1)
            assert.equal(grain.getY(j)<.5,finish==='woodland')
            painted++
          }
          for(let j=0;j<g.index.count;j+=3){
            const layer=k=>grain.getZ(g.index.getX(j+k))
            assert(layer(0)===layer(1)&&layer(0)===layer(2))
          }
        }
        g.dispose()
      })
      assert(painted>0&&plain>0,base.id+' '+i)
    }
  }
})
