// Produce editable glTF references in Node. Browser builds omit the exporter.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {dirname} from 'node:path'
import {zipSync} from 'fflate'
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {attachmentModel,equipmentReference} from '../src/weapon-models.js'
import {ARMORY,PARTS,configure,partLabel} from '../src/arsenal.js'
import {TOOLS} from '../src/kits.js'
import {ids,convertItem} from './equipment.mjs'
import {exportRequest} from './equipment-build.mjs'
import {paintPlugin} from './equipment-texture.mjs'
import {coatingPage} from '../src/weapons/coating.js'

// The exporter uses the browser's Blob/FileReader path for binary output.
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}

const args=process.argv.slice(2)
const high=args[0]==='--high'
if(high)args.shift()
const dir=high?'reports/equipment-high':'reports/equipment'
const exporter=new GLTFExporter(),files={},manifest=[],items=[]
const material=new T.MeshBasicMaterial(),palette=new Map()
material.userData.highAssets=high
const text=object=>new TextEncoder().encode(JSON.stringify(object,null,2)+'\n')
const motion={Magazine:'mag',Slide:'slide',Bolt:'bolt',Cylinder:'cylinder'}

// Standard material properties make metal, glass, rubber and wood distinct
// in other viewers. The unquantized per-vertex surface channel is retained
// as well, so a game round trip doesn't lose any of the authored response.
function withMaterials(source,finish){
  const group=new T.Group(),g=source.geometry,buckets=new Map()
  group.name=source.name
  group.userData=source.userData
  const {surface,color,grain}=g.attributes
  const c=new T.Color()
  for(let i=0;i<g.index.count;i+=3){
    const v=g.index.getX(i)
    const rough=Math.round(surface.getX(v)*8),metal=Math.round(surface.getY(v)*8)
    const painted=grain?.getZ(v)===coatingPage
    const key=rough*10+metal+(painted?(finish==='desert'?200:100):0)
    if(!palette.has(key)){
      const m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough/8,metalness:metal/8})
      m.name='R'+rough+'-M'+metal
      if(painted){
        m.userData.coating=finish
        if(high)m.userData.highAssets=true
        m.name+='-'+finish
      }
      palette.set(key,m)
    }
    if(!buckets.has(key))buckets.set(key,{vertices:new Map(),indices:[]})
    const {vertices,indices}=buckets.get(key)
    for(let j=i;j<i+3;j++){
      const id=g.index.getX(j)
      if(!vertices.has(id))vertices.set(id,vertices.size)
      indices.push(vertices.get(id))
    }
  }
  for(let i=0;i<color.count;i++){
    c.fromBufferAttribute(color,i).convertSRGBToLinear()
    color.setXYZ(i,Math.min(c.r,1),Math.min(c.g,1),Math.min(c.b,1))
  }
  g.normalizeNormals()
  for(const [key,{vertices,indices}] of buckets){
    const out=new T.BufferGeometry()
    out.setIndex(indices)
    for(const [name,attr] of Object.entries(g.attributes)){
      const a=new T.BufferAttribute(new Float32Array(vertices.size*attr.itemSize),attr.itemSize)
      for(const [prev,next] of vertices)a.copyAt(next,attr,prev)
      out.setAttribute(name,a)
    }
    if(palette.get(key).userData.coating){
      const uv=new T.BufferAttribute(new Float32Array(vertices.size*2),2)
      for(const [prev,next] of vertices)uv.setXY(next,grain.getX(prev),
        grain.getY(prev)*2-(finish==='desert'?1:0))
      out.setAttribute('uv',uv)
    }
    const part=new T.Mesh(out,palette.get(key))
    part.name=source.name+'-'+part.material.name
    group.add(part)
  }
  for(const child of source.children)group.add(withMaterials(child,finish))
  return group
}
function blockCount(g){return g?.index.array.length/3||0}
async function exportItem(source,id,file){
  // Named empties are the authoritative grip transforms after editing.
  const {grips={},...metadata}=source.userData
  source.userData=metadata
  const finish=metadata.slots?.finish
  const model=withMaterials(source,finish)
  const counts={body:0,mag:0,slide:0,bolt:0,cylinder:0}
  model.traverse(node=>{
    if(!node.isMesh)return
    let part=node.parent
    while(part&&!Object.hasOwn(motion,part.name))part=part.parent
    counts[part?motion[part.name]:'body']+=node.geometry.index.count/3
  })
  const mag=model.getObjectByName('Magazine')
  for(const [name,pose] of Object.entries(grips)){
    const marker=new T.Object3D()
    marker.name=name
    marker.position.fromArray(pose)
    marker.quaternion.fromArray(pose,3)
    const parent=name==='GripReload'&&mag?mag:model
    parent.attach(marker)
  }
  const bytes=new Uint8Array(await exporter.parseAsync(model,{binary:true}))
  const check=await convertItem(bytes,id)
  for(const [part,faces] of Object.entries(counts)){
    if(blockCount(check[part])!==faces)throw Error('Failed round trip for '+file+' '+part)
  }
  for(const [name,pose] of Object.entries(grips)){
    const read=check.grips[name]
    if(!read||new T.Vector3().fromArray(read).distanceTo(new T.Vector3().fromArray(pose))>1e-6||
      new T.Quaternion().fromArray(read,3).angleTo(new T.Quaternion().fromArray(pose,3).normalize())>1e-6)
      throw Error('Failed round trip for '+file+' '+name)
  }
  // The override importer accepts plain vertex-colored meshes. Verify that
  // geometry first, then add the embedded atlas for external 3D editors.
  if(finish==='desert'||finish==='woodland'){
    const painted=new GLTFExporter().register(paintPlugin)
    files[file]=new Uint8Array(await painted.parseAsync(model,{binary:true}))
  }else files[file]=bytes
  const size=new T.Box3().setFromObject(model).getSize(new T.Vector3())
  const triangles=Object.values(counts).reduce((a,b)=>a+b,0)
  return {file,triangles,sizeMillimetresXYZ:size.toArray().map(n=>Math.round(n*1000)),
    ...metadata,grips,magazine:!!mag,parts:model.children.filter(x=>x.isGroup).map(x=>x.name)}
}
async function exportBuild({gun,labels}){
  const file=gun.key+'.glb',folder=high?'reports/builds-high/':'reports/builds/'
  const model=equipmentReference(gun,material)
  Object.assign(model.userData,{buildKey:gun.key,slots:gun.slots})
  const info=await exportItem(model,gun.id,file)
  await mkdir(folder,{recursive:true})
  await writeFile(folder+file,files[file])
  await writeFile(folder+gun.key+'.json',text({id:gun.id,name:gun.name,role:gun.role,labels,...info}))
  console.log('Exported '+gun.name+' to '+folder+file+' ('+info.triangles+' triangles)')
}

async function exportLibrary(){
  for(const id of ids){
    const gun=ARMORY[id]
    const info=await exportItem(equipmentReference(id,material),id,id+'.glb')
    manifest.push({id,name:gun?.name||TOOLS[id]?.name||(id==='knife'?'OKC-3S':'6Kh5'),role:gun?.role||(id==='6kh5'?'guard':'equipment'),
      issue:gun?.slots,compatible:gun?.compatible,...info})
  }
  // One detached studio model per accessory type, and the actual compatible
  // magazine variations for each platform. Their pivots are centred for use
  // in a design tool. The assembled files above retain the mounted positions.
  for(const slot of ['optic','muzzle','under','rail','feed']){
    for(const id of Object.keys(PARTS[slot])){
      const platforms=Object.values(ARMORY).filter(w=>w.compatible[slot].includes(id))
      const feed=slot==='feed'
      for(const base of feed?platforms:platforms.slice(0,1)){
        const gun=configure(base.id,{[slot]:id})
        const piece=attachmentModel(gun,slot,material)
        if(!piece)continue
        const file='attachments/'+slot+'/'+(feed?base.id+'-':'')+id+'.glb'
        const info=await exportItem(piece,base.id,file)
        const [name,description]=partLabel(gun,slot,id)
        items.push({slot,id,name,description,platforms:feed?[base.id]:platforms.map(w=>w.id),
          file,triangles:info.triangles,sizeMillimetresXYZ:info.sizeMillimetresXYZ})
      }
    }
  }
  files['equipment.json']=text(manifest)
  files['attachments.json']=text(items)
  files['README.md']=await readFile('assets/equipment/README.md')
  for(const [name,data] of Object.entries(files)){
    await mkdir(dirname(dir+'/'+name),{recursive:true})
    await writeFile(dir+'/'+name,data)
  }
  const archive=high?'reports/Ghost-Commander-Equipment-High.zip':'reports/Ghost-Commander-Equipment.zip'
  await writeFile(archive,zipSync(files))
  console.log('Exported and reimported '+ids.length+' equipment models and '+items.length+' attachments in '+archive)
}

try{
  const request=exportRequest(args)
  if(!request)await exportLibrary()
  else if(request.list)console.log(request.list)
  else await exportBuild(request)
}catch(error){
  console.error(error.message)
  process.exitCode=1
}
