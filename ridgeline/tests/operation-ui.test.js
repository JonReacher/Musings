import assert from 'node:assert/strict'
import test from 'node:test'
import {goalColor,ALPHA,FOE,GOLD} from '../src/cartography.js'
import {operationBrief} from '../src/operation-picker.js'
import {atGoal,available,currentStage,goalHint,goalStatus,goalTask,hasExit,LOCKED,OPTIONAL,
  operationClock,operationLegend,placeLabel,reserveLabel,stageRule} from '../src/operation-ui.js'

test('a deployment preview knows dependencies, bonuses and a later extraction without a running simulation',()=>{
  const goals=[{kind:'secure'},{kind:'search',optional:true},{kind:'hold',after:1}]
  const op={stages:[{mode:'all',goals},{goals:[{kind:'extract'}]}]}
  assert.equal(currentStage(op),op.stages[0])
  assert.deepEqual(goals.map(available),[true,true,false])
  assert.deepEqual(goals.map(goalColor),[GOLD,OPTIONAL,LOCKED])
  assert.equal(stageRule(currentStage(op)),'All 2')
  assert.equal(stageRule({mode:'any',goals}),'Any one')
  assert.match(operationLegend({operation:op}),/Bonus.*Later.*Extraction/s)
  assert.equal(goalStatus(goals[2]),'After A')
  assert.equal(goalHint(goals[2]),'Complete A first')
  op.stages.pop()
  assert.equal(hasExit(op),false)
  assert.doesNotMatch(operationLegend({operation:op}),/Extraction|Prisoner/)
})

test('briefings describe solo reserves and the fixed co-op squad size',()=>{
  const map={operation:{stages:[{goals:[]},{goals:[]}],brief:'Hold the crossing.',issue:'personal',support:2}}
  assert.match(operationBrief(map),/Second pair in stage 2/)
  const shared=operationBrief(map,true)
  assert.match(shared,/Two soldiers each/)
  assert.doesNotMatch(shared,/pair/i)
})

test('both sides see one interaction counter and the same deadline, breach and reserve status',()=>{
  const sim={operation:{limit:180},time:64.8,coop:true}
  const g={active:true,kind:'search',side:1,seconds:8,elapsed:5.12}
  assert.equal(goalStatus(g,sim,0),'Bravo · 3s')
  assert.equal(goalStatus(g,sim,1),'You · 3s')
  assert.equal(goalTask(g,sim,0,false),'Cover partner')
  assert.equal(goalTask(g,sim,1,true),'Stay close')
  assert.equal(goalTask({...g,side:-1},sim,1,true),'[A] Search')
  assert.equal(goalStatus({...g,done:true},sim,0),'Done')
  assert.equal(goalColor({...g,done:true}),ALPHA)
  const closed={...g,active:false,side:-1,after:0}
  assert.equal(goalStatus(closed,sim,0),'Closed')
  assert.equal(goalHint(closed,sim,0),'No longer active')
  assert.equal(goalTask(closed,sim,1),'No longer active')
  const defend={active:true,kind:'defend',taken:true,contested:true}
  assert.equal(goalColor(defend),FOE)
  assert.equal(goalStatus(defend),'Contested')
  assert.equal(goalStatus({...defend,breach:7.45}),'Lost in 3s')
  assert.equal(operationClock(sim),'01:56')
  sim.time=181
  assert.equal(operationClock(sim),'00:00')
  sim.operation.limit=0
  assert.equal(operationClock(sim),'03:01')
  assert.equal(reserveLabel({support:0}),'Off')
  assert.equal(reserveLabel({support:3}),'Reserve · Stage 3')
})

test('a wall or a leader on the edge does not count towards shared extraction',()=>{
  const sim={coop:true,players:[{x:0,z:0,hp:90},{x:2,z:0,hp:90}],world:{clear:u=>u.x<1}}
  const g={x:0,z:0,kind:'extract',seconds:3,active:true,side:-1}
  assert(atGoal(sim,g,sim.players[0]))
  assert(!atGoal(sim,g,sim.players[1]))
  assert.equal(goalStatus(g,sim,0),'1/2 in zone')
  sim.players[1].x=-4.8
  assert.equal(goalStatus(g,sim,1),'1/2 in zone')
  sim.players[1].hp=0
  assert.equal(goalStatus(g,sim,0),'3s')
  sim.players[1].x=-2;sim.players[1].hp=80;g.elapsed=2.15
  assert.equal(goalStatus(g,sim,1),'1s')
  assert(!atGoal(sim,{...g,kind:'survive'},sim.players[0]))
})

test('four simultaneous pins remain separate at the centre and the edges of a zoomed chart',()=>{
  const frame={left:612,top:278,right:1548,bottom:1214}
  for(const x of [610,1080,1550])for(const y of [276,746,1216]){
    const used=[{x,y,half:22,high:22}]
    for(const half of [85,105,136,62]){
      const box=placeLabel(x,y,half,24,used,frame)
      assert(box)
      assert(box.x-box.half>=frame.left&&box.x+box.half<=frame.right)
      assert(box.y-box.high>=frame.top&&box.y+box.high<=frame.bottom)
      for(const other of used.slice(0,-1))assert(Math.abs(box.x-other.x)>=box.half+other.half||
        Math.abs(box.y-other.y)>=box.high+other.high)
    }
  }
})
