import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,emptyMap,item,fieldTypes,roadDist,size,pos,World} from '../ridgeline/src/world.js'
import {configureMission,configureTheater,editableMap,editorJSON,environmentDefaults,MapEdits,move,place,remove} from '../ridgeline/src/editor-state.js'
import {cleanTheater,regionNames,streetSurface,theaterDefaults,theaterTypes} from '../ridgeline/src/theater.js'
import {biomes,populationBatch,populationSettings,previewPopulation,removePopulation} from './src/population.js'
import {readMission,exportMission} from './src/files.js'
import {packPreset,packs} from './src/packs.js'
import {inspectSite} from './src/sites.js'
import {configureTerrain,sculptBrush} from './src/terrain.js'

const flat={size:224,base:'flat',seed:75,relief:100}
const legacy=()=>({...emptyMap(),version:2,landform:{...flat}})
const armed=()=>({...legacy(),version:4,...packPreset({},'europe')})

test('authority for region settings, geometry and roads begins with v4',()=>{
  const map=armed()
  for(const [key,invalid] of Object.entries({
    region:['bad','toString','__proto__',true,['snow']],detail:['ultra',55,true,null],roads:['earth','street',[]],
    fire:['all','day',0,{}],ambience:[0,'true',null],skyline:['false',2,{}]
  })){
    assert.throws(()=>cleanTheater({...map.theater,[key]:undefined}))
    for(const value of invalid)assert.throws(()=>checkMission({...map,theater:{...map.theater,[key]:value}}))
  }
  assert.throws(()=>checkMission({...map,theater:null}),/theater/)
  const original={...emptyMap(),theater:map.theater}
  assert.ok(!streetSurface(original))
  assert.equal(checkMission(original).theater,undefined)
  assert.ok(streetSurface(checkMission(map)))
  for(const k of Object.keys(theaterTypes))
    assert.throws(()=>readMission(JSON.stringify({...legacy(),items:[...legacy().items,item(k,41,0)]})),/version 4/)
  for(const key of ['landform','collectIntel','environment','theater']){
    const state=new MapEdits({...emptyMap(),[key]:{userData:17}}),before=editorJSON(state.map)
    assert.throws(()=>state.change(m=>configureTheater(m)),new RegExp(key))
    assert.throws(()=>state.change(m=>place(m,'oak',pos(22,-5))),new RegExp(key))
    assert.equal(editorJSON(state.map),before)
    assert.equal(state.past.length,0)
  }
})

test('v4 preserves nested extras across pack, mission, terrain, export, undo and reload',()=>{
  const before=armed()
  before.environment.clouds={wind:'west'}
  before.theater.artist='Piper'
  before.theater.cues=[{action:'flare'}]
  before.landform.source={title:'dune'}
  before.items.push({...item('terraceHit',25,25),label:'storefront'})
  const state=new MapEdits(readMission(JSON.stringify(before)))
  state.change(m=>configureTheater(m,{...theaterDefaults,detail:'basic',region:'coast'}))
  state.change(m=>configureMission(m,{environment:{...environmentDefaults,time:'night'},initialRoe:'return'}))
  state.change(m=>configureTerrain(m,{...flat,size:512}))
  state.change(m=>{m.items[4].k='terraceRuin'})
  const result=readMission(exportMission(state.map)),raw=JSON.parse(editorJSON(result)),live=checkMission(result)
  assert.equal(live.version,4)
  assert.equal(live.theater.region,'coast')
  assert.equal(live.environment.time,'night')
  assert.equal(raw.theater.artist,'Piper')
  assert.deepEqual(raw.theater.cues,before.theater.cues)
  assert.deepEqual(raw.environment.clouds,before.environment.clouds)
  assert.deepEqual(raw.landform.source,before.landform.source)
  assert.equal(raw.items[4].label,'storefront')
  assert.equal(live.items[4].k,'terraceRuin')
  for(const key of ['Piper','flare','west','storefront','dune'])assert.ok(!JSON.stringify(live).includes(key))
  for(let i=0;i<4;i++)state.undo()
  assert.deepEqual(JSON.parse(editorJSON(state.map)),before)
  for(let i=0;i<4;i++)state.redo()
  assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
})

test('both fire and ground relief stay passable, local and reversible, even after manual grading',()=>{
  const state=new MapEdits(legacy())
  const p=pos(8,12)
  state.change(m=>place(m,'crater',p))
  const pit=state.map.terrain.height(8,12)
  assert.ok(pit<-1.4)
  assert.equal(state.map.version,4)
  state.change(m=>place(m,'crater',p))
  assert.equal(state.map.terrain.height(8,12),pit)
  state.change(m=>remove(m,{index:5}))
  state.change(m=>move(m,{index:4},pos(20,10)))
  assert.equal(state.map.terrain.height(8,12),0)
  assert.equal(state.map.terrain.height(20,10),pit)
  state.change(m=>place(m,'redoubt',p))
  const raised=state.map.terrain.height(8,12)
  assert.ok(raised>2)
  const w=new World(checkMission(state.map))
  assert.equal(w.blocked(8,12),false)
  assert.equal(w.meshGround(8,12),raised)
  state.change(sculptBrush(state.map,'+',4,p,1).apply)
  assert.ok(Math.abs(state.map.terrain.height(8,12)-raised-1)<.01)
  state.change(m=>remove(m,{index:5}))
  assert.equal(state.map.terrain.height(8,12),1)
  state.change(m=>place(m,'terraceHit',pos(-20,-19)))
  state.change(m=>place(m,'blaze',pos(-16,-16),1,1.5))
  const site=inspectSite(state.map,state.map.items.at(-1),6)
  assert.equal(site.conflicts.length,0)
  assert.equal(new World(checkMission(state.map)).solids.filter(o=>o.k==='blaze').length,0)
})

test('rotated hedges, reeds and banana groves conceal at their actual width and remain walkable',()=>{
  for(const k of ['hedge','banana','reeds'])for(const r of [0,1]){
    const q=item(k,10,-25,r,1.8),m=armed()
    const {w,d}=size(q)
    m.items.push(q)
    const world=new World(checkMission(m))
    assert.ok(world.brush(pos(10+w*.49,-25+d*.49)))
    assert.ok(!world.brush(pos(10+w*.51,-25)))
    assert.ok(!world.brush(pos(10,-25-d*.51)))
    assert.ok(world.clear(pos(3,-25),pos(18,-25),.4))
  }
})

test('every additional pack and town block has a repeatable, removable version 4 mix',()=>{
  assert.deepEqual(Object.keys(packs),Object.keys(regionNames))
  assert.equal(Object.keys(theaterTypes).length,37)
  for(const region of [...Object.keys(packs).slice(1),'block']){
    const preset=packPreset({},region==='block'?'europe':region)
    const map=editableMap({...legacy(),version:4,...preset,roads:[[pos(3,-110),pos(3,110)]]})
    const before=editorJSON(map),limit=streetSurface(map)?4:2
    const s={...populationSettings(map),biome:region,seed:386,whole:true,count:region==='block'?15:70}
    assert.ok(biomes[region])
    const a=previewPopulation(map,s),b=previewPopulation(readMission(before),s)
    assert.ifError(a.error)
    assert.equal(a.items.length,s.count)
    assert.equal(editorJSON(a.map),editorJSON(b.map))
    assert.equal(editorJSON(map),before)
    const batch=populationBatch(a.map,4)
    assert.equal(batch.indices.length,s.count)
    assert.ok(a.items.every(o=>fieldTypes[o.k]&&roadDist(map.roads,o.x,o.z)>limit))
    checkMission(readMission(exportMission(a.map)))
    removePopulation(a.map,4)
    assert.equal(editorJSON(a.map),before)
    const upgraded=previewPopulation(editableMap(legacy()),s)
    assert.ifError(upgraded.error)
    assert.equal(upgraded.map.version,4)
    assert.match(upgraded.warning,/version 4/)
  }
})
