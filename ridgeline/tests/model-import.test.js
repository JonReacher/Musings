import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {inflateRawSync} from 'node:zlib'
import {convertItem,replacements} from '../tools/equipment.mjs'

// A small, self-contained, non-indexed triangle, with an optional moving
// magazine. Build it independently of the exporter used by the reference pack.
function fixture(edit=()=>{}){
  const vertices=new Float32Array([0,0,0, 1,0,0, 0,1,0])
  const doc={
    asset:{version:'2.0'},scene:0,scenes:[{nodes:[0,1]}],
    nodes:[{mesh:0,scale:[-1,1,1]},{name:'Magazine',translation:[0,.5,0],children:[2]},{mesh:0}],
    buffers:[{byteLength:vertices.byteLength}],
    bufferViews:[{buffer:0,byteLength:vertices.byteLength}],
    accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,1,0]}],
    meshes:[{primitives:[{attributes:{POSITION:0},material:0}]}],
    materials:[{pbrMetallicRoughness:{baseColorFactor:[.5,.8,.2,1],metallicFactor:.25,roughnessFactor:.72}}]
  }
  edit(doc)
  const json=JSON.stringify(doc),bytes=Buffer.from(json.padEnd((json.length+3)&~3,' '))
  const header=Buffer.alloc(20),bin=Buffer.alloc(8)
  header.write('glTF')
  header.writeUInt32LE(2,4)
  header.writeUInt32LE(28+bytes.length+vertices.byteLength,8)
  header.writeUInt32LE(bytes.length,12)
  header.write('JSON',16)
  bin.writeUInt32LE(vertices.byteLength,0)
  bin.write('BIN',4)
  return Buffer.concat([header,bytes,bin,Buffer.from(vertices.buffer)])
}

test('model import bakes reflections, material colors and magazine transforms into portable geometry',async()=>{
  const bytes=fixture()
  const {body,mag,grips}=await convertItem(bytes,'pdw')
  assert.deepEqual(grips,{})
  assert.deepEqual(body.index.array,[1,0,2])
  assert.equal(body.attributes.position.array[3],-1)
  assert.equal(mag.attributes.position.array[1],.5)
  assert.equal(body.attributes.normal.array[2],1)
  assert.ok(Math.abs(body.attributes.color.array[0]-.73536)<.0001)
  assert.ok(Math.abs(body.attributes.surface.array[0]-.72)<.0001)
  assert.equal(body.attributes.surface.array[1],.25)
  const tool=await convertItem(bytes,'heavyrocket')
  assert.equal(tool.mag,null)
  assert.equal(tool.body.index.array.length,6)
})

test('optional grip empties follow the model and magazine transforms without adding geometry',async()=>{
  const bytes=fixture(d=>{
    d.scenes[0].nodes.push(3)
    d.nodes[1].children.push(5)
    d.nodes.push(
      {translation:[.1,.2,0],rotation:[0,1,0,0],scale:[2,2,2],children:[4]},
      {name:'GripLeft',translation:[.05,0,.1],rotation:[1,0,0,0]},
      {name:'GripReload',translation:[0,-.1,-.4]}
    )
  })
  const {body,mag,grips}=await convertItem(bytes,'carbine')
  assert.deepEqual(Object.keys(grips).sort(),['GripLeft','GripReload'])
  assert.deepEqual(grips.GripLeft.slice(0,3),[0,.2,-.2])
  assert.equal(Math.abs(grips.GripLeft[5]),1)
  assert.equal(Math.hypot(...grips.GripLeft.slice(3)),1)
  assert.deepEqual(grips.GripReload,[0,.4,-.4,0,0,0,1])
  assert.equal(body.index.array.length,3)
  assert.equal(mag.index.array.length,3)
})

test('ambiguous or invalid grip markers give the artist a specific correction',async()=>{
  for(const [nodes,reason] of [
    [[{},{}],/Duplicate GripRight/],
    [[{mesh:0}],/GripRight must be an empty node/],
    [[{rotation:[0,0,0,0]}],/GripRight needs a unit rotation/],
    [[{scale:[1,0,1]}],/GripRight.*nonzero scale/],
    [[{translation:[null,.1,0]}],/GripRight.*translation/]
  ]){
    const bytes=fixture(d=>{
      for(const data of nodes)d.scenes[0].nodes.push(d.nodes.push({name:'GripRight',...data})-1)
    })
    await assert.rejects(convertItem(bytes,'sniper'),reason)
  }
})

test('model replacements are optional, deterministic and limited to known equipment IDs',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'ghost-commander-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  assert.equal(await replacements(dir),null)
  await writeFile(join(dir,'sniper.glb'),fixture(d=>{
    d.scenes[0].nodes.push(3)
    d.nodes.push({name:'GripRight',translation:[.005,-.2,-.3]})
  }))
  const files=await replacements(dir)
  assert.deepEqual(files,await replacements(dir))
  assert.deepEqual(Object.keys(files),['sniper'])
  const mesh=JSON.parse(inflateRawSync(Buffer.from(files.sniper,'base64')).toString())
  assert.deepEqual(mesh.mag.index.array,[0,1,2])
  assert.deepEqual(mesh.grips,{GripRight:[.005,-.2,-.3,0,0,0,1]})
  await writeFile(join(dir,'Sniper.glb'),fixture())
  await assert.rejects(replacements(dir),/Unknown equipment file Sniper.glb/)
})

test('unsupported GLB contents fail at build time with a specific correction',async()=>{
  await assert.rejects(convertItem(Buffer.from('glTF'),'carbine'),/binary glTF/)
  for(const [edit,reason] of [
    [d=>d.buffers[0].uri='other.bin',/embedded buffer/],
    [d=>d.images=[{}],/textures/],
    [d=>d.extensionsUsed=['EXT_meshopt_compression'],/uncompressed/],
    [d=>d.animations=[{}],/static triangle/],
    [d=>d.materials[0].alphaMode='BLEND',/opaque/],
    [d=>d.scenes[0].nodes=[1],/body mesh/]
  ])await assert.rejects(convertItem(fixture(edit),'carbine'),reason)
})

test('moving assemblies keep their own transforms and fold into unrelated equipment',async()=>{
  for(const [part,id] of [['Slide','g19'],['Bolt','mk22'],['Cylinder','grenade']]){
    const bytes=fixture(d=>{d.nodes[1].name=part})
    const assembly=await convertItem(bytes,id)
    assert.equal(assembly[part.toLowerCase()].attributes.position.array[1],.5)
    assert.equal(assembly.body.index.array.length,3)
    const fixed=await convertItem(bytes,'ammo')
    assert.equal(fixed[part.toLowerCase()],null)
    assert.equal(fixed.body.index.array.length,6)
  }
})
