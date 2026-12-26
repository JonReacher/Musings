import * as T from 'three'
import {Batch} from './mesh.js'
import {uniform} from './infantry.js'
import {clamp} from './world.js'

// Shoulder, elbow and wrist positions from the fitted GLB inverse binds.
// Each scout pose reuses the source torso, head and foot animation.
const arms=[
  [7,[-.21144,1.47393,-.02252],[-.20469,1.34028,-.25574],[-.01987,1.37610,-.464]],
  [11,[.21144,1.47393,-.02252],[.30976,1.24162,-.11559],[.15031,1.37349,-.30533]]
].map(([id,...p])=>[id,...p.map(v=>new T.Vector3(...v))])
const m=new T.Matrix4(),q=new T.Quaternion(),axis=new T.Vector3()
function limb(joint,base,origin,tip,next,frame){
  const dir=axis.subVectors(tip,origin)
  const length=dir.length()
  q.setFromUnitVectors(dir.normalize(),next.normalize())
  m.makeRotationFromQuaternion(q)
  const shift=origin.clone().applyMatrix4(m)
  m.setPosition(shift.subVectors(base,shift))
  const a=m.elements,n=joint*12
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)frame[n+4*r+c]=a[c*4+r]
  return base.clone().addScaledVector(next,length)
}
function directions(x,y,z,chest){
  return new T.Vector3(
    chest[0]*x+chest[1]*y+chest[2]*z,
    chest[4]*x+chest[5]*y+chest[6]*z,
    chest[8]*x+chest[9]*y+chest[10]*z)
}
function lowerArms(name,clip,size){
  const data=clip.data.slice()
  const joined=name==='Crouch',running=name==='Run',moving=running||name==='Walk'||name==='Creep'
  for(let n=0;n<data.length;n+=size){
    const frame=data.subarray(n,n+size),ch=frame.subarray(36,48)
    for(const [id,shoulder,elbow,wrist] of arms){
      const s=id===7?-1:1
      const a=directions(shoulder.x,shoulder.y,shoulder.z,ch)
      a.x+=ch[3];a.y+=ch[7];a.z+=ch[11]
      const swing=moving?clamp(frame[(s<0?14:18)*12+9]*1.12,-.87,.87):0
      const up=directions(s*.174,-1,joined?-.16:.11+swing,ch)
      const fore=joined?directions(-s*.84,-.09,-1,ch):directions(-s*.16,running?-.21:-.89,swing-(running?1:.54),ch)
      const b=limb(id,a,shoulder,elbow,up,frame)
      limb(id+1,b,elbow,wrist,fore,frame)
      frame.copyWithin((id+2)*12,(id+1)*12,(id+2)*12)
    }
  }
  return {...clip,data}
}

// Strip the carbine, helmet, plate carrier and pack from the soldier before
// remapping the remaining triangles. The small additional pieces use the
// existing joint palette so the scout still costs a single animated draw.
function unarmed(src,rig,level){
  const position=[],normals=[],colors=[],bones=[],weights=[],indices=[]
  const remap=new Int32Array(src.position.length/3).fill(-1)
  const keep=k=>{
    const bone=src.bones[k*4],dye=src.dyes[k*4]
    if(bone===rig.gun)return false
    if(bone===5)return rig.channels[dye]==='face'
    if(bone===3)return dye<5||rig.channels[dye]==='face'
    if((bone===7||bone===11)&&dye>=5){
      if(rig.channels[dye]!=='id')return false
      // Keep the band encircling the sleeve, remove the outer insignia.
      const [,shoulder,elbow]=arms[bone===7?0:1]
      const p=axis.fromArray(src.position,3*k).sub(shoulder)
      return p.dot(elbow.clone().sub(shoulder))>.024
    }
    return true
  }
  const dyeColor=(d,bone,y)=>{
    const key=rig.channels[d]
    if(d<5){
      if(bone<14&&y>.995)return [0xc55c21,0xbd541d,0xcc6325,0xc25921,0xc45c20][d]
      return [0x384351,0x333d48,0x424c56,0x35404c,0x39434c][d]
    }
    if(key==='id')return 0xd1c7a4
    if(key==='pad')return 0x373e40
    if(key==='harness')return 0x393831
    if(key==='rim'||key==='strap')return 0x645e50
  }
  for(let i=0;i<src.indices.length;i+=3){
    if(!keep(src.indices[i])||!keep(src.indices[i+1])||!keep(src.indices[i+2]))continue
    for(let j=i;j<i+3;j++){
      const v=src.indices[j],k=v*4,p=v*3
      if(remap[v]<0){
        remap[v]=position.length/3
        const color=dyeColor(src.dyes[k],src.bones[k],src.position[p+1])
        for(let a=0;a<3;a++){
          position.push(src.position[p+a]);normals.push(src.normals[p+a])
          colors.push(color===undefined?src.colors[p+a]:((color>>(16-a*8))&255)/255)
        }
        for(let a=0;a<4;a++){bones.push(src.bones[k+a]);weights.push(src.weights[k+a])}
      }
      indices.push(remap[v])
    }
  }
  function attach(b,bone){
    const start=position.length/3
    position.push(...b.positions);normals.push(...b.normals);colors.push(...b.colors)
    for(const i of b.indices)indices.push(i+start)
    for(let i=0;i<b.positions.length;i+=3){bones.push(bone,0,0,0);weights.push(255,0,0,0)}
  }
  const cap=new Batch()
  // The folded hem follows the head contour rather than the old helmet.
  const rim=0x323a3c,knit=0x454a46
  cap.oval(0,1.793,-.054,.101,.08,.125,knit,level<2)
  const n=level===0?24:12
  cap.location.makeScale(1,1,1.23)
  cap.tube(0,1.772,-.048,.1,.051,rim,.985,n)
  if(!level){
    cap.tube(0,1.75,-.048,.101,.008,0x252c2f,.995,24)
    cap.tube(0,1.794,-.048,.1,.006,0x555953,.99,24)
    cap.box(.033,1.771,-.141,.035,.022,.008,0x895c3c,0,-.274)
    cap.box(.034,1.771,-.145,.022,.004,.003,0xc49869,0,-.274)
    for(let j=0;j<34;j++){
      const angle=2*Math.PI*j/34
      cap.box(.0988*Math.cos(angle),1.772,-.048+.0988*Math.sin(angle),.003,.034,.003,0x3f4646)
    }
  }
  attach(cap,5)
  const collar=new Batch()
  collar.oval(0,1.506,.067,.162,.097,.094,0xb74f1e,level<2)
  collar.tube(0,1.553,-.026,.121,.065,0x973e17,.906,14)
  collar.tube(0,1.586,-.026,.113,.016,0x403832,.973,14)
  if(level<2){
    const seam=[[1.552,-.134],[1.5,-.155],[1.427,-.179],[1.348,-.191],[1.28,-.189],[1.21,-.184],[1.12,-.18]]
    for(let i=1;i<seam.length;i++){
      const [y,z]=seam[i-1],[y2,z2]=seam[i]
      collar.rod(0,y,z,0,y2,z2,.007,0x362e24,1,6)
      if(!level)collar.rod(-.006,y,z,0,y2,z2,.0024,0x84441f,1,4)
    }
    collar.box(0,1.48,-.169,.013,.038,.009,0x93816b,.28)
    collar.box(-.077,1.41,-.184,.075,.027,.014,0x40372d)
    collar.box(-.077,1.412,-.193,.059,.009,.005,0xc6b894)
    collar.rod(.06,1.417,-.189,.114,1.323,-.191,.005,0x653d25,1,5)
    collar.box(.067,1.408,-.195,.008,.025,.008,0xd1b791,0,0,.42)
  }
  attach(collar,3)
  for(const [id,,elbow,wrist] of arms){
    const s=id===7?-1:1
    const hand=new Batch(),normal=wrist.clone().sub(elbow).normalize()
    const rotation=q.setFromUnitVectors(new T.Vector3(0,-1,0),normal)
    hand.location.compose(wrist,rotation,new T.Vector3(1,1,1))
    hand.rod(0,.02,0,0,-.043,0,.045,0x403a32,.86,8)
    hand.oval(0,-.067,0,.047,.064,.052,0x554b3b,level<2)
    if(!level){
      for(let j=0;j<4;j++)hand.oval(-s*.016,-.102,-.031+j*.021,.032,.024,.013,0x494132)
      hand.oval(-s*.034,-.062,-.023,.021,.04,.019,0x635643,true)
    }
    attach(hand,id+1)
  }
  return {
    position:new Float32Array(position),normals:new Float32Array(normals),
    colors:new Float32Array(colors),indices:new Uint16Array(indices),
    bones:new Uint8Array(bones),weights:new Uint8Array(weights)
  }
}
let fitted
function scoutRig(){
  if(fitted)return fitted
  const source=uniform()
  const clips={}
  for(const [name,clip] of Object.entries(source.clips))clips[name]=lowerArms(name,clip,source.size)
  const lods=source.lods.map((l,i)=>unarmed(l,source,i))
  return fitted={...source,lods,clips}
}
export function outfit(actor,material){
  const rig=actor.rig=scoutRig()
  actor.root.remove(actor.muzzle)
  actor.makeLevel=level=>{
    const g=new T.BufferGeometry(),lod=rig.lods[level]
    const mesh=new T.Mesh(g,material)
    g.boundingSphere=new T.Sphere(new T.Vector3(0,.88,0),1.72)
    actor.root.add(mesh)
    g.setIndex(new T.BufferAttribute(lod.indices,1))
    g.setAttribute('color',new T.BufferAttribute(lod.colors,3))
    g.setAttribute('bindPoint',new T.BufferAttribute(lod.position,3))
    for(const name of ['position','normal'])g.setAttribute(name,
      new T.BufferAttribute(new Float32Array(lod.position.length),3).setUsage(T.DynamicDrawUsage))
    return mesh
  }
  actor.root.scale.setScalar(.937)
  return actor
}
