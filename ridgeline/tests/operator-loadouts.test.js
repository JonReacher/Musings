import test from 'node:test'
import assert from 'node:assert/strict'
import {ShaderMaterial,Quaternion,Vector3} from 'three'
import {weapon,positionWeapon} from '../src/models.js'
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
