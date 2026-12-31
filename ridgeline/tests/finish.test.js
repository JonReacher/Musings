import test from 'node:test'
import assert from 'node:assert/strict'
import {fieldTypes,item,rng} from '../src/world.js'
import {isTheaterProp,theaterDefaults} from '../src/theater.js'
import {planInteriors} from '../src/rooms.js'
import {NightLights} from '../src/night.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'

const originals=Object.keys(fieldTypes).filter(k=>fieldTypes[k][3]&&!isTheaterProp(k)&&k!=='jeep')

class Model extends Batch{
  use(){return this}
  fine(){return this}
  solid(...args){this.box(...args)}
}
function model(k,{version=4,detail='high',region='europe',collision=false}={}){
  const i=originals.indexOf(k),o=k==='jeep'?item(k,15,-16):item(k,15,-16,i%4,.71+i%3*.39)
  const map={version,items:[o],terrain:{height:(x,z)=>x*.076+z*.132},seed:246,
    theater:{...theaterDefaults,region,detail}}
  // Even an unrelated author field named "theater" in an old file must
  // not activate the new trim on the existing asset library.
  planInteriors(map)
  const b=new Model(),random=rng(map.seed),trees=[],bushes=[],lights=[]
  b.collision=collision
  b.night=new NightLights()
  populate(map,random,()=>b,trees,bushes,lights)
  return {b,results:{seed:random(),trees,bushes,lights,night:b.night.lights}}
}

test('High adds close trim to every original prop without moving its model, attachments, lamps or subsequent seeded props',()=>{
  assert.equal(originals.length,27)
  for(const k of originals){
    const {b:basic,results}=model(k,{detail:'basic'})
    const high=model(k),b=high.b
    assert.deepEqual(high.results,results,k)
    assert(b.indices.length>basic.indices.length,k)
    assert(b.positions.every(Number.isFinite)&&b.normals.every(Number.isFinite),k)
    const n=b.positions.length-basic.positions.length
    assert.deepEqual(b.positions.slice(n),basic.positions,k)
    assert.deepEqual(b.colors.slice(n),basic.colors,k)
    assert.deepEqual(b.indices.slice(b.indices.length-basic.indices.length).map(i=>i-n/3),basic.indices,k)
    // Placing the same object on an identical bank gives the same trim.
    const copy=model(k).b
    assert.deepEqual(copy.positions.slice(0,n),b.positions.slice(0,n),k)
  }
})
test('Collision, versions 1–3 and version 4 Basic retain identical original prop surfaces',()=>{
  for(const k of originals){
    const basic=model(k,{detail:'basic'}).b
    for(const options of [{version:1},{version:2},{version:3},{collision:true},{collision:true,region:'snow'}]){
      const b=model(k,options).b
      assert.deepEqual(b.positions,basic.positions,k)
      assert.deepEqual(b.indices,basic.indices,k)
    }
  }
})
test('the Jeep preview uses the same model in every pack and leaves collision to the moving hull',()=>{
  const preview=model('jeep').b
  assert(preview.positions.length>0)
  assert.deepEqual(model('jeep',{detail:'basic',region:'snow'}).b.positions,preview.positions)
  assert.equal(model('jeep',{collision:true}).b.indices.length,0)
})

test('Snow coverings follow the shape and placement of roofs, coping stones and canvas',()=>{
  for(const k of ['cabin','chapel','barn','shed','tent','posada','iglesia','bodega','casa','wall','adobe']){
    const dry=model(k).b,covered=model(k,{region:'snow'}).b
    assert(covered.indices.length>dry.indices.length,k)
    const offset=covered.positions.length-model(k,{detail:'basic'}).b.positions.length
    for(let i=0;i<offset;i+=3){
      const [x,y,z]=covered.positions.slice(i,i+3)
      assert(Math.abs(x-15)<12&&Math.abs(z+16)<12&&y<25&&y>-6,k)
    }
  }
})
