import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkMission,defaultMap,deploymentWorld,emptyMap} from '../ridgeline/src/world.js'
import {configureOperations,configureTheater,editableMap,editorJSON,MapEdits} from '../ridgeline/src/editor-state.js'
import {barrageKinds,incidentKinds} from '../ridgeline/src/inferno/config.js'
import {infernoMap} from '../ridgeline/src/inferno/map.js'
import {Mission} from '../ridgeline/src/sim.js'
import {createOperation} from '../ridgeline/src/operation-plan.js'
import {configureTerrain,terrainSettings} from './src/terrain.js'
import {battleMap,battlePreset,startBattle,supportRow} from './src/battle-draft.js'
import {exportMission,readMission} from './src/files.js'

const cinder=()=>readMission(readFileSync(new URL('./examples/cinder-lane.json',import.meta.url),'utf8'))
const data=m=>JSON.parse(editorJSON(m))

test('build working battle positions, support routes and incidents on existing classics',()=>{
  for(const map of [emptyMap(),defaultMap(),cinder()]){
    const original=editorJSON(map),battle=startBattle(map)
    for(const [section,kinds] of Object.entries({
      vehicles:['tank','tank','apc','apc','mg','mg','heli','heli'],barrages:barrageKinds,events:incidentKinds
    }))for(const kind of kinds)battle[section].push(supportRow(section,kind,map,battle))
    const copy=readMission(exportMission(battleMap(map,battle)))
    assert.equal(editorJSON(map),original)
    assert.equal(copy.version,4)
    if(map.version===4)assert.deepEqual(copy.theater,map.theater)
    assert.deepEqual(copy.battlefield,battlePreset(battle))
    const world=deploymentWorld(copy)
    const sim=new Mission(world.map,{world,battleSeed:7,coop:true})
    for(let i=0;i<60;i++)sim.step(1/30)
    assert.equal(sim.battlefield.units.length,24)
    assert.equal(sim.battlefield.director.phase,'contact')
    assert.equal(sim.battlefield.vehicles.length,8)
    assert.equal(sim.battlefield.batteries.length,5)
    assert.equal(sim.battlefield.scenario.rules.length,11)
    assert.equal(sim.battlefield.batteries.at(-1).config.cosmetic,true)
    assert.equal(sim.status,'live')
    assert.equal(sim.stats.shots,0)
  }
})

test('full presets use the shared schema and recheck map limits on destination',()=>{
  const source=infernoMap().battlefield
  const copy=battlePreset(source)
  copy.points[0].x=900
  assert.notEqual(source.points[0].x,900)
  assert.throws(()=>battleMap(emptyMap(),copy),/outside/)
  copy.points[0].x=1000
  assert.throws(()=>battlePreset(copy))
  for(const invalid of [{preset:'custom'},{squads:9},{vehicles:null},{waveSeconds:5},{points:[]},{events:[{}]}])
    assert.throws(()=>battlePreset({...source,...invalid}))
  assert.throws(()=>supportRow('vehicles','car',emptyMap(),source))
  assert.throws(()=>supportRow('events','collapse',emptyMap(),source))
  assert.throws(()=>supportRow('barrages','rocket',emptyMap(),source))
})

test('preserve nested author data separately from live configuration and undo removal',()=>{
  const source=infernoMap()
  source.writer='Studio'
  source.battlefield.note='Editor'
  source.battlefield.vehicles[1].from.note='Depot'
  source.battlefield.points[0].label='Old post'
  const state=new MapEdits(source)
  const edit=data(state.map.battlefield)
  edit.preset='inferno'
  assert(state.change(m=>battleMap(m,edit)))
  const saved=JSON.parse(exportMission(state.map))
  assert.equal(saved.writer,'Studio')
  assert.deepEqual(saved.battlefield,edit)
  const live=checkMission(state.map)
  assert.equal(live.battlefield.note,undefined)
  assert.equal(live.battlefield.vehicles[1].from.note,undefined)
  assert.equal(live.battlefield.points[0].label,undefined)
  state.change(m=>battleMap(m,null))
  assert.equal(state.map.battlefield,undefined)
  state.undo()
  assert.deepEqual(data(state.map.battlefield),edit)
  state.undo()
  assert.equal(state.map.battlefield.preset,'frontline')
})

test('reject ambiguous legacy fields, mixed operation layers and terrain shrink without changing the map',()=>{
  const legacy=editableMap({...emptyMap(),battlefield:{note:'Archive'}})
  const config=startBattle(emptyMap())
  assert.throws(()=>battleMap(legacy,config),/battlefield/)
  assert.throws(()=>configureTheater(legacy),/battlefield/)
  assert.equal(data(legacy).battlefield.note,'Archive')
  const staged=editableMap(emptyMap())
  const operations=[createOperation(staged)],deployment={index:1,seed:31}
  configureOperations(staged,operations,deployment)
  assert.throws(()=>battleMap(staged,config),/classic/)
  const conflict=editableMap({...staged,battlefield:{note:'legacy'}})
  assert.throws(()=>configureOperations(conflict,[]),/battlefield/)
  config.points[2].x=70
  const state=new MapEdits(battleMap(emptyMap(),config))
  const before=editorJSON(state.map)
  assert.throws(()=>state.change(m=>configureOperations(m,operations,deployment)),/battlefield/)
  assert.throws(()=>state.change(m=>configureTerrain(m,{...terrainSettings(m),size:128})),/outside/)
  assert.equal(editorJSON(state.map),before)
  assert.equal(state.past.length,0)
})
