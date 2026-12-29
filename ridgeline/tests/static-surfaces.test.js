import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,BufferAttribute,BufferGeometry} from 'three'
import {Batch} from '../src/mesh.js'
import {Village} from '../src/static-surfaces.js'
import {fieldTypes,item,rng} from '../src/world.js'
import {planInteriors} from '../src/rooms.js'
import {populate,PLASTER,LAMP,LIT_GLASS,GLASS,FLAP,STEEL,CARDON,ROCK,PLANK,TILE,BARK} from '../src/scenery.js'
import {staticBounds} from '../src/visibility.js'
import {theaterDefaults} from '../src/theater.js'
import {sandstone} from '../src/desert.js'

class Original extends Batch{
  constructor(high){super();this.high=high}
  use(){return this}
  fine(){return this}
  detail(){return this}
  solid(...args){this.box(...args)}
}
class Packed extends Village{
  fine(){return this}
  detail(){return this}
  solid(...args){this.box(...args)}
}

function same(actual,expected,name){
  assert.equal(actual.constructor,expected.constructor,name)
  assert.equal(actual.length,expected.length,name)
  const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
  assert.ok(bytes(actual).equals(bytes(expected)),name)
}

test('sharing a fir trunk draw preserves every transformed vertex, bark coordinate and root',()=>{
  class Pines extends Village{
    branches=new Village(true)
    roots=new Village(true)
    fine(){
      this.branches.location.copy(this.location)
      return this.branches.use(this.layer,this.repeat)
    }
    detail(){
      this.roots.location.copy(this.location)
      return this.roots.use(this.layer,this.repeat)
    }
  }
  const items=[.5,1,1.5,2].map((s,r)=>item('fir',-51+13*r,3+14*r,r,s))
  const map={version:1,items,terrain:{height:(x,z)=>.07*x-.14*z}}
  function forest(stems){
    const b=new Pines(true),trees=[]
    b.stems=stems
    populate(map,rng(34),()=>b,trees)
    return {b,trees}
  }
  const stems=new Village(true),single=forest(),grouped=forest(stems)
  assert.deepEqual(grouped.trees,single.trees)
  assert.equal(grouped.b.indexCount,0)
  for(const [a,b] of [[stems,single.b],[grouped.b.branches,single.b.branches],[grouped.b.roots,single.b.roots]]){
    const x=a.geometry(),y=b.geometry()
    assert.ok(x.index.count>0)
    same(x.index.array,y.index.array,'triangles')
    for(const k of ['position','normal','color','grain'])same(x.attributes[k].array,y.attributes[k].array,k)
  }
})

for(const high of [false,true])for(const detail of ['basic','high'])test((high?'High':'Basic')+' assets with '+detail+' pack decoration match the shared builder across tile and page boundaries',()=>{
  const terrain={height:(x,z)=>x*.074-z*.036,bound:1000}
  const items=Object.keys(fieldTypes).filter(k=>fieldTypes[k][3]>0)
    .map((k,i)=>item(k,915.13+i%7,-865.27+i%11,i%4,.5+(i%8)*.2))
  const map={version:4,items,terrain,seed:837,theater:{...theaterDefaults,detail,region:'snow'}}
  planInteriors(map)
  function tiles(Type){
    const result=new Map()
    populate(map,rng(map.seed),(x,z,kind)=>{
      const id=kind==='interior'?x+','+z:Math.floor(x/27)
      if(!result.has(id))result.set(id,new Type(high))
      return result.get(id)
    })
    return result
  }
  const expected=tiles(Original),actual=tiles(Packed)
  assert.deepEqual([...actual.keys()],[...expected.keys()])
  assert.ok(actual.has(33)&&actual.has(34))
  for(const [key,b] of actual){
    const a=staticBounds(b.mesh()),ref=staticBounds(expected.get(key).mesh())
    const attrs=a.geometry.attributes
    same(attrs.position.array,ref.geometry.attributes.position.array,'positions '+key)
    same(attrs.normal.array,ref.geometry.attributes.normal.array,'normals '+key)
    same(a.geometry.index.array,ref.geometry.index.array,'triangles '+key)
    assert.deepEqual(a.geometry.boundingBox,ref.geometry.boundingBox)
    assert.deepEqual(a.userData.center,ref.userData.center)
    for(const attr of Object.values(attrs)){
      assert.equal(attr.count,attrs.position.count)
      assert.ok(attr.array.every(Number.isFinite))
    }
  }
})

test('pitched roofs, upright planks and bark retain their grain direction after packing',()=>{
  const b=new Village(),cube=new BoxGeometry()
  b.use(TILE).put(cube,1,0,0,2,.125,4,0xffdcb1,0,0,.27)
  b.use(PLANK).put(cube,0,1,0,.2,2,.4,0xcc9900)
  b.use(BARK).put(cube,0,0,0,.36,3,2,0x885544)
  const {grain,normal,position}=b.geometry().attributes
  const {uv}=cube.attributes,n=uv.count
  for(let i=0;i<n;i++){
    if(normal.getY(i)>.9){
      assert.equal(grain.getX(i),Math.fround(position.getZ(i)/2.8))
      assert.ok(Math.abs(grain.getY(i)+position.getX(i)/(Math.cos(.27)*2.8))<1e-7)
    }
    if(normal.getZ(i+n)>.9){
      assert.equal(grain.getX(i+n),Math.fround(position.getY(i+n)/1.84))
      assert.ok(Math.abs(grain.getY(i+n)-position.getX(i+n)/1.84)<1e-7)
    }
    assert.equal(grain.getX(i+2*n),Math.fround(uv.getX(i)*6.28*.36/2))
    assert.equal(grain.getY(i+2*n),Math.fround(uv.getY(i)*3/2))
  }
})

test('projected grain and ambient colour use unrounded coordinates even near the edge of a 2 km map',()=>{
  const b=new Village().at(956.54123,117.8754,-913.49172).use(PLASTER,.82)
  const x=.12398765,y=.2378765,z=.135908
  b.tri(x,y,z,x+1,y,z,x,y+1,z,0x42a491)
  const {position,color,grain}=b.geometry().attributes
  const offset=(.38*956.54123+.67*-913.49172)%1
  const expected=Math.fround(x/(.82*3.5)+offset)
  assert.notEqual(Math.fround((position.getX(0)-956.54123)/(.82*3.5)+offset),expected)
  assert.equal(grain.getX(0),expected)
  assert.equal(grain.getY(0),Math.fround(y/(.82*3.5)))
  assert.equal(grain.getZ(0),PLASTER)
  same(color.array.slice(0,3),Float32Array.from([66,164,145],v=>v/255*(.64+.36*y/.64)),'unrounded tint')
})

test('lamps, dark panes, truck flaps and shaded desert meshes keep separate material projections',()=>{
  const cube=new BoxGeometry(),uv=cube.attributes.uv
  for(const layer of [LAMP,LIT_GLASS])for(const blackout of [false,true]){
    const b=new Village().use(layer)
    b.blackout=blackout
    b.put(cube,0,0,0,1,.5,.11,0xcd9b74)
    const {grain,color}=b.geometry().attributes
    for(let i=0;i<grain.count;i++){
      assert.equal(grain.getZ(i),blackout?GLASS:layer)
      assert.equal(grain.getX(i),blackout?uv.getX(i):.5+cube.attributes.position.getX(i))
      assert.equal(grain.getY(i),blackout?uv.getY(i):.5+cube.attributes.position.getY(i))
    }
    const tint=blackout?[.16,.22,.24]:[205/255,155/255,116/255]
    same(color.array.slice(0,3),Float32Array.from(tint),'fixture tint')
  }
  const truck=new Village().use(FLAP)
  truck.location.makeRotationX(.35).setPosition(1,2,3)
  truck.put(cube,0,1.875,0,1,1,.1,0x909090)
  const flap=truck.geometry().attributes.grain
  for(let i=0;i<flap.count;i++){
    assert.equal(flap.getZ(i),cube.attributes.normal.getZ(i)>.5?FLAP:STEEL)
    const h=.5+cube.attributes.position.getY(i)
    assert.ok(Math.abs(flap.getY(i)-h/1.095)<1e-6)
  }
  const desert=new Village(),cliff=sandstone(4)
  desert.use(CARDON).put(cliff,0,0,0,1,1,1,0x5678ff)
  desert.use(ROCK).put(cliff,0,0,0,1,1,1,0x5678ff)
  const {grain,color}=desert.geometry().attributes
  const {shade,uv:tex}=cliff.attributes
  for(let i=0;i<shade.count;i++){
    assert.equal(grain.getY(i),Math.fround(tex.getY(i)*13))
    assert.equal(grain.getZ(i),CARDON)
    assert.equal(color.getZ(i),shade.getX(i))
    assert.equal(grain.getZ(i+shade.count),ROCK)
    assert.equal(grain.getY(i+shade.count),Math.fround(tex.getY(i)*Math.PI/2.15))
  }
})

test('sparse shapes and later appends select exactly the index width required by Three',()=>{
  const count=65536,g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3))
  g.setAttribute('normal',new BufferAttribute(new Float32Array(count*3),3))
  const b=new Village()
  g.setIndex([0,1,65534])
  b.put(g,0,0,0,1,1,1,0xffffff)
  const before=b.geometry()
  same(before.index.array,new Uint16Array([0,1,65534]),'unused vertex')
  b.tri(1,0,0,0,1,0,0,0,1,0xaa7733)
  const after=b.geometry()
  same(after.index.array,new Uint32Array([0,1,65534,65536,65537,65538]),'page offset')
  assert.equal(after.attributes.position.count,count+3)
  assert.equal(before.attributes.position.count,count)
  const edge=new Village()
  g.setIndex([0,1,65535])
  edge.put(g,0,0,0,1,1,1,0xffffff)
  same(edge.geometry().index.array,g.index.array,'primitive restart index')
})
