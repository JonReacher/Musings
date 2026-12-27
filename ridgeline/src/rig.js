// This intentionally handles the packed, two-influence asset exported by
// tools/fit_uniform.py. Both renderers consume the same deformed vertices.
import {Matrix4,Quaternion,Vector3} from 'three'

const streamTypes={5121:Uint8Array,5123:Uint16Array,5126:Float32Array}
const counts={SCALAR:1,VEC3:3,VEC4:4,MAT4:16}
const order=[0,4,8,12,1,5,9,13,2,6,10,14]
const srgb=c=>c<.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055

export function decodeUniform(input){
  const bytes=input.byteOffset%4?new Uint8Array(input):input
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  if(view.getUint32(0,true)!==0x46546c67||view.getUint32(8,true)!==bytes.length)throw Error('Invalid uniform file')
  const end=20+view.getUint32(12,true)
  const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,end)))
  const {accessors,bufferViews,nodes,meshes,skins,animations,asset}=doc
  const stream=i=>{
    const a=accessors[i],b=bufferViews[a.bufferView],type=streamTypes[a.componentType]
    return new type(bytes.buffer,bytes.byteOffset+end+8+(b.byteOffset||0)+(a.byteOffset||0),a.count*counts[a.type])
  }
  const lods=meshes.map(({primitives})=>{
    const {indices,attributes:a}=primitives[0]
    const position=stream(a.POSITION),color=stream(a.COLOR_0),colors=new Float32Array(position.length)
    for(let i=0,k=0;i<colors.length;i+=3,k+=4){
      for(let j=0;j<3;j++)colors[i+j]=srgb(color[k+j]/65535)
    }
    return {position,colors,indices:stream(indices),normals:stream(a.NORMAL),
      bones:stream(a.JOINTS_0),weights:stream(a.WEIGHTS_0),dyes:stream(a._KIT)}
  })
  // Bake object-space keyframes just once for all units. Parent joints are
  // stored before their children. All tracks in a clip have the same times.
  const {joints,inverseBindMatrices}=skins[0],bind=stream(inverseBindMatrices)
  const parents=new Int16Array(joints.length).fill(-1)
  const frames=joints.map(i=>{
    for(const k of nodes[i].children||[])parents[k]=i
    return new Matrix4()
  })
  const inverse=joints.map(i=>new Matrix4().fromArray(bind,i*16))
  const pos=new Vector3(),q=new Quaternion(),scale=new Vector3(1,1,1),result=new Matrix4()
  const size=joints.length*12,clips={}
  for(const {name,samplers,channels} of animations){
    const times=stream(samplers[0].input),data=new Float32Array(size*times.length)
    const tracks=joints.map(()=>({}))
    for(const {sampler,target} of channels)tracks[target.node][target.path]=stream(samplers[sampler].output)
    for(let frame=0;frame<times.length;frame++){
      for(const id of joints){
        const {translation,rotation}=tracks[id]
        if(translation)pos.fromArray(translation,frame*3)
        else pos.fromArray(nodes[id].translation)
        if(rotation)q.fromArray(rotation,frame*4)
        else q.identity()
        const matrix=frames[id].compose(pos,q,scale)
        if(parents[id]>=0)matrix.premultiply(frames[parents[id]])
        const m=result.multiplyMatrices(matrix,inverse[id]).elements
        const start=frame*size+id*12
        for(let j=0;j<12;j++)data[start+j]=m[order[j]]
      }
    }
    clips[name]={data,duration:times[times.length-1],length:times.length-1}
  }
  return {size,lods,clips,channels:asset.extras.channels,muzzle:asset.extras.muzzle,gun:joints.find(i=>nodes[i].name==='Carbine')}
}

export function sample(clip,phase,palette,weight=1){
  const {data,length}=clip
  const at=Math.min(length,Math.max(0,phase*length)),frame=Math.min(length-1,Math.floor(at))
  const mix=at-frame,low=frame*palette.length,high=low+palette.length
  for(let i=0;i<palette.length;i++){
    const x=data[low+i]
    const value=x+(data[high+i]-x)*mix
    palette[i]+=(value-palette[i])*weight
  }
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

// Alpha wears alpine woodland, Bravo pine and slate, the guards earth and charcoal.
export const markers=[0x62d6a9,0x59b9ff,0xee503a]
const patterns=[
  {},
  {camo:0x677468,pine:0x34443c,lichen:0x899780,bark:0x474939,moss:0x526453,strap:0x6e7563,pad:0x414d46,rig:0x516158,harness:0x46514a,rim:0x79856f,patch:0x122b43},
  {camo:0x927153,pine:0x524737,lichen:0xbc9f7e,bark:0x533c2e,moss:0x796755,strap:0x67615b,pad:0x3c3934,rig:0x494743,harness:0x3b3937,rim:0x877361,patch:0x381a18,glove:0x45403a}
]
export function dress(rig,level,side){
  const source=rig.lods[level],colors=source.colors.slice()
  const map=rig.channels.map(k=>k==='id'||k==='patch2'?markers[side]:patterns[side][k])
  for(let i=0,k=0;i<colors.length;i+=3,k+=4){
    const dye=map[source.dyes[k]]
    if(dye!==undefined){
      colors[i]=(dye>>16)/255
      colors[i+1]=(dye>>8&255)/255
      colors[i+2]=(dye&255)/255
    }
    // Apply the baked light once to each palette, preserving team IDs.
    // The unpackaged GLB has no lighting in the spare kit channel.
    if(dye===markers[side]||!source.dyes[k+1])continue
    const gain=source.dyes[k+1]/64
    colors[i]*=gain
    colors[i+1]*=gain
    colors[i+2]*=gain
  }
  return colors
}
