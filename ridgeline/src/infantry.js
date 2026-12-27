import * as T from 'three'
import {inflateSync} from 'fflate'
import compressed from '../assets/alpine-soldier.glb'
import {decodeUniform,compactMesh,dress,dressCartel,fabric,skin} from './rig.js'
import {resetMotion,advanceMotion,solvePose} from './motion.js'
import {height} from './world.js'
import {populateIdentity} from './identity.js'
import {fieldAtlas} from './field-atlas.js'
import {muzzleFlash} from './flash.js'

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
  fieldAtlas(shared.atlas)
}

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
function accessory(part){
  const g=new T.BufferGeometry()
  g.setIndex(new T.BufferAttribute(part.indices,1))
  g.setAttribute('position',new T.BufferAttribute(part.position,3))
  g.setAttribute('normal',new T.BufferAttribute(part.normals,3))
  g.setAttribute('color',new T.BufferAttribute(part.colors,3))
  g.setAttribute('grain',new T.BufferAttribute(fabric({lods:[part]},0,0),3))
  g.setAttribute('kit',new T.BufferAttribute(part.dyes,4,true))
  g.setAttribute('bindPoint',g.attributes.position)
  return g
}

const bore=new T.Vector3(0,0,-1),direction=new T.Vector3()

function wardrobe(rig){
  return rig.lods.map((source,i)=>({
    index:new T.BufferAttribute(source.indices,1),
    bindPoint:new T.BufferAttribute(source.position,3),
    kit:new T.BufferAttribute(source.dyes,4,true),
    teams:{},
    outfit(team,role){
      const key=role??team
      if(!this.teams[key]){
        const colors=dress(rig,i,team),grain=fabric(rig,i,team)
        if(role)dressCartel(rig,i,role,colors,grain)
        this.teams[key]={color:new T.BufferAttribute(colors,3),grain:new T.BufferAttribute(grain,3)}
      }
      return this.teams[key]
    }
  }))
}

export function soldierModels(sim,material,laptop){
  const soldier=uniforms(material,laptop)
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
  const gear=Object.fromEntries(Object.entries(source.props).map(([key,part])=>[key,accessory(part)]))
  const combat=wardrobe(source),rescue=wardrobe(source.scout)
  material.uniforms.fieldAtlas={value:fieldAtlas(source.atlas)}
  material.uniforms.skinChannel={value:source.channels.indexOf('skin')/255}
  material.uniforms.eyeChannel={value:source.channels.indexOf('eye')/255}
  return u=>{
    const scout=u.side===3,rig=scout?source.scout:source,pieces=scout?rescue:combat
    const root=new T.Group(),muzzle=spark.clone()
    root.scale.setScalar(scout?.937:.956)
    root.add(muzzle);muzzle.visible=false
    const attach=geometry=>{
      const mesh=new T.Mesh(geometry,material)
      mesh.visible=false;root.add(mesh)
      return mesh
    }
    const knife=u.knife?attach(gear.stowed):null
    const empty=u.knife?attach(gear.empty):null
    const blade=u.knife?attach(gear.blade):null
    const binoculars=u.side<2?attach(gear.binoculars):null
    const sling=u.side<2?attach(gear.sling):null
    if(knife)knife.matrixAutoUpdate=empty.matrixAutoUpdate=false
    const makeLevel=level=>{
      const {rig,pieces}=actor
      const geometry=new T.BufferGeometry(),piece=pieces[level]
      const size=rig.lods[level].position.length
      for(const name of ['position','normal'])geometry.setAttribute(name,
        new T.BufferAttribute(new Float32Array(size),3).setUsage(T.DynamicDrawUsage))
      geometry.setIndex(piece.index)
      geometry.setAttribute('bindPoint',piece.bindPoint)
      geometry.setAttribute('kit',piece.kit)
      const role=actor.sim?.intel&&u.side===2?(u.lookout?'lookout':u.patrol?'patrol':'guard'):null
      const {color,grain}=piece.outfit(u.side,role)
      const base=rig.lods[level]
      const face=level<2?populateIdentity(base,u.id,u.side,rig.channels,color.array,level):null
      geometry.setAttribute('color',face&&face.colors!==color.array?new T.BufferAttribute(face.colors,3):color)
      geometry.setAttribute('grain',grain)
      geometry.boundingSphere=new T.Sphere(new T.Vector3(0,.88,0),1.84)
      const mesh=attach(geometry)
      mesh.userData.blink=face?.blink
      mesh.userData.source=face&&face.position!==base.position?{...base,position:face.position}:base
      return mesh
    }
    const palette=new Float32Array(rig.size)
    const actor={root,muzzle,knife,empty,blade,binoculars,sling,rig,pieces,scout,palette,makeLevel,levels:[]}
    resetActor(actor,u.id)
    return actor
  }
}
// Automatic recovery can happen mid-stride. Exchange only the near mesh,
// preserving pose history, attachments, team, skeleton and animation time.
export function useLaptopModels(people){
  const source=uniform(true),combat=wardrobe(source),rescue=wardrobe(source.scout)
  for(const actor of people){
    actor.rig=actor.scout?source.scout:source
    actor.pieces=actor.scout?rescue:combat
    const mesh=actor.levels[0]
    if(!mesh)continue
    actor.root.remove(mesh)
    mesh.geometry.dispose()
    actor.levels[0]=null
    // A failed WebGL pass may have already posed this frame. Reuse its
    // joint transforms so the first software draw still includes the body.
    if(actor.level===0){
      const body=actor.levels[0]=actor.makeLevel(0)
      body.visible=true
      updateBody(actor,actor.lastTime)
    }
  }
}
function updateBody(actor,time){
  const body=actor.levels[actor.level],{position,normal}=body.geometry.attributes
  body.userData.blink?.(time,actor.fall)
  skin(body.userData.source,actor.palette,position.array,normal.array)
  normal.needsUpdate=position.needsUpdate=true
}
// On a replay the pose buffers are reusable. Force a fresh pose the first
// time each unit returns to the frustum, including downed or hidden units.
export function resetActor(actor,id){
  if(actor.level>=0)actor.levels[actor.level].visible=false
  actor.muzzle.visible=false
  resetMotion(actor,id)
}
export function animate(actor,u,dt,time,level,x=u.x,z=u.z){
  const {root,muzzle,rig,palette}=actor
  const culled=actor.lastTime<0||time-actor.lastTime>Math.max(.24,dt*2)
  const live=u.hp>0,clip=actor.clip
  actor.elapsed+=dt
  advanceMotion(actor,u,dt,time,culled,x,z)
  root.position.set(x,(actor.sim?.world?.height??height)(x,z)+.005+actor.lift,z)
  root.rotation.y=-actor.yaw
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
  muzzle.visible=live&&actor.flare>.003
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
    muzzle.rotateZ(actor.flare*57+u.id)
    const flare=Math.min(1,actor.flare*19)
    muzzle.scale.set(flare,flare,flare*(.92+.16*Math.sin(time*97)))
  }
}
