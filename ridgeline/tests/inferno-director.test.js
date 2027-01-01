import {observeBattle} from './observe-battle.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {infernoMap} from '../src/inferno/map.js'
import {reinforce} from '../src/inferno/front.js'
import {advanceDirector} from '../src/inferno/director.js'
import {checkMission,defaultMap} from '../src/world.js'
import {Mission} from '../src/sim.js'
const run=preset=>new Mission(checkMission(infernoMap(preset)),{battleSeed:91})

test('presets respect the authored ceiling, classic missions and files without a director',()=>{
  const levels=['restrained','frontline','inferno'].map(run)
  assert.deepEqual(levels.map(s=>s.battlefield.units.filter(u=>u.hp).length),[16,24,48])
  for(const s of levels)assert(s.battlefield.units.length<=64)
  const old=infernoMap()
  delete old.battlefield.preset
  assert(!new Mission(checkMission(old)).battlefield.director)
  assert(!new Mission(defaultMap()).battlefield)
  assert.throws(()=>checkMission(infernoMap('unbounded')))
})
test('a live round regroups and launches a counterattack, without removing actors or incoming rounds',()=>{
  const s=run('frontline'),b=s.battlefield,d=b.director
  observeBattle(s)
  const phases=new Set(),ticks={},fire={}
  for(let i=0;i<30*118;i++){
    s.step(1/30)
    phases.add(d.phase)
    ticks[d.phase]=(ticks[d.phase]||0)+1
    for(const e of s.events){
      if(e.type==='shot'||e.event==='vehicle.fire')fire[d.phase]=(fire[d.phase]||0)+1
      if(d.phase==='lull'&&!e.cosmetic)assert(!['vehicle.fire','barrage.incoming'].includes(e.event))
    }
    s.events.length=0
    assert.equal(b.units.length,24)
  }
  assert.deepEqual([...phases],['contact','lull','rally','surge'])
  assert((fire.lull||0)/ticks.lull<fire.surge/ticks.surge*.4)
  assert.equal(s.stats.shots,0)
  assert.equal(s.status,'live')
})
test('critical health, active search and extraction interrupt escalation and do not cancel objectives',()=>{
  for(const change of [s=>s.players[0].hp=12,s=>s.intel[0].search={side:0},s=>s.intel.forEach(site=>site.done=true)]){
    const s=run('inferno'),d=s.battlefield.director
    change(s)
    s.time=5;advanceDirector(s)
    assert.equal(d.phase,'lull')
    assert.equal(d.artillery,0)
    s.time=d.until+1;advanceDirector(s)
    assert.equal(d.phase,'rally')
    s.time=d.until+1;advanceDirector(s)
    assert.notEqual(d.phase,'surge')
    assert.equal(s.status,'live')
  }
})

test('restrained relief fills vacancies within the active headcount budget',()=>{
  const s=run('restrained'),b=s.battlefield
  assert.equal(reinforce(s,0),0)
  b.teams[0][0].hp=0
  assert.equal(reinforce(s,0,undefined,2),1)
  assert.equal(b.teams[0].filter(u=>u.hp).length,8)
})
