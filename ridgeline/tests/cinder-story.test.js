import test from 'node:test'
import assert from 'node:assert/strict'
import city from '../missions/cinder-inferno.json' with {type:'json'}
import file from '../missions/cinder-story.json' with {type:'json'}
import {checkMission,dist} from '../src/world.js'
import {EXFIL,Mission} from '../src/sim.js'
import {advanceOperation} from '../src/operation.js'
import {advanceTerritory} from '../src/inferno/territory.js'
import {transferLimit} from '../src/network.js'

test('Night Register extends the original streets, props and effects within the co-op limit',()=>{
  const map=checkMission(file)
  assert.ok(JSON.stringify(map).length<=transferLimit(map))
  assert.deepEqual(map.items.slice(0,city.items.length),city.items)
  assert.deepEqual(map.roads.slice(0,city.roads.length),city.roads)
  assert.deepEqual(map.studioEffects,city.studioEffects)
  assert.deepEqual(map.environment,city.environment)
  const zone=map.battlefield.territory
  assert.deepEqual([zone.radius,zone.ratio,zone.hold],[98,2,120])
  assert.deepEqual(zone.sides.map(s=>s.reserve),[150,150])
  for(const [f,side] of zone.sides.entries()){
    assert.ok(side.spawns.every(p=>p.z*(f?-1:1)>250))
  }
  assert.ok(!new Mission(map,{selection:{index:0,seed:1}}).operation)
})

// Isolate the interaction, scoring clock and exit on each real site.
// cinder-story-runs.mjs covers the drives, approach and live gunfire.
test('each seed activates one of five terminals and permits extraction regardless of town control',()=>{
  const {at}=file.operations[0].stages[0].goals[0]
  const sites=[at,...at.alternates],seen=new Set()
  assert.equal(sites.length,5)
  for(const [seed,outcome] of [[1,'won'],[2,'lost'],[3,'draw'],[4,'won'],[6,'lost']]){
    const sim=new Mission(file,{selection:{index:1,seed},coop:true})
    const [goal]=sim.operation.stages[0].goals
    const [alpha,bravo]=sim.players
    assert.equal(sim.jeeps.length,2)
    assert.ok(dist(alpha,goal)>300&&dist(goal,sim.extract)>300)
    assert.ok(!goal.at&&!goal.alternates&&!sim.map.operations)
    const move=(u,p)=>Object.assign(u,{x:p.x,z:p.z})
    for(const p of sites){
      assert.ok(!sim.world.blocked(p.x,p.z,.75))
      assert.ok(sim.world.nav.reachable(alpha,p)&&sim.world.nav.reachable(p,sim.extract))
      assert.ok(file.items.some(o=>o.k==='desk'&&Math.abs(dist(o,p)-2.1)<.01))
      move(bravo,p)
      const active=dist(p,goal)===0
      assert.equal(sim.nextInteraction(1)?.goal===goal,active)
      if(active)seen.add(p)
    }
    assert.deepEqual(sim.notebook.map(e=>e.kind),['Orders','Orders'])
    const score=()=>{
      const zone=sim.map.battlefield.territory
      if(outcome==='draw')zone.timeLimit=120
      else for(const u of sim.battlefield.teams[+(outcome==='won')])move(u,sim.extract)
      for(let i=0;i<120;i++){
        sim.time++
        advanceTerritory(sim,1)
      }
      assert.equal(sim.territory.outcome,outcome)
      assert.equal(sim.notebook.filter(e=>e.radio===outcome).length,1)
      assert.equal(sim.status,'live')
    }
    if(seed<4)score()
    move(bravo,goal)
    sim.interact(1)
    const advance=()=>{for(let i=0;i<60;i++)advanceOperation(sim,1/30,EXFIL)}
    advance()
    assert.ok(sim.saved&&goal.done&&sim.status==='live')
    assert.deepEqual(sim.notebook.filter(e=>e.kind==='Required intelligence').map(e=>e.text),[goal.intel.text])
    if(seed>=4)score()
    move(bravo,sim.extract)
    advance()
    assert.equal(sim.progress,0)
    move(alpha,sim.extract)
    advance()
    assert.equal(sim.status,'won')
  }
  assert.equal(seen.size,5)
})
