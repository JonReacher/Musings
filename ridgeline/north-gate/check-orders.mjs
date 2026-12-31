// Run from the repository root with Node 24. With no argument this exercises
// the proposed orders on empty ground. Pass a Studio export to check a layout.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {open,produce} from '../../ghost-studio/headless/produce.mjs'
import {validate} from '../../ghost-studio/headless/validate.mjs'
import {walk} from '../../ghost-studio/headless/walk.mjs'
import {retryStage} from '../src/checkpoint.js'
import {Replica,snapshot} from '../src/network.js'
import {Mission} from '../src/sim.js'
import starter from './starter.recipe.json' with {type:'json'}

const file=process.argv[2]
const map=file?open(readFileSync(file,'utf8')):produce(starter).map
const report=validate(map,{budget:{coop:true}})
assert.ok(report.ok,JSON.stringify(report.issues))
assert.equal(map.deployment.index,1)
assert.equal(map.deployment.seed,17)
const selection={index:1,seed:map.deployment.seed}
const create=coop=>new Mission(map,{selection,coop})
const tick=(sim,n)=>{for(let i=0;i<n;i++)sim.step(1/30)}
const place=(person,p)=>Object.assign(person,{x:p.x,z:p.z})
const count=(sim,kind)=>sim.notebook.filter(e=>e.kind===kind).length
const recovered=sim=>sim.notebook.filter(e=>e.radio==='recovered').length
const stage=sim=>sim.operation.stages[sim.operation.stage]

function search(sim,goal,side){
  place(sim.players[side],goal)
  assert.equal(sim.nextInteraction(side)?.goal,goal,goal.name)
  sim.interact(side)
  tick(sim,30*goal.seconds)
  assert.ok(goal.done,goal.name)
}

function checkSequence(coop,takeNote){
  // Isolate the state transitions. The walks below check movement separately.
  const sim=create(coop),other=coop?1:0
  const guest=coop?new Replica(create(true)):null
  assert.equal(sim.operation.name,'End of the Line')
  assert.equal(sim.map.environment.time,'night')
  assert.deepEqual(sim.notebook.map(e=>e.radio),['briefing','context'])
  assert.deepEqual(sim.operation.stages.map(s=>s.goals.map(g=>[g.kind,g.optional,g.seconds])),[
    [['search',false,2]],[['search',true,2],['search',false,3]],[['extract',false,2]]
  ])
  assert.equal(sim.guards.length,1)
  assert.ok(sim.guards[0].patrol)
  assert.ok(!sim.territory && !sim.operation.limit)
  for(const guard of sim.guards)Object.assign(guard,{dead:true,hp:0})
  assert.equal(count(sim,'Required intelligence'),0)
  assert.equal(recovered(sim),0)
  for(const player of sim.players)place(player,sim.extract)
  tick(sim,90)
  assert.equal(sim.status,'live')
  assert.equal(sim.operation.stage,0)
  const counter=stage(sim).goals.find(g=>!g.optional)
  assert.equal(counter.kind,'search')
  place(sim.players[other],counter)
  sim.interact(other)
  tick(sim,12)
  assert.ok(counter.elapsed>0)
  place(sim.players[other],sim.extract)
  tick(sim,1)
  assert.equal(counter.elapsed,0)
  assert.equal(count(sim,'Required intelligence'),0)
  search(sim,counter,other)
  assert.equal(count(sim,'Required intelligence'),1)
  assert.equal(recovered(sim),0)
  assert.equal(sim.operation.stage,1)
  const first=coop?snapshot(sim,1):null
  if(coop){
    assert.ok(guest.accept(first))
    assert.deepEqual(guest.sim.notebook,sim.notebook)
    assert.equal(guest.sim.operation.stage,1)
  }
  if(!coop){
    const earlier=structuredClone(sim.notebook)
    search(sim,stage(sim).goals.find(g=>g.optional),0)
    assert.equal(count(sim,'Evidence'),1)
    assert.ok(retryStage(sim))
    assert.deepEqual(sim.notebook,earlier)
  }
  const note=stage(sim).goals.find(g=>g.optional)
  const register=stage(sim).goals.find(g=>!g.optional)
  if(takeNote)search(sim,note,0)
  assert.equal(recovered(sim),0)
  assert.ok(!sim.saved)
  search(sim,register,other)
  assert.equal(count(sim,'Evidence'),Number(takeNote))
  assert.equal(count(sim,'Required intelligence'),2)
  assert.equal(recovered(sim),1)
  assert.ok(sim.saved && !note.active)
  assert.equal(sim.status,'live')
  const exit=stage(sim).goals.find(g=>g.kind==='extract')
  place(sim.players[0],sim.extract)
  if(coop){
    const ready=snapshot(sim,2)
    assert.ok(guest.accept(ready) && guest.accept(ready))
    assert.equal(guest.accept(first),false)
    const rejoin=new Replica(create(true))
    assert.ok(rejoin.accept(ready))
    for(const client of [guest,rejoin]){
      assert.deepEqual(client.sim.notebook,sim.notebook)
      assert.equal(client.sim.operation.stage,2)
      assert.equal(client.sim.status,'live')
    }
    tick(sim,30*exit.seconds+1)
    assert.equal(sim.status,'live')
    place(sim.players[1],sim.extract)
  }
  tick(sim,30*exit.seconds)
  assert.equal(sim.status,'won')
  assert.ok(exit.done)
  if(coop){
    const state=snapshot(sim,3)
    assert.ok(guest.accept(state) && guest.accept(state))
    assert.deepEqual(guest.sim.notebook,sim.notebook)
    assert.equal(guest.sim.status,'won')
  }
}

for(const coop of [false,true]){
  for(const takeNote of [false,true])checkSequence(coop,takeNote)
  const route=walk(map,{...selection,coop})
  assert.equal(route.reason,'won',JSON.stringify(route))
}
console.log('End of the Line — '+(file||'orders only, empty 320 m field'))
console.log('Passed four search sequences, solo retry, two-leader extraction, late join, duplicate and stale updates, and two controlled walks.')
console.log('Threats disabled. Live balance, art, real networking and Campaign progression require separate tests.')
