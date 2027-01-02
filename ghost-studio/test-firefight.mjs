import assert from 'node:assert/strict'
import test from 'node:test'
import {catalog} from './headless/catalog.mjs'
import {edit} from './headless/edit.mjs'
import {produce,verify} from './headless/produce.mjs'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {emptyMap,cleanMap} from '../ridgeline/src/world.js'
import {Mission} from '../ridgeline/src/sim.js'
import {exportMission,readMission} from './src/files.js'

test('firefight settings survive recipe revisions, manual edits, runtime export and old terrain versions',()=>{
  const firefight={silenceSeconds:4,suppressSeconds:2,regularSeconds:4.5,regularMax:47,recovery:2.2,bleedSeconds:26,criticalBlood:33,primaryPenalty:45}
  const recipe={name:'Crossfire',firefight}
  const {map}=produce(recipe)
  assert(verify(map).ok)
  assert.deepEqual(map.firefight,firefight)
  const changed={...firefight,opening:0}
  const next=produce({...recipe,firefight:changed},{source:editorJSON(map)})
  assert.deepEqual(next.changed,['firefight'])
  assert.deepEqual(next.map.firefight,changed)
  const manual=edit(editorJSON(map),{},['firefight.ramp=7'])
  const runtime=new Mission(readMission(exportMission(manual)))
  assert.equal(runtime.firefight.ramp,7)
  assert.equal(runtime.firefight.silenceSeconds,4)
  assert.equal(runtime.firefight.suppressSeconds,2)
  assert.equal(catalog("firefight","silenceSeconds").default,5)
  assert.equal(runtime.players[0].medical.criticalBlood,33)
  assert.equal(runtime.firefight.bleedSeconds,26)
  assert.equal(runtime.firefight.regularMax,47)
  assert.equal(runtime.firefight.veteranSeconds,3)
  assert.throws(()=>produce({...recipe,firefight:changed},{source:editorJSON(manual)}),/Manual edit/)
  const legacy=edit(editorJSON(emptyMap()),{firefight})
  assert.deepEqual(cleanMap(legacy).firefight,firefight)
  assert.equal(legacy.version,1)
  assert(!('firefight' in edit(editorJSON(legacy),{firefight:null})))
  assert.equal(catalog('firefight','regularSeconds').default,4)
  assert.deepEqual(catalog('schema','firefight'),Object.keys(catalog('firefight')))
})

test('invalid overrides cannot reach a deployment through recipes or manual imports',()=>{
  for(const firefight of [null,[],{silenceSeconds:0},{suppressSeconds:12},{regularMax:100},{ramp:'3'},{unknown:1},{opening:-1},{recovery:0},{criticalBlood:0},{bandageSeconds:0},{slowPercent:101},{bleedSeconds:-1}]){
    assert.throws(()=>cleanMap({...emptyMap(),firefight}))
    assert.throws(()=>produce({name:'Invalid',firefight}))
  }
})
