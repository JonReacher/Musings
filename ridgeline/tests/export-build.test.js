import test from 'node:test'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {mkdtemp,readFile,readdir,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {promisify} from 'node:util'
import {crc32,inflateSync} from 'node:zlib'
import {ARMORY,SLOTS,configure} from '../src/arsenal.js'
import {presets} from '../src/armory-details.js'
import {coatingMap} from '../src/weapons/coating.js'
import {exportRequest} from '../tools/equipment-build.mjs'
import {paintImage} from '../tools/equipment-texture.mjs'

test('the build exporter accepts every catalog entry, issue preset and compatible part',()=>{
  assert.equal(exportRequest([]),null)
  const roster=exportRequest(['--list']).list
  for(const base of Object.values(ARMORY)){
    assert(roster.includes(base.name))
    const list=exportRequest(['--list',base.id]).list
    assert(list.includes(base.key))
    assert.equal(exportRequest(['--build',base.id]).gun,base)
    if(base.role!=='guard')for(const p of presets(base)){
      assert(list.includes(p.name))
      assert.equal(exportRequest(['--build',base.id,'preset='+p.id]).gun.key,p.gun.key)
    }
    for(const s of SLOTS)for(const id of base.compatible[s]){
      const {gun}=exportRequest(['--build',base.id,s+'='+id])
      assert.equal(gun,configure(base.id,{[s]:id}))
      assert.equal(exportRequest(['--build',gun.key]).gun,gun)
    }
  }
  const {gun}=exportRequest(['--build','lmg','optic=exps','preset=patrol','feed=box'])
  assert.equal(gun.slots.optic,'exps')
  assert.equal(gun.slots.finish,'woodland')
  assert.equal(gun.mag,200)
})

test('invalid export requests are rejected before writing files',()=>{
  for(const args of [
    ['--list','carbine','extra'],['--build'],['--build','../../file'],
    ['--build','__proto__'],['--build','constructor'],['--build','m17','muzzle=../../x'],
    ['--build','ak47','preset=patrol'],['--build','mk18','preset=patrol','preset=entry'],
    ['--build','m1014','feed=extended'],['--build','sniper','optic=iron'],['--build','lmg','optic='],
    ['--build','carbine','rail=ngal','rail=peq'],['--build','carbine','barrel=none'],
    ['--build','m17','__proto__=name'],['--build','m17','optic=rmr='],['--output','anything']
  ])assert.throws(()=>exportRequest(args),args.join(' '))
})

test('each embedded pattern matches every pixel in its half of the game atlas',()=>{
  const atlas=coatingMap()
  for(const [n,finish] of ['woodland','desert'].entries()){
    const png=paintImage(finish)
    assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
    const chunks={}
    for(let i=8;i<png.length;){
      const size=png.readUInt32BE(i)
      const end=i+size+8
      const name=png.toString('ascii',i+4,i+8)
      assert.equal(crc32(png.subarray(i+4,end)),png.readUInt32BE(end))
      chunks[name]=png.subarray(i+8,end)
      i=end+4
    }
    const header=chunks.IHDR,w=header.readUInt32BE(0),h=header.readUInt32BE(4)
    assert.deepEqual([w,h,header[8],header[9]],[512,256,8,2])
    const rgb=inflateSync(chunks.IDAT)
    assert.equal(rgb.length,h*(w*3+1))
    let j=0
    for(let y=0;y<h;y++){
      assert.equal(rgb[j++],1)
      for(let x=0;x<w;x++)for(let c=0;c<3;c++,j++){
        if(x)rgb[j]=(rgb[j]+rgb[j-3])&255
        assert.equal(rgb[j],atlas[((y+n*h)*w+x)*4+c])
      }
    }
  }
})

test('a configured GLB has named groups, registered UVs, a single embedded image and the saved key',async t=>{
  const cwd=await mkdtemp(join(tmpdir(),'gc-export-'))
  t.after(()=>rm(cwd,{recursive:true,force:true}))
  const script=fileURLToPath(new URL('../tools/export-equipment.mjs',import.meta.url))
  const model=configure('mk18',{optic:'t2pair',muzzle:'rc2',rail:'ngal',feed:'fast',under:'vertical',finish:'desert'})
  await promisify(execFile)(process.execPath,[script,'--build',model.key],{cwd})
  const dir=join(cwd,'reports/builds')
  assert.deepEqual((await readdir(dir)).sort(),[model.key+'.glb',model.key+'.json'])
  const meta=JSON.parse(await readFile(join(dir,model.key+'.json')))
  assert.deepEqual(meta.slots,model.slots)
  assert.equal(meta.labels.Finish,'Desert')
  const glb=await readFile(join(dir,meta.file))
  assert.equal(glb.readUInt32LE(8),glb.length)
  const end=20+glb.readUInt32LE(12)
  const doc=JSON.parse(glb.toString('utf8',20,end))
  const nodes=doc.nodes.map(n=>n.name)
  for(const name of ['Optic','Magnifier','Accessory','Underbarrel','Magazine','GripLeft','GripRight','GripReload'])assert(nodes.includes(name),name)
  assert.equal(doc.nodes[nodes.indexOf(model.id)].extras.buildKey,model.key)
  assert.equal(doc.images.length,1)
  assert.equal(doc.images[0].mimeType,'image/png')
  const image=doc.bufferViews[doc.images[0].bufferView],offset=end+8+image.byteOffset
  const expected=paintImage('desert')
  assert.deepEqual(glb.subarray(offset,offset+expected.length),expected)
  let textured=0,triangles=0
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    triangles+=doc.accessors[p.indices].count/3
    const finish=doc.materials[p.material].pbrMetallicRoughness.baseColorTexture
    if(!finish)continue
    assert.equal(finish.index,0)
    const uv=doc.accessors[p.attributes.TEXCOORD_0]
    assert.equal(uv.count,doc.accessors[p.attributes.POSITION].count)
    assert(uv.min.every(x=>x>=0)&&uv.max.every(x=>x<=1))
    textured++
  }
  assert(textured>0)
  assert.equal(triangles,meta.triangles)
})
