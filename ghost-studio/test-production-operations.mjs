// Controlled operation runs with ordinary movement input and Mission.step.
// These fixtures retire hostile slots after deployment. They do not test
// combat balance, enemy reinforcements, rendering or live networking.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {emptyMap,item} from '../ridgeline/src/world.js'
import {configureOperations,editorJSON} from '../ridgeline/src/editor-state.js'
import {createGoal,createOperation,createStage,zone} from '../ridgeline/src/operation-plan.js'
import {readMission} from './src/files.js'
import {walk} from './headless/walk.mjs'

const examples={
  crossroads:[['search search','secure hold','extract'],['secure','defend']],
  freight:[['search secure','disable','defend extract']],
  summit:[['search','hold','extract']]
}
for(const [name,expected] of Object.entries(examples)){
  const file=new URL('./examples/production/missions/'+name+'.json',import.meta.url)
  const map=readMission(readFileSync(file,'utf8'),{confirmedLarge:true}),original=editorJSON(map)
  for(const [i,stages] of expected.entries())for(const coop of [false,true]){
    test(name+' operation '+(i+1)+' reaches victory on foot in '+(coop?'co-op':'solo'),()=>{
      assert.equal(map.operations.length,expected.length)
      const run=walk(map,{index:i+1,coop})
      assert.equal(run.ok,true,JSON.stringify(run))
      assert.equal(run.reason,'won')
      assert.equal(run.players,coop?2:1)
      assert.ok(run.hostileSlots>0)
      assert.equal(run.seed,map.deployment.seed)
      assert.equal(run.bonuses,map.operations[i].stages.flatMap(s=>s.goals).filter(g=>g.optional).length)
      assert.deepEqual(stages.map((_,j)=>run.reached.filter(g=>g.stage===j+1).map(g=>g.kind).join(' ')),stages)
      assert.equal(editorJSON(map),original)
    })
  }
}

test('the engine controls bonus prerequisites, conditions, Any tasks and survival time',()=>{
  const m=emptyMap(),op=createOperation(m)
  const task=(kind,x,options={})=>({...createGoal(m,kind),at:zone({x,z:50}),seconds:1,...options})
  const stage=(when,...goals)=>({...createStage(m),when,goals})
  op.stages=[
    stage('always',task('search',-9,{optional:true}),task('search',-9,{optional:true,after:1}),task('hold',10)),
    stage('alarm',task('hold',-20)),
    {...stage('bonus',task('survive',40),task('search',-40)),mode:'any'},
    stage('missed',task('search',-30)),
    stage('quiet',task('hold',0))
  ]
  configureOperations(m,[op],{index:0,seed:5})
  const r=walk(m,{seed:33})
  assert.equal(r.ok,true,JSON.stringify(r))
  assert.equal(r.seed,33)
  assert.equal(r.bonuses,2)
  assert.deepEqual(r.reached.map(g=>g.stage+g.code),['1A','1B','1C','3A','5A'])
  assert.ok(r.seconds>=5)
})

test('invalid selections and obstructed deployments report actionable failures',()=>{
  const m=emptyMap()
  assert.equal(walk(m).reason,'selection')
  configureOperations(m,[createOperation(m)],{index:1,seed:4})
  assert.equal(walk(m,{index:0}).ok,false)
  assert.equal(walk(m,{seed:-1}).ok,false)
  m.items.push(item('crate',m.items[0].x,m.items[0].z))
  const r=walk(m)
  assert.equal(r.reason,'deployment')
  assert.ok(!r.ok&&r.error)
  assert.deepEqual(r.blocked,{x:-9,z:56})
})

test('controlled walks keep the north road clear of replacement forces without editing Inferno',()=>{
  const path=new URL('../ridgeline/missions/cinder-story.json',import.meta.url)
  const map=readMission(readFileSync(path,'utf8')),before=editorJSON(map)
  const run=walk(map)
  assert.equal(run.ok,true,JSON.stringify(run))
  assert.deepEqual(run.reached.map(g=>g.kind),['search','extract'])
  assert.equal(editorJSON(map),before)
})
