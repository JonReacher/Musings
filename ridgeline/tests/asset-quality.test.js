import test from 'node:test'
import assert from 'node:assert/strict'
import {MeshBasicMaterial} from 'three'
import {assetQuality} from '../src/asset-quality.js'
import {Batch} from '../src/mesh.js'
import {rng,item,fieldTypes} from '../src/world.js'
import {planInteriors} from '../src/rooms.js'
import {populate} from '../src/scenery.js'
import {europeBuilding} from '../src/europe.js'
import {art,region,panel,PAINT,ILLUMINATED} from '../src/high/paint.js'
import {verge} from '../src/high/materials.js'
import {itemModel,attachmentModel} from '../src/weapon-models.js'
import {coatingMap} from '../src/weapons/coating.js'
import {ARMORY,configure} from '../src/arsenal.js'
import {TOOLS} from '../src/kits.js'
import {NightLights} from '../src/night.js'
import {theaterDefaults} from '../src/theater.js'
import {packCards} from '../src/undergrowth.js'
import {crownCards} from '../src/high/canopy.js'
import {fireAtlas,ROOFS} from '../src/fire-art.js'
import {pavingTile} from '../src/paving.js'

test('asset quality defaults to High independently of display presets and malformed options',()=>{
  assert.equal(assetQuality('basic'),'basic')
  for(const raw of ['high','native','low','constructor','__proto__',null,undefined,{},['basic']])
    assert.equal(assetQuality(raw),'high')
})

test('large motifs and small labels partition the same 1024px atlas without gaps or overlaps',()=>{
  const used=new Set()
  for(const id of Object.values(art)){
    const [x,y,size]=region(id)
    assert.equal(size,y>=768||x>=512&&y>=512?128:256)
    assert(!(x%size||y%size))
    assert(x>=0&&x+size<=1024&&y>=0&&y+size<=1024)
    for(let j=y;j<y+size;j+=128)for(let i=x;i<x+size;i+=128){
      const key=i+j*1024
      assert(!used.has(key))
      used.add(key)
    }
  }
  assert.equal(used.size,64)
})

// Use the same builders as the 3D editor, without a browser or photo
// decoder. Track the inputs to visibility and the mission random stream.
class Sample extends Batch{
  panels=0
  solids=[]
  use(surface,scale=1,layer=surface){this.layer=layer;this.repeat=scale;return this}
  fine(){return this}
  detail(){return this}
  distant(){
    const far=this.far??=new Sample()
    far.location.copy(this.location)
    return far.use(this.layer,this.repeat)
  }
  solid(...args){
    this.solids.push([this.location.toArray(),...args])
    this.box(...args)
  }
  put(g,...args){
    if(this.layer===PAINT||this.layer===ILLUMINATED){
      this.panels++
      assert(g.attributes.uv.array.every(v=>0<v&&v<1))
    }
    super.put(g,...args)
  }
}
function draw(map,high){
  const b=new Sample(),r=rng(543),trees=[],bushes=[],lights=[]
  b.high=high
  populate(map,r,()=>b,trees,bushes,lights)
  return {b,scene:{trees,bushes,lights,solids:b.solids,next:r()}}
}
function validate(b,k){
  const n=b.positions.length
  assert(n>0&&n===b.colors.length&&n===b.normals.length,k)
  for(const values of [b.positions,b.colors,b.normals])assert(values.every(Number.isFinite),k)
  assert(b.indices.length>0&&b.indices.length%3===0&&b.indices.every(v=>v>=0&&v<n/3),k)
}
test('every High asset adds detail on slopes without changing plans, occluders, lights, foliage placement or subsequent rolls',()=>{
  const scenery=Object.keys(fieldTypes).filter(k=>fieldTypes[k][3])
  assert.equal(scenery.length,66)
  let painted=0
  for(const k of scenery)for(const r of [0,1,2,3]){
    const map={version:1,items:[item(k,-7,9,r,[.5,1,1.35,2][r])],
      terrain:{height:(x,z)=>.189*x+.085*z+.17*Math.sin(z)}}
    planInteriors(map)
    const original=JSON.stringify(map),basic=draw(map,false),high=draw(map,true)
    assert.equal(JSON.stringify(map),original,k)
    assert.deepEqual(high.scene,basic.scene,k)
    assert.equal(basic.b.panels,0)
    assert(!basic.b.far)
    if(['oak','poplar','hedge'].includes(k)){
      // Painted cores and leafy cutouts replace dense opaque meshes.
      assert(high.b.panels>0,k)
      assert(high.b.indices.length<basic.b.indices.length,k)
    }else assert(high.b.indices.length>basic.b.indices.length,k)
    // Includes all the furniture inside the largest village building.
    assert(high.b.indices.length<3*16000,k)
    validate(high.b,k)
    if(['palm','banana','reeds'].includes(k))assert(high.b.far,k)
    if(high.b.far){
      validate(high.b.far,k)
      assert(high.b.far.indices.length<high.b.indices.length/2,k)
    }
    if(high.b.panels)painted++
  }
  assert(painted>=60)
})

test('local quality is independent of pack decoration and weather on all 66 placements',()=>{
  const items=Object.keys(fieldTypes).filter(k=>fieldTypes[k][3]).map((k,i)=>
    item(k,(i%8-4)*19,((i>>3)-4)*21,i%4,.94))
  for(const [detail,region] of [['basic','coast'],['high','snow']]){
    const map={version:4,seed:786,items:items.map(o=>({...o})),
      theater:{...theaterDefaults,detail,region},terrain:{height:(x,z)=>.024*x-.031*z}}
    planInteriors(map)
    const before=JSON.stringify(map),basic=draw(map,false),high=draw(map,true)
    assert.equal(JSON.stringify(map),before)
    assert.deepEqual(high.scene,basic.scene)
    assert.equal(basic.b.panels,0)
    assert(high.b.panels>100)
    validate(high.b,region)
    assert(high.b.indices.length<basic.b.indices.length*2)
  }
})

test('broadleaf cutouts fit the existing card sorter, even for one rotated hedge',()=>{
  for(const k of ['hedge','oak','poplar'])for(let rotation=0;rotation<4;rotation++){
    const tree=item(k,5,4,rotation,1.23),ground=(x,z)=>.03*x-.09*z
    const counts=[]
    for(const draw of [packCards,crownCards]){
      let cards=0,outward=0,inward=0
      draw(tree,ground,(x,y,z,w,h,yaw,light,u,v,base,u0,raised,lean=0,roll=0)=>{
        assert([x,y,z,w,h,yaw,light,u,v,base,lean,roll].every(Number.isFinite))
        assert(w>0&&h>0&&light>0&&u===1&&v<base)
        if(k==='hedge')assert(Math.abs(y-ground(x,z))<.36)
        if(lean>.3)outward++
        if(lean<-.3)inward++
        assert(Math.abs(roll)<h/2)
        cards++
      })
      if(draw===crownCards){
        assert.equal(cards,k==='hedge'?20:32)
        if(k==='hedge')assert.equal(outward+inward,0)
        else assert(outward>=8&&inward>=8)
      }
      assert(cards>0&&cards%4===0)
      counts.push(cards)
    }
    assert(counts[1]<=counts[0]+8)
  }
})

test('both road and fire textures retain their dimensions, damage masks and original seeds',()=>{
  for(const [road,region] of [['paved'],['broken'],['cobbles'],['broken','europe']]){
    const basic=pavingTile(road,region),high=pavingTile(road,region,true)
    assert.equal(basic.length,512*512*4)
    assert.equal(high.length,basic.length)
    assert(high.some((n,i)=>basic[i]!==n))
    assert(high.every((n,i)=>i%4!==3||basic[i]===n))
    assert.equal(pavingTile(road,region),basic)
    assert.equal(pavingTile(road,region,true),high)
    if(region==='europe'){
      assert.notEqual(basic,pavingTile(road))
      assert.notEqual(high,pavingTile(road,undefined,true))
    }
  }
  const old=fireAtlas(),high=fireAtlas(true)
  assert.equal(old.length,1024*1024*4)
  assert.equal(high.length,old.length)
  assert(high.some((n,i)=>n!==old[i]))
  const start=(ROOFS>>3)*128*1024*4+(ROOFS&7)*128*4
  assert.deepEqual(high.subarray(start),old.subarray(start))
  assert.equal(fireAtlas(true),high)
  assert.deepEqual(fireAtlas(false),old)
})

test('a blackout turns lit curtains into dark glazing and leaves painted signs unlit',()=>{
  function draw(cell,blackout){
    const b=new Sample().at(0,0,0).use(3,.8)
    b.blackout=blackout
    let paint
    b.put=g=>{paint={layer:b.layer,uv:[...g.attributes.uv.array]}}
    panel(b,cell,0,0,0,1,1)
    assert.equal(b.layer,3)
    assert.equal(b.repeat,.8)
    return paint
  }
  const glass=draw(art.window,false)
  assert.equal(glass.layer,PAINT)
  assert.equal(draw(art.amber,false).layer,ILLUMINATED)
  assert.deepEqual(draw(art.amber,true),glass)
  for(const cell of [art.rose,art.chart]){
    const lit=draw(cell,false)
    assert.equal(lit.layer,ILLUMINATED)
    assert.deepEqual(draw(cell,true),{...lit,layer:PAINT})
  }
})

test('distant High belfries retain their dials, stained glass and the original single clock lamp',()=>{
  class Facade extends Sample{
    trim=new Sample()
    dials=[]
    glass=[]
    fine(){
      this.trim.location.copy(this.location)
      return this.trim.use(this.layer,this.repeat)
    }
    detail(){return this.fine()}
    put(g,...args){
      if(this.layer===PAINT||this.layer===ILLUMINATED){
        const [u,v]=g.attributes.uv.array
        for(const [id,list] of [[art.clock,this.dials],[art.rose,this.glass]]){
          const [x,y,side]=region(id)
          if(u*1024>=x&&u*1024<x+side&&v*1024>=y&&v*1024<y+side)list.push(this.layer)
        }
      }
      super.put(g,...args)
    }
  }
  for(const k of ['church','churchHit','churchRuin'])for(const decorated of [false,true]){
    for(const time of ['day','night','blackout']){
      const b=new Facade().at(0,0,0)
      b.high=true
      b.blackout=time==='blackout'
      if(time==='night')b.night=new NightLights()
      assert(europeBuilding(b,item(k,0,0),decorated))
      assert.equal(b.dials.length,decorated?4:2)
      assert.equal(b.dials.filter(layer=>layer===ILLUMINATED).length,time==='night'&&k!=='churchRuin'?1:0)
      if(k!=='churchRuin')assert(b.glass.length>1)
      assert(b.glass.every(layer=>layer===(b.blackout?PAINT:ILLUMINATED)))
    }
  }
})

test('High night fittings leave every light, orientation and budget unchanged',()=>{
  function fixtures(high){
    const b=new Sample(),lamps=new NightLights([{k:'cabin',x:0,z:0}])
    b.high=high
    b.at(0,0,0)
    lamps.porch(b,2.7,3)
    lamps.street(b,{x:1,z:2},.1)
    b.at(3,2,4,1.33,.86)
    lamps.sign(b)
    lamps.checkpoint(b)
    validate(b,'night')
    return {lights:lamps.lights,triangles:b.indices.length/3}
  }
  const basic=fixtures(false),high=fixtures(true)
  assert.deepEqual(high.lights.map(l=>l.kind),['porch','road','sign','flood'])
  assert.deepEqual(high.lights,basic.lights)
  assert(high.triangles>basic.triangles&&high.triangles-basic.triangles<1200)
})

test('wear on the road preserves rock exposure, the desert road mask and repeatable bakes',()=>{
  const original=new Uint8ClampedArray(64*64*4).fill(137)
  for(const arid of [true,false]){
    const a=original.slice(),b=original.slice()
    verge(a,64,196,arid);verge(b,64,196,arid)
    assert.deepEqual(a,b)
    assert(a.some(v=>v!==137))
    assert(a.every((v,i)=>i%4!==3&&(!arid||i%4!==0)||v===137))
  }
})

test('all field and Armory finishes preserve positions, normals, grip points and moving assemblies',()=>{
  const high=new MeshBasicMaterial(),basic=new MeshBasicMaterial()
  high.userData.highAssets=true
  function compare(a,b){
    assert.deepEqual(a.userData.grips,b.userData.grips)
    const pieces=[]
    a.traverse(m=>pieces.push(m))
    let changed=false
    b.traverse(m=>{
      const other=pieces.shift()
      assert.equal(m.name,other.name)
      const before=other.geometry,after=m.geometry
      assert.deepEqual(before.index.array,after.index.array)
      for(const name of ['position','normal','grain'])
        assert.deepEqual(before.attributes[name]?.array,after.attributes[name]?.array)
      assert(after.attributes.surface.array.every(Number.isFinite))
      const rgb=after.attributes.color.array
      assert(rgb.every(Number.isFinite))
      changed||=rgb.some((v,i)=>v!==before.attributes.color.array[i])
    })
    assert.equal(pieces.length,0)
    assert(changed,a.name)
  }
  for(const name of [...Object.keys(ARMORY),...Object.keys(TOOLS),'knife','6kh5'])
    compare(itemModel(name,basic,1),itemModel(name,high,1))
  const custom=configure('carbine',{finish:'woodland',optic:'g33',rail:'ngal'})
  for(const slot of ['optic','rail'])compare(attachmentModel(custom,slot,basic),attachmentModel(custom,slot,high))
  const original=coatingMap().slice(),worn=coatingMap(true)
  assert.equal(worn.length,original.length)
  assert(worn.some((v,i)=>v!==original[i]))
  assert.deepEqual(coatingMap(),original)
  assert.equal(coatingMap(true),worn)
})
