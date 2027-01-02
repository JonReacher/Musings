import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Group,Matrix4,Vector3} from 'three'
import {decodeUniform,skin as deform} from '../src/rig.js'
import {resetMotion,advanceMotion,solvePose} from '../src/motion.js'
import {advanceVault,eye,KNIFE_TIME,RELOAD,VAULT_TIME} from '../src/combat.js'
import {defaultMap,height,World} from '../src/world.js'

const rig=decodeUniform(readFileSync(new URL('../assets/alpine-soldier.glb',import.meta.url)))
const bind=i=>new Vector3().fromArray(rig.bind,i*3)
const skin=(a,i)=>new Matrix4().set(...a.palette.subarray(i*12,i*12+12),0,0,0,1)
const joint=(a,i,v=bind(i))=>v.applyMatrix4(skin(a,i))
const scale=.956

function pose(props={},flat=true){
  const u={id:0,hp:60,side:0,role:'leader',x:0,z:0,yaw:0,pitch:0,moving:0,...props}
  const a={rig,palette:new Float32Array(rig.size),root:new Group(),sim:{units:[u],friendlies:[u]},
    blade:new Group(),sling:new Group(),binoculars:new Group()}
  a.root.scale.setScalar(scale)
  resetMotion(a,0)
  advanceMotion(a,u,0,0,true,u.x,u.z)
  solvePose(a,u,0,0,flat)
  return a
}
function next(a,props,t,flat=true){
  const u=Object.assign(a.sim.units[0],props)
  advanceMotion(a,u,1/60,t,false,u.x,u.z)
  solvePose(a,u,t,0,flat)
}
function checkBones(a){
  assert(a.palette.every(Number.isFinite))
  for(let i=0;i<a.palette.length/12;i++)assert(Math.abs(skin(a,i).determinant()-1)<1e-5)
  for(const i of [7,8,11,12,14,15,18,19]){
    const length=bind(i).distanceTo(bind(i+1))
    assert(Math.abs(joint(a,i).distanceTo(joint(a,i+1))-length)<1e-5,'bone '+i)
  }
}
function sole(a,i,z=0){
  const p=bind(i)
  return joint(a,i,p.set(p.x,0,p.z+z))
}

test('the asymmetric rifle hold preserves paired upper and lower limb lengths',()=>{
  const length=i=>bind(i).distanceTo(bind(i+1))
  for(const i of [7,8,14,15])assert(Math.abs(length(i)-length(i+4))<.0005)
  assert(length(7)>length(8)&&length(14)>length(15))
})

test('standing proportions hold from the close mesh to the distant silhouette',()=>{
  // Front view, looking down eight degrees. Average the two sole heights
  // so the staggered boots do not change the scale of the figure.
  const a=pose(),view=new Matrix4().makeRotationX(-8*Math.PI/180)
  for(const [level,mesh] of rig.lods.entries()){
    const p=new Float32Array(mesh.position.length),v=new Vector3()
    deform(mesh,a.palette,p,new Float32Array(p.length))
    const helmet=new Box3(),arms=new Box3(),belt=new Box3(),seam=new Box3()
    const feet=[new Box3(),new Box3()],legs=[new Box3(),new Box3()]
    for(let i=0;i<p.length/3;i++){
      const b=mesh.bones[i*4],dye=rig.channels[mesh.dyes[i*4]],x=mesh.position[i*3]
      v.fromArray(p,i*3).applyMatrix4(view)
      if(b===5&&dye==='camo')helmet.expandByPoint(v)
      if((b>=6&&b<=13)||b===26||b===27)arms.expandByPoint(v)
      if(b===0&&dye==='harness')belt.expandByPoint(v)
      if(b===16||b===20)feet[b===16?0:1].expandByPoint(v)
      if(dye==='trousers'){
        legs[x<0?0:1].expandByPoint(v)
        if(Math.abs(x)<.002)seam.expandByPoint(v)
      }
    }
    const crown=helmet.max.y,height=crown-(feet[0].min.y+feet[1].min.y)/2
    const check=(part,size,target,tolerance=.015)=>{
      const ratio=size/height
      assert(Math.abs(ratio-target)<tolerance,part+' at level '+level+' measured '+ratio)
    }
    check('helmet width',helmet.getSize(v).x,.125,.01)
    check('elbow span',arms.getSize(v).x,.39,.02)
    check('waist width',belt.getSize(v).x,.19)
    check('crown to inseam',crown-seam.min.y,.555)
    for(const i of [0,1]){
      check('crown to knee',crown-joint(a,15+4*i).applyMatrix4(view).y,.725)
      check('exposed boot',legs[i].min.y-feet[i].min.y,.14)
    }
  }
})

test('the diagonal resting carry rises quickly on a surprise shot without releasing either grip',()=>{
  const a=pose()
  const bore=()=>joint(a,22,new Vector3(...rig.muzzle)).sub(joint(a,22)).normalize()
  const rest=bore(),forward=new Vector3(0,0,-1)
  assert(rest.x<-.65&&rest.y<-.45&&rest.z<0&&rest.z>-.5)
  const feet=[sole(a,16),sole(a,20)]
  let error=rest.angleTo(forward)
  for(let frame=0;frame<5;frame++){
    const hands=[joint(a,9),joint(a,13)]
    next(a,{flash:Math.max(0,.065-frame/60)},frame/60)
    for(const [i,j] of [9,13].entries()){
      assert(joint(a,j).distanceTo(joint(a,22,bind(j)))<1e-5)
      assert(joint(a,j).distanceTo(hands[i])<.13)
      assert(sole(a,i?20:16).distanceTo(feet[i])<1e-5)
    }
    assert(bore().angleTo(forward)<error)
    error=bore().angleTo(forward)
  }
  assert(error<.05)
})

test('a co-op partner fires on target from the first frame, including a sprint exit',()=>{
  for(const [moving,crouch] of [[0,false],[3.95,false],[6.4,false],[0,true],[2.25,true]]){
    for(const pitch of [-.82,0,.85]){
      const a=pose({moving,crouch,pitch})
      a.sim.coop=true
      for(let f=1;f<=24;f++)next(a,{sprinting:moving>4,z:-moving*f/60},f/60)
      const speed=Math.min(3.95,moving)
      next(a,{flash:.065,sprinting:false,moving:speed,z:-(24*moving+speed)/60},25/60)
      assert.equal(a.flare,.065)
      const bore=joint(a,22,new Vector3(...rig.muzzle)).sub(joint(a,22))
      // Allow the normal recoil on the frame of the shot.
      assert(bore.angleTo(new Vector3(0,Math.sin(pitch),-Math.cos(pitch)))<.05)
      for(const j of [9,13])assert(joint(a,j).distanceTo(joint(a,22,bind(j)))<1e-5)
      checkBones(a)
    }
  }
})

test('an immediate shot on a co-op switch shows one flash when the bore faces forward',()=>{
  for(const rate of [24,30,60,90,120,144])for(const pitch of [-.82,0,.85]){
    const a=pose({role:'ally',pitch})
    const u=a.sim.units[0],forward=new Vector3(0,Math.sin(pitch),-Math.cos(pitch))
    a.sim.coop=true
    u.role='leader'
    let shots=0
    for(let f=0;f<rate/3;f++){
      const t=f/rate,last=a.flare
      u.flash=Math.max(0,.065-t)
      advanceMotion(a,u,1/rate,t,false,0,0)
      solvePose(a,u,t,0,true)
      if(a.flare>last){
        ++shots
        assert(t<=.09)
      }
      if(a.flare){
        const bore=joint(a,22,new Vector3(...rig.muzzle)).sub(joint(a,22))
        assert(bore.angleTo(forward)<.08)
      }
    }
    assert.equal(shots,1)
    assert.equal(a.flare,0)
  }
  const a=pose({role:'ally'})
  next(a,{flash:.065},0)
  assert(a.discharge>0&&!a.flare)
  next(a,{hp:0,flash:0},1/60)
  assert(!a.discharge&&!a.flare)
})

test('a co-op soldier switch blends the carry without changing foot placement or gait',()=>{
  for(const moving of [0,1.35,3.95]){
    const props={moving,role:'ally',side:1,crouch:moving===1.35,pitch:.64}
    const a=pose(props),control=pose(props)
    a.sim.coop=control.sim.coop=true
    for(let f=1;f<=80;f++){
      const t=f/60,z=-t*moving,leading=f>=16&&f<48
      const muzzle=joint(a,22,new Vector3(...rig.muzzle))
      next(a,{z,role:leading?'leader':'ally'},t)
      next(control,{z},t)
      assert(muzzle.distanceTo(joint(a,22,new Vector3(...rig.muzzle)))<.18)
      for(const j of [16,20])assert(joint(a,j).distanceTo(joint(control,j))<1e-5)
      if(f===42)assert(joint(a,9).distanceTo(joint(control,9))>.01)
    }
    assert.deepEqual(a.palette,control.palette)
  }
})

test('low ready and aimed crouch lead with a planted foot, weight forward and trailing heel up',()=>{
  for(const aim of [false,true]){
    const a=pose({crouch:true,aim}),hip=joint(a,0),head=joint(a,5)
    assert(hip.y>.65&&hip.y<.8)
    assert(head.z<hip.z-.36)
    assert(joint(a,20).z-joint(a,16).z>.68)
    assert(joint(a,15).y-joint(a,19).y>.16)
    assert(joint(a,19).y>.19)
    assert(Math.abs(sole(a,16).y)<1e-5)
    assert(Math.abs(sole(a,20,-.226).y)<1e-5)
    assert(sole(a,20,.094).y>.12)
    assert(Math.abs(head.y*scale-eye(a.sim.units[0]))<.18)
    assert(Math.hypot(head.x,head.z)*scale<.19)
  }
})

test('both wrists follow the carbine and the aiming eye stays on the optic axis',()=>{
  const back=bind(22).sub(new Vector3(...rig.muzzle)).normalize()
  const right=new Vector3(0,1,0).cross(back).normalize()
  const optic=bind(22).addScaledVector(back.clone().cross(right),.082).addScaledVector(back,-.325)
  for(const crouch of [false,true])for(const pitch of [-.64,0,.68]){
    const a=pose({aim:true,pitch,crouch,moving:crouch?1.35:2.25})
    for(let frame=0;frame<48;frame++){
      a.step=frame/48
      solvePose(a,a.sim.units[0],frame/60,0,true)
      for(const i of [9,13])assert(joint(a,i).distanceTo(joint(a,22,bind(i)))<1e-5)
      const muzzle=joint(a,22,new Vector3(...rig.muzzle)),stock=joint(a,22)
      const bore=muzzle.sub(stock).normalize()
      assert(bore.angleTo(new Vector3(0,Math.sin(pitch),-Math.cos(pitch)))<.004)
      const pupil=joint(a,5,new Vector3(.0315,1.724,-.154))
      assert(pupil.sub(joint(a,22,optic.clone())).cross(bore).length()<.004)
      checkBones(a)
    }
  }
})

test('forward, backward, side and diagonal strides keep planted boots still and knees separate',()=>{
  for(const angle of [0,Math.PI,Math.PI/2,-Math.PI/2,.8,-.8])for(const crouch of [false,true]){
    const speed=1.35,a=pose({moving:speed,crouch})
    let last=null,checks=0
    for(let i=1;i<=210;i++){
      const t=i/60,x=t*speed*Math.sin(angle),z=-t*speed*Math.cos(angle)
      next(a,{x,z},t)
      assert(joint(a,15).distanceTo(joint(a,19))>.16)
      assert(joint(a,16).distanceTo(joint(a,20))>.13)
      const planted=i>60&&a.step>.08&&a.step<.18
      const origin=new Vector3(x,0,z)
      const toe=sole(a,16,-.226).multiplyScalar(scale).add(origin)
      const heel=sole(a,16,.094).multiplyScalar(scale).add(origin)
      if(planted&&last){
        // The heel rocks down first. Once flat, the boot rolls onto the toe.
        const drift=Math.min(toe.distanceTo(last.toe),heel.distanceTo(last.heel))
        assert(Math.abs(Math.min(toe.y,heel.y))<.001)
        assert(drift<.001,'stance drift '+drift)
        checks++
      }
      last=planted?{toe,heel}:null
    }
    assert(checks>4)
  }
})

test('boots meet sloping terrain at every mesh detail and changing detail preserves posture',()=>{
  for(const [x,z,yaw] of [[-3,14,.4],[35,34,1.6],[-51,-42,-.9],[52,31,2.8]]){
    const a=pose({x,z,yaw,crouch:true},false)
    for(const p of [sole(a,16),sole(a,20,-.226)]){
      p.multiplyScalar(scale).applyAxisAngle(new Vector3(0,1,0),-yaw)
      assert(Math.abs(height(x+p.x,z+p.z)-height(x,z)-p.y)<.027)
    }
    const before=a.palette.slice()
    solvePose(a,a.sim.units[0],0,2)
    assert.deepEqual(a.palette,before)
  }
})

test('the support glove travels with the removed magazine while the firing hand stays on the grip',()=>{
  for(const crouch of [false,true]){
    let grip
    for(const t of [.21,.35,.42,.5,.66,.79]){
      const a=pose({reload:RELOAD*(1-t),crouch})
      const delta=skin(a,23).invert().multiply(skin(a,9))
      if(grip)assert(delta.elements.every((v,i)=>Math.abs(v-grip.elements[i])<1e-5))
      grip=delta
      assert(joint(a,13).distanceTo(joint(a,22,bind(13)))<1e-5)
      const travel=joint(a,23).distanceTo(joint(a,22,bind(23)))
      assert(t>.3&&t<.7?travel>.1:travel<.001)
    }
  }
})

test('both gloves move with the binoculars throughout pickup, use and release',()=>{
  for(const crouch of [false,true])for(const pitch of [-.65,.65]){
    const a=pose({crouch,pitch})
    let grip,low=Infinity,high=-Infinity
    for(let frame=1;frame<=80;frame++){
      const t=frame/60
      next(a,{zoom:t<.8?3:0,moving:1.25,z:-1.25*t},t)
      const b=a.binoculars
      if(!b.visible)continue
      b.updateMatrix()
      low=Math.min(low,b.position.y)
      high=Math.max(high,b.position.y)
      const hands=[9,13].map(j=>b.matrix.clone().invert().multiply(skin(a,j)))
      if(grip)hands.forEach((m,i)=>assert(m.elements.every((v,k)=>Math.abs(v-grip[i].elements[k])<1e-5)))
      grip=hands
    }
    assert(high-low>.08&&!a.binoculars.visible)
  }
})

test('vaulting keeps both grips and a knife strike keeps the support hand on the rifle',()=>{
  for(const crouch of [false,true])for(const knife of [false,true]){
    const a=pose({crouch})
    for(let frame=1;frame<=60;frame++){
      const t=frame/60
      next(a,knife?{melee:Math.max(0,KNIFE_TIME-t),moving:1.25,z:-1.25*t}:
        {vault:t<VAULT_TIME?{elapsed:t}:null},t)
      for(const j of knife?[9]:[9,13])assert(joint(a,j).distanceTo(joint(a,22,bind(j)))<1e-5)
    }
  }
})

test('First Light vaults plant the lead boot on the wall, fence rail or post, then land on it',()=>{
  const world=new World(defaultMap())
  // At the same fence a northbound left foot lands on a rail. The
  // reverse crossing puts that boot directly above the taller post.
  for(const [x,z,yaw,top] of [
    [7,7.08,0,height(7,6)+1.506],
    [7.35,15.81,0,height(9,15)+.9825],
    [7.35,14.19,Math.PI,height(9,15)+1.21]
  ]){
    const a=pose({x,z,yaw},false),u=a.sim.units[0]
    a.sim.world=world
    a.sim.coop=true
    const path=u.vault=world.vaultPath(u,yaw)
    assert(path)
    let planted
    for(let f=0;f<=48;f++){
      if(f&&u.vault)advanceVault(u,1/60)
      const lift=u.lift
      next(a,{},f/60,false)
      assert.equal(u.lift,lift)
      for(const j of [9,13])assert(joint(a,j).distanceTo(joint(a,22,bind(j)))<1e-5)
      if(f>=19&&f<=21){
        const solePoint=sole(a,16,-.055).multiplyScalar(scale).applyAxisAngle(new Vector3(0,1,0),-a.yaw)
        solePoint.add(new Vector3(u.x,height(u.x,u.z)+.005+a.lift,u.z))
        assert(solePoint.y>=top&&solePoint.y<top+.025)
        if(planted)assert(solePoint.distanceTo(planted)<.002)
        planted=solePoint
      }
      if(f===42){
        assert(a.lift<.01&&sole(a,16).y<.02)
        assert(sole(a,20,-.226).y>.05)
      }
    }
    assert.equal(u.vault,null)
    assert.equal(u.z,path.end.z)
  }
  const p={x:7,z:7.08}
  checkBones(pose({vault:{start:p,end:p,elapsed:.31,lift:1}}))
})

test('actions, vault touchdown, falling and recovery blend without a one-frame joint jump',()=>{
  const a=pose()
  const seen=new Set()
  let prev
  for(let f=0;f<600;f++){
    const t=f/60
    const vault=t>=3&&t<3+VAULT_TIME?{elapsed:t-3}:null
    next(a,{crouch:t<1||t>=8,aim:t>=.4&&t<1.3,zoom:t>1.6&&t<2.6?3:0,
      vault,melee:t>=4?Math.max(0,KNIFE_TIME+4-t):0,hp:t>=5&&t<7?0:60},t)
    checkBones(a)
    if(a.blade.visible)seen.add('Melee')
    if(a.binoculars.visible&&a.sling.visible)seen.add('Optics')
    const points=Array.from({length:24},(_,j)=>joint(a,j))
    if(prev)points.forEach((p,i)=>assert(p.distanceTo(prev[i])<.125,'joint '+i+' at '+t))
    prev=points
  }
  assert.deepEqual([...seen],['Optics','Melee'])
  assert(!a.blade.visible&&!a.binoculars.visible&&!a.sling.visible)
})

test('a casualty interrupts a partially completed action without snapping the limbs to rest',()=>{
  for(const action of [{reload:RELOAD*.5,crouch:true},{melee:KNIFE_TIME*.5},{vault:{elapsed:VAULT_TIME*.5}}]){
    const a=pose(action)
    let prev=Array.from({length:24},(_,j)=>joint(a,j))
    for(let frame=1;frame<=55;frame++){
      next(a,{hp:0,dead:true,melee:0,reload:0,vault:null},frame/60)
      const points=prev.map((p,j)=>joint(a,j))
      assert(points.every((v,j)=>v.distanceTo(prev[j])<.12))
      prev=points
    }
    assert(joint(a,5).y<.4)
  }
})

test('the freed scout unfolds their arms into an opposing arm swing',()=>{
  const a=pose({side:3,crouch:true})
  assert(joint(a,9).distanceTo(joint(a,13))<.14)
  a.sim.saved=true
  for(let f=1;f<65;f++)next(a,{crouch:false,moving:3.95,z:-3.95*f/60},f/60)
  for(const t of [0,.5]){
    a.step=t
    solvePose(a,a.sim.units[0],1,0,true)
    const arms=joint(a,9).z-joint(a,13).z,legs=joint(a,16).z-joint(a,20).z
    assert(arms*legs<0)
    checkBones(a)
  }
})

test('small stationary scans turn above planted feet, then both feet follow a large turn',()=>{
  const a=pose({crouch:true}),up=new Vector3(0,1,0)
  const foot=i=>joint(a,i).applyAxisAngle(up,-a.yaw)
  const left=foot(16),right=foot(20)
  for(let frame=1;frame<=120;frame++){
    const previous=foot(20)
    next(a,{yaw:frame<30?.29:Math.PI},frame/60)
    assert(foot(20).distanceTo(previous)<.18)
    if(frame<30){
      assert(foot(16).distanceTo(left)<1e-5)
      assert(foot(20).distanceTo(right)<1e-5)
    }
  }
  assert(foot(16).z>.08&&foot(20).z<-.45)
})

test('medic and rescue gestures sling the rifle clear of the lead knee',()=>{
  const a=pose()
  const patient={reviver:0}
  a.sim.friendlies.push(patient)
  for(let frame=1;frame<=100;frame++){
    if(frame===51){
      patient.reviver=null
      a.sim.release={helper:0}
    }
    next(a,{},frame/60)
    if(frame<35)continue
    assert(a.sling.visible&&a.sling.scale.y>.04)
    const muzzle=joint(a,22,new Vector3(...rig.muzzle)),knee=joint(a,15)
    assert(muzzle.y>.04&&Math.min(muzzle.x,joint(a,22).x)-knee.x>.32)
    assert(joint(a,9).distanceTo(joint(a,13))<.24)
    assert(joint(a,8).distanceTo(knee)>.14)
  }
})

test('crouched movement rolls one foot at a time and keeps a planted sole through the pass',()=>{
  for(const speed of [1.35,2.25,2.65]){
    const a=pose({crouch:true,moving:speed,aim:speed===1.35})
    let low=Infinity,high=-Infinity,passes=0
    for(let i=0;i<120;i++){
      a.step=i/120
      solvePose(a,a.sim.units[0],0,0,true)
      const left=sole(a,16,-.226),right=sole(a,20,-.226)
      const heelL=sole(a,16,.094),heelR=sole(a,20,.094)
      assert(Math.abs(Math.min(left.y,right.y))<.001)
      assert(Math.min(heelL.y,heelR.y)<.03)
      const body=joint(a,0)
      assert(body.z<.27&&body.y>.7)
      low=Math.min(low,body.y)
      high=Math.max(high,body.y)
      if(Math.abs(left.z-right.z)<.11){
        assert(Math.max(heelL.y,heelR.y)>.044)
        assert(Math.min(heelL.y,heelR.y)<.024)
        // The pelvis leads the ankles as the trailing boot passes.
        const ankleL=joint(a,16),ankleR=joint(a,20)
        assert(body.y>.75&&body.z<(ankleL.z+ankleR.z)*.5)
        assert(ankleR.x-ankleL.x>.27)
        assert(Math.max(heelL.y,heelR.y)<.20)
        passes++
      }
    }
    assert(passes>=6)
    assert(high-low<.028)
  }
})

test('a low advance pushes off a planted toe and settles one step at a time on release',()=>{
  for(const moving of [1.35,2.25,2.65]){
    const a=pose({crouch:true})
    const toe=i=>sole(a,i,-.226).multiplyScalar(scale).add(new Vector3(a.x,0,a.z))
    const plant=toe(16)
    for(let f=1;f<=12;f++){
      next(a,{moving,z:-moving*f/60},f/60)
      assert(toe(16).distanceTo(plant)<.001)
    }
    for(const phase of [0,.23,.5,.78])for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2]){
      const b=pose({crouch:true,moving})
      b.dx=Math.sin(angle);b.dz=-Math.cos(angle);b.step=phase
      advanceMotion(b,b.sim.units[0],0,0,false,0,0)
      solvePose(b,b.sim.units[0],0,0,true)
      for(let f=1;f<=36;f++){
        const left=sole(b,16,-.226),right=sole(b,20,-.226)
        next(b,{moving:0},f/60)
        const l=sole(b,16,-.226),r=sole(b,20,-.226)
        assert(Math.abs(Math.min(l.y,r.y))<.001)
        assert(Math.min(l.distanceTo(left),r.distanceTo(right))<.001)
        assert(joint(b,15).distanceTo(joint(b,19))>.2)
      }
      assert(sole(b,20,.094).y>.12&&joint(b,20).z-joint(b,16).z>.68)
    }
  }
})

test('a recovery step blends into standing, reversing, vaulting, helping or falling',()=>{
  for(const action of ['stand','reverse','vault','medic','down']){
    const a=pose({crouch:true,moving:2.25})
    a.step=.5
    solvePose(a,a.sim.units[0],0,0,true)
    for(let f=1;f<=48;f++){
      const t=(f-8)/60,props={moving:0}
      if(t>0){
        if(action==='stand')props.crouch=false
        if(action==='reverse')Object.assign(props,{moving:2.25,z:t*2.25})
        if(action==='vault')props.vault={elapsed:t}
        if(action==='medic'&&f===9)a.sim.friendlies.push({reviver:0})
        if(action==='down')props.hp=0
      }
      const bones=[0,5,15,16,19,20],before=bones.map(i=>joint(a,i))
      next(a,props,f/60)
      assert(bones.every((i,k)=>joint(a,i).distanceTo(before[k])<.14),action+' frame '+f)
    }
  }
})

test('a prone co-op rifleman keeps the face above the ground and boots behind the hips',()=>{
  const a=pose({prone:true,crouch:true,aim:true})
  for(let i=0;i<40;i++){
    next(a,{moving:.85,z:-.85*i/60},i/60)
    checkBones(a)
    const head=joint(a,5).multiplyScalar(scale)
    assert(head.y>.25&&head.y<.61,JSON.stringify(head))
    assert(joint(a,16).z>joint(a,0).z+.55)
    assert(joint(a,20).z>joint(a,0).z+.55)
  }
})
