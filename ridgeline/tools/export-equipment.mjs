// Produce editable reference meshes without bundling glTF exporters in game.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {zipSync} from 'fflate'
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {itemModel} from '../src/weapon-models.js'
import {WEAPONS,TOOLS} from '../src/kits.js'
import {ids,convertItem} from './equipment.mjs'

// The exporter uses the browser's Blob/FileReader path for binary output.
globalThis.FileReader??=class {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}

const dir='reports/equipment'
await mkdir(dir,{recursive:true})
const exporter=new GLTFExporter(),files={},manifest=[]
for(const id of ids){
  const model=itemModel(id,new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.4}))
  const c=new T.Color()
  let triangles=0
  model.traverse(node=>{
    const {geometry:g}=node
    triangles+=g.index.count/3
    const a=g.attributes.color
    for(let i=0;i<a.count;i++){
      c.fromBufferAttribute(a,i).convertSRGBToLinear()
      a.setXYZ(i,Math.min(c.r,1),Math.min(c.g,1),Math.min(c.b,1))
    }
    g.normalizeNormals()
  })
  // The nodes are the editable source of truth. Do not also put a stale
  // copy of the coordinates in glTF extras after the artist moves them.
  const {grips={},...metadata}=model.userData
  model.userData=metadata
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
  if((check.body.index.array.length+(check.mag?.index.array.length||0))!==triangles*3||
    !!check.mag!==!!mag)throw Error('Failed round trip for '+id)
  for(const [name,pose] of Object.entries(grips)){
    const read=check.grips[name]
    if(!read||new T.Vector3().fromArray(read).distanceTo(new T.Vector3().fromArray(pose))>1e-6||
      new T.Quaternion().fromArray(read,3).angleTo(new T.Quaternion().fromArray(pose,3).normalize())>1e-6)
      throw Error('Failed round trip for '+id+' '+name)
  }
  files[id+'.glb']=bytes
  const size=new T.Box3().setFromObject(model).getSize(new T.Vector3())
  manifest.push({id,name:WEAPONS[id]?.name||TOOLS[id]?.name||'Field knife',triangles,
    sizeMillimetresXYZ:size.toArray().map(n=>Math.round(n*1000)),...metadata,grips,magazine:!!check.mag})
}
files['equipment.json']=new TextEncoder().encode(JSON.stringify(manifest,null,2)+'\n')
files['README.md']=await readFile('assets/equipment/README.md')
for(const [name,data] of Object.entries(files))await writeFile(dir+'/'+name,data)
const archive='reports/Ghost-Commander-Equipment.zip'
await writeFile(archive,zipSync(files))
console.log('Exported and reimported '+ids.length+' equipment models in '+archive)
