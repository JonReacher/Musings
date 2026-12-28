import test from 'node:test'
import assert from 'node:assert/strict'
import {ShaderMaterial,Quaternion,Vector3,Raycaster} from 'three'
import {weapon,positionWeapon} from '../src/models.js'
import {ARMORY,configure} from '../src/arsenal.js'
import {equipmentReference,itemModel} from '../src/weapon-models.js'
import {KITS,WEAPONS,TOOLS,weaponFor} from '../src/kits.js'
import {KNIFE_TIME} from '../src/combat.js'
import {advanceMotion,resetMotion} from '../src/motion.js'

function view(){
  const gun=weapon(new ShaderMaterial())
  let time=0
  return (kit,action={},tool=false)=>{
    positionWeapon(gun,action.aim||0,action.kick||0,0,0,{kit,...action},time+=1/60,0,0,tool)
    const visible=[]
    gun.traverseVisible(({name})=>{if(WEAPONS[name]||TOOLS[name]||name==='knife')visible.push(name)})
    assert.deepEqual(visible,[action.melee?'knife':tool?KITS[kit].tool:KITS[kit].weapon])
    return gun.userData
  }
}

test('each kit draws its own tool, knife and primary without retaining the previous grip',()=>{
  const show=view()
  for(const kit of Object.keys(KITS)){
    const {main,flare,red}=show(kit,{aim:1,kick:1})
    assert(flare.visible)
    assert.equal(red.visible,!!main.userData.lens)
    const ready=show(kit,{},true).hand.quaternion.clone()
    assert(!flare.visible&&!red.visible)
    show(kit,{reload:weaponFor({kit}).reload/2})
    const tool=show(kit,{},true)
    assert(tool.hand.quaternion.angleTo(ready)<1e-6,KITS[kit].tool)
    assert.equal(show(kit).main,main)
    show(kit,{melee:KNIFE_TIME/2})
    assert.equal(show(kit).main,main)
  }
})

test('the support glove tracks the magazine at each weapon’s reload speed',()=>{
  const show=view()
  for(const kit of ['rifleman','support','recon','engineer']){
    const duration=weaponFor({kit}).reload
    const {box,hand}=show(kit,{reload:duration*.69})
    const offset=hand.position.clone().sub(box.position)
    const actor={}
    resetMotion(actor,0)
    advanceMotion(actor,{id:0,kit,hp:60,yaw:0,reload:duration/2},0,0,true,0,0)
    assert.equal(actor.reload,.5,kit)
    show(kit,{reload:duration/2})
    assert(box.position.y<-.12,kit)
    assert(hand.position.clone().sub(box.position).distanceTo(offset)<.001,kit)
    show(kit)
    assert(box.position.length()<.001,kit)
  }
})

test('gear lowers before a swap and comes straight back on a cancellation or shot',()=>{
  const gun=weapon(new ShaderMaterial())
  const p={id:0,kit:'rifleman'}
  const tick=(t,tool,kick=0)=>positionWeapon(gun,0,kick,0,0,p,t,0,0,tool,true)
  tick(1,false)
  tick(1.04,true)
  assert.equal(gun.userData.id,'carbine')
  assert(gun.position.y<-.1&&gun.position.y>-.3)
  tick(1.08,false)
  assert(gun.position.y>-.1)
  tick(1.21,false)
  assert(Math.abs(gun.position.y)<1e-6)
  tick(1.3,true)
  assert.equal(gun.userData.id,'medkit')
  assert(gun.position.y<-.37)
  tick(1.45,true)
  assert(Math.abs(gun.position.y)<1e-6)
  tick(1.47,false,1)
  assert.equal(gun.userData.id,'carbine')
  assert(gun.userData.flare.visible)
  assert(Math.abs(gun.position.y)<1e-6)
})

test('moving a model grip repositions that hand without moving the sight or other kits',()=>{
  const show=view()
  const {main,hand,trigger}=show('rifleman')
  const grip=main.userData.grips
  const turn=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.2)
  grip.GripLeft=[-.03,-.09,-.64,...turn.toArray()]
  grip.GripRight=[.01,-.17,-.22,0,0,0,1]
  grip.GripReload=[-.02,-.21,-.39,...turn.toArray()]
  show('support')
  assert.notDeepEqual(show('support').main.userData.grips.GripLeft,grip.GripLeft)
  show('rifleman')
  const grasp=(mesh,pivot)=>pivot.applyQuaternion(mesh.quaternion).add(mesh.position)
  const palm=()=>grasp(hand,new Vector3(0,-.076,-.604))
  assert(palm().distanceTo(new Vector3().fromArray(grip.GripLeft))<1e-6)
  assert(hand.quaternion.angleTo(turn)<1e-6)
  const right=grasp(trigger,new Vector3(0,-.183,-.223))
  assert(right.distanceTo(new Vector3().fromArray(grip.GripRight))<1e-6)
  const {box,red}=show('rifleman',{reload:WEAPONS.carbine.reload/2})
  assert(palm().sub(box.position).distanceTo(new Vector3().fromArray(grip.GripReload))<1e-6)
  show('rifleman',{aim:1})
  assert(red.visible&&Math.hypot(red.position.x,red.position.y)<1e-6)
})

function firstPerson(){
  const gun=weapon(new ShaderMaterial())
  let clock=1
  return (w,action={},settings={})=>{
    const p={id:0,hp:60,ammo:w.mag,reserve:w.reserve,kit:w.pistol?'rifleman':w.role,
      drawn:!!w.pistol,primary:w.pistol?null:w,sidearm:w.pistol?w:null,...action}
    clock+=settings.dt??1/60
    positionWeapon(gun,settings.aim||0,settings.kick||0,0,0,p,clock,0,0,settings.tool,settings.motion,settings.low)
    gun.updateMatrixWorld()
    return gun.userData
  }
}
const atPhase=(w,t)=>({reload:(1-t)*w.reload})
const transformed=(part,p)=>new Vector3().fromArray(p).applyQuaternion(part.quaternion).add(part.position)
const held=(part,point)=>transformed(part,point).distanceTo(new Vector3().fromArray(point))<1e-6
const supports=Object.values(ARMORY).filter(w=>w.belt&&w.role==='support')

test('all seven belt-fed reloads rotate about a fixed pin, carry the lens and expose the feed tray',()=>{
  const show=firstPerson()
  assert.equal(supports.length,7)
  for(const w of supports){
    const state=show(w,{},{aim:1})
    const {main,cover,links,belt,box,red,optics}=state
    const {lid,lensD}=main.userData
    assert(red.visible&&cover.parent===main&&links.parent===box&&belt.parent===box,w.name)
    const ray=new Raycaster()
    const top=()=>{
      ray.ray.origin.set(0,.3,lid.link[2]).applyMatrix4(main.matrixWorld)
      ray.ray.direction.set(0,-1,0).transformDirection(main.matrixWorld)
      return ray.intersectObject(main)[0]
    }
    assert(top()?.object===cover,w.name)
    const lens=[0,0,-.001*lensD]
    for(const t of [.13,.22,.34,.53,.69,.76,.80]){
      show(w,atPhase(w,t))
      assert(held(cover,lid.hinge)&&held(links,lid.link),w.name)
      assert(!red.visible)
      assert(optics.quaternion.angleTo(cover.quaternion)<1e-6)
      assert(optics.position.distanceTo(transformed(cover,lens))<1e-6)
    }
    show(w,atPhase(w,.5))
    assert((w.id==='m250'?cover.rotation.z:cover.rotation.x)<-1.2,w.name)
    assert(box.position.y<-.2&&links.rotation.z>2.2)
    const exposed=top()
    assert(exposed?.object===main,w.name)
    assert(main.worldToLocal(exposed.point).y<-.085,w.name)
    show(w,atPhase(w,.736))
    assert(top()?.object===links,w.name)
    assert(box.position.length()<.004)
    show(w,atPhase(w,.83))
    assert(cover.position.length()<1e-6&&links.position.length()<1e-6)
    show(w,{},{aim:1})
    assert(red.visible&&optics.position.distanceTo(new Vector3(...lens))<1e-6)
    assert(held(cover,lid.latch))
  }
})

test('spent belts show the remaining rounds, a new belt and clean cancellation',()=>{
  const show=firstPerson()
  const w=configure('m240',{feed:'box',optic:'g33'})
  const {links,belt,cover,flip,main}=show(w,{ammo:5})
  assert(flip.parent===cover)
  const count=links.geometry.index.count/4
  assert.equal(belt.geometry.drawRange.count,count)
  show(w,{ammo:2})
  assert(!belt.visible&&links.visible)
  assert.equal(links.geometry.drawRange.count,count*2)
  show(w,{ammo:0,...atPhase(w,.35)})
  assert(!belt.visible&&!links.visible)
  show(w,{ammo:0,...atPhase(w,.59)})
  assert(belt.visible&&links.visible)
  assert.equal(links.geometry.drawRange.count,count*4)
  const pistol=show(ARMORY.m17,{},{aim:1})
  assert(!main.visible)
  assert(pistol.red.visible&&pistol.optics.quaternion.angleTo(new Quaternion())<1e-6)
  show(w)
  assert(main.visible&&cover.position.length()<1e-6&&links.position.length()<1e-6)
})

test('the feed cover and glove leave the centre of the game camera clear',()=>{
  const show=firstPerson(),ray=new Raycaster(new Vector3(),new Vector3(0,0,-1),.025,3)
  for(const w of supports)for(let step=0;step<=50;step++){
    const {rifle}=show(w,atPhase(w,step/50))
    const visible=[]
    rifle.traverseVisible(part=>{if(part.isMesh&&!part.material.transparent)visible.push(part)})
    assert.equal(ray.intersectObjects(visible,false).length,0,w.name+' phase '+step/50)
  }
})

test('the editable support reference keeps a separate optic and magazine, with no extra field batches',()=>{
  for(const w of supports){
    const ref=equipmentReference(w.id,new ShaderMaterial())
    assert(ref.getObjectByName('Optic')?.parent===ref)
    assert(ref.getObjectByName('Magazine')?.parent===ref)
    assert(!ref.getObjectByName('Cover'))
    for(const level of [2,3,4]){
      const model=itemModel(w,null,level)
      assert.deepEqual(model.children.map(c=>c.name),['Magazine'])
      assert.equal(model.children[0].children.length,0)
    }
  }
})

test('each pistol slide and its fitted glass recoil, lock empty and drop after seating',()=>{
  const show=firstPerson()
  for(const w of Object.values(ARMORY).filter(w=>w.pistol)){
    const {slide,optics}=show(w)
    const lens=optics?.position.z
    show(w,{},{kick:w.kick})
    assert(slide.position.z>.035,w.name)
    if(optics)assert(Math.abs(optics.position.z-lens-slide.position.z)<1e-6)
    show(w,{ammo:0,reload:0})
    assert(slide.position.z>.035)
    show(w,{ammo:0,...atPhase(w,.68)})
    assert(slide.position.z>.035)
    show(w,{ammo:0,...atPhase(w,.78)})
    assert.equal(slide.position.z,0)
    if(optics)assert.equal(optics.position.z,lens)
  }
})

test('precision bolts and the firing hand cycle on a shot or empty reload, never on an unrelated cooldown',()=>{
  const show=firstPerson()
  for(const w of Object.values(ARMORY).filter(w=>w.mode==='bolt')){
    const {bolt,trigger,main}=show(w)
    const right=[0,-.183,-.223]
    const closed=()=>{
      assert(bolt.position.length()<1e-6&&Math.abs(bolt.rotation.z)<1e-6,w.name)
      assert(transformed(trigger,right).distanceTo(new Vector3().fromArray(main.userData.grips.GripRight))<1e-6)
    }
    const open=()=>{
      assert(bolt.position.z>.1&&bolt.rotation.z>.9,w.name)
      assert(transformed(trigger,right).distanceTo(transformed(bolt,main.userData.bolt))<1e-6)
    }
    show(w,{cool:w.cool,flash:.065})
    show(w,{cool:w.cool*.5})
    open()
    show(ARMORY.m17)
    for(const cool of [.65,.55,.4,.33,.22,.12,0]){
      show(w,{cool})
      closed()
    }
    show(w,{cool:w.cool},{kick:w.kick})
    show(w,{cool:w.cool*.5})
    open()
    show(w,{cool:.4,...atPhase(w,.4)})
    closed()
    show(w,{ammo:0,...atPhase(w,.4)})
    open()
    show(w,{ammo:0,...atPhase(w,.98)})
    closed()
    show(w,{cool:w.cool,flash:.065})
    show(w,{id:1,cool:.55})
    closed()
  }
})

test('flip magnifiers arc around their hinge in both directions without disturbing the aiming dot',()=>{
  const show=firstPerson()
  for(const optic of ['g33','t2pair']){
    const w=configure('carbine',{optic})
    const {flip,red}=show(w,{},{aim:1})
    const hinge=[.031,-.036,-.24]
    for(const low of [true,false]){
      show(w,{},{motion:true,aim:1,low,dt:.07})
      assert(flip.rotation.z<-.5&&flip.rotation.z>-1.25)
      assert(held(flip,hinge))
      show(w,{},{motion:true,aim:1,low,dt:.13})
      assert(Math.abs(flip.rotation.z+(low?1.76:0))<1e-6)
      assert(held(flip,hinge)&&red.visible)
    }
  }
})

test('the extra glass follows both magnifier hinges on fixed rails and moving feed covers',()=>{
  const show=firstPerson()
  for(const optic of ['g33','t2pair'])for(const id of ['carbine','m250','lmg']){
    const w=configure(id,{optic})
    for(const low of [false,true])for(const phase of [.12,.53,.81,1]){
      const {rearLens,flip,main}=show(w,atPhase(w,phase),{low})
      const glass=new Vector3().setFromMatrixPosition(rearLens.matrixWorld)
      const center=new Vector3(0,0,-.001*main.userData.magnifierD).applyMatrix4(flip.matrixWorld)
      assert(rearLens.visible&&rearLens.material.transparent&&glass.distanceTo(center)<1e-6)
    }
  }
  assert(!show(ARMORY.carbine).rearLens.visible)
})
test('a braced bipod unfolds, retracts while moving and resets on a swap or with reduced motion',()=>{
  const show=firstPerson()
  for(const id of ['lmg','m110']){
    const w=ARMORY[id]
    const {main}=show(w)
    const position=main.geometry.attributes.position.array
    const before=position.slice()
    const state=show(w,{crouch:true},{motion:true,dt:.1})
    assert(Math.abs(state.brace-.5)<.001)
    assert.notDeepEqual(position,before)
    show(w,{crouch:true},{motion:true,dt:.11})
    assert.equal(state.brace,1)
    show(w,{crouch:true,moving:1})
    assert.deepEqual(position,before)
    show(w,{crouch:true})
    assert.equal(state.brace,1)
    show(w,{crouch:true,reload:w.reload})
    assert.equal(state.brace,0)
    show(w,{crouch:true})
    show(ARMORY.m17)
    show(w)
    assert.deepEqual(position,before)
  }
})

test('a P90 magazine lifts from above while the M1014 receives one shell from below',()=>{
  const show=firstPerson()
  for(const w of [ARMORY.p90,ARMORY.m1014]){
    const {box,hand,main}=show(w)
    assert.equal(box.visible,w===ARMORY.p90)
    show(w,atPhase(w,.47))
    assert(box.visible)
    assert(w===ARMORY.p90?box.position.y>.075&&box.position.z>.1:box.position.y<-.1)
    const expected=new Vector3().fromArray(main.userData.grips.GripReload).add(box.position)
    assert(transformed(hand,[0,-.076,-.604]).distanceTo(expected)<1e-6)
    show(w,atPhase(w,.79))
    assert(box.visible&&box.position.length()<.002)
    show(w)
    assert.equal(box.visible,w===ARMORY.p90)
  }
})

test('the support fingers close on a shell before it appears and uncurl on cancellation or exchange',()=>{
  const show=firstPerson(),w=ARMORY.m1014
  const {box,hand}=show(w)
  const {position,normal}=hand.geometry.attributes
  const bind=position.array.slice(),lights=normal.array.slice()
  show(w,atPhase(w,.23))
  assert(!box.visible)
  assert(position.array.some((n,i)=>n!==bind[i]))
  assert(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite))
  show(w,atPhase(w,.44))
  assert(box.visible)
  const shell=new Vector3(0,-.118,-.406).add(box.position)
  const touches=new Set()
  for(let i=0;i<position.count;i++){
    const v=new Vector3().fromBufferAttribute(position,i).applyQuaternion(hand.quaternion).add(hand.position).sub(shell)
    if(Math.abs(v.z)<.032&&Math.hypot(v.x,v.y)<.014)touches.add(Math.sign(v.x))
  }
  assert(touches.has(-1)&&touches.has(1))
  show(w)
  assert(!box.visible)
  assert.deepEqual(position.array,bind)
  assert.deepEqual(normal.array,lights)
  show(w,atPhase(w,.55))
  show(ARMORY.m17)
  assert.deepEqual(position.array,bind)
  assert.deepEqual(normal.array,lights)
})

test('the MGL advances one chamber around its fixed cylinder axis per use',()=>{
  const show=firstPerson()
  const frame=(charges,t)=>show(ARMORY.pdw,{kit:'grenadier',charges,toolCool:TOOLS.grenade.cool-t},
    {tool:true,motion:true,dt:.2})
  const {drum}=frame(6,TOOLS.grenade.cool)
  assert.equal(drum.rotation.z,0)
  for(let i=1;i<=6;i++){
    frame(6-i,.17)
    assert(drum.rotation.z>(i-1)*Math.PI/3&&drum.rotation.z<i*Math.PI/3)
    assert(held(drum,[0,-.161,0]))
    frame(6-i,.3)
    assert(Math.abs(drum.rotation.z-i*Math.PI/3)<1e-6)
    assert(held(drum,[0,-.161,0]))
  }
})
