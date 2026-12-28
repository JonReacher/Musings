// Optional GLB overrides are converted at build time. The game only needs
// the same indexed meshes that its procedural items and CPU renderer use.
import {readdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {deflateRawSync} from 'node:zlib'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {TOOLS} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'

export const ids=[...Object.keys(ARMORY),...Object.keys(TOOLS),'knife','6kh5']
const gripNames=new Set(['GripLeft','GripRight','GripReload'])

// Convert the marker to the same model frame as the baked mesh. Keep
// only its orientation and origin. A scaled parent never scales a glove.
function gripPose(node,def){
  if(def.mesh!=null||def.camera!=null||node.isLight||node.children.length)
    throw Error(def.name+' must be an empty node without children.')
  for(const [field,n] of [['translation',3],['rotation',4],['scale',3],['matrix',16]]){
    const values=def[field]
    if(values!==undefined&&(!Array.isArray(values)||values.length!==n||!values.every(Number.isFinite)))
      throw Error(def.name+' has invalid '+field+'.')
  }
  if(def.rotation&&Math.abs(Math.hypot(...def.rotation)-1)>.0001)
    throw Error(def.name+' needs a unit rotation quaternion.')
  const p=new T.Vector3(),q=new T.Quaternion()
  node.matrixWorld.decompose(p,q,new T.Vector3())
  const pose=[...p.toArray(),...q.normalize().toArray()]
  if(!node.matrixWorld.determinant()||!pose.every(Number.isFinite))
    throw Error(def.name+' needs a finite transform with nonzero scale.')
  return pose
}

function geometry(mesh){
  const {material,matrixWorld}=mesh,src=mesh.geometry.clone()
  if(material.transparent||material.alphaTest||material.opacity<1)throw Error('Use opaque materials.')
  if(!src.index)src.setIndex(Array.from({length:src.attributes.position.count},(_,i)=>i))
  if(!src.attributes.normal)src.computeVertexNormals()
  src.applyMatrix4(matrixWorld)
  const {position,normal,color,_surface}=src.attributes
  const g=new T.BufferGeometry(),paint=[],surface=[],c=new T.Color()
  for(let i=0;i<position.count;i++){
    if(color?.itemSize===4&&color.getW(i)<1)throw Error('Use opaque vertex colors.')
    if(color)c.fromBufferAttribute(color,i)
    else c.setRGB(1,1,1)
    c.multiply(material.color).convertLinearToSRGB()
    paint.push(c.r,c.g,c.b)
    surface.push(_surface?.getX(i)??material.roughness??.5,_surface?.getY(i)??material.metalness??0)
  }
  // Reflected objects need their triangle winding corrected once the
  // scene transform has been baked into the vertex positions.
  if(matrixWorld.determinant()<0)for(let i=0;i<src.index.count;i+=3){
    const a=src.index.getX(i)
    src.index.setX(i,src.index.getX(i+1))
    src.index.setX(i+1,a)
  }
  g.setIndex(src.index)
  for(const [id,attr] of Object.entries({position,normal})){
    const values=new Float32Array(attr.count*3),v=new T.Vector3()
    for(let i=0;i<attr.count;i++)v.fromBufferAttribute(attr,i).toArray(values,i*3)
    g.setAttribute(id,new T.BufferAttribute(values,3))
  }
  g.setAttribute('color',new T.Float32BufferAttribute(paint,3))
  g.setAttribute('surface',new T.Float32BufferAttribute(surface,2))
  if(Object.values(g.attributes).some(a=>a.count!==position.count||!a.array.every(Number.isFinite))||
    !src.index.count||src.index.count%3||src.index.array.some(i=>i>=position.count))throw Error('Invalid mesh data.')
  return g
}

export async function convertItem(bytes,id){
  const file=Buffer.from(bytes)
  if(file.length<20||file.toString('ascii',0,4)!=='glTF'||file.readUInt32LE(4)!==2||
    file.readUInt32LE(8)!==file.length)throw Error('Expected a binary glTF 2.0 file.')
  const doc=JSON.parse(file.toString('utf8',20,20+file.readUInt32LE(12)))
  if(doc.buffers?.length!==1||doc.buffers[0].uri||doc.images?.length||doc.textures?.length)
    throw Error('Use one embedded buffer. Bake textures into vertex colors or use flat material colors.')
  if(doc.extensionsUsed?.some(k=>k==='KHR_draco_mesh_compression'||k==='EXT_meshopt_compression'))
    throw Error('Export uncompressed geometry.')
  if(doc.skins?.length||doc.animations?.length||doc.meshes?.some(m=>m.primitives.some(p=>p.targets||p.mode!=null&&p.mode!==4)))
    throw Error('Export static triangle meshes without a rig, animations or shape keys.')
  const {scene,parser}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
  scene.updateMatrixWorld()
  const body=[],grips={}
  const moving={Magazine:[],Bolt:[],Slide:[],Cylinder:[]}
  scene.traverseVisible(node=>{
    // GLTFLoader appends suffixes to duplicate names. Check the authored
    // name so an ambiguous grip fails the build instead of silently winning.
    const def=doc.nodes?.[parser.associations.get(node)?.nodes]
    if(gripNames.has(def?.name)){
      if(Object.hasOwn(grips,def.name))throw Error('Duplicate '+def.name+' marker.')
      grips[def.name]=gripPose(node,def)
      return
    }
    if(!node.isMesh)return
    if(node.isInstancedMesh)throw Error('Apply instances before export.')
    let part=node
    while(part&&!Object.hasOwn(moving,part.name))part=part.parent
    const animated=part?.name==='Cylinder'?id==='grenade':part&&Object.hasOwn(ARMORY,id)
    const group=animated?moving[part.name]:body
    group.push(geometry(node))
  })
  if(!body.length)throw Error('The model needs a visible body mesh.')
  // Only data is needed. Excluding random Three.js UUIDs keeps builds stable.
  const merge=parts=>parts.length?mergeGeometries(parts).toJSON().data:null
  return {body:merge(body),mag:merge(moving.Magazine),bolt:merge(moving.Bolt),
    slide:merge(moving.Slide),cylinder:merge(moving.Cylinder),grips}
}

export async function replacements(dir='assets/equipment'){
  const entries={}
  for(const name of (await readdir(dir)).sort()){
    if(!/\.glb$/i.test(name))continue
    const id=name.slice(0,-4)
    if(!ids.includes(id)||name!==id+'.glb')throw Error('Unknown equipment file '+name+'. See '+dir+'/README.md.')
    try{
      const mesh=await convertItem(await readFile(join(dir,name)),id)
      entries[id]=deflateRawSync(JSON.stringify(mesh),{level:9}).toString('base64')
    }catch(error){throw Error(name+'  /  '+error.message)}
  }
  return Object.keys(entries).length?entries:null
}
