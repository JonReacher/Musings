import * as T from 'three'
import {inflateSync} from 'fflate'
import compressed from '../assets/alpine-soldier.glb'
import {decodeUniform,dress,sample,skin} from './rig.js'
import {height} from './world.js'
import {Batch} from './mesh.js'

let shared
export const uniform=()=>shared??=decodeUniform(inflateSync(compressed))

function sheathGeometry(){
  // Mounted on the outside of the right thigh in the uniform's bind pose.
  const b=new Batch()
  b.box(.255,.782,.009,.048,.178,.066,0x31382b,0,0,-.085)
  b.box(.253,.687,.009,.036,.03,.049,0x202622)
  for(const y of [.735,.833])b.box(.242,y,.009,.083,.022,.103,0x535743)
  b.box(.254,.875,.009,.05,.014,.096,0x202425)
  b.tube(.25,.941,.009,.019,.122,0x3e4435)
  for(let j=0;j<5;j++)b.tube(.25,.9+.019*j,.009,.02,.006,0x1d231d)
  b.tube(.25,1.004,.009,.021,.011,0x717366)
  const g=b.geometry()
  g.setAttribute('bindPoint',g.attributes.position)
  return g
}

// Units share the source vertices, index and three colour schemes. Only
// visible poses receive a writable buffer, allocated on first use per level.
export function uniforms(material){
  const rig=uniform(),spark=new T.IcosahedronGeometry(.071)
  const sheath=sheathGeometry()
  const flare=new T.MeshBasicMaterial({color:0xffb35a})
  const pieces=rig.lods.map((source,i)=>({
    index:new T.BufferAttribute(source.indices,1),
    bindPoint:new T.BufferAttribute(source.position,3),
    colors:[0,1,2].map(team=>new T.BufferAttribute(dress(rig,i,team),3))
  }))
  return u=>{
    const root=new T.Group(),muzzle=new T.Mesh(spark,flare)
    root.scale.setScalar(.956);root.add(muzzle);muzzle.visible=false
    const knife=u.knife?new T.Mesh(sheath,material):null
    if(knife){knife.matrixAutoUpdate=false;root.add(knife)}
    const makeLevel=level=>{
      const geometry=new T.BufferGeometry()
      const size=rig.lods[level].position.length
      for(const name of ['position','normal'])geometry.setAttribute(name,
        new T.BufferAttribute(new Float32Array(size),3).setUsage(T.DynamicDrawUsage))
      geometry.setIndex(pieces[level].index)
      geometry.setAttribute('bindPoint',pieces[level].bindPoint)
      geometry.setAttribute('color',pieces[level].colors[u.side])
      geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.88,0),1.72)
      const mesh=new T.Mesh(geometry,material)
      root.add(mesh)
      return mesh
    }
    const palette=new Float32Array(rig.size)
    const actor={root,muzzle,knife,rig,palette,from:palette.slice(),upper:palette.slice(),makeLevel,levels:[]}
    resetActor(actor,u.id)
    return actor
  }
}
// On a replay the pose buffers are reusable. Force a fresh pose the first
// time each unit returns to the frustum, including downed or hidden units.
export function resetActor(actor,id){
  if(actor.level>=0)actor.levels[actor.level].visible=false
  actor.muzzle.visible=false
  Object.assign(actor,{level:-1,elapsed:0,step:(id*.59)%1,transition:1,clip:'',lastTime:-1,
    aimUntil:0,x:undefined,z:undefined})
}
const phase=x=>x-Math.floor(x)
export function animate(actor,u,dt,time,level){
  const {root,muzzle,rig,palette,from,upper}=actor
  root.position.set(u.x,height(u.x,u.z)+.005+u.lift,u.z)
  root.rotation.y=-u.yaw
  const live=u.hp>0,speed=u.moving,walking=speed>.14,low=u.crouch
  if(u.flash>0)actor.aimUntil=time+.48
  const aim=u.aim||time<actor.aimUntil
  const idle=low?'Crouch':'Idle',aimPose=low?'Low aim':'Aim'
  const name=!live?'Down':walking?low?'Creep':u.sprinting||speed>4.3?'Run':'Walk':aim?aimPose:idle
  const changed=name!==actor.clip,culled=actor.lastTime<0||time-actor.lastTime>Math.max(.24,dt*2)
  actor.lastTime=time
  actor.elapsed+=dt
  const backwards=actor.x!==undefined&&Math.sin(u.yaw)*(u.x-actor.x)-Math.cos(u.yaw)*(u.z-actor.z)<-.001
  actor.x=u.x;actor.z=u.z
  if(walking)actor.step=phase(actor.step+(backwards?-1:1)*dt*speed/(low?1.16:name==='Run'?3.33:2.16))
  if(changed){
    actor.from.set(palette)
    actor.transition=culled?1:0
    actor.clip=name
  }
  if(culled)actor.transition=1
  if(level!==actor.level){
    if(actor.level>=0)actor.levels[actor.level].visible=false
    const body=actor.levels[level]??=actor.makeLevel(level)
    body.visible=true
    actor.level=level
  }else if(!changed&&!culled&&!muzzle.visible&&!u.flash){
    if(!live&&actor.transition>=1)return
    if(actor.elapsed<(level===2?.087:level===1?.037:0))return
  }
  const clip=rig.clips[name]
  const cycle=phase(time/clip.duration+u.id*.413)
  sample(clip,walking&&live?actor.step:cycle,palette)
  if(aim&&walking&&live){
    // Keep a raised weapon steady without stopping the legs.
    sample(rig.clips[aimPose],phase(time/4+u.id*.413),upper)
    for(let i=12;i<palette.length;i+=12){
      if(i>=14*12&&i<22*12)continue
      for(let j=0;j<12;j++)palette[i+j]=upper[i+j]+(j%4===3?palette[j]-upper[j]:0)
    }
  }
  if(actor.transition<1){
    actor.transition=Math.min(1,actor.transition+actor.elapsed/(live?.19:.34))
    const t=actor.transition*actor.transition*(3-2*actor.transition)
    for(let i=0;i<palette.length;i++)palette[i]=from[i]+(palette[i]-from[i])*t
  }
  actor.elapsed=0
  const {position,normal}=actor.levels[level].geometry.attributes
  skin(rig.lods[level],palette,position.array,normal.array)
  normal.needsUpdate=position.needsUpdate=true
  if(actor.knife){
    actor.knife.visible=level===0&&!u.melee
    if(actor.knife.visible){
      const thigh=18*12
      actor.knife.matrix.set(...palette.subarray(thigh,thigh+12),0,0,0,1)
      actor.knife.matrixWorldNeedsUpdate=true
    }
  }
  muzzle.visible=live&&u.flash>.003
  if(muzzle.visible){
    const [x,y,z]=rig.muzzle,m=palette,b=rig.gun*12
    muzzle.position.set(
      m[b]*x+m[b+1]*y+m[b+2]*z+m[b+3],
      m[b+4]*x+m[b+5]*y+m[b+6]*z+m[b+7],
      m[b+8]*x+m[b+9]*y+m[b+10]*z+m[b+11])
  }
}
