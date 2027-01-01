// Compact two-influence glTF exported by tools/operator/build.py. The
// embedded animations work in glTF viewers. In game, motion.js solves the
// same skeleton against the live terrain, direction, contacts and weapon.
import {Matrix4,Quaternion,Vector3} from 'three'

const streamTypes={5121:Uint8Array,5123:Uint16Array,5126:Float32Array}
const counts={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}
const srgb=c=>c<.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055

// Only the embedded copy is filtered. The exporter writes one packed
// attribute per view, plus two alternate 16-bit index buffers in extras.
// Leave the JPEG, skeleton and padding intact.
export function geometryStreams(doc,visit){
  const {accessors,bufferViews,meshes}=doc
  for(const a of accessors){
    const v=bufferViews[a.bufferView]
    if(v.target)visit(v,v.byteLength/a.count)
  }
  for(const m of meshes)if(m.extras?.laptop!==undefined)visit(bufferViews[m.extras.laptop],2)
}

export function decodeUniform(input,{laptop=false,shared=true,filtered=false}={}){
  const bytes=filtered||input.byteOffset%4?new Uint8Array(input):input
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  if(view.getUint32(0,true)!==0x46546c67||view.getUint32(8,true)!==bytes.length)throw Error('Invalid uniform file')
  const end=20+view.getUint32(12,true)
  const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,end)))
  if(filtered)geometryStreams(doc,({byteOffset=0,byteLength},stride)=>{
    // Reassemble interleaved components from separate byte-delta planes.
    const start=end+8+byteOffset
    let k=start
    for(let c=0;c<stride;c++){
      let value=0
      for(let i=start+c;i<start+byteLength;i+=stride)bytes[i]=value+=input[k++]
    }
  })
  const {accessors,bufferViews,nodes,meshes,skins,asset}=doc
  const offset=i=>bytes.byteOffset+end+8+(bufferViews[i].byteOffset||0)
  const stream=i=>{
    const a=accessors[i],type=streamTypes[a.componentType]
    return new type(bytes.buffer,offset(a.bufferView)+(a.byteOffset||0),a.count*counts[a.type])
  }
  // A garment and its equipment share a palette and are rendered as one
  // indexed draw. The unarmed scout reuses the body with a separate cap.
  function combine({primitives,extras}){
    const n=primitives.reduce((s,p)=>s+accessors[p.attributes.POSITION].count,0)
    const position=new Float32Array(n*3),normals=new Float32Array(n*3)
    const colors=new Float32Array(n*3),uv=new Float32Array(n*2)
    const bones=new Uint8Array(n*4),weights=new Uint8Array(n*4)
    // The exporter keeps these adjacent so bake-uniform can write the
    // exposure into the GLB directly. The game can drop the backing bytes.
    const first=stream(primitives[0].attributes._KIT)
    const dyes=new Uint8Array(first.buffer,first.byteOffset,n*4)
    const indices=new Uint16Array(primitives.reduce((s,p)=>s+accessors[p.indices].count,0))
    let start=0,face=0
    for(const {indices:index,attributes:a} of primitives){
      position.set(stream(a.POSITION),start*3)
      normals.set(stream(a.NORMAL),start*3)
      if(a.JOINTS_0!==undefined){
        bones.set(stream(a.JOINTS_0),start*4)
        weights.set(stream(a.WEIGHTS_0),start*4)
      }
      if(stream(a._KIT).byteOffset!==dyes.byteOffset+start*4)throw Error('Invalid uniform layout')
      const color=stream(a.COLOR_0),tex=stream(a.TEXCOORD_0)
      for(let i=0,k=0;i<color.length;i+=4,k++){
        const j=start+k,page=(dyes[4*j+3]>>5)-1
        for(let c=0;c<3;c++)colors[3*j+c]=srgb(color[i+c]/65535)
        uv[2*j]=tex[2*k]*(2/65535)-(page&1)
        uv[2*j+1]=tex[2*k+1]*(2/65535)-(page>>1)
      }
      const ids=stream(index)
      for(let i=0;i<ids.length;i++)indices[face++]=ids[i]+start
      start+=accessors[a.POSITION].count
    }
    const mesh={position,normals,colors,bones,weights,dyes,uv,indices}
    if(extras?.laptop!==undefined){
      const i=extras.laptop
      const ids=new Uint16Array(bytes.buffer,offset(i),bufferViews[i].byteLength/2)
      if(laptop)return compactMesh(mesh,ids)
      // Keep only the alternate index for an Automatic fallback, without
      // retaining the whole decompression buffer or building two rigs.
      mesh.laptopIndices=ids.slice()
    }
    if(!shared)mesh.dyes=dyes.slice()
    return mesh
  }
  const {joints,inverseBindMatrices}=skins[0],matrices=stream(inverseBindMatrices)
  // Rest joint axes are aligned with the model. Only the inverse
  // translations are needed to rotate limbs about their bind pivots.
  const bind=new Float32Array(joints.length*3)
  for(const i of joints)for(let j=0;j<3;j++)bind[3*i+j]=-matrices[16*i+12+j]
  const page=doc.images[0].bufferView
  const atlas=new Uint8Array(bytes.buffer,offset(page),bufferViews[page].byteLength).slice()
  const base={size:joints.length*12,bind,channels:asset.extras.channels,muzzle:asset.extras.muzzle,
    gun:joints.find(i=>nodes[i].name==='Carbine')}
  const props=Object.fromEntries(meshes.slice(6).map(m=>[m.name,combine(m)]))
  return {...base,atlas,props,lods:meshes.slice(0,3).map(combine),
    scout:{...base,lods:meshes.slice(3,6).map(combine)}}
}

// The original barrel defines the orientation of both rigid weapon joints.
export function gunFrame(rig){
  const origin=new Vector3().fromArray(rig.bind,rig.gun*3)
  const back=origin.clone().sub(new Vector3().fromArray(rig.muzzle)).normalize()
  const right=new Vector3(0,1,0).cross(back).normalize()
  return new Matrix4().makeBasis(right,new Vector3().crossVectors(back,right),back).setPosition(origin)
}

export function compactMesh(mesh,ids=mesh.laptopIndices){
  const {indices,laptopIndices,...streams}=mesh
  const n=mesh.position.length/3
  // Only skin, light and upload vertices the smaller index uses.
  const used=new Uint16Array(n),order=[],index=new Uint16Array(ids.length)
  for(let k=0;k<ids.length;k++){
    const j=ids[k]
    if(!used[j])used[j]=order.push(j)
    index[k]=used[j]-1
  }
  for(const [key,src] of Object.entries(streams)){
    const stride=src.length/n,out=new src.constructor(stride*order.length)
    for(let k=0,j=0;k<order.length;k++){
      const start=order[k]*stride
      for(let t=0;t<stride;t++)out[j++]=src[start+t]
    }
    streams[key]=out
  }
  return {...streams,indices:index}
}

// Most vertices are rigid attachments. Touch a second matrix only at a seam.
export function skin(source,palette,out,normal){
  const {bones,weights,position,normals}=source,m=palette
  for(let k=0,i=0;i<position.length;i+=3,k+=4){
    const j=bones[k]*12
    const x=position[i],y=position[i+1],z=position[i+2]
    const u=normals[i],v=normals[i+1],w=normals[i+2]
    let px=m[j]*x+m[j+1]*y+m[j+2]*z+m[j+3]
    let py=m[j+4]*x+m[j+5]*y+m[j+6]*z+m[j+7]
    let pz=m[j+8]*x+m[j+9]*y+m[j+10]*z+m[j+11]
    let nx=m[j]*u+m[j+1]*v+m[j+2]*w
    let ny=m[j+4]*u+m[j+5]*v+m[j+6]*w
    let nz=m[j+8]*u+m[j+9]*v+m[j+10]*w
    if(weights[k+1]){
      const b=bones[k+1]*12,t=weights[k+1]/255
      px+=(m[b]*x+m[b+1]*y+m[b+2]*z+m[b+3]-px)*t
      py+=(m[b+4]*x+m[b+5]*y+m[b+6]*z+m[b+7]-py)*t
      pz+=(m[b+8]*x+m[b+9]*y+m[b+10]*z+m[b+11]-pz)*t
      nx+=(m[b]*u+m[b+1]*v+m[b+2]*w-nx)*t
      ny+=(m[b+4]*u+m[b+5]*v+m[b+6]*w-ny)*t
      nz+=(m[b+8]*u+m[b+9]*v+m[b+10]*w-nz)*t
    }
    out[i]=px;out[i+1]=py;out[i+2]=pz
    normal[i]=nx;normal[i+1]=ny;normal[i+2]=nz
  }
}

// UI accents stay legible. On webbing, identity thread is more subdued.
export const markers=[0x62d6a9,0x59b9ff,0xee503a]
const thread=[0x89cfaa,0x7ebbde,0xcc7355,0xbdb49c]
const palettes=[
  {camo:[1.10,1.012,1.11],trousers:[1.10,1.012,1.11],rig:[1.11,1,1.14],strap:[1.09,1,1.12],harness:[1.08,1,1.14]},
  {rig:[.84,.98,1.12],strap:[.84,.93,1.04],harness:[.83,.96,1.08],pad:[.82,.94,1.07],rim:[.83,1,1.08]},
  {rig:[.82,.77,.89],strap:[.89,.8,.92],harness:[.76,.71,.81],pad:[.9,.84,.96],rim:[.9,.75,.78]},
  {}
]
export function dress(rig,level,side){
  const {colors:base,dyes}=rig.lods[level]
  const colors=base.slice()
  const map=rig.channels.map(name=>palettes[side][name])
  for(let i=0,k=0;i<colors.length;i+=3,k+=4){
    const channel=rig.channels[dyes[k]]
    const tint=map[dyes[k]]
    if(channel==='id'||channel==='patch2'){
      const dye=thread[side]
      colors[i]*=(dye>>16)/125
      colors[i+1]*=(dye>>8&255)/196
      colors[i+2]*=(dye&255)/160
    }else{
      // Retain the game build's diffuse exposure. Close contact shadows
      // are already in the GLB, so soften the extra screen-scale bake.
      const gain=dyes[k+1]?1+(dyes[k+1]/64-1)*.67:1
      for(let j=0;j<3;j++)colors[i+j]*=gain*(tint?tint[j]:1)
    }
  }
  return colors
}

export function fabric(rig,level,side){
  const {dyes,uv}=rig.lods[level],grain=new Float32Array(uv.length*1.5)
  for(let i=0,k=0,t=0;i<grain.length;i+=3,k+=4,t+=2){
    const page=dyes[k+3]>>5
    const layer=page===0?-1:page===1?side:page+1
    grain[i]=uv[t];grain[i+1]=uv[t+1];grain[i+2]=layer
  }
  return grain
}

// Use the existing woven canvas layer for the village sentries' work
// clothes. The rig, contact shadows, skin, kit and hit silhouette stay put.
const shirts={
  lookout:[.84,.325,.21],patrol:[.78,.68,.55],guard:[.44,.41,.39]
}
const denim=[.292,.355,.414],khaki=[.56,.466,.341],charcoal=[.233,.224,.222],red=[1.45,.56,.59]
export function dressCartel(rig,level,role,colors,grain){
  const {position,dyes}=rig.lods[level]
  for(let i=0,j=0;i<colors.length;i+=3,j+=4){
    const fabric=rig.channels[dyes[j]]
    if(fabric==='id'||fabric==='patch2'){
      for(let c=0;c<3;c++)colors[i+c]*=red[c]
    }else if(fabric==='camo'||fabric==='trousers'){
      const dye=fabric==='trousers'?(role==='guard'?khaki:denim):
        position[i+1]>1.56?charcoal:shirts[role]
      for(let c=0;c<3;c++)colors[i+c]*=dye[c]
      grain[i+2]=5
    }
  }
}

// Rigid kneecaps and elbow panels should wrap the joint as it bends. A
// weighted average of the skinning matrices would flatten them at full flex.
const proximal=new Quaternion(),distal=new Quaternion(),jointMatrix=new Matrix4()
function rotationAt(m,b,q){
  jointMatrix.set(
    m[b],m[b+1],m[b+2],0,
    m[b+4],m[b+5],m[b+6],0,
    m[b+8],m[b+9],m[b+10],0,0,0,0,1)
  return q.setFromRotationMatrix(jointMatrix).normalize()
}
const hinges=[15,19,8,12]
export function finishJoints(rig,m){
  const bind=rig.bind
  for(let i=0;i<hinges.length;i++){
    const pivot=hinges[i],a=pivot*12,b=(24+i)*12
    if(b>=m.length)break
    rotationAt(m,a-12,proximal).slerp(rotationAt(m,a,distal),.5)
    const r=jointMatrix.makeRotationFromQuaternion(proximal).elements
    const x=bind[pivot*3],y=bind[pivot*3+1],z=bind[pivot*3+2]
    for(let j=0;j<3;j++){
      const u=b+j*4,v=a+j*4
      m[u]=r[j];m[u+1]=r[j+4];m[u+2]=r[j+8]
      m[u+3]=m[v+3]+(m[v]-m[u])*x+(m[v+1]-m[u+1])*y+(m[v+2]-m[u+2])*z
    }
  }
}
