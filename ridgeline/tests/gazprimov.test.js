import test from 'node:test'
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {campaignState,campaignVictory,missionSlot,theaters} from '../src/gazprimov.js'
import {siestaMap} from '../src/siesta.js'
import {infernoMap} from '../src/inferno/map.js'
import {defaultMap,checkMission} from '../src/world.js'
import {roster,selectedMap} from '../src/roster.js'

const known=ids=>campaignState(ids).known.map(t=>t.id)
const reported=ids=>campaignState(ids).reports.map(r=>r.theater).filter(Boolean)
const all=['MEX','ROU','BIH','BGR']
const json=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),'utf8'))

test('Every available country has a boundary, a unique position and a playable roster entry',async()=>{
  const borders=await json('../campaign-preview/assets/countries.json')
  const paths=(await readdir(new URL('../missions/',import.meta.url)))
    .filter(f=>f.endsWith('.json')).sort().map(f=>'../missions/'+f)
  paths.push('../../ghost-studio/examples/cinder-lane.json')
  const maps=await Promise.all(paths.map(async path=>checkMission(await json(path))))
  const ids=paths.map(path=>path.split('/').pop().slice(0,-5))
  const app={roster:roster(maps),library:[defaultMap()],siesta:siestaMap(),inferno:infernoMap()}
  const seen=new Set()
  assert.deepEqual(theaters.map(t=>t.id),all)
  assert.equal(new Set(theaters.map(t=>[t.lon,t.lat].join())).size,theaters.length)
  for(const t of theaters){
    assert.ok(borders.find(b=>b.id===t.id)?.d.startsWith('M'),t.id)
    assert.ok(t.missions.length)
    for(const m of t.missions){
      app.choice=missionSlot(m.id,ids)
      const map=selectedMap(app)
      assert.equal(map.name,m.id==='cinder-story'?'Cinder Lane · Night Register':m.name)
      assert.ok(!seen.has(app.choice))
      seen.add(app.choice)
    }
  }
  assert.equal(seen.size,6)
  assert.equal(missionSlot('cinder-story',[]),undefined)
  assert.equal(missionSlot('user-map',ids),undefined)
})

test('A new or malformed save cannot grant theaters or expose future orders',()=>{
  for(const save of [null,undefined,2,'siesta',{stage:2,wins:['siesta']},[3,null,{},['siesta'],'roster2','inferno','first-light']]){
    const s=campaignState(save)
    assert.deepEqual(s.wins,[])
    assert.deepEqual(known(save),all.slice(0,2))
    assert.equal(s.reports.length,1)
    assert.doesNotMatch(s.reports[0].text,/Bosnia|Bulgaria|First Light|Ash Crossing/i)
  }
})

test('One report per distinct intelligence victory in either order',()=>{
  for(const [first,second] of [['siesta','cinder-story'],['cinder-story','siesta']]){
    const progress=['cinder-inferno','cinder-lane',first,first,'first-light']
    assert.deepEqual(known(progress),all.slice(0,3))
    assert.deepEqual(reported(progress),['BIH'])
    progress.push(second,'inferno',second,first)
    const s=campaignState(progress)
    assert.deepEqual(s.wins,['cinder-inferno','cinder-lane',first,'first-light',second,'inferno'])
    assert.deepEqual(known(progress),all)
    assert.deepEqual(reported(progress),['BIH','BGR'])
    assert.deepEqual(campaignState(JSON.parse(JSON.stringify(s.wins))),s)
  }
})

test('A locked victory is discarded even if later entries would permit it',()=>{
  const s=campaignState(['inferno','first-light','siesta','inferno','cinder-story'])
  assert.deepEqual(s.wins,['siesta','cinder-story'])
  assert.deepEqual(known(s.wins),all)
  assert.deepEqual(known(['cinder-lane','cinder-inferno']),['MEX','ROU'])
})

test('Case recovery requires the right three cases, extraction and a solo win',()=>{
  const intel=Array.from({length:3},()=>({done:true}))
  for(const id of ['siesta','inferno']){
    const match={status:'won',map:{collectIntel:id==='inferno'},intel,saved:true}
    assert.equal(campaignVictory(id,match),true)
    for(const patch of [{coop:true},{status:'live'},{status:'lost'},{status:'draw'},{saved:false},
      {intel:intel.slice(1)},{intel:[...intel.slice(1),{done:false}]},{map:{collectIntel:id==='siesta'}}]){
      assert.equal(campaignVictory(id,{...match,...patch}),false)
    }
    assert.equal(campaignVictory('user-map',match),false)
  }
})

test('Winning the city never satisfies Night Register without the register and evacuation',()=>{
  const operation={story:true,reason:'won',stages:[{goals:[{kind:'extract',done:true}]}]}
  const match={status:'won',operation,territory:{reason:'hold'},notebook:[{radio:'recovered'}]}
  assert.equal(campaignVictory('cinder-story',match),true)
  assert.equal(campaignVictory('cinder-inferno',match),false)
  for(const patch of [{operation:null},{operation:{...operation,reason:'lost'}},{operation:{...operation,stages:[]}},
    {notebook:[{radio:'request'}]},{coop:true},{status:'lost'}]){
    assert.equal(campaignVictory('cinder-story',{...match,...patch}),false)
  }
})

test('The two rescues and the city battle record completion without issuing a report',()=>{
  for(const id of ['first-light','cinder-lane']){
    assert.equal(campaignVictory(id,{status:'won',saved:true,prisoner:{}}),true)
    assert.equal(campaignVictory(id,{status:'won',saved:false,prisoner:{}}),false)
    assert.equal(campaignVictory(id,{status:'lost',saved:true,prisoner:{}}),false)
  }
  for(const reason of ['hold','time'])assert.equal(campaignVictory('cinder-inferno',{status:'won',territory:{reason}}),true)
  assert.equal(campaignVictory('cinder-inferno',{status:'draw',territory:{reason:'elimination'}}),false)
  assert.deepEqual(reported(['siesta','first-light','cinder-lane','cinder-inferno']),['BIH'])
})
