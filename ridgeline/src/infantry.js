import * as T from 'three'
import {inflateSync} from 'fflate'
import compressed from '../assets/alpine-soldier.glb'
import {decodeUniform,compactMesh,dress,dressCartel,fabric,skin} from './rig.js'
import {resetMotion,advanceMotion,solvePose} from './motion.js'
import {height} from './world.js'
import {populateIdentity} from './identity.js'
import {fieldAtlas} from './field-atlas.js'
import {tailor} from './high/gear.js'
import {muzzleFlash,shapeFlash} from './flash.js'
import {weaponFor} from './kits.js'
import {fieldRigs,fieldBlade} from './field-weapons.js'
import {heatOf} from './vision.js'
import {makeMaterial} from './light.js'
import {jointsFor,bindPose} from './pose-gl.js'

let shared
function unpack(bytes,laptop){
  shared=decodeUniform(bytes,{laptop,shared:false,filtered:true})
  shared.laptop=laptop
}

// Start decoding the embedded model and its JPEG in the menu. Deployment
// never waits for this stream. A quick start or an older browser uses
// the synchronous path below, which also handles switching renderers.
export async function prepareOutfit(settings){
  if(shared||typeof DecompressionStream!=='function')return
  let raw
  try{
    const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
    raw=await new Response(stream).arrayBuffer()
  }catch{return}
  if(shared)return
  unpack(new Uint8Array(raw),settings.backend==='cpu')
  fieldAtlas(shared.atlas,settings.assetQuality==='high')
}

// The Armory can draw the first-person sleeves without spawning field soldiers.
export const sleeveAtlas=high=>fieldAtlas((shared||uniform(true)).atlas,high)

function uniform(laptop){
  if(!shared||shared.laptop&&!laptop){
    unpack(inflateSync(compressed),laptop)
  }else if(laptop&&!shared.laptop){
    const lighter=rig=>({...rig,lods:[compactMesh(rig.lods[0]),...rig.lods.slice(1)]})
    shared={...lighter(shared),scout:lighter(shared.scout),laptop:true}
  }
  return shared
}

// Handheld accessories use the same mobile shader and light as the body.
function accessory(part,channels){
  const g=new T.BufferGeometry()
  g.setIndex(new T.BufferAttribute(part.indices,1))
  g.setAttribute('position',new T.BufferAttribute(part.position,3))
  g.setAttribute('normal',new T.BufferAttribute(part.normals,3))
  const colors=channels?tailor(channels,part,part.colors.slice()):part.colors
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  g.setAttribute('grain',new T.BufferAttribute(fabric({lods:[part]},0,0),3))
  g.setAttribute('kit',new T.BufferAttribute(part.dyes,4,true))
  g.setAttribute('bindPoint',g.attributes.position)
  return g
}

function knives(source,guard,channels){
  const {stowed}=source.props
  const colors=stowed.colors.slice(),rubber=source.channels.indexOf('rubber')
  // Carry the issued grip colour and its moulded bands onto the sheath.
  const grip=guard?[1.29,.86,1.03]:[2.4,1.59,1.17]
  for(let i=0;i<colors.length;i+=3){
    if(stowed.position[i+1]<=.835||stowed.dyes[i/3*4]!==rubber)continue
    for(let j=0;j<3;j++)colors[i+j]*=grip[j]
  }
  return {stowed:accessory({...stowed,colors},channels),blade:accessory(fieldBlade(guard,source.channels.indexOf('gun')),channels)}
}

const bore=new T.Vector3(0,0,-1),direction=new T.Vector3()

const wardrobes=new WeakMap()
function wardrobe(rig,i){
  let pieces=wardrobes.get(rig)
  if(!pieces){pieces=[];wardrobes.set(rig,pieces)}
  const source=rig.lods[i]
  return pieces[i]??={
    index:new T.BufferAttribute(source.indices,1),
    bindPoint:new T.BufferAttribute(source.position,3),
    kit:new T.BufferAttribute(source.dyes,4,true),
    heat:new T.BufferAttribute(heatOf(source,rig.channels),1,true),
    teams:{},
    outfit(team,role,high){
      const key=(role??team)+(high?'/high':'')
      if(!this.teams[key]){
        const colors=dress(rig,i,team),grain=fabric(rig,i,team)
        if(role)dressCartel(rig,i,role,colors,grain)
        if(high)tailor(rig.channels,source,colors)
        this.teams[key]={color:new T.BufferAttribute(colors,3),grain:new T.BufferAttribute(grain,3)}
      }
      return this.teams[key]
    }
  }
}

// Keep one set of posed levels for each of the soldier's two weapons.
// Returning to a build reuses WebGL buffers and software rasterizer storage.
function discard(actor,mesh){
  actor.root.remove(mesh)
  mesh.geometry.dispose()
}
function matches(rig,weapon,stowed){
  return rig?.weapon.key===weapon.key&&rig.stowed?.key===stowed?.key
}
function equip(actor,u){
  if(actor.scout)return
  const weapon=weaponFor(u),stowed=u.side<2&&!u.drop?weaponFor(u,true):null
  if(matches(actor.rig,weapon,stowed))return
  if(actor.level>=0)actor.levels[actor.level].visible=false
  const slot=weapon.pistol?'pistol':'primary'
  let set=actor[slot]
  if(!matches(set?.rig,weapon,stowed)){
    if(set)for(const mesh of set.levels)if(mesh)discard(actor,mesh)
    set=actor[slot]={rig:actor.select(weapon,stowed),levels:[]}
  }
  actor.rig=set.rig
  actor.levels=set.levels
  actor.level=-1
  actor.flare=actor.discharge=actor.recoil=actor.bolt=actor.reload=actor.rack=actor.brace=0
}

function makeLevel(level){
  const {rig,id,side}=this
  const geometry=new T.BufferGeometry(),piece=wardrobe(rig,level)
  geometry.setIndex(piece.index)
  geometry.setAttribute('bindPoint',piece.bindPoint)
  geometry.setAttribute('kit',piece.kit)
  geometry.setAttribute('bodyHeat',piece.heat)
  const u=this.sim?.units[id]
  const role=this.sim?.intel&&side===2?(u?.lookout?'lookout':u?.patrol?'patrol':'guard'):null
  const {color,grain}=piece.outfit(side,role,this.material.userData.highAssets)
  const base=rig.lods[level]
  // Bravo follows all five Alpha profiles in the authored face table.
  const profile=side===1&&this.sim?.coop?5+this.sim.rosters[1].indexOf(u):id
  const face=level<2?populateIdentity(base,profile,side,rig.channels,color.array,level):null
  geometry.setAttribute('color',face&&face.colors!==color.array?new T.BufferAttribute(face.colors,3):color)
  geometry.setAttribute('grain',grain)
  geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.88,0),1.84)
  const posed=this.material.posed
  const mesh=new T.Mesh(geometry,posed||this.material)
  mesh.visible=false
  this.root.add(mesh)
  mesh.userData.blink=face?.blink
  mesh.userData.source=face&&face.position!==base.position?{...base,position:face.position}:base
  if(posed){
    // Local positions include the individual face. Normals, joint indices
    // and weights are immutable and shared by every use of this loadout.
    geometry.setAttribute('position',face?new T.BufferAttribute(face.position,3):piece.bindPoint)
    geometry.setAttribute('normal',piece.normal??=new T.BufferAttribute(base.normals,3))
    geometry.setAttribute('joints',piece.joints??=jointsFor(base))
    mesh.onBeforeRender=bindPose(this.palette)
  }else{
    for(const name of ['position','normal'])geometry.setAttribute(name,
      new T.BufferAttribute(new Float32Array(base.position.length),3).setUsage(T.DynamicDrawUsage))
  }
  return mesh
}

export function soldierModels(sim,material,laptop){
  const soldier=uniforms(material,laptop)
  if(!laptop){
    material.posed=makeMaterial(material.uniforms,'posed')
    Object.assign(material.posed.defines,material.defines)
  }
  return sim.units.map(u=>{
    const actor=soldier(u)
    actor.sim=sim
    return actor
  })
}

// Each actor gets writable position/normal buffers only for levels it
// actually uses. Neither outfits nor equipment add per-part draw calls.
export function uniforms(material,laptop){
  const source=uniform(laptop),spark=muzzleFlash()
  const high=!!material.userData.highAssets,channels=high&&source.channels
  const gear=Object.fromEntries(['empty','sling','binoculars'].map(key=>[key,accessory(source.props[key],channels)]))
  const allied=knives(source,false,channels),patrol=knives(source,true,channels)
  const select=fieldRigs(source,high)
  material.uniforms.fieldAtlas={value:fieldAtlas(source.atlas,high)}
  material.uniforms.skinChannel={value:source.channels.indexOf('skin')/255}
  material.uniforms.eyeChannel={value:source.channels.indexOf('eye')/255}
  return u=>{
    const id=u.id,side=u.side===4?0:u.side,scout=side===3
    const root=new T.Group(),muzzle=spark.clone()
    root.scale.setScalar(scout?.937:.956)
    root.add(muzzle);muzzle.visible=false
    const attach=geometry=>{
      const mesh=new T.Mesh(geometry,material)
      mesh.visible=false;root.add(mesh)
      return mesh
    }
    const bayonet=side===2?patrol:allied
    const knife=u.knife?attach(bayonet.stowed):null
    const empty=u.knife?attach(gear.empty):null
    const blade=u.knife?attach(bayonet.blade):null
    const binoculars=u.side<2?attach(gear.binoculars):null
    const sling=scout?null:attach(gear.sling)
    if(knife)knife.matrixAutoUpdate=empty.matrixAutoUpdate=false
    const actor={id,side,material,root,muzzle,knife,empty,blade,binoculars,sling,scout,makeLevel,
      select,rig:scout?select():null,levels:[]}
    resetActor(actor,id)
    equip(actor,u)
    actor.palette=new Float32Array(actor.rig.size)
    return actor
  }
}
// Automatic recovery can happen mid-stride. Restore CPU pose buffers for
// every active level while keeping the skeleton, attachments and animation.
export function useLaptopModels(people){
  const source=uniform(true),select=fieldRigs(source,!!people[0]?.material.userData.highAssets)
  const material=people[0]?.material
  if(material?.posed){material.posed.dispose();material.posed=null}
  for(const actor of people){
    actor.select=select
    for(const set of actor.scout?[actor]:[actor.primary,actor.pistol]){
      if(!set)continue
      const old=set.rig
      set.rig=select(old.weapon,old.stowed)
      if(old.fit){
        set.rig.fit=old.fit
        set.rig.muzzle=old.muzzle
      }
      if(old===actor.rig)actor.rig=set.rig
      for(const mesh of set.levels)if(mesh)discard(actor,mesh)
      set.levels.length=0
    }
    // A failed WebGL pass may have already posed this frame. Reuse its
    // joint transforms so the first software draw still includes the body.
    if(actor.level>=0){
      const body=actor.levels[actor.level]=actor.makeLevel(actor.level)
      body.visible=true
      updateBody(actor,actor.lastTime)
    }
  }
}
function updateBody(actor,time){
  const body=actor.levels[actor.level],{position,normal}=body.geometry.attributes
  const changed=body.userData.blink?.(time,actor.fall)
  if(actor.material.posed){
    if(changed){
      position.clearUpdateRanges()
      position.addUpdateRange(changed.start,changed.count)
      position.needsUpdate=true
    }
    return
  }
  skin(body.userData.source,actor.palette,position.array,normal.array)
  normal.needsUpdate=position.needsUpdate=true
}
// On a replay the pose buffers are reusable. Force a fresh pose the first
// time each unit returns to the frustum, including downed or hidden units.
export function resetActor(actor,id){
  if(actor.level>=0)actor.levels[actor.level].visible=false
  actor.muzzle.visible=false
  resetMotion(actor,id)
  if(actor.sim)equip(actor,actor.sim.units[id])
}
export function animate(actor,u,dt,time,level,x=u.x,z=u.z,motion=true,visuals=1){
  equip(actor,u)
  const {root,muzzle,rig,palette}=actor
  const culled=actor.lastTime<0||time-actor.lastTime>Math.max(.24,dt*2)
  const live=u.hp>0,clip=actor.clip
  actor.elapsed+=dt
  advanceMotion(actor,u,dt,time,culled,x,z,motion)
  root.position.set(x,(actor.sim?.world?.height??height)(x,z)+.005+actor.lift,z)
  root.rotation.set(0,-actor.yaw,0)
  if(level!==actor.level){
    if(actor.level>=0)actor.levels[actor.level].visible=false
    const body=actor.levels[level]??=actor.makeLevel(level)
    body.visible=true
    actor.level=level
  }else if(!culled&&clip===actor.clip&&!muzzle.visible&&!actor.flare){
    if(actor.atRest)return
    // Keep a full-rate silhouette at squad distances. Even the smallest
    // mesh gets an updated stride roughly every other frame at 60 Hz.
    if(level===2&&actor.elapsed<.032)return
  }
  solvePose(actor,u,time,level)
  actor.atRest=!live&&actor.fall===1&&actor.dead===1
  actor.elapsed=0
  updateBody(actor,time)
  if(actor.knife){
    actor.knife.visible=level===0&&!actor.blade.visible
    actor.empty.visible=level===0&&actor.blade.visible
    if(level===0){
      const carrier=actor.empty.visible?actor.empty:actor.knife
      const thigh=18*12
      carrier.matrix.set(
        palette[thigh],palette[thigh+1],palette[thigh+2],palette[thigh+3],
        palette[thigh+4],palette[thigh+5],palette[thigh+6],palette[thigh+7],
        palette[thigh+8],palette[thigh+9],palette[thigh+10],palette[thigh+11],
        0,0,0,1)
      carrier.matrixWorldNeedsUpdate=true
    }
  }
  muzzle.visible=live&&actor.flare>.003&&visuals>0
  if(muzzle.visible){
    const [x,y,z]=rig.muzzle,m=palette,b=rig.gun*12
    muzzle.position.set(
      m[b]*x+m[b+1]*y+m[b+2]*z+m[b+3],
      m[b+4]*x+m[b+5]*y+m[b+6]*z+m[b+7],
      m[b+8]*x+m[b+9]*y+m[b+10]*z+m[b+11])
    const a=x-rig.bind[rig.gun*3],c=y-rig.bind[rig.gun*3+1],d=z-rig.bind[rig.gun*3+2]
    direction.set(m[b]*a+m[b+1]*c+m[b+2]*d,m[b+4]*a+m[b+5]*c+m[b+6]*d,
      m[b+8]*a+m[b+9]*c+m[b+10]*d).normalize()
    muzzle.quaternion.setFromUnitVectors(bore,direction)
    const flare=Math.min(1,actor.flare*19)*(rig.weapon?.flash??1)
    shapeFlash(muzzle,rig.weapon,flare*visuals,time*97+u.id)
  }
}
