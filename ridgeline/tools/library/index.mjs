// Audit the deliverable against the catalogs and give artists one index
// across the scenery, character and equipment export paths.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

function verify(bytes,entry,rig,filename){
  assert(bytes,'Missing '+filename)
  assert.equal(bytes.readUInt32LE(0),0x46546c67,filename)
  assert.equal(bytes.readUInt32LE(4),2,filename)
  assert.equal(bytes.readUInt32LE(8),bytes.length,filename)
  assert.equal(bytes.readUInt32LE(16),0x4e4f534a,filename)
  const doc=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  for(const item of [...doc.buffers,...(doc.images||[])])assert(!item.uri,'External asset in '+filename)
  assert.equal(doc.animations?.length||0,entry.clips?.length||0,filename)
  // Rig triangle counts cover the skinned mesh. Props selected by the
  // motion tracks (e.g. binoculars) are separate, normally hidden meshes.
  const meshes=rig?doc.nodes.filter(n=>n.skin!==undefined).map(n=>doc.meshes[n.mesh]):doc.meshes
  let triangles=0
  for(const mesh of meshes)for(const p of mesh.primitives){
    assert.equal(p.mode??4,4,filename)
    triangles+=doc.accessors[p.indices??p.attributes.POSITION].count/3
  }
  assert.equal(triangles,entry.triangles,filename)
  if(entry.bytes!==undefined)assert.equal(entry.bytes,bytes.length,filename)
}

const quote=v=>'"'+String(v).replaceAll('"','""')+'"'
export function indexModels(files){
  const rows=['Collection,Name,ID,Group,File,Triangles,Clips,Bytes,SHA-256']
  const paths=new Set()
  for(const [section,manifest] of [
    ['Scenery','Scenery/scenery.json'],['Characters','Characters/characters.json'],
    ['Equipment','Equipment/equipment.json'],['Attachments','Equipment/attachments.json']
  ]){
    const catalog=JSON.parse(files[manifest])
    for(const item of catalog.assets||catalog){
      const path=item.file?'Equipment/'+item.file:section+'/'+item.id+'.glb'
      assert(!paths.has(path),'Duplicate model '+path)
      paths.add(path)
      const bytes=files[path]
      verify(bytes,item,section==='Characters',path)
      const group=item.uniform||item.role||item.slot||(item.interior?'Interior':'Exterior')
      const digest=createHash('sha256').update(bytes).digest('hex')
      rows.push([section,item.name,item.id,group,path,item.triangles,item.clips?.length||'',bytes.length,digest].map(quote).join(','))
    }
  }
  assert.deepEqual(paths,new Set(Object.keys(files).filter(path=>path.endsWith('.glb'))))
  return {index:Buffer.from('\ufeff'+rows.join('\r\n')+'\r\n'),count:paths.size}
}
