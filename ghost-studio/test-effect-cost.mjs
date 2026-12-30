import test from 'node:test'
import assert from 'node:assert/strict'
import {effectLoad,effectCost} from './src/effect-cost.js'
import {effects} from '../ridgeline/src/studio-effects.js'
import {defaultCue} from '../ridgeline/src/studio-cues.js'
import {budgets,environmentCatalog} from '../ridgeline/src/effect-catalog.js'
import {emptyMap} from '../ridgeline/src/world.js'

const field=(...cues)=>({...emptyMap(),studioEffects:{version:1,cues}})
const smoke=defaultCue('environment.smoke')

test('every authorable effect has a positive pool limit and a one-shot estimate',()=>{
  for(const {id} of effects){
    const cue=defaultCue(id),c=effectCost(cue)
    assert.equal(c.instances,1)
    assert.equal(c.rate,0)
    assert.equal(c.active,1)
    assert(c.pool&&c.limit>0&&c.label.includes(c.pool))
    assert.equal(effectLoad(field(cue)).pools[0].limit,c.limit)
  }
  assert.deepEqual(effectLoad(emptyMap()).warnings,[])
})
test('repeat overlap respects chance, finite schedules, disabled rows and refreshing fires',()=>{
  const row={...smoke,mode:'area',spread:12,count:3,interval:2,chance:50}
  const l=effectLoad(field(row,{...row,disabled:true},{...row,chance:0}))
  assert.equal(l.cues,1)
  assert.equal(l.rate,.75)
  assert.equal(l.active,9)
  assert.equal(l.pools[0].limit,environmentCatalog['environment.smoke'].limit)
  assert.match(l.warnings[0],/Smoke sites/)
  assert.equal(effectCost({...row,until:2}).active,6)
  assert.equal(effectCost({...row,until:1}).rate,0)
  assert.equal(effectCost({...defaultCue('environment.structure'),interval:1}).active,1)
})
test('path placement is spatial, listener sources are separate, scatter is deterministic',()=>{
  const path={...smoke,mode:'path',x:-60,to:{x:60,z:0},count:3}
  const map=field(path,{...smoke,x:4},{...smoke,mode:'global'})
  const load=effectLoad(map)
  assert.equal(load.global,1)
  assert.deepEqual(load.peak,{x:0,z:0,radius:27,instances:2})
  const area=field({...smoke,mode:'area',count:12,spread:100})
  const before=JSON.stringify(area)
  assert.deepEqual(effectLoad(area),effectLoad(area))
  assert.equal(JSON.stringify(area),before)
})
test('opposite time filters share capacity and simultaneous starts use the frame budget',()=>{
  const row={...defaultCue('combat.round'),mode:'area',count:12,spread:8}
  const map=field(row,{...row,time:'day'},{...row,time:'night'})
  assert.deepEqual(effectLoad(map).warnings,[])
  map.studioEffects.cues.push(row)
  const load=effectLoad(map)
  assert.match(load.warnings[0],/36 instances.*24 per frame/)
  assert.equal(load.pools[0].limit,budgets.traces)
  assert.equal(load.pools[0].active,36)
})
test('salvo estimates separate gameplay smoke and account for shared combat effects',()=>{
  const map=field(smoke)
  const region={rounds:8,spacingMs:300,duration:10,kind:'smoke'}
  map.battlefield={barrages:[region,{...region,kind:'mortar'},{...region,kind:'distant',cosmetic:true}]}
  const {pools,warnings}=effectLoad(map)
  assert.equal(pools.find(p=>p.pool==='Smoke sites').active,1)
  assert.equal(pools.find(p=>p.pool==='Shared smoke sites').active,8)
  assert.equal(pools.find(p=>p.pool==='Bursts').active,16)
  assert(warnings.some(w=>w.includes('Bursts')))
})
