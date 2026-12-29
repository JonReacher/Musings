import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Matrix4,Vector3} from 'three'
import {ARMORY,configure} from '../src/arsenal.js'
import {decodeUniform,gunFrame} from '../src/rig.js'
import {resetMotion,advanceMotion,solvePose} from '../src/motion.js'
import {fieldRigs,fieldBlade} from '../src/field-weapons.js'
import {itemModel,attachmentModel,setBipod} from '../src/weapon-models.js'
import {bipodLegs} from '../src/weapons/bipod.js'
import {packUniform} from '../pack-uniform.mjs'

const source=decodeUniform(await packUniform(readFileSync(new URL('../assets/alpine-soldier.glb',import.meta.url))),{laptop:true})
const select=fieldRigs(source),frame=gunFrame(source)
const stowed=w=>w.role==='guard'?null:w.pistol?ARMORY.m240:ARMORY.m17
const all=Object.values(ARMORY)

test('High helmet, webbing and rescue clothes use the same joints and distant meshes',()=>{
  const detailed=fieldRigs(source,true)
  for(const w of [null,ARMORY.carbine,ARMORY.m17,ARMORY.ak47]){
    const secondary=w&&stowed(w),basic=select(w,secondary),high=detailed(w,secondary)
    assert.equal(high,detailed(w,secondary))
    assert.equal(basic.size,high.size)
    assert.deepEqual(basic.bind,high.bind)
    for(const level of [1,2])assert.deepEqual(basic.lods[level],high.lods[level])
    const a=basic.lods[0],b=high.lods[0],n=b.position.length/3
    assert(n<65536&&b.indices.every(i=>i<n))
    assert(b.indices.length>a.indices.length&&b.indices.length-a.indices.length<3*1500)
    assert.equal(b.dyes.length,n*4)
    assert(b.normals.every(Number.isFinite)&&b.position.every(Number.isFinite))
    for(let i=0;i<n*4;i+=4){
      assert(b.dyes[i]<source.channels.length)
      assert(b.bones[i]<high.size/12)
    }
    if(w)assert.deepEqual(high.muzzle,basic.muzzle)
  }
})

test('field operators replace the display carbine with the issued geometry on all three levels',()=>{
  assert.equal(select(),source.scout)
  for(const w of all){
    const rig=select(w,stowed(w))
    assert.equal(select(w,stowed(w)),rig)
    for(const level of [2,1,0]){
      const lod=rig.lods[level],n=lod.position.length/3
      const model=itemModel(w,null,level+2)
      let count=0,visible=0
      model.traverse(part=>{
        count+=part.geometry.attributes.position.count
        part.geometry.dispose()
      })
      for(let i=0;i<n;i++){
        const bone=lod.bones[i*4]
        if(bone!==rig.gun&&bone!==rig.gun+1&&bone<rig.action)continue
        visible++
        assert.equal(lod.weights[4*i],255)
        assert.equal(lod.dyes[4*i+3]>>5,0)
      }
      assert.equal(visible,count,w.id+' level '+level)
      const {muzzleHeight,muzzle}=model.userData
      const exit=new Vector3(0,muzzleHeight,muzzle).applyMatrix4(rig.fit.mount)
      assert(exit.distanceTo(new Vector3(...rig.muzzle))<1e-6)
      assert(lod.position.every(Number.isFinite)&&lod.normals.every(Number.isFinite))
      assert(n<65536&&lod.indices.every(i=>i<n))
      if(!level)assert(lod.indices.length/3<22000,w.id+' laptop budget')
      if(level===2){
        // The shadow's projected points and 16-bit indices share one WASM page.
        assert(n<=2048&&23552+8*n+lod.indices.byteLength<=65536,w.id+' shadow budget')
      }
    }
  }
})

test('bipods spread below both mounting styles and always return to the original bind pose',()=>{
  assert.equal(setBipod(itemModel('carbine'),1),false)
  for(const gun of all.filter(w=>w.compatible.under.includes('bipod'))){
    const w=configure(gun.id,{under:'bipod'})
    for(const m of [itemModel(w),attachmentModel(w,'under')]){
      const {position,normal}=m.geometry.attributes
      const p=position.array.slice(),n=normal.array.slice()
      assert(setBipod(m,1))
      for(const {pivot,first,last} of bipodLegs(m)){
        let down=0,side=0
        for(let i=first;i<last;i++){
          const v=new Vector3().fromBufferAttribute(position,i).sub(pivot)
          down=Math.max(down,-v.y)
          side=Math.max(side,v.x*Math.sign(pivot.x))
          const length=new Vector3().fromArray(p,i*3).sub(pivot).length()
          assert(Math.abs(length-v.length())<.000001)
        }
        assert(down>.12&&side>.05,gun.id+' '+down+' '+side)
      }
      assert(setBipod(m,.4))
      assert(setBipod(m,0))
      assert.deepEqual(position.array,p)
      assert.deepEqual(normal.array,n)
      m.traverse(o=>o.geometry.dispose())
    }
  }
})

test('a change of accessory, finish or stowed sidearm changes the correct field streams',()=>{
  const base=select(ARMORY.carbine,ARMORY.m17),near=base.lods[0]
  const arctic=select(configure('carbine',{finish:'arctic'}),ARMORY.m17)
  assert.deepEqual(near.position,arctic.lods[0].position)
  assert.notDeepEqual(near.colors,arctic.lods[0].colors)
  const short=select(configure('carbine',{muzzle:'flash',under:'vertical',rail:'peq'}),ARMORY.m17)
  assert.notDeepEqual(short.lods[0].position,near.position)
  assert(short.fit.length<base.fit.length)
  assert(short.fit.left.center.y<base.fit.left.center.y)
  const other=select(ARMORY.carbine,ARMORY.mk23)
  assert.notDeepEqual(other.lods[0].position,near.position)
  assert.deepEqual(other.lods[2],base.lods[2])
})

function pose(w,properties){
  const rig=select(w,stowed(w))
  void rig.lods[2]
  const u={id:0,hp:60,role:'ally',side:w.role==='guard'?2:0,x:0,z:0,yaw:0,pitch:0,moving:0,
    kit:w.pistol?'rifleman':w.role,primary:w,sidearm:w.pistol?w:null,drawn:!!w.pistol,...properties}
  const a={rig,palette:new Float32Array(rig.size),root:new Group(),sim:{units:[u],friendlies:[u]}}
  resetMotion(a,0)
  advanceMotion(a,u,0,0,true,0,0)
  solvePose(a,u,0,0,true)
  assert(a.palette.every(Number.isFinite))
  const skin=i=>new Matrix4().set(...a.palette.subarray(i*12,i*12+12),0,0,0,1)
  const joint=i=>new Vector3().fromArray(rig.bind,i*3).applyMatrix4(skin(i))
  const mount=i=>skin(i).multiply(frame)
  return {a,joint,mount,rig}
}

test('the support and trigger gloves stay on their grips through locomotion, recoil and steep aim',()=>{
  for(const w of all){
    for(const state of [{},{moving:5},{crouch:true},{aim:true},{aim:true,crouch:true},
      {aim:true,pitch:.85},{aim:true,pitch:-.82},{flash:.065}]){
      const {joint,mount,rig}=pose(w,state)
      const gun=mount(rig.gun)
      for(const [j,grip] of [[9,rig.fit.left],[13,rig.fit.right]]){
        const expected=grip.position.clone().applyMatrix4(gun)
        assert(joint(j).distanceTo(expected)<1e-5,w.id+' '+j+' '+JSON.stringify(state))
      }
    }
  }
})

test('posed foot joints match the inspection model at all three distances without moving the bore',()=>{
  for(const id of ['lmg','m110','carbine','pkm','rpk','m107']){
    const w=configure(id,{under:'bipod'})
    const {rig,mount,a}=pose(w,{aim:true,crouch:true})
    assert.equal(a.brace,1)
    for(const level of [0,1,2]){
      const lod=rig.lods[level],m=itemModel(w,null,level+2)
      const legs=bipodLegs(m)
      assert(setBipod(m,1))
      for(const [i,{first,last}] of legs.entries()){
        const bone=rig.action+1+i
        const skin=mount(bone).multiply(frame.clone().invert())
        let j=first
        for(let k=0;k<lod.position.length/3;k++){
          if(lod.bones[k*4]!==bone)continue
          const point=new Vector3().fromArray(lod.position,3*k).applyMatrix4(skin)
          const expected=new Vector3().fromBufferAttribute(m.geometry.attributes.position,j++)
            .applyMatrix4(rig.fit.mount).applyMatrix4(mount(rig.gun).multiply(frame.clone().invert()))
          assert(point.distanceTo(expected)<1e-5,id+' '+level+' '+i)
        }
        assert.equal(j,last)
      }
      m.traverse(o=>o.geometry.dispose())
    }
    const u=a.sim.units[0]
    u.moving=1
    advanceMotion(a,u,.1,.1,false,0,0)
    assert.equal(a.brace,.5)
    u.moving=0
    u.reload=1
    advanceMotion(a,u,.01,.11,false,0,0,false)
    assert.equal(a.brace,0)
  }
})

test('magazine extraction follows the model feed axis and keeps the support hand attached',()=>{
  for(const id of ['carbine','lmg','aug','p90','g19','m1014']){
    const w=ARMORY[id]
    const {joint,mount,rig}=pose(w,{reload:w.reload*.66})
    const motion=mount(rig.gun).invert().multiply(mount(rig.gun+1))
    const {reload}=rig.fit
    assert(id==='p90'?motion.elements[13]>.08:motion.elements[13]<-.09,id)
    const wrist=reload.position.clone().applyMatrix4(mount(rig.gun+1))
    assert(joint(9).distanceTo(wrist)<.001,id)
  }
})

test('the sidearm slide cycles, locks open on empty and closes on insertion',()=>{
  const slide=state=>{
    const {mount,rig}=pose(ARMORY.m17,state)
    return mount(rig.gun).invert().multiply(mount(rig.action)).elements[14]
  }
  assert(slide({flash:.065})>.03)
  assert(slide({ammo:0})>.03)
  assert(Math.abs(slide({ammo:0,reload:.1}))<1e-6)
})

test('precision actions lift and withdraw under the firing glove, then return to battery',()=>{
  for(const w of all.filter(w=>w.mode==='bolt')){
    const {a,rig,joint,mount}=pose(w,{aim:true,flash:.065})
    const u=a.sim.units[0]
    u.flash=0
    const move=(dt,t)=>{
      advanceMotion(a,u,dt*w.cool,t*w.cool,false,0,0)
      solvePose(a,u,t*w.cool,0,true)
      return mount(rig.gun).invert().multiply(mount(rig.action))
    }
    const open=move(.45,.45)
    assert(open.elements[14]>.07&&open.elements[1]>.7,w.id)
    const wrist=rig.fit.bolt.clone().add(rig.fit.right.reach).applyMatrix4(mount(rig.action))
    assert(joint(13).distanceTo(wrist)<1e-5,w.id)
    const closed=move(.55,1)
    assert(Math.abs(closed.elements[14])<1e-6&&Math.abs(closed.elements[1])<1e-6,w.id)
    assert(joint(13).distanceTo(rig.fit.right.position.clone().applyMatrix4(mount(rig.gun)))<1e-5)
  }
})

test('high-detail attachment combinations fit the software renderer and projected shadow',()=>{
  const full=configure('m110',{optic:'razor',muzzle:'rc762',under:'bipod',rail:'peq',feed:'fast'})
  const spare=configure('g19',{optic:'rmr',muzzle:'omega',rail:'x400',feed:'fast'})
  const near=select(full,spare).lods[0]
  const blade=fieldBlade(false,source.channels.indexOf('gun'))
  const bladeDraw=blade.indices.length+source.props.empty.indices.length+source.props.sling.indices.length
  assert((near.indices.length+bladeDraw)/3<22000)
  for(const [id,optic,muzzle] of [['ebr','exps','flash'],['l115','atacr','brake']]){
    const gun=configure(id,{optic,muzzle,under:'bipod',rail:'peq',feed:'fast'})
    const low=select(gun,spare).lods[2]
    const count=low.position.length/3
    assert(count<=2048&&23552+8*count+low.indices.byteLength<=65536,id)
  }
})

test('each team has its own field blade with material and lighting streams',()=>{
  const channel=source.channels.indexOf('gun')
  const okc=fieldBlade(false,channel),patrol=fieldBlade(true,channel)
  assert.notDeepEqual(okc.position,patrol.position)
  for(const part of [okc,patrol]){
    const n=part.position.length/3
    assert(part.indices.every(i=>i<n))
    assert(part.normals.every(Number.isFinite)&&part.position.every(Number.isFinite))
    assert.equal(part.colors.length,n*3)
    assert.equal(part.uv.length,n*2)
    assert.equal(part.dyes.length,n*4)
    for(let i=0;i<n;i++)assert.equal(part.dyes[i*4],channel)
  }
})
