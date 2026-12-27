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
  const bytes=new Uint8Array(await exporter.parseAsync(model,{binary:true}))
  const check=await convertItem(bytes,id)
  if((check.body.index.array.length+(check.mag?.index.array.length||0))!==triangles*3||
    !!check.mag!==!!model.getObjectByName('Magazine'))throw Error('Failed round trip for '+id)
  files[id+'.glb']=bytes
  const size=new T.Box3().setFromObject(model).getSize(new T.Vector3())
  manifest.push({id,name:WEAPONS[id]?.name||TOOLS[id]?.name||'Field knife',triangles,
    sizeMillimetresXYZ:size.toArray().map(n=>Math.round(n*1000)),...model.userData,magazine:!!check.mag})
}
files['equipment.json']=new TextEncoder().encode(JSON.stringify(manifest,null,2)+'\n')
files['README.md']=await readFile('assets/equipment/README.md')
for(const [name,data] of Object.entries(files))await writeFile(dir+'/'+name,data)
const archive='reports/Ghost-Commander-Equipment.zip'
await writeFile(archive,zipSync(files))
console.log('Exported and reimported '+ids.length+' equipment models in '+archive)
