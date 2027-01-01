// Optional cross-product check. Run "node ghost-studio/check-regions.mjs"
// after changing terrain, environment packs, generation or the map format.
import assert from 'node:assert/strict'
import {MapEdits,configureTheater,editorJSON,exportMission,importMap,place} from '../ridgeline/src/editor-state.js'
import {checkMission,emptyMap,World,pos,at} from '../ridgeline/src/world.js'
import {baseHeight,mapSizes,terrainBases,wallSmoothingLevels} from '../ridgeline/src/landform.js'
import {readMission} from './src/files.js'
import {packPreset,packs} from './src/packs.js'
import {previewPopulation,populationSettings,populationBatch,removePopulation} from './src/population.js'

const notes={label:'Vallée 遥 𐍈',values:[0,-1,null,false,true,{x:0}],ids:{constructor:'alpha'}}
const features=[['redoubt',-25,-27],['crater',23,33],['hedge',43,2],['terraceHit',-37,7],['blaze',-35,6]]
const grounds=[[160,'original'],...mapSizes.flatMap(size=>terrainBases.map(base=>[size,base]))]
const regions=Object.keys(packs).filter(k=>k!=='classic')
let maps=0,props=0,samples=0

for(const [id,[size,base]] of grounds.entries()){
  const turn=id%4
  const raw={...emptyMap(),lighting:notes,weather:notes,terrain:notes,roads:[[{x:0,z:-20,note:notes},pos(0,30)]]}
  if(base!=='original'){
    raw.version=2
    // Sweep both endpoints of the supported range even as new sizes
    // and generators increase the number of combinations.
    const relief=50+Math.round(100*(id-1)/(grounds.length-2))
    raw.landform={size,base,seed:1784+id,relief,wallSmoothing:wallSmoothingLevels[turn],
      grassDensity:[0,60,100,150][turn],grassZones:[{x:8,z:-22,radius:12,density:turn*50,notes}],
      edits:[[44,-200,-300,-300]],notes}
    if(size>=224){
      const level=Math.max(-49,Math.min(69,Math.floor(baseHeight(raw.landform,-80,76)*relief/100)))
      raw.landform.waterBodies=[{kind:['pond','creek','lake'][id%3],x:-80,z:76,radius:13,seed:id,level,notes}]
    }
    raw.terrainPaint=[[33,3,'h'],[55,5,'r']]
  }
  for(const region of regions){
    const label=region+' / '+size+' m / '+base
    const seed=50013+maps++
    const ed=new MapEdits(raw),before=editorJSON(ed.map)
    const {theater,environment}=packPreset(ed.map,region)
    environment.time=maps%2?'night':'day'
    theater.detail=maps%3?'high':'basic'
    ed.change(m=>{
      configureTheater(m,theater,environment)
      for(const [k,x,z] of features)place(m,k,pos(x,z),turn,1)
    })
    const current=editorJSON(ed.map)
    assert(ed.undo())
    assert.equal(editorJSON(ed.map),before,label)
    assert(ed.redo())
    assert.equal(editorJSON(ed.map),current,label)
    const start=ed.map.items.length,count=25
    const mix=previewPopulation(ed.map,{...populationSettings(ed.map),count,seed,whole:true,biome:region})
    assert.ifError(mix.error)
    assert.equal(mix.items.length,count,label)
    props+=mix.items.length
    const file=exportMission(mix.map),reopened=readMission(file)
    const plain=JSON.parse(editorJSON(reopened))
    assert.deepEqual(plain,JSON.parse(file),label)
    assert.deepEqual(plain.terrain,notes,label)
    assert.equal(plain.landform?.grassDensity,raw.landform?.grassDensity,label)
    assert.deepEqual(plain.landform?.grassZones,raw.landform?.grassZones,label)
    assert.deepEqual(plain.landform?.waterBodies,raw.landform?.waterBodies,label)
    assert.equal(plain.theater.region,region,label)
    assert.equal(plain.environment.time,environment.time,label)
    const mapped=checkMission(importMap(file))
    assert(!JSON.stringify(mapped).includes(notes.label),label)
    assert.equal(mapped.items.length,start+count,label)

    // Compare the playable Commander import with a Studio round trip
    // using the other asset detail setting, including item centres.
    const a=new World(mapped)
    reopened.theater.detail=theater.detail==='high'?'basic':'high'
    const b=new World(checkMission(reopened))
    assert.deepEqual(a.solids,b.solids,label)
    for(const w of raw.landform?.waterBodies??[]){
      const h=a.meshGround(w.x,w.z)
      assert.ok(h<w.level,label)
      assert.equal(h,b.meshGround(w.x,w.z),label)
    }
    assert(a.nav.reachable(at(mapped,'alpha'),at(mapped,'extract')),label)
    assert(b.nav.reachable(at(mapped,'bravo'),at(mapped,'prisoner')),label)
    for(let i=0;i<100;i++){
      const x=mapped.items[i]?.x??Math.sin(i)*size*.48
      const z=mapped.items[i]?.z??Math.cos(i*.42)*size*.41
      const h=a.meshGround(x,z)
      assert(Number.isFinite(h),label)
      assert.equal(h,b.meshGround(x,z),label)
      assert.equal(a.blocked(x,z,.4),b.blocked(x,z,.4),label)
      assert.equal(a.brush(pos(x,z)),b.brush(pos(x,z)),label)
      samples++
    }
    assert.equal(populationBatch(mix.map,start).indices.length,count,label)
    removePopulation(mix.map,start)
    assert.equal(editorJSON(mix.map),current,label)
  }
}
console.log(maps,'pack and terrain combinations,',props,'generated objects and',samples,'terrain and collision checks passed.')
