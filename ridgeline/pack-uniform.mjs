// The bundled game solves poses live. Leave the baked viewer animations
// in the downloadable GLB, and use their place in the embedded copy for
// a leaner index stream for close-up characters on the laptop renderer.
import {MeshoptSimplifier} from 'meshoptimizer'
import {decodeUniform,geometryStreams} from './src/rig.js'

// Adjacent vertex attributes and indices often change by only a few
// low bits. Separate the byte lanes and store differences modulo 256
// so deflate can compress them without quantizing or changing the GLB.
export function filterUniform(bytes){
  const end=20+bytes.readUInt32LE(12),doc=JSON.parse(bytes.toString('utf8',20,end))
  const output=Buffer.from(bytes)
  geometryStreams(doc,({byteOffset=0,byteLength},stride)=>{
    if(!Number.isInteger(stride)||stride<=0)throw Error('Invalid uniform stride')
    const start=end+8+byteOffset
    let k=start
    for(let c=0;c<stride;c++){
      let last=0
      for(let i=start+c;i<start+byteLength;i+=stride){
        output[k++]=bytes[i]-last
        last=bytes[i]
      }
    }
  })
  return output
}

async function laptopIndices(rig){
  await MeshoptSimplifier.ready
  const {position,normals,indices,dyes,bones}=rig.lods[0]
  const points=position.slice(),locked=new Uint8Array(points.length/3)
  // The error is in metres. Give eyes and faces a tighter tolerance than
  // cloth folds and pack hardware. Do not simplify across garment edges,
  // the eyelids, or the thin panels carrying badges and the watch face.
  for(let i=0;i<locked.length;i++){
    const channel=rig.channels[dyes[i*4]]
    const j=i*3,y=points[j+1]
    // Preserve the laces, knee rivets, shoulder piping and raised edges
    // of the headset when the surrounding cloth is simplified.
    const fine=channel==='iron'||channel==='rim'||(channel==='dark'&&y<.22)||(channel==='gun'&&y<.6)
    const factor=channel==='face'?11:channel==='skin'?4:fine?2.15:
      channel==='glove'?2:channel==='boot'||channel==='ceramic'||y>1.6?1.48:1
    if(channel==='decal'||channel==='eye'||(channel==='seam'&&points[j+1]>1.6)||
        (channel==='face'&&Math.abs(points[j+1]-1.724)<.009&&
        Math.abs(Math.abs(points[j])-.0335)<.014&&points[j+2]<-.122))locked[i]=1
    for(let k=0;k<3;k++)points[j+k]*=factor
  }
  const [simple]=MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(indices),points,3,
    normals,3,[.063,.063,.063],locked,Math.ceil(indices.length/12)*3,.006,['ErrorAbsolute','LockBorder'])
  // Typical outside-in order. Test depth against the weapon, webbing
  // and limb guards before shading the fabric under them. Keep one draw.
  const cloth=new Set(['camo','trousers','cloth','skin','face','boot','glove'])
  const order=[[],[],[],[]]
  for(let k=0;k<simple.length;k+=3){
    const i=simple[k],joint=bones[i*4],type=rig.channels[dyes[i*4]]
    const layer=joint===22||joint===23||type==='decal'?0:cloth.has(type)?3:joint>=6?1:2
    order[layer].push(i,simple[k+1],simple[k+2])
  }
  return Uint16Array.from(order.flat())
}

export async function packUniform(bytes){
  const source=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const end=20+source.readUInt32LE(12),doc=JSON.parse(source.toString('utf8',20,end))
  const {animations,accessors,bufferViews,meshes}=doc
  // The exporter appends animation streams last. Fail loudly if that
  // layout changes instead of truncating any referenced mesh data.
  const first=Math.min(...animations.flatMap(a=>a.samplers.flatMap(s=>[s.input,s.output])))
  const view=accessors[first].bufferView
  const used=[...doc.skins.map(s=>s.inverseBindMatrices),
    ...meshes.flatMap(m=>m.primitives.flatMap(p=>[p.indices,...Object.values(p.attributes)]))]
  if(used.some(i=>i>=first||accessors[i].bufferView>=view)||doc.images.some(im=>im.bufferView>=view))
    throw Error('Animation streams must follow the uniform')
  const rig=decodeUniform(bytes)
  delete doc.animations
  accessors.length=first
  const length=bufferViews[view].byteOffset
  bufferViews.length=view
  const payload=[source.subarray(end+8,end+8+length)]
  let size=length
  for(const [i,suit] of [[0,rig],[3,rig.scout]]){
    const index=await laptopIndices(suit)
    meshes[i].extras={laptop:bufferViews.length}
    bufferViews.push({buffer:0,byteOffset:size,byteLength:index.byteLength})
    payload.push(Buffer.from(index.buffer))
    size+=index.byteLength
    if(size%4){payload.push(Buffer.alloc(2));size+=2}
  }
  doc.buffers[0].byteLength=size
  const json=Buffer.from(JSON.stringify(doc)),padded=(json.length+3)&~3
  const header=Buffer.alloc(28+padded,32)
  source.copy(header,0,0,20)
  header.writeUInt32LE(header.length+size,8)
  header.writeUInt32LE(padded,12)
  json.copy(header,20)
  header.writeUInt32LE(size,padded+20)
  header.writeUInt32LE(0x004e4942,padded+24)
  return Buffer.concat([header,...payload])
}
