import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {deploymentWorld,emptyMap} from '../ridgeline/src/world.js'
import {catalog} from './headless/catalog.mjs'
import {edit,patch} from './headless/edit.mjs'
import {produce,adopt,provenance,verify} from './headless/produce.mjs'
import {startBattle} from './src/battle-draft.js'

const recipe={name:'Night convoy',environment:{time:'night'},landmarks:{lane:[8,-6]},
  props:{truck:{k:'truck',at:[41,12]}},
  effects:[
    {preset:'Burning City Block',at:'lane'},
    {preset:'Burning City Block',at:{from:'lane',offset:[0,23]}},
    {id:'environment.smoke',at:'lane',mode:'path',to:[40,3],count:3,trigger:{kind:'capture',point:1}},
    {id:'environment.wreck',prop:'truck'}
  ],battlefield:startBattle(emptyMap())}

test('headless authoring shares the registry and produces deployable, editable groups',()=>{
  assert.equal(Object.keys(catalog('effects')).length,21)
  assert.equal(catalog('effects','combat.round').fields.distance.max,300)
  assert.equal(Object.keys(catalog('presets')).length,10)
  assert.equal(catalog('battlefield','events').length,11)
  const {map}=produce(recipe),{cues}=map.studioEffects
  assert(verify(map).ok)
  assert.equal(cues[0].group,'Burning City Block')
  assert.equal(cues.at(-3).group,'Burning City Block 2')
  assert.equal(cues.at(-2).trigger.point,1)
  assert.equal(map.items[cues.at(-1).item].k,'truck')
  const world=deploymentWorld(JSON.parse(JSON.stringify(map)))
  assert.equal(world.map.battlefield.preset,'frontline')
  assert.deepEqual(world.map.studioEffects,map.studioEffects)
  assert.equal(world.map.studioRecipe,undefined)
  const alternate=patch(recipe,{effects:null,studioEffects:map.studioEffects})
  assert.deepEqual(produce(alternate).map.studioEffects,map.studioEffects)
})

test('reindex attachments on mission regeneration, protect edits and adopted fields',()=>{
  const source=produce(recipe).map
  const update=patch(recipe,{mission:{enemies:[[32,-23]]},props:{truck:{at:[55,5]}}})
  const result=produce(update,{source}).map
  assert(verify(result).ok)
  const c=result.studioEffects.cues.at(-1)
  assert.equal(c.x,55)
  assert.equal(result.items[c.item].k,'truck')
  const edited=edit(editorJSON(result),{},['studioEffects.cues.0.height=6','battlefield.squads=4'])
  const changed=produce({...update,name:'Morning'},{source:edited}).map
  assert.equal(changed.studioEffects.cues[0].height,6)
  assert.throws(()=>produce({...update,effects:[]},{source:changed}),/Manual edit in studioEffects/)
  assert.throws(()=>produce(patch(update,{battlefield:{squads:5}}),{source:changed}),/Manual edit in battlefield/)
  const copy=adopt(JSON.stringify(edited))
  for(const k of ['battlefield','studioEffects']){
    assert(provenance(copy).imported.includes(k))
    assert.throws(()=>produce({...provenance(copy).recipe,[k]:source[k]},{source:copy}),/Imported/)
  }
  const trimmed=produce(patch(recipe,{effects:null,battlefield:null}),{source}).map
  assert.equal(trimmed.studioEffects,undefined)
  assert.equal(trimmed.battlefield,undefined)
})

test('guard unsupported commands and invalid or mixed layers',()=>{
  for(const delta of [
    {effects:[{id:'bogus',at:'lane'}]},{effects:[{preset:'Unknown',at:[0,0]}]},
    {effects:[{id:'audio.cannon',at:[2,3],volume:0}]},{effects:[{id:'audio.cannon',prop:'missing'}]},
    {effects:[{preset:'Burning City Block',at:[110,0]}]},{operations:[{}]},
    {studioEffects:{version:1,cues:[]}},{battlefield:{...recipe.battlefield,squads:12}}
  ])assert.throws(()=>produce({...recipe,...delta}))
  assert.throws(()=>edit(JSON.stringify(emptyMap()),{battlefield:recipe.battlefield}),/version 4/)
  const legacy=produce({name:'Legacy'}).map
  assert(verify(produce({...recipe,name:'Updated'},{source:legacy}).map).ok)
})

test('CLI build, update, inspect and runtime export retain new data without recipe metadata',t=>{
  const dir=mkdtempSync(join(tmpdir(),'studio-effects-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const path=name=>join(dir,name+'.json')
  const cli=fileURLToPath(new URL('./level.mjs',import.meta.url))
  const run=(...args)=>JSON.parse(execFileSync(process.execPath,[cli,...args],{encoding:'utf8'}))
  writeFileSync(path('plan'),JSON.stringify(recipe))
  assert(run('build',path('plan'),'-o',path('map')).ok)
  assert(run('update',path('map'),'--set','effects.2.count=4','-o',path('next')).ok)
  assert.equal(run('inspect',path('next')).battlefield.squads,3)
  assert(run('export',path('next'),'--runtime','-o',path('live')).ok)
  const map=JSON.parse(readFileSync(path('live')))
  assert.equal(map.studioRecipe,undefined)
  assert.equal(map.studioEffects.cues.at(-2).count,4)
})
