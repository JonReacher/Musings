import test from 'node:test'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {at,defaultMap,deploymentWorld,emptyMap,item,mapBound} from '../ridgeline/src/world.js'
import {configureMission,configureTheater,editableMap,editorJSON,MapEdits,mapStatus} from '../ridgeline/src/editor-state.js'
import {createGoal,createStage,templates,zone} from '../ridgeline/src/operation-plan.js'
import {theaterDefaults} from '../ridgeline/src/theater.js'
import {exportMission,readMission} from './src/files.js'
import {canMoveGoal,changeGoal,changeStage,markerAt,OperationDraft,operationPoints} from './src/operation-draft.js'
import {plantingSites} from './src/population.js'
import {performanceReview} from './src/performance.js'
import {configureTerrain,terrainSettings} from './src/terrain.js'

const data=map=>JSON.parse(editorJSON(map))
const start=(template='assault',map=emptyMap())=>{
  const d=new OperationDraft(editableMap(map))
  d.add(template)
  return d
}

test('all templates reuse one classic mission, keep both squads viable and offer a conventional deployment',()=>{
  const source=editableMap(defaultMap()),before=editorJSON(source)
  const d=new OperationDraft(source)
  assert.equal(d.candidate(),source)
  for(const template of Object.keys(templates))d.add(template)
  const map=d.candidate()
  assert.equal(map.version,5)
  assert.equal(map.operations.length,6)
  assert.equal(map.deployment.index,6)
  assert.deepEqual(map.items,source.items)
  assert.equal(map.seed,source.seed)
  assert.ok(mapStatus(map).ok,mapStatus(map).message)
  for(let i=0;i<map.operations.length;i++)for(const coop of [false,true]){
    const roll=deploymentWorld(map,{index:i+1,seed:0},coop).map
    assert.equal(roll.version,4)
    assert.equal(roll.operation.name,d.operations[i].name)
    assert.equal(roll.seed,map.seed)
    assert.ok(!Object.keys(roll).includes('operation'))
    const markers=operationPoints(d.operations[i],roll)
    assert.ok(markers.find(p=>p.id==='alpha').resolved)
    assert.ok(markers.find(p=>p.id==='bravo').resolved)
    assert.ok(markers.find(p=>p.id==='exit').resolved)
    assert.ok(markers.every(p=>p.resolved||p.coop&&!coop))
  }
  d.select(0)
  const classic=d.candidate(),deployed=deploymentWorld(classic).map
  assert.equal(deployed.operation,undefined)
  assert.deepEqual(deployed.items,source.items)
  assert.equal(classic.operations.length,6)
  assert.equal(editorJSON(source),before)
})

test('alternates, patrol ends and custom fields survive an edit, duplication, reordering, export and undo',()=>{
  const d=start('cooperative')
  const goal=d.stage.goals[1]
  goal.at.other={...goal.at,x:42}
  d.op.posts[0].to=zone({x:16,z:30})
  const raw=data(d.candidate())
  raw.creator={revision:21}
  raw.deployment.team='west'
  raw.environment.extra='sun'
  raw.theater.extra=['weather']
  const first=raw.operations[0]
  first.title='alternate title'
  first.alpha.owner='A'
  first.stages[0].note='stage field'
  first.stages[0].goals[1].extra={tag:'quiet'}
  first.stages[0].goals[1].at.other.script='note'
  first.posts[0].to.extra=[true,false]
  const state=new MapEdits(readMission(JSON.stringify(raw)))
  const edit=new OperationDraft(state.map)
  assert.deepEqual(data(edit.candidate()),raw)
  edit.add(null)
  assert.notEqual(edit.op.name,first.name)
  edit.op.posts[0].to.z=28
  changeGoal(edit.stage,1,-1)
  changeStage(edit.op,0,1)
  edit.op.stages[1].goals[0].at.other.radius=4
  assert.deepEqual(data(state.map),raw)
  assert.ok(state.change(()=>edit.candidate()))
  const saved=JSON.parse(exportMission(state.map))
  const [untouched,copy]=saved.operations
  assert.deepEqual(untouched,first)
  assert.equal(copy.posts[0].to.z,28)
  assert.deepEqual(copy.posts[0].to.extra,[true,false])
  assert.equal(copy.stages[1].note,'stage field')
  assert.deepEqual(copy.stages[1].goals[0].extra,{tag:'quiet'})
  assert.equal(copy.stages[1].goals[0].at.other.script,'note')
  assert.equal(copy.stages[1].goals[0].at.other.radius,4)
  assert.equal(copy.alpha.owner,'A')
  assert.equal(copy.title,first.title)
  assert.equal(saved.deployment.team,'west')
  assert.deepEqual(saved.creator,raw.creator)
  assert.deepEqual(saved.environment,raw.environment)
  assert.deepEqual(saved.theater,raw.theater)
  assert.deepEqual(data(readMission(exportMission(state.map))),saved)
  assert.ok(state.undo())
  assert.deepEqual(data(state.map),raw)
  assert.ok(state.redo())
  assert.deepEqual(data(state.map),saved)
  assert.equal(state.past.length,1)
})

test('operations have bounded local history, exact cancellation and explicit final removal',()=>{
  const d=start()
  const original=editorJSON(d.map)
  d.focus={...d.focus,tab:'enemy'}
  d.record()
  d.patrol(true)
  d.alternate(true)
  assert.ok(d.point)
  d.point.radius=11
  d.record()
  d.addStage()
  d.addGoal()
  d.kind('search')
  assert.equal(d.goal.kind,'search')
  assert.ok(d.history(false))
  assert.equal(d.focus.tab,'enemy')
  assert.equal(d.point.radius,11)
  assert.ok(d.history(true))
  assert.equal(d.goal.kind,'search')
  for(let i=0;i<40;i++){d.record();d.deployment.seed=i}
  assert.equal(d.past.length,30)
  for(let i=0;i<30;i++)assert.ok(d.history(false))
  assert.equal(d.history(false),false)
  d.record()
  assert.equal(d.history(true),false)
  d.remove()
  assert.equal(d.candidate(),d.map)
  assert.equal(editorJSON(d.map),original)
  const source=start('raid').candidate(),final=new OperationDraft(source)
  final.record()
  final.remove()
  const classic=final.candidate()
  assert.equal(classic.version,4)
  assert.equal(classic.operations,undefined)
  assert.equal(classic.deployment,undefined)
  assert.deepEqual(classic.items,source.items)
  final.history(false)
  assert.deepEqual(data(final.candidate()),data(source))
})

test('reordering and deleting remap dependencies, enemy events and friendly arrivals',()=>{
  const d=start('cooperative')
  d.op.stages.push(createStage(d.map))
  d.op.support=2
  d.op.posts[0].stage=2
  d.op.posts[1].stage=3
  d.op.stages[1].when='alarm'
  changeStage(d.op,1,1)
  assert.equal(d.op.support,3)
  assert.equal(d.op.posts[0].stage,3)
  assert.equal(d.op.posts[1].stage,2)
  assert.equal(d.op.stages[2].when,'alarm')
  changeStage(d.op,2,0)
  assert.equal(d.op.support,2)
  assert.equal(d.op.posts[0].stage,2)
  d.op.stages[1].when='quiet'
  changeStage(d.op,1,-1)
  assert.equal(d.op.stages[0].when,'always')
  assert.equal(d.op.support,1)
  assert.equal(d.op.posts[0].stage,1)
  const stage=d.op.stages[1]
  stage.goals.push({...createGoal(d.map,'hold'),after:1})
  assert.equal(canMoveGoal(stage,0,1),true)
  changeGoal(stage,0,1)
  assert.equal(stage.goals[2].after,2)
  assert.equal(canMoveGoal(stage,2,-1),false)
  assert.equal(canMoveGoal(stage,1,1),false)
  changeGoal(stage,1,0)
  assert.equal(stage.goals[1].after,0)
  assert.equal(canMoveGoal(stage,0,-1),false)
})

test('repair jumps go to the exact invalid marker even with two starts on one point',()=>{
  const d=start()
  d.add('cooperative')
  d.op.bravo.other=zone(d.op.alpha)
  const problem=mapStatus(d.candidate())
  assert.ok(!problem.ok)
  assert.equal(problem.operation,2)
  assert.equal(problem.operationMarker,'bravo')
  const markers=operationPoints(d.op)
  assert.deepEqual(markerAt(markers,problem.point,problem.operationMarker),{tab:'starts',site:'bravo',other:true})
  delete d.op.bravo.other
  assert.ok(mapStatus(d.candidate()).ok)
  d.op.posts[0].to=zone(d.op.posts[0].at)
  const status=mapStatus(d.candidate())
  assert.equal(status.operation,2)
  assert.equal(status.operationMarker,'p0to')
  assert.deepEqual(markerAt(operationPoints(d.op),status.point,status.operationMarker),
    {tab:'enemy',post:0,end:true,other:false})
  d.op.posts[0].to=null
  d.op.stages[0].goals[0].kind='disable'
  const truck=mapStatus(d.candidate())
  assert.equal(truck.operationMarker,'g0-0')
  assert.deepEqual(markerAt(operationPoints(d.op),truck.point,truck.operationMarker),
    {tab:'goal',stage:0,goal:0,other:false})
})

test('stable previews resolve co-op slots by source index, keep editor circles and replay seeds exactly',()=>{
  const d=start('raid')
  d.op.alpha.other=zone({x:43,z:43},6)
  d.op.alpha.radius=8
  d.op.posts[0].coop=true
  d.op.posts[1].stage=1
  d.op.issue='random'
  d.op.opposition='random'
  const map=d.candidate(),before=editorJSON(map)
  function positions(seed,coop){
    const roll=deploymentWorld(map,{index:1,seed},coop).map
    const points=operationPoints(map.operations[0],roll)
    const first=points.find(p=>p.id==='p0at'),second=points.find(p=>p.id==='p1at')
    assert.equal(!!first.resolved,!!coop)
    assert.deepEqual(second.resolved,roll.operation.posts[coop?1:0].at)
    const lead=points.find(p=>p.id==='alpha')
    assert.deepEqual(lead.resolved,at(roll,'alpha'))
    assert.equal(lead.area.radius,8)
    assert.equal(lead.area.other.radius,6)
    return [lead.resolved,roll.environment,roll.operation]
  }
  for(const coop of [true,false]){
    const first=positions(4294967295,coop)
    assert.notDeepEqual(positions(0,coop),first)
    assert.deepEqual(positions(4294967295,coop),first)
  }
  assert.equal(editorJSON(map),before)
})

test('v5 terrain and pack survive classic edits, performance estimates and automated placement',()=>{
  const map=editableMap({...emptyMap(),version:2,landform:{size:512,seed:234,base:'flat',relief:100}})
  configureTheater(map,{...theaterDefaults,region:'europe',fire:'always',detail:'high'})
  const d=start('raid',map)
  d.op.alpha.other=zone({x:88,z:35},6)
  d.op.posts[0].to=zone({x:21,z:132})
  d.op.stages[0].goals[0].at=zone({x:90,z:130},11)
  const next=d.candidate(),orders=data(next).operations
  assert.equal(mapBound(next),256)
  const original=editorJSON(next)
  const smaller={...terrainSettings(next),size:160}
  assert.throws(()=>configureTerrain(next,smaller),/operation 1.*objective A/i)
  assert.equal(editorJSON(next),original)
  const alternate=editableMap(next)
  alternate.operations[0].stages[0].goals[0].at=zone({x:25,z:30})
  alternate.operations[0].posts[0].to=zone({x:7,z:17})
  assert.throws(()=>configureTerrain(alternate,smaller),/operation 1.*alternate/i)
  assert.equal(mapBound(alternate),256)
  assert.deepEqual(performanceReview(next),performanceReview(map))
  const valid=plantingSites(next,{spacing:2,keepGrades:false,slope:45})
  for(const {x,z} of [d.op.alpha.other,d.op.posts[0].to,d.op.stages[0].goals[0].at])assert.ok(!valid(item('fir',x,z)))
  assert.ok(valid(item('fir',-147,139)))
  configureMission(next,{teamRescue:true,environment:{...next.environment,time:'night'}})
  configureTheater(next,{...next.theater,region:'snow'})
  assert.equal(next.version,5)
  assert.deepEqual(data(next).operations,orders)
  assert.equal(next.environment.time,'night')
  assert.equal(next.theater.region,'snow')
  assert.deepEqual(next.landform,map.landform)
  assert.ok(mapStatus(next).ok)
})

test('unrecognized legacy fields remain inert and protected on attempted upgrades',()=>{
  for(const field of ['operations','deployment','theater','environment']){
    const raw={...emptyMap(),[field]:{opaque:[1,2,3]}}
    const source=readMission(JSON.stringify(raw))
    const d=new OperationDraft(source)
    assert.equal(d.operations.length,0)
    assert.deepEqual(data(d.candidate()),raw)
    d.add('raid')
    assert.throws(()=>d.candidate(),new RegExp(field,'i'))
    assert.deepEqual(data(source),raw)
  }
})

test('Iron Junction keeps all five orders across Classic and duplicate transitions, including seed zero',()=>{
  const text=readFileSync(new URL('./examples/iron-junction.json',import.meta.url),'utf8')
  const source=readMission(text),before=data(source)
  assert.deepEqual(before,JSON.parse(text))
  const d=new OperationDraft(source)
  assert.deepEqual(d.deployment,{index:1,seed:42})
  assert.equal(d.operations.length,5)
  assert.equal(d.op.name,'Paper Trail')
  assert.equal(deploymentWorld(d.candidate()).map.environment.time,'day')
  d.deployment.seed=0
  assert.equal(deploymentWorld(d.candidate()).map.environment.time,'night')
  d.select(0)
  assert.equal(d.op,undefined)
  assert.equal(deploymentWorld(d.candidate()).map.operation,undefined)
  d.select(1)
  d.record()
  d.add(null)
  assert.equal(d.deployment.index,6)
  assert.equal(d.deployment.seed,0)
  assert.equal(d.op.name,'Paper Trail 2')
  assert.deepEqual({...d.op,name:'Paper Trail'},before.operations[0])
  assert.equal(mapStatus(d.candidate()).ok,true)
  d.history(false)
  assert.deepEqual(d.deployment,{index:1,seed:0})
  assert.deepEqual(data(d.candidate()),{...before,deployment:{index:1,seed:0}})
  assert.deepEqual(data(source),before)
})
