// Combine the character and the two weapons in its loadout in bind space.
// The operator keeps a single draw, including in the posed shadow pass.
// Magazine and slide or bolt motion each get a separate rigid joint.
import {Matrix4,Quaternion,Vector3} from 'three'
import {compactMesh,gunFrame} from './rig.js'
import {itemModel} from './weapon-models.js'
import {bipodLegs} from './weapons/bipod.js'
import {Batch} from './mesh.js'
import {uniformTrim} from './high/uniform.js'
import {finishHardware} from './high/gear.js'
import {Parts} from './weapons/parts.js'
import {okc,patrolBlade} from './weapons/special.js'

const axisY=new Vector3(0,1,0)
// The shell, stowed pistol and the pistol hand-off share the same seat
// between the two thigh straps, including when the leg swings forward.
const thighMount=new Matrix4().makeRotationZ(-.101).multiply(new Matrix4().makeRotationX(.061))
  .setPosition(-.244,.847,-.034)
const holster=thighMount.clone().multiply(new Matrix4().makeRotationX(-Math.PI/2))
const pack=new Matrix4().makeBasis(new Vector3(0,0,-1),new Vector3(-.94,.34,0).normalize(),
  new Vector3(.34,.94,0).normalize()).setPosition(.12,1.58,.303)

// Reuse the bind-space gun frame for all three meshes. These are the
// original glove centres on the handguard and on the trigger grip. The
// wrist-to-palm vectors must rotate with the new grip, even during a reload.
function fitting(rig,frame,model){
  const {grips,muzzle,muzzleHeight,behind,top,shell,bolt}=model.userData
  const {pistol,belt,slots}=rig.weapon
  const scale=pistol?.87:.78,trigger=pistol?-.414:-.215
  const offset=trigger-grips.GripRight[2]*scale
  const local=new Matrix4().makeScale(scale,scale,scale).setPosition(0,-muzzleHeight*scale,offset)
  const inverse=frame.clone().invert()
  const wrist=(j,y,z)=>new Vector3().fromArray(rig.bind,3*j).applyMatrix4(inverse).sub(new Vector3(0,y,z))
  const left=wrist(9,0,-.475),right=wrist(13,-.085,-.215)
  const glove=(point,anchor,yaw=0)=>{
    const center=new Vector3().fromArray(point).applyMatrix4(local)
    const turn=new Quaternion().setFromAxisAngle(axisY,yaw).multiply(new Quaternion().fromArray(point,3))
    const reach=anchor.clone().applyQuaternion(turn)
    return {center,turn,reach,position:center.clone().add(reach)}
  }
  const tip=new Vector3(0,muzzleHeight,muzzle).applyMatrix4(local)
  rig.muzzle=tip.clone().applyMatrix4(frame).toArray()
  const feed=(grips.GripReload||grips.GripLeft).slice()
  // Approach a top cover overhand and a loading port palm up.
  if(top||shell){feed[3]=top?-1:0;feed[6]=top?0:1}
  const cradle=shell?left.clone().add(new Vector3(0,.024,0)):left
  const support=grips.GripLeft.slice()
  const vertical=slots.under==='vertical'||slots.under==='stub'
  if(vertical&&support[6]===1){
    // The first-person palm wraps the base of the foregrip. These gloves
    // wrap the vertical body below it with the thumb on the inner edge.
    support[1]-=slots.under==='stub'?.041:.067
    support[3]=support[6]=Math.SQRT1_2
  }
  return {
    legs:bipodLegs(model)?.map(({pivot,axis})=>{
      const point=pivot.clone().applyMatrix4(local)
      return {axis,point,bind:point.clone().applyMatrix4(frame)}
    }),
    bolt:bolt?new Vector3().fromArray(bolt).applyMatrix4(local):null,
    behind,top,relief:pistol?.119:.105,
    mount:frame.clone().multiply(local),length:-tip.z,sight:-muzzleHeight*scale,
    left:glove(support,left,pistol?.92:vertical?.94:0),right:glove(grips.GripRight,right),
    reload:glove(feed,cradle,top||shell?0:.42),
    clear:top?.095:belt?-.164:pistol?-.123:slots.feed==='extended'?-.161:-.139,
    holsterTurn:pistol?new Quaternion().setFromRotationMatrix(holster):null,
    holster:pistol?new Vector3(0,0,-trigger).applyMatrix4(holster):null
  }
}

function carrier(full){
  // A drop-leg shell hugs the outside of the cargo pocket. The pistol
  // grip, sight and slide remain visible above the retention clip.
  const b=new Batch()
  b.box(.041,-.069,.026,.049,.144,.091,0x333930)
  b.box(-.026,-.083,.013,.011,.117,.094,0x222a28)
  for(const z of [-.035,.06])b.box(-.002,-.083,z,.054,.117,.01,0x272c28)
  b.box(-.027,-.033,.013,.014,.024,.109,0x56573d)
  b.box(-.001,-.116,.013,.069,.026,.11,0x41493a)
  if(full){
    b.box(-.034,-.031,.039,.009,.032,.025,0x272c26)
    b.box(-.031,-.086,-.011,.008,.088,.018,0x333b36)
    b.box(-.032,-.082,.052,.008,.093,.013,0x313934)
    b.tube(-.04,-.032,.039,.006,.005,0x939480,1,7,0,0,Math.PI/2)
  }
  return b.mesh(null)
}

function straps(weapon,full){
  // Thread two webbing loops through the pack, over the stock and fore-end.
  const b=new Batch()
  for(const z of [-.105,-.419]){
    const x=z<-.2&&weapon.belt?-.051:-.033
    const moss=0x494e39
    b.box(x,-.007,z,.008,.128,.034,moss)
    for(const y of [-.067,.053])b.box(x+.068,y,z,.143,.009,.034,moss)
    b.box(x-.004,.018,z,.013,.04,.042,0x222927)
    if(full){
      b.box(x-.012,.019,z,.005,.025,.025,0x616451)
      for(const d of [-.013,.013])b.box(x-.004,-.026,z+d,.002,.081,.003,0x6d7053)
    }
  }
  return b.mesh(null)
}

export function fieldBlade(guard,channel){
  const b=new Parts({slots:{}},guard?2:3)
  if(guard)patrolBlade(b)
  else okc(b)
  b.finish(1,0)
  const n=b.positions.length/3,dyes=new Uint8Array(4*n)
  for(let i=0;i<n;i++){
    dyes[4*i]=channel
    dyes[4*i+2]=Math.round(255*b.surface[i*2])
    dyes[4*i+3]=Math.round(31*b.surface[i*2+1])
  }
  return {position:new Float32Array(b.positions),normals:new Float32Array(b.normals),
    colors:new Float32Array(b.colors),indices:new Uint16Array(b.indices),dyes,uv:new Float32Array(n*2)}
}

// Soft contact from the palms on their normal holds. Bake it into the
// shared field colours, so even the scalar renderer sees the same relief.
function contact(p,grip){
  const d=(p.x-grip[0])**2+(p.y-grip[1])**2+(p.z-grip[2])**2*.65
  return Math.max(0,1-89*d)**2
}
function exposure(p,n,bore,hands){
  const y=p.y-bore
  const open=Math.max(-.23,Math.min(.16,y*3.85))
  const recess=Math.min(0,Math.max(-.24,(n.x*p.x+n.y*y)*7))
  const grip=hands?.GripLeft?Math.max(contact(p,hands.GripLeft),contact(p,hands.GripRight)):0
  // Polished chamfers catch the sky. Narrow faces recessed under the
  // cover and the foot of the rail remain in shade.
  const edge=Math.abs(n.x)*Math.max(0,n.y)
  const inset=Math.abs(n.x)*Math.max(-.12,Math.min(.06,(Math.abs(p.x)-.03)*9))
  return Math.max(16,Math.round(60+95*(open+recess+inset+.12*n.y+.29*edge-.31*grip)))
}

function combine(body,parts,channel){
  const old=body.position.length/3
  let n=old,count=body.indices.length
  for(const {geometry:g} of parts){
    n+=g.attributes.position.count
    count+=g.index?.count??g.attributes.position.count
  }
  if(n>65535)throw Error('Field model exceeds 16-bit vertex limit')
  const mesh={indices:new Uint16Array(count)}
  for(const [key,data] of Object.entries(body)){
    if(key==='indices'||key==='laptopIndices')continue
    const stream=mesh[key]=new data.constructor(n*(data.length/old))
    stream.set(data)
  }
  mesh.indices.set(body.indices)
  const p=new Vector3(),a=new Vector3()
  let j=old,k=body.indices.length
  for(const {geometry:g,matrix,bone,bore,hands,legs,hinge,dye=channel} of parts){
    const {position,normal,color,surface,grain}=g.attributes
    if(g.index){
      for(const i of g.index.array)mesh.indices[k++]=j+i
    }else for(let i=0;i<position.count;i++)mesh.indices[k++]=j+i
    for(let i=0;i<position.count;i++,j++){
      p.fromBufferAttribute(position,i)
      a.fromBufferAttribute(normal,i)
      const rough=surface?.getX(i)??.72
      // Matte sides on the receiver, with brighter reflections on the
      // turned controls, cut edges, sights and blued steel.
      const matte=rough>=.46&&rough<.56&&Math.abs(a.x)>.99
      const inset=color.getX(i)<.15&&color.getY(i)<.16
      if(bore)mesh.dyes[4*j+1]=exposure(p,a,bore,hands)
      p.applyMatrix4(matrix).toArray(mesh.position,3*j)
      a.transformDirection(matrix).toArray(mesh.normals,3*j)
      p.fromBufferAttribute(color,i).toArray(mesh.colors,3*j)
      mesh.bones[4*j]=legs&&i>=legs[0].first&&i<legs[1].last?hinge+(i>=legs[1].first?1:0):bone
      mesh.weights[4*j]=255
      mesh.dyes[4*j]=dye
      mesh.dyes[4*j+2]=Math.round(255*(inset?.71:matte?.58:rough))
      mesh.dyes[4*j+3]=Math.round(31*(inset?.18:surface?.getY(i)??.16))
      if(grain&&grain.getZ(i)>=0){
        mesh.uv[j*2]=grain.getX(i)
        mesh.uv[j*2+1]=grain.getY(i)
        // Pages 0..2 in the field atlas are the three squad uniforms.
        mesh.dyes[4*j+3]|=(grain.getZ(i)-1)<<5
      }
    }
    g.dispose()
  }
  return mesh
}

function armed(body,rig,frame,level,high){
  const {weapon,stowed,gun}=rig,parts=[]
  const add=(root,mount,bone)=>{
    root.updateMatrixWorld()
    root.traverse(mesh=>{
      if(!mesh.isMesh)return
      const joint=bone!==gun?bone:mesh.name==='Magazine'?gun+1:
        mesh.name==='Slide'||mesh.name==='Bolt'?rig.action:bone
      parts.push({geometry:mesh.geometry,matrix:mount.clone().multiply(mesh.matrixWorld),bone:joint,
        legs:bone===gun?bipodLegs(mesh):null,hinge:rig.action+1,
        bore:root.userData.muzzleHeight,hands:bone===gun&&mesh===root?root.userData.grips:null})
    })
  }
  const active=itemModel(weapon,null,level+2)
  if(high&&!level)finishHardware(active)
  rig.fit??=fitting(rig,frame,active)
  add(active,rig.fit.mount,gun)
  if(stowed&&level<2){
    add(carrier(!level),thighMount,14)
    const other=itemModel(stowed,null,level+3)
    if(high&&!level)finishHardware(other)
    const {grips,muzzleHeight}=other.userData
    const scale=stowed.pistol?.87:.78
    const local=new Matrix4().makeScale(scale,scale,scale)
      .setPosition(0,-muzzleHeight*scale,(stowed.pistol?0:-.215)-grips.GripRight[2]*scale)
    const mount=stowed.pistol?holster:pack
    add(other,mount.clone().multiply(local),stowed.pistol?14:3)
    if(!stowed.pistol)add(straps(stowed,!level),pack,3)
  }
  return combine(body,parts,rig.channels.indexOf('gun'))
}

// Make only the levels that actually enter the frustum. Troops carrying
// the same build share bind streams, including all mounted attachments.
export function fieldRigs(source,high=false){
  const base=[],cache=new Map(),frame=gunFrame(source)
  const {channels,gun,muzzle}=source
  // The new fittings follow existing joints. Share their bind geometry
  // across loadouts and keep both distance models at their original cost.
  let scout=source.scout
  if(high){
    const lods=scout.lods.slice()
    scout={...scout,lods}
    Object.defineProperty(lods,0,{configurable:true,get(){
      const value=combine(source.scout.lods[0],uniformTrim(channels,true))
      Object.defineProperty(lods,0,{value})
      return value
    }})
  }
  // Reserve the same palette for either hand, even when the current
  // weapon has no bipod. A swap can reuse the existing pose buffers.
  const action=source.size/12,size=source.size+36
  const bind=new Float32Array(source.bind.length+9)
  bind.set(source.bind)
  for(let i=0;i<3;i++)bind.set(source.bind.subarray(gun*3,gun*3+3),(action+i)*3)
  return (weapon,stowed)=>{
    if(!weapon)return scout
    const key=weapon.key+'|'+(stowed?.key||'')
    if(cache.has(key))return cache.get(key)
    const rig={bind,size,action,channels,gun,muzzle,weapon,stowed,lods:[]}
    for(let i=0;i<3;i++)Object.defineProperty(rig.lods,i,{configurable:true,enumerable:true,get(){
      const lod=source.lods[i]
      // The GLB's display carbine and magazine are both rigid parts.
      if(!base[i]){
        const body=compactMesh(lod,lod.indices.filter(j=>{
          const bone=lod.bones[4*j]
          return bone!==gun&&bone!==gun+1
        }))
        base[i]=high&&!i?combine(body,uniformTrim(channels,false)):body
      }
      const value=armed(base[i],rig,frame,i,high)
      Object.defineProperty(rig.lods,i,{value})
      return value
    }})
    if(cache.size>=20)cache.delete(cache.keys().next().value)
    cache.set(key,rig)
    return rig
  }
}
