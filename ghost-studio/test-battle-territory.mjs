import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,defaultMap,emptyMap,item,pos} from '../ridgeline/src/world.js'
import {Mission} from '../ridgeline/src/sim.js'
import {mapStatus} from '../ridgeline/src/editor-state.js'
import {infernoMap} from '../ridgeline/src/inferno/map.js'
import {battleMap,battlePreset,startBattle} from './src/battle-draft.js'
import {startTerritory,mirrorForces,sidePins,territoryWarnings} from './src/territory-draft.js'
import {battleFields} from './src/battle-controls.js'
import {exportMission,readMission} from './src/files.js'
import {catalog} from './headless/catalog.mjs'
import {produce} from './headless/produce.mjs'
import {validate} from './headless/validate.mjs'

test('defaults deploy independent, finite armies in a new mission and an existing director layout',()=>{
  for(const source of [emptyMap(),defaultMap(),infernoMap()]){
    const original=JSON.stringify(source)
    const battle=startTerritory(source,source.battlefield)
    const mission=readMission(exportMission(battleMap(source,battle)))
    assert.deepEqual(mission.battlefield,battlePreset(battle))
    assert.match(mapStatus(mission).message,/control zone/)
    assert.equal(JSON.stringify(source),original)
    assert.equal(battle.territory.timeLimit,0)
    assert.equal(battle.territory.minimum,1)
    assert.equal(battle.territory.ratio,2)
    assert.equal(battle.territory.hold,120)
    const report=validate(mission)
    assert.equal(report.errors,0,JSON.stringify(report.issues))
    assert.deepEqual(report.metrics.territory.reserves,[150,150])
    for(const mode of ['soloSpawn','coopSpawn'])assert.deepEqual(report.metrics[mode],{friendlies:40,enemies:40})
    assert.match(battleFields(battle,'zone',0,mission),/On timeout/)
    assert.match(battleFields(battle,'enemy',1,mission),/spawns.0.x/)
    assert.doesNotMatch(battleFields(battle,'director',0,mission),/Squads per side|Rally favors|Waves<\/th>/)
  }
})

test('dormant classic markers cannot veto new territorial deployments',()=>{
  const source=emptyMap(),prisoner=source.items.find(p=>p.k==='prisoner')
  source.items.push(item('crate',prisoner.x,prisoner.z))
  assert.throws(()=>startBattle(source),/blocked/)
  const map=battleMap(source,startTerritory(source))
  assert.equal(new Mission(checkMission(map)).prisoner,null)
  assert.throws(()=>checkMission(battleMap(map,null)),/blocked/)
})

test('mirror copies settings only, presets retain both independent routes, advisories permit asymmetry',()=>{
  const source=emptyMap(),battle=startTerritory(source)
  const zone=battle.territory,[a,b]=zone.sides
  Object.assign(a,{start:20,cap:25,vehicles:false,interval:25,reserve:301,replacements:29})
  a.route.push(pos(14,36),pos(12,18))
  b.route.push(pos(-16,-20))
  mirrorForces(zone,0)
  assert.equal(b.vehicles,false)
  assert.equal(b.reserve,301)
  assert.deepEqual(b.route,[pos(-16,-20)])
  assert.notDeepEqual(b.spawns,a.spawns)
  assert.deepEqual(sidePins(a).map(p=>p.path),['starts.0.','spawns.0.','route.0.','route.1.'])
  b.reserve=0;b.cap=20
  Object.assign(zone,{minimum:22,timeLimit:20,hold:60,resolution:'majority'})
  const warnings=territoryWarnings(battle).join('\n')
  assert.match(warnings,/Enemy forces cannot/)
  assert.match(warnings,/reinforcement load/)
  assert.match(warnings,/clock expires/)
  const sim=new Mission(checkMission(battleMap(source,battlePreset(battle))))
  assert.deepEqual(sim.territory.reserves,[301,0])
  assert.equal(sim.prisoner,null)
  assert.deepEqual(sim.map.battlefield.territory,zone)
})

test('reachable, exterior reinforcement gates and valid routes are required',()=>{
  const source=emptyMap()
  source.items.push(item('crate',11,35))
  const b=startTerritory(source),enemy=b.territory.sides[1]
  const check=()=>checkMission(battleMap(source,b))
  enemy.spawns=[pos(0,0)]
  assert.throws(check,/outside the control zone/)
  enemy.spawns=[pos(0,-43)]
  enemy.route=[pos(11,35)]
  assert.throws(check,/route/)
  enemy.route=[]
  enemy.starts=[]
  assert.throws(check,/starts/)
  enemy.starts=[pos(10,-43)]
  b.territory.radius=0
  assert.throws(check,/radius/)
})

test('Level CLI builds a reusable territorial mission, preserves metadata and rejects misspelled fields',()=>{
  const battle=startTerritory(emptyMap())
  battle.territory=catalog('battlefield','territory')
  const recipe={name:'Battery Road',size:160,terrain:{base:'flat'},battlefield:battle}
  const {map}=produce(recipe)
  assert.deepEqual(map.battlefield.territory,battle.territory)
  const source=JSON.parse(exportMission(map))
  source.battlefield.territory.sides[0].spawns[0].note='east of the well'
  const saved=readMission(JSON.stringify(source))
  assert.equal(JSON.parse(exportMission(saved)).battlefield.territory.sides[0].spawns[0].note,'east of the well')
  delete source.battlefield.territory.sides
  assert.equal(readMission(JSON.stringify(source)).battlefield.territory.sides[0].reserve,150)
  battle.territory.sides[0].reserves=10
  assert.throws(()=>produce(recipe),/reserves is unknown/)
})
