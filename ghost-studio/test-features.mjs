import {test} from 'node:test'
import assert from 'node:assert/strict'
import {MapEdits,editableMap,editorJSON,place} from '../ridgeline/src/editor-state.js'
import {checkMission,defaultMap,emptyMap,dist,item,roadDist} from '../ridgeline/src/world.js'
import {nearWater} from '../ridgeline/src/water.js'
import {defaultCue} from '../ridgeline/src/studio-cues.js'
import {regionNames,theaterDefaults} from '../ridgeline/src/theater.js'
import {environmentDefaults} from '../ridgeline/src/environment.js'
import {biomes,localDensity} from '../ridgeline/src/ecology.js'
import {featureSettings,featureSteps,featureTypes,previewFeatures} from './src/features.js'
import {configureTerrain,levelBrush,sculptBrush,terrainSettings} from './src/terrain.js'
import {movableCover,removePopulation} from './src/population.js'
import {readMission,exportMission} from './src/files.js'
import {footprint,overlaps,sitePlan} from './src/sites.js'

const field=(base='foothills',region='forest',size=320)=>editableMap({
  ...emptyMap(),version:4,landform:{base,seed:443,size,relief:100},environment:environmentDefaults,
  theater:{...theaterDefaults,region}
})
function preview(map,kind,s={}){
  return previewFeatures(map,{...featureSettings(map,kind),...s})
}
function valid(r){
  assert.ok(!r.error,r.error)
  assert.ok(r.found>0)
  checkMission(r.map)
  return r.map
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' ≠ '+b)

test('every feature is a reversible, deterministic, independently exportable preview',()=>{
  for(const kind of Object.keys(featureTypes)){
    const edits=new MapEdits(field('rolling','country',512)),map=edits.map
    const before=editorJSON(map),s={count:3,seed:1729}
    const a=preview(map,kind,s),b=preview(readMission(before),kind,s)
    const output=valid(a)
    assert.equal(a.found,3,kind)
    assert.equal(editorJSON(map),before)
    assert.equal(editorJSON(output),editorJSON(valid(b)))
    assert.equal(editorJSON(readMission(exportMission(output))),editorJSON(output))
    assert.ok(edits.change(()=>output))
    const after=editorJSON(edits.map)
    assert.ok(edits.undo());assert.equal(editorJSON(edits.map),before)
    assert.ok(edits.redo());assert.equal(editorJSON(edits.map),after)
    assert.notEqual(before,after)
  }
})

test('cancelling between camp layouts leaves no grade, buildings or partial results on the original',()=>{
  const map=field('valley','forest',1000),original=editorJSON(map)
  const settings={...featureSettings(map,'camp'),count:6}
  const work=featureSteps(map,settings)
  let ready=0
  for(const found of work)if(found===settings.count&&++ready===3)break
  assert.equal(ready,3)
  assert.ok(work.next().done)
  assert.equal(editorJSON(map),original)
  const result=previewFeatures(map,settings)
  assert.equal(result.found,settings.count)
  assert.ok(valid(result).landform.edits.length)
  assert.equal(editorJSON(map),original)
})

test('native trees follow every pack, preserve the crown radius and avoid roads, water and previous grades',()=>{
  for(const region of Object.keys(regionNames)){
    const edits=new MapEdits(field('flat',region))
    edits.change(m=>m.roads.push([{x:-123,z:0},{x:140,z:0}]))
    edits.change(levelBrush(edits.map,14,{x:87,z:-82}).apply)
    const r=preview(edits.map,'trees',{count:100}),map=valid(r)
    assert.equal(r.found,100)
    const allowed=new Set(Object.keys(biomes[region].trees))
    assert.deepEqual(new Set(r.items.map(o=>o.k)),allowed)
    const points=sitePlan(map).sites.slice(edits.map.items.length)
    for(const [i,p] of points.entries()){
      assert.ok(dist(p.o,{x:87,z:-82})>14)
      assert.ok(roadDist(map.roads,p.o.x,p.o.z)>2.2)
      assert.ok(!points.slice(i+1).some(q=>overlaps(p.space,q.space)))
      assert.ok(!points.slice(i+1).some(q=>dist(p.o,q.o)<biomes[region].spacing))
    }
    const ponds=preview(field('flat',region),'pond',{count:5})
    const grove=preview(valid(ponds),'shrubs',{count:85})
    valid(grove)
    assert.ok(grove.items.every(p=>!nearWater(ponds.map.terrain.waters,p.x,p.z,.6)))
  }
})

test('biome and field size influence suggested planting counts, with an explicit count override',()=>{
  const forest=field('flat','forest'),sparse=field('flat','desert')
  for(const kind of ['trees','shrubs']){
    const woodland=featureSettings(forest,kind).count
    assert.ok(woodland>featureSettings(sparse,kind).count*3)
    assert.ok(woodland>featureSettings(field('flat','forest',160),kind).count)
    for(const map of [forest,sparse])assert.equal(preview(map,kind,{count:71}).found,71)
  }
})

test('grass overrides keep author notes, reject clipping and undo independently of the field default',()=>{
  const circle={x:110,z:-30,radius:20,whole:false,count:0}
  const first=preview(field('valley'),'grass',circle)
  assert.equal(first.found,0)
  assert.equal(first.error,undefined)
  const raw=JSON.parse(editorJSON(first.map))
  raw.landform.grassZones[0].label='yard'
  const m=editableMap(raw),before=editorJSON(m)
  assert.throws(()=>configureTerrain(m,{...terrainSettings(m),size:160}),/grass circle/)
  const next=valid(preview(m,'grass',{...circle,zone:0,count:120,x:120}))
  assert.equal(JSON.parse(editorJSON(next)).landform.grassZones[0].label,'yard')
  const state=new MapEdits(next)
  const bare=preview(state.map,'grass',{count:0,seed:NaN})
  assert.equal(bare.error,undefined)
  assert.ok(state.change(()=>bare.map))
  const withPatch=editorJSON(state.map)
  assert.equal(state.map.landform.grassDensity,0)
  assert.equal(localDensity(0,state.map.landform.grassZones,120,-30),120)
  const clear=preview(state.map,'grass',{...circle,zone:0,eraseZone:true})
  assert.ok(clear.removed)
  assert.ok(state.change(()=>clear.map))
  assert.equal(state.map.landform.grassZones,undefined)
  assert.ok(state.undo())
  assert.equal(editorJSON(state.map),withPatch)
  assert.equal(editorJSON(m),before)
  assert.throws(()=>preview(m,'grass',{...circle,zone:1}),/existing grass circle/)
})

test('auto fit can fill remaining gaps with smaller basins. Fixed radii stay exact',()=>{
  const map=field('flat','classic',128)
  const auto=preview(map,'lake',{count:5})
  valid(auto)
  assert.ok(new Set(auto.sites.map(p=>p.radius)).size>1)
  const fixed=preview(map,'lake',{count:5,waterRadius:16})
  valid(fixed)
  assert.ok(auto.found>fixed.found)
  assert.ok(fixed.map.landform.waterBodies.every(w=>w.radius===16))
  for(const n of [6,13.5,49])assert.throws(()=>preview(map,'creek',{waterRadius:n}),/radius/)
  const wide=preview(map,'lake',{waterRadius:48})
  assert.equal(wide.found,0)
  assert.ok(wide.error)
})

test('turning road links on preserves the lots and both original road endpoints',()=>{
  const draft=field('flat','country')
  draft.roads=[[{x:-122,z:-100},{x:130,z:-100}]]
  const map=editableMap(draft)
  for(const kind of ['village','town']){
    const linked=preview(map,kind,{count:2}),alone=preview(map,kind,{count:2,links:false})
    const a=valid(linked),b=valid(alone)
    assert.equal(linked.links,2)
    assert.deepEqual(a.items,b.items)
    assert.deepEqual(a.landform,b.landform)
    assert.deepEqual(a.roads[0],map.roads[0])
    for(const i of [1,2]){
      assert.equal(b.roads[i].length,2)
      const line=a.roads[i]
      assert.ok(line.length>2)
      assert.ok([line[0],line.at(-1)].some(p=>roadDist(a.roads.slice(0,i),p.x,p.z)<.01))
    }
  }
})

test('flat brush measures a usable radius on off-grid ground, including a swept stroke and a smooth shoulder',()=>{
  const state=new MapEdits(field('valley'))
  const from={x:-56.4,z:26.5},to={x:-91,z:-42},r=12
  const before=state.map.terrain.height
  const brush=levelBrush(state.map,r,from,{mode:'average',blend:14})
  assert.ok(Number.isFinite(brush.level))
  brush.stroke(to);state.change(brush.apply)
  const h=state.map.terrain.height
  for(let j=0;j<=24;j++)for(let a=0;a<6.3;a+=.12){
    near(h(from.x+(to.x-from.x)*j/24+r*Math.cos(a),from.z+(to.z-from.z)*j/24+r*Math.sin(a)),brush.level)
  }
  near(h(-56,58),before(-56,58))
  const shoulder=h(-56,48)
  assert.ok(shoulder!==brush.level&&shoulder!==before(-56,48))
  assert.throws(()=>levelBrush(state.map,12,to,{mode:'fixed',fixed:71}),/height/)
})

test('a camp, village or town can reuse a manual pad without editing its heights',()=>{
  for(const [kind,radius] of [['camp',12],['village',30],['town',48]]){
    const state=new MapEdits(field('valley')),p={x:83,z:73}
    state.change(levelBrush(state.map,radius,p,{mode:'fixed',fixed:12.34}).apply)
    const before=state.map.landform.edits
    const r=preview(state.map,kind,{whole:false,...p,radius})
    valid(r)
    assert.ok(r.sites[0].reuse)
    assert.deepEqual(r.map.landform.edits,before)
    assert.ok(r.items.length>1)
    for(const o of r.items){
      assert.ok(dist(p,o)<=radius)
      near(r.map.terrain.height(o.x,o.z),12.34)
    }
    assert.equal(r.map.roads.length,kind==='camp'?0:1)
  }
})

test('site-only batches level usable footprints, keep mission markers clear and accept a build pass',()=>{
  const m=field('rolling'),state=new MapEdits(m)
  state.change(sculptBrush(state.map,'c',15,{x:86,z:74}).apply)
  for(const kind of ['camp','village','town']){
    const r=preview(state.map,kind,{build:false,count:2})
    const map=valid(r)
    assert.equal(r.found,2)
    assert.deepEqual(map.items,m.items)
    assert.deepEqual(map.roads,m.roads)
    for(const p of r.sites){
      assert.ok(!overlaps(p.box,{x:86,z:74,a:9,b:9}))
      for(const o of map.items)assert.ok(!overlaps(p.box,footprint(o)))
      for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)
        near(map.terrain.height(p.x+p.a*.15*i,p.z+p.b*.15*j),p.level)
    }
    const pass=preview(map,kind,{count:2})
    valid(pass)
    assert.ok(pass.sites.every(p=>p.reuse))
  }
})

test('crowded maps offer an explicit expansion and partial fits without moving existing scenery',()=>{
  const map=editableMap(defaultMap()),before=editorJSON(map)
  for(const kind of ['pond','camp','town']){
    assert.match(preview(map,kind).error,/No open/)
    const next=valid(preview(map,kind,{size:320}))
    assert.deepEqual(next.items.slice(0,map.items.length),map.items)
    assert.deepEqual(next.roads.slice(0,map.roads.length),map.roads)
    assert.equal(next.landform.size,320)
    assert.equal(editorJSON(map),before)
  }
  const small=preview(field('flat','classic',160),'lake',{count:10})
  valid(small)
  assert.match(small.warning,/Only/)
  assert.throws(()=>preview(map,'trees',{count:-1}),/quantity/)
  assert.throws(()=>preview(map,'pond',{count:2.5}),/quantity/)
  assert.throws(()=>preview(map,'rocks',{seed:2**32}),/seed/)
})

test('only unedited, tagged cover may move to make room. Replanted objects retain their batch',()=>{
  const state=new MapEdits(emptyMap())
  state.change(m=>place(m,'fir',{x:67,z:65}))
  const trees=valid(preview(state.map,'trees',{count:120}))
  const draft=editableMap(trees)
  draft.items[5].s=.5
  const map=editableMap(draft)
  assert.equal(movableCover(map).size,119)
  const r=preview(map,'town')
  const next=valid(r)
  assert.ok(r.moved>0)
  assert.deepEqual(next.items.slice(0,6),map.items.slice(0,6))
  assert.equal(movableCover(next).size,119)
  assert.ok(preview(map,'town',{replant:false}).error)
  const batch=new MapEdits(next)
  batch.change(m=>removePopulation(m,6))
  assert.equal(batch.map.items.length,next.items.length-119)
  assert.deepEqual(batch.map.items.slice(0,6),map.items.slice(0,6))
})

test('replacing a stand follows the new biome and preserves edited, attached and unrelated plants',()=>{
  const start=field('flat','alpine')
  place(start,'oak',{x:127,z:-123})
  const first=valid(preview(start,'trees',{count:80}))
  assert.match(preview(first,'trees',{replace:true,count:80}).idle,/Same planting/)
  const raw=JSON.parse(editorJSON(valid(preview(first,'shrubs',{count:16}))))
  raw.theater.region='desert'
  const n=start.items.length
  raw.items[n].x=Number((raw.items[n].x+.05).toFixed(2))
  raw.items[n+1].note='lookout'
  raw.items[n+2].s=.5
  const attached=n+41
  raw.studioEffects={version:1,cues:[{...defaultCue('environment.smoke'),mode:'attached',item:attached}]}
  const state=new MapEdits(raw),before=editorJSON(state.map)
  const r=preview(state.map,'trees',{replace:true,count:23})
  const after=valid(r)
  assert.equal(r.replaced,76)
  assert.ok(r.items.every(o=>o.k==='cactus'))
  assert.equal(r.found,23)
  assert.match(r.warning,/Replaces 76 generated trees with 23/)
  assert.equal(editorJSON(state.map),before)
  const next=JSON.parse(editorJSON(after))
  assert.deepEqual(next.items.slice(0,n+3),raw.items.slice(0,n+3))
  assert.deepEqual(next.items[next.studioEffects.cues[0].item],raw.items[attached])
  assert.deepEqual(next.items.slice(n+4,-23),raw.items.slice(-16))
  assert.equal(movableCover(after,'trees').size,23)
  assert.equal(movableCover(after,'shrubs').size,16)
  assert.ok(state.change(()=>after))
  assert.ok(state.undo())
  assert.equal(editorJSON(state.map),before)
})

test('a planting replacement honours the circle and only the selected feature pass',()=>{
  const area={whole:false,x:67,z:48,radius:52}
  const trees=valid(preview(field('flat','desert'),'trees',{count:42,...area}))
  const remote=valid(preview(trees,'trees',{count:20,...area,x:-75}))
  const shrubs=valid(preview(remote,'shrubs',{count:37,...area}))
  const before=JSON.parse(editorJSON(shrubs))
  assert.ok(shrubs.items.slice(-37).some(o=>o.k==='cactus'))
  const changed=preview(shrubs,'trees',{...area,count:22,replace:true,seed:94})
  const after=JSON.parse(editorJSON(valid(changed)))
  assert.equal(changed.replaced,42)
  assert.deepEqual(after.items.slice(-79,-22),before.items.slice(-57))
  assert.ok(changed.items.every(p=>dist(p,area)<area.radius))
  const miss=preview(shrubs,'trees',{...area,z:-110,radius:11,count:4,replace:true})
  assert.match(miss.error,/No unchanged generated/)
  assert.equal(miss.map,undefined)
})

test('water survives paint, resize and author metadata. Small maps reject clipped basins',()=>{
  const source=valid(preview(field('flat'),'lake',{x:95,z:22,radius:29,whole:false}))
  const raw=JSON.parse(editorJSON(source)),w=raw.landform.waterBodies[0]
  w.note='spring'
  const map=editableMap(raw)
  const {x,z}=w
  assert.ok(map.terrain.height(x,z)<w.level)
  assert.throws(()=>configureTerrain(map,{...terrainSettings(map),size:160}),/banks/)
  const state=new MapEdits(map)
  state.change(m=>configureTerrain(m,{...terrainSettings(m),size:512}))
  near(state.map.terrain.height(x,z),map.terrain.height(x,z))
  assert.equal(JSON.parse(editorJSON(state.map)).landform.waterBodies[0].note,w.note)
  state.change(levelBrush(state.map,32,{x,z},{mode:'fixed',fixed:w.level+2}).apply)
  near(state.map.terrain.height(x,z),w.level+2)
  assert.ok(state.undo());near(state.map.terrain.height(x,z),map.terrain.height(x,z))
})
