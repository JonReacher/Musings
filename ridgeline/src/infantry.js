import * as T from 'three'
import {inflateSync} from 'fflate'
import compressed from '../assets/alpine-soldier.glb'
import {decodeUniform,dress,fabric,skin} from './rig.js'
import {resetMotion,advanceMotion,solvePose} from './motion.js'
import {height} from './world.js'
import {Batch} from './mesh.js'
import {populateIdentity} from './identity.js'
import {fieldAtlas} from './field-atlas.js'

let shared
export const uniform=()=>shared??=decodeUniform(inflateSync(compressed))

// Handheld accessories use the same mobile shader and light as the body.
function accessory(b){
  const g=b.geometry()
  g.setAttribute('bindPoint',g.attributes.position)
  return g
}

// A short gas plume along the bore. Tiny lobes around the pale core keep
// the side view tapered and the head-on view from becoming a flat disc.
function flashGeometry(){
  const p=[],color=[],grain=[],idx=[],sides=14
  const rings=[
    [0,.009,1.28,.92,.49],[.016,.022,1.74,1.24,.69],
    [.034,.019,1.49,.72,.19],[.058,.012,1.10,.29,.044],[.111,.001,.71,.17,.024]]
  for(const [k,[z,w,r,g,b]] of rings.entries()){
    for(let j=0;j<sides;j++){
      const a=j*Math.PI*2/sides
      const spike=k>0&&k<4&&j%2?.72+.48*Math.cos(3*a):0
      const size=w*(1+spike)
      p.push(size*Math.cos(a),size*Math.sin(a),-z*(1+.46*spike))
      color.push(r,g,b);grain.push(0,0,-1)
      if(!k)continue
      const i=k*sides+j,h=k*sides+(j+1)%sides
      idx.push(i-sides,i,h-sides,h-sides,i,h)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(color,3))
  geo.setAttribute('grain',new T.Float32BufferAttribute(grain,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
const bore=new T.Vector3(0,0,-1),direction=new T.Vector3()
function sheathGeometry(){
  // The pouch is strapped to the outside of the right thigh.
  const b=new Batch()
  b.box(.269,.75,.017,.043,.164,.061,0x31382b,0,0,-.085)
  b.box(.274,.669,.017,.036,.03,.049,0x202622)
  for(const y of [.704,.797])b.box(.258,y,.017,.075,.022,.092,0x535743)
  b.box(.264,.83,.017,.05,.014,.096,0x202425)
  b.tube(.261,.887,.017,.017,.113,0x3e4435)
  for(let j=0;j<5;j++)b.tube(.261,.844+.019*j,.017,.0178,.005,0x1d231d)
  b.tube(.261,.945,.017,.019,.01,0x717366)
  return accessory(b)
}
function bladeGeometry(){
  const b=new Batch()
  b.tube(0,-.005,0,.017,.119,0x303328)
  b.box(0,.055,0,.077,.011,.025,0x262b29)
  for(const s of [-1,1]){
    const z=.004*s
    b.tri(-.017,.06,0,.004,.06,z,.004,.21,z,0x898c84)
    b.tri(-.017,.06,0,.004,.21,z,-.017,.182,0,0xafb3a2)
    b.tri(-.017,.182,0,.004,.21,z,.009,.247,0,0xc0c7b6)
    b.tri(.004,.06,z,.017,.06,0,.017,.209,0,0x4c5150)
    b.tri(.004,.06,z,.017,.209,0,.004,.21,z,0x626762)
    b.tri(.004,.21,z,.017,.209,0,.009,.247,0,0x737672)
  }
  return accessory(b)
}
function slingGeometry(){
  const b=new Batch()
  b.box(0,0,0,.029,1,.006,0x37392b)
  for(const side of [-1,1])b.box(side*.013,0,0,.003,1,.007,0x4d5039)
  for(const y of [-.38,-.29])b.box(0,y,0,.034,.046,.009,0x22251d)
  return accessory(b)
}
function binocularGeometry(){
  const b=new Batch()
  for(const s of [-1,1]){
    const x=s*.037
    b.tube(x,0,-.009,.039,.109,0x383e30,1,14,Math.PI/2)
    b.tube(x,0,-.066,.04,.018,0x1d231e,1,14,Math.PI/2)
    b.tube(x,0,-.076,.033,.002,0x284449,1,14,Math.PI/2)
    b.tube(x,0,.052,.026,.031,0x181e1c,1,12,Math.PI/2)
    for(let j=0;j<3;j++)b.tube(x,0,.024+j*.005,.04,.003,0x222721,1,14,Math.PI/2)
  }
  b.box(0,0,0,.067,.048,.088,0x4e5342)
  b.tube(0,.027,0,.015,.04,0x202520,1,12,Math.PI/2)
  return accessory(b)
}

function wardrobe(rig){
  return rig.lods.map((source,i)=>({
    index:new T.BufferAttribute(source.indices,1),
    bindPoint:new T.BufferAttribute(source.position,3),
    kit:new T.BufferAttribute(source.dyes,4,true),
    teams:[],
    outfit(team){
      if(!this.teams[team]){
        const colors=dress(rig,i,team),grain=fabric(rig,i,team)
        this.teams[team]={color:new T.BufferAttribute(colors,3),grain:new T.BufferAttribute(grain,3)}
      }
      return this.teams[team]
    }
  }))
}

// Each actor gets writable position/normal buffers only for levels it
// actually uses. Neither outfits nor equipment add per-part draw calls.
export function uniforms(material){
  const source=uniform(),spark=flashGeometry()
  const sheath=sheathGeometry(),drawn=bladeGeometry(),glass=binocularGeometry(),webbing=slingGeometry()
  const flare=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,
    blending:T.AdditiveBlending})
  const combat=wardrobe(source),rescue=wardrobe(source.scout)
  material.uniforms.fieldAtlas={value:fieldAtlas(source.atlas)}
  material.uniforms.skinChannel={value:source.channels.indexOf('skin')/255}
  material.uniforms.eyeChannel={value:source.channels.indexOf('eye')/255}
  return u=>{
    const scout=u.side===3,rig=scout?source.scout:source,pieces=scout?rescue:combat
    const root=new T.Group(),muzzle=new T.Mesh(spark,flare)
    root.scale.setScalar(scout?.937:.956)
    root.add(muzzle);muzzle.visible=false
    const attach=geometry=>{
      const mesh=new T.Mesh(geometry,material)
      mesh.visible=false;root.add(mesh)
      return mesh
    }
    const knife=u.knife?attach(sheath):null
    const blade=u.knife?attach(drawn):null
    const binoculars=u.side<2?attach(glass):null
    const sling=u.side<2?attach(webbing):null
    if(knife)knife.matrixAutoUpdate=false
    const makeLevel=level=>{
      const geometry=new T.BufferGeometry(),piece=pieces[level]
      const size=rig.lods[level].position.length
      for(const name of ['position','normal'])geometry.setAttribute(name,
        new T.BufferAttribute(new Float32Array(size),3).setUsage(T.DynamicDrawUsage))
      geometry.setIndex(piece.index)
      geometry.setAttribute('bindPoint',piece.bindPoint)
      geometry.setAttribute('kit',piece.kit)
      const {color,grain}=piece.outfit(u.side)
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
    const actor={root,muzzle,knife,blade,binoculars,sling,rig,palette,makeLevel,levels:[]}
    resetActor(actor,u.id)
    return actor
  }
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
  root.position.set(x,height(x,z)+.005+actor.lift,z)
  root.rotation.y=-actor.yaw
  if(level!==actor.level){
    if(actor.level>=0)actor.levels[actor.level].visible=false
    const body=actor.levels[level]??=actor.makeLevel(level)
    body.visible=true
    actor.level=level
  }else if(!culled&&clip===actor.clip&&!muzzle.visible&&!u.flash){
    if(actor.atRest)return
    if(actor.elapsed<(level===2?.066:level===1?.033:0))return
  }
  solvePose(actor,u,time,level)
  actor.atRest=!live&&actor.fall===1&&actor.dead===1
  actor.elapsed=0
  const body=actor.levels[level],{position,normal}=body.geometry.attributes
  body.userData.blink?.(time,actor.fall)
  skin(body.userData.source,palette,position.array,normal.array)
  normal.needsUpdate=position.needsUpdate=true
  if(actor.knife){
    actor.knife.visible=level===0&&!actor.blade.visible
    if(actor.knife.visible){
      const thigh=18*12
      actor.knife.matrix.set(
        palette[thigh],palette[thigh+1],palette[thigh+2],palette[thigh+3],
        palette[thigh+4],palette[thigh+5],palette[thigh+6],palette[thigh+7],
        palette[thigh+8],palette[thigh+9],palette[thigh+10],palette[thigh+11],
        0,0,0,1)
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
    const a=x-rig.bind[rig.gun*3],c=y-rig.bind[rig.gun*3+1],d=z-rig.bind[rig.gun*3+2]
    direction.set(m[b]*a+m[b+1]*c+m[b+2]*d,m[b+4]*a+m[b+5]*c+m[b+6]*d,
      m[b+8]*a+m[b+9]*c+m[b+10]*d).normalize()
    muzzle.quaternion.setFromUnitVectors(bore,direction)
    muzzle.rotateZ(u.flash*57+u.id)
    const flare=Math.min(1,u.flash*19)
    muzzle.scale.set(flare,flare,flare*(.92+.16*Math.sin(time*97)))
  }
}
