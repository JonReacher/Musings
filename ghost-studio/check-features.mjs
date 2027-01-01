// Exercise successive Apply operations, including planting before grading.
// Use the suggested quantities, so each biome gets its own vegetation mix.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editableMap,editorJSON} from '../ridgeline/src/editor-state.js'
import {checkMission,emptyMap,rng} from '../ridgeline/src/world.js'
import {habitat,maxGrassZones,species} from '../ridgeline/src/ecology.js'
import {regionNames,theaterDefaults} from '../ridgeline/src/theater.js'
import {environmentDefaults} from '../ridgeline/src/environment.js'
import {maxWaters,nearWater,waterTriangles} from '../ridgeline/src/water.js'
import {featureSettings,previewFeatures} from './src/features.js'
import {readMission} from './src/files.js'
import {packPreset} from './src/packs.js'
import {movableCover} from './src/population.js'
import {sitePlan} from './src/sites.js'

const plants=['trees','shrubs','rocks'],water=['lake','pond','creek'],sites=['village','camp','town']
const orders=[[...water,...sites,...plants],[...plants,...water,...sites],[...plants,...sites,...water]]
let maps=0,passes=0,moved=0
for(const size of [320,512])for(const base of ['valley','foothills']){
  for(const [i,region] of Object.keys(regionNames).entries()){
    const seed=i%2?443:133+13*i
    const field={...emptyMap(),seed,version:4,environment:environmentDefaults,theater:theaterDefaults,
      landform:{base,size,seed,relief:100}}
    for(const order of orders){
      let map=editableMap({...field,...packPreset(field,region)})
      const label=[size,base,region,seed,order.join(' → ')].join(' / ')
      for(const kind of order){
        const settings=featureSettings(map,kind),result=previewFeatures(map,settings)
        assert.ok(!result.error,label+' / '+kind+': '+result.error)
        assert.equal(result.found,settings.count,label+' / '+kind)
        assert.equal(result.map.items.length,map.items.length+result.items.length,label+' / retained scenery')
        moved+=result.moved??0
        map=result.map
        passes++
      }
      const reopened=readMission(editorJSON(map)),mission=checkMission(reopened)
      assert.equal(mission.landform.waterBodies.length,3,label)
      const {waters}=mission.terrain
      for(const o of reopened.items)if(o.studioScatter)
        assert.ok(!nearWater(waters,o.x,o.z,-.2),label+' / submerged '+o.k)
      maps++
    }
  }
}
assert.ok(moved>0,'expected some sites to move earlier plants')
console.log(maps+' maps, '+passes+' feature passes and '+moved+' replanted objects passed.')

// Keep the same developed valley through ten consecutive pack changes.
// After each replacement, reopen the export before editing the next pass.
function retained(map){
  const cover=movableCover(map)
  return map.items.filter((_,i)=>!cover.has(i))
}
const file=new URL('./examples/larkspur-pass/larkspur-pass.json',import.meta.url)
const original=readMission(readFileSync(file,'utf8')),fixed=retained(original)
let valley=original,changes=0,placed=0,banks=0
for(const [i,region] of Object.keys(regionNames).entries()){
  valley=editableMap({...valley,...packPreset(valley,region)})
  for(const [j,kind] of plants.entries()){
    const s={...featureSettings(valley,kind),replace:true,seed:7224+i*7+j}
    const count=movableCover(valley,kind).size,before=editorJSON(valley)
    const result=previewFeatures(valley,s)
    assert.equal(editorJSON(valley),before)
    assert.ok(!result.error,region+' / '+kind+' / '+result.error)
    assert.equal(result.found,s.count)
    assert.equal(result.replaced,count)
    valley=readMission(editorJSON(result.map))
    checkMission(valley)
    assert.deepEqual(retained(valley),fixed)
    assert.deepEqual(valley.landform,original.landform)
    assert.deepEqual(valley.roads,original.roads)
    const read=habitat(valley,sitePlan(valley).terrain),added=movableCover(valley,kind)
    assert.equal(added.size,s.count)
    for(const index of added){
      const o=valley.items[index],site=read(o.x,o.z)
      assert.ok(!site.wet)
      assert.ok(Object.hasOwn(species(region,kind,site),o.k),region+' / '+kind+' / '+o.k)
      if(kind==='trees')assert.ok(site.grove>0)
      if(kind==='shrubs')assert.ok(site.grass>0)
      if(site.bank)banks++
      placed++
    }
    changes++
  }
}
assert.ok(banks>0)
console.log(changes+' replacements, '+placed+' placements including '+banks+' by water, and '+fixed.length+' retained objects passed.')

// Fill both recipe limits on one large field. Hold each radius fixed so
// an unexpectedly small basin or an incomplete pass cannot go unnoticed.
const random=rng(9173)
let large=editableMap({...emptyMap(),version:4,seed:807,environment:environmentDefaults,
  theater:{...theaterDefaults,region:'tropical'},
  landform:{base:'foothills',size:2000,seed:690,relief:68,grassDensity:150}})
for(const [kind,count] of [['town',2],['camp',2],['lake',12],['lake',12],['creek',12],['lake',12],['pond',16],['trees',850]]){
  const s={...featureSettings(large,kind),count,seed:Math.floor(4294967296*random())}
  if(water.includes(kind))s.waterRadius=48
  const result=previewFeatures(large,s)
  assert.ok(!result.error,result.error)
  assert.equal(result.found,count)
  large=result.map
}
assert.equal(large.landform.waterBodies.length,maxWaters)
assert.throws(()=>previewFeatures(large,featureSettings(large,'pond')),/limit is 64/)
for(let i=0;i<maxGrassZones;i++){
  const coordinate=()=>Math.floor(random()*1800)-900
  const result=previewFeatures(large,{...featureSettings(large,'grass'),whole:false,
    x:coordinate(),z:coordinate(),radius:10+Math.floor(random()*140),count:i%3*75})
  assert.ok(!result.error,result.error)
  large=result.map
}
assert.throws(()=>previewFeatures(large,{...featureSettings(large,'grass'),whole:false}),/limit is 128/)
const raw=editorJSON(large),copy=readMission(raw)
assert.equal(editorJSON(copy),raw)
const {terrain}=checkMission(copy)
let triangles=0
for(const w of terrain.waters){
  let n=0
  waterTriangles(w,terrain.height,(a,b,c)=>{
    for(const p of [a,b,c]){
      const depth=w.level-terrain.height(p.x,p.z)
      assert.ok(depth>=-1e-5&&depth<=.6201)
    }
    n++
  })
  assert.ok(w.radius===48&&n>100)
  triangles+=n
}
console.log('2 km field, '+terrain.waters.length+' basins, '+copy.landform.grassZones.length+
  ' grass circles and '+triangles+' water triangles passed.')
