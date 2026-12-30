import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,defaultMap,emptyMap,item,pos} from '../ridgeline/src/world.js'
import {Mission} from '../ridgeline/src/sim.js'
import {mapStatus} from '../ridgeline/src/editor-state.js'
import {infernoMap} from '../ridgeline/src/inferno/map.js'
import city from '../ridgeline/missions/cinder-inferno.json' with {type:'json'}
import {battleMap,battlePreset,startBattle} from './src/battle-draft.js'
import {startTerritory,mirrorForces,sidePins,territoryWarnings} from './src/territory-draft.js'
import {battleFields} from './src/battle-controls.js'
import {exportMission,readMission} from './src/files.js'
import {catalog} from './headless/catalog.mjs'
import {produce,provenance,verify} from './headless/produce.mjs'
import {validate} from './headless/validate.mjs'

const forces=sides=>sides.map(({start,reserve,cap,wave,interval,replacements})=>
  ({start,reserve,cap,wave,interval,replacements}))

test('defaults deploy independent, finite armies in a new mission and an existing director layout',()=>{
  const sides=city.battlefield.territory.sides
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
    assert.deepEqual(forces(battle.territory.sides),forces(sides))
    assert.deepEqual(report.metrics.territory.reserves,sides.map(s=>s.reserve))
    for(const mode of ['soloSpawn','coopSpawn'])assert.deepEqual(report.metrics[mode],{friendlies:sides[0].start,enemies:sides[1].start})
    assert.match(battleFields(battle,'zone',0,mission),/On timeout/)
    assert.match(battleFields(battle,'enemy',1,mission),/spawns.0.x/)
    assert.doesNotMatch(battleFields(battle,'director',0,mission),/Squads per side|Rally favors|Waves<\/th>/)
  }
})

test('new layouts share city settings without inheriting its streets or changing saved layouts',()=>{
  const expected=forces(city.battlefield.territory.sides)
  const source=emptyMap(),battle=startTerritory(source)
  for(const [f,side] of battle.territory.sides.entries()){
    assert.deepEqual(side.starts,[battle.bases[f]])
    assert.deepEqual(side.spawns,[battle.bases[f]])
    assert.deepEqual(side.route,[])
  }
  battle.territory.sides[0].reserve=0
  battle.territory.sides[1].interval=123
  const saved=battlePreset(battle)
  assert.deepEqual(startTerritory(source,saved),battle)
  assert.deepEqual(forces(startTerritory(source).territory.sides),expected)
  assert.deepEqual(forces(catalog('battlefield','territory').sides),expected)
  delete saved.territory.sides
  assert.deepEqual(forces(battlePreset(saved).territory.sides),
    Array(2).fill({start:40,reserve:150,cap:50,wave:10,interval:45,replacements:4}))
})

test('new recipes seed only omitted force values and preserve the balance used for updates and verification',()=>{
  const battle=startBattle(emptyMap())
  battle.territory={x:0,z:0,radius:25}
  const recipe={name:'Gatehouse',size:160,battlefield:battle},expected=forces(city.battlefield.territory.sides)
  const {map}=produce(recipe)
  assert.deepEqual(forces(map.battlefield.territory.sides),expected)
  assert.equal(battle.territory.sides,undefined)
  assert.equal(verify(map).ok,true)
  const old=produce(recipe,{forceDefaults:null}).map
  assert.equal(provenance(old).forceDefaults,undefined)
  assert.equal(verify(old).ok,true)
  const revised=structuredClone(recipe)
  revised.battlefield.territory.hold=60
  const update=produce(revised,{source:old}).map
  assert.equal(update.battlefield.territory.sides[0].reserve,150)
  assert.equal(verify(update).ok,true)
  const smaller=structuredClone(expected)
  smaller[1].reserve=12
  const archived=produce(recipe,{forceDefaults:smaller}).map
  assert.deepEqual(forces(produce(revised,{source:archived}).map.battlefield.territory.sides),smaller)
  assert.equal(verify(archived).ok,true)
  battle.territory.sides=[{reserve:0,cap:10,vehicles:false,replacements:0},{wave:3,start:50}]
  const [friendly,enemy]=produce(recipe).map.battlefield.territory.sides
  assert.deepEqual(forces([friendly,enemy]),[
    {...expected[0],reserve:0,cap:10,start:10,replacements:0},
    {...expected[1],wave:3,start:50,cap:50}])
  assert.equal(friendly.vehicles,false)
  battle.territory.sides[0].start=11
  assert.throws(()=>produce(recipe),/starting infantry/)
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
