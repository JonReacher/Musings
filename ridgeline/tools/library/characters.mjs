// Rebuild portable field rigs from the shipped glTF bind pose, game loadouts,
// selected uniforms and original motion tracks.
import {readFile} from 'node:fs/promises'
import {decodeUniform,dress,fabric,dressCartel} from '../../src/rig.js'
import {fieldRigs} from '../../src/field-weapons.js'
import {ARMORY} from '../../src/arsenal.js'
import {tailor} from '../../src/high/gear.js'
import assert from 'node:assert/strict'

const actors=[
  ['alpha','Alpha',0,'carbine'],
  ['bravo','Bravo',1,'hk416'],
  ['guard','Alpine guard',2,'ak47'],
  ['lookout','Siesta lookout',2,'svd','lookout'],
  ['patrol','Siesta patrol',2,'aks','patrol'],
  ['sentry','Siesta guard',2,'ak74','guard'],
  ['scout','Rescued scout',3]
]
const bytes=await readFile('assets/alpine-soldier.glb')
const end=20+bytes.readUInt32LE(12)
const original=JSON.parse(bytes.toString('utf8',20,end)),bin=bytes.subarray(end+8)
const base=decodeUniform(bytes,{shared:false})
const swatches=['Woodland','Spruce','Russet','Complexion','Woven webbing','Canvas','Coating']
const linear=c=>Math.max(0,Math.min(1,c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)))
const block=(b,p=0)=>Buffer.concat([b,Buffer.alloc((-b.length)&3,p)])
const buffer=b=>Buffer.from(b.buffer,b.byteOffset,b.byteLength)
const typeID={Uint8Array:5121,Uint16Array:5123,Float32Array:5126}
const widths={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}
function createRig([id,name,side,gun,role],pages,high,select){
  const active=ARMORY[gun],stowed=side<2?ARMORY.m17:null
  const rig=select(active,stowed),body=rig.lods[0],scout=side===3
  const colors=dress(rig,0,side),grain=fabric(rig,0,side)
  if(role)dressCartel(rig,0,role,colors,grain)
  if(high)tailor(rig.channels,body,colors)
  const info={id,name,uniform:role||id,primary:active?.name||null,secondary:stowed?.name||null,triangles:body.indices.length/3}
  const doc={
    asset:{version:'2.0',generator:'Ghost Commander · '+(high?'High':'Basic')+' field rig',copyright:original.asset.copyright},
    scene:0,scenes:[],nodes:[],meshes:[],skins:[],animations:[],materials:[],textures:[],images:[],
    accessors:[],bufferViews:[],buffers:[{byteLength:0}],extras:{quality:high?'High':'Basic',...info}
  }
  const chunks=[],copied=new Map(),materialIndex=new Map()
  function view(data,target){
    const b=doc.buffers[0],aligned=block(data)
    const id=doc.bufferViews.push({buffer:0,byteOffset:b.byteLength,byteLength:data.length,target})-1
    b.byteLength+=aligned.length;chunks.push(aligned)
    return id
  }
  function accessor(arr,type,normalized,range){
    const a={bufferView:view(buffer(arr),type==='SCALAR'?34963:34962),componentType:typeID[arr.constructor.name],
      count:arr.length/widths[type],type,normalized:normalized||undefined,...range}
    assert(a.componentType&&Number.isInteger(a.count))
    return doc.accessors.push(a)-1
  }
  // Motion curves and inverse bind matrices remain byte-for-byte intact.
  function copy(i){
    if(copied.has(i))return copied.get(i)
    const a=original.accessors[i],v=original.bufferViews[a.bufferView]
    const o=v.byteOffset||0
    assert(!v.byteStride)
    const j=doc.accessors.push({...a,bufferView:view(bin.subarray(o,o+v.byteLength))})-1
    copied.set(i,j);return j
  }
  function use(page){
    if(materialIndex.has(page))return materialIndex.get(page)
    const pbrMetallicRoughness={metallicFactor:page===6?.22:0,roughnessFactor:page===6?.58:.82}
    if(page>=0){
      assert(pages[page])
      const source=doc.images.push({name:swatches[page],mimeType:'image/png',bufferView:view(pages[page])})-1
      pbrMetallicRoughness.baseColorTexture={index:doc.textures.push({source})-1}
    }
    const index=doc.materials.push({name:swatches[page]||'Trim',doubleSided:true,pbrMetallicRoughness})-1
    materialIndex.set(page,index)
    return index
  }
  // Keep original vertex numbering, but split the index stream per fabric.
  // Components need four-byte alignment in glTF, including normalised colour.
  function mesh(name,m,color,f,skinned=false){
    const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x)
    const normal=m.normals.slice(),rgba=new Uint16Array(color.length/3*4),uv=new Float32Array(color.length/3*2)
    const byMaterial=new Map()
    for(let i=0,t=0;i<color.length;i+=3,t+=2){
      const r=Math.hypot(normal[i],normal[i+1],normal[i+2])
      if(!r)normal[i+1]=1
      for(let c=0;c<3;c++){
        const v=m.position[i+c]
        min[c]=Math.min(v,min[c]);max[c]=Math.max(v,max[c])
        normal[i+c]/=r||1
        rgba[t*2+c]=Math.round(65535*linear(color[i+c]))
      }
      rgba[t*2+3]=65535
      uv[t]=f[i];uv[t+1]=f[i+1]
    }
    const a={POSITION:accessor(m.position,'VEC3',false,{min,max}),NORMAL:accessor(normal,'VEC3'),COLOR_0:accessor(rgba,'VEC4',true)}
    if(skinned){
      const joints=m.bones.slice()
      for(let i=0;i<joints.length;i++){
        if(!m.weights[i])joints[i]=0
        assert(joints[i]<skin.joints.length)
      }
      a.JOINTS_0=accessor(joints,'VEC4')
      a.WEIGHTS_0=accessor(m.weights,'VEC4',true)
    }
    for(let i=0;i<m.indices.length;i+=3){
      const [u,v,w]=m.indices.subarray(i,i+3),page=f[u*3+2]
      assert(f[v*3+2]===page&&f[w*3+2]===page)
      if(!byMaterial.has(page))byMaterial.set(page,[])
      byMaterial.get(page).push(u,v,w)
    }
    const tex=[...byMaterial.keys()].some(page=>page>=0)?accessor(uv,'VEC2'):undefined
    const primitives=Array.from(byMaterial,([page,list])=>({
      attributes:{...a,TEXCOORD_0:page>=0?tex:undefined},indices:accessor(new Uint16Array(list),'SCALAR'),material:use(page)
    }))
    return doc.meshes.push({name,primitives})-1
  }
  const skin=original.skins[scout?1:0]
  // Preserve the joint order used by the renderer, including the carbine
  // and magazine. Follow the active scene for rigid props such as the
  // sheath. The source's optional lower-detail siblings stay out.
  const scene=original.scenes[scout?1:0]
  const included=new Set(skin.joints)
  function visit(i){
    included.add(i)
    for(const j of original.nodes[i].children||[])visit(j)
  }
  for(const i of scene.nodes)visit(i)
  const ids=[...included].sort((a,b)=>a-b)
  const remap=i=>{const index=ids.indexOf(i);assert(index>=0);return index}
  for(const origin of ids){
    const {name:nodeName,children,rotation,translation,scale,skin:binding,mesh:index}=original.nodes[origin]
    const node={name:nodeName,children:children?.map(remap),rotation,translation,scale}
    if(binding!==undefined){
      node.name=name;node.skin=0;node.mesh=mesh(name,body,colors,grain,true)
    }else if(index!==undefined){
      const prop=base.props[nodeName]
      node.mesh=mesh(nodeName,prop,prop.colors,fabric({lods:[prop]},0,side))
    }
    doc.nodes.push(node)
  }
  doc.skins.push({name:skin.name,skeleton:remap(skin.skeleton),joints:skin.joints.map(remap),inverseBindMatrices:copy(skin.inverseBindMatrices)})
  doc.scenes.push({name,nodes:scene.nodes.map(remap)})
  for(const clip of original.animations){
    if(!ids.includes(clip.channels[0].target.node))continue
    const channels=clip.channels.map(({target,sampler})=>({sampler,target:{node:remap(target.node),path:target.path}}))
    const samplers=clip.samplers.map(s=>({...s,input:copy(s.input),output:copy(s.output)}))
    doc.animations.push({name:clip.name,channels,samplers})
  }
  const json=block(Buffer.from(JSON.stringify(doc)),32),binary=Buffer.concat(chunks)
  const header=Buffer.alloc(20),data=Buffer.alloc(8)
  header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.byteLength+binary.byteLength,8)
  header.writeUInt32LE(json.byteLength,12);header.write('JSON',16)
  data.writeUInt32LE(binary.byteLength);data.write('BIN\0',4)
  return {glb:Buffer.concat([header,json,data,binary]),info}
}

export async function characters(page,high,save){
  const select=fieldRigs(base,high)
  const encoded=await page.evaluate(args=>stage.swatches(args),[buffer(base.atlas).toString('base64'),high])
  const pages=encoded.map(s=>Buffer.from(s,'base64'))
  const assets=[]
  for(const actor of actors){
    const {info,glb}=createRig(actor,pages,high,select)
    const {preview,triangles,bones,clips}=await page.evaluate(args=>stage.inspect(args),[glb.toString('base64'),info.id])
    assert.equal(triangles,info.triangles)
    assert.equal(bones,original.skins[0].joints.length)
    assert.equal(clips.length,info.id==='scout'?4:13)
    save(info.id,glb,preview)
    assets.push({...info,bones,clips,bytes:glb.length})
  }
  return assets
}
