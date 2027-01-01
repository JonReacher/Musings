import assert from 'node:assert/strict'
import test from 'node:test'
import file from './fixtures/story.json' with {type:'json'}
import {checkMission,deploymentWorld} from '../src/world.js'
import {editableMap,editorJSON} from '../src/editor-state.js'
import {Mission} from '../src/sim.js'
import {Replica,snapshot} from '../src/network.js'
import {retryStage} from '../src/checkpoint.js'
import {advanceTerritory} from '../src/inferno/territory.js'
import {walk} from '../../ghost-studio/headless/walk.mjs'

const place=(u,p)=>Object.assign(u,{x:p.x,z:p.z})
const goals=s=>s.operation.stages[0].goals
function step(s,n){
  for(let i=0;i<n;i++)s.step(1/30)
}
function recover(s,side=0){
  place(s.players[side],goals(s)[0])
  s.interact(side)
  step(s,60)
  assert.equal(s.status,'live')
  assert.ok(s.saved&&goals(s)[0].done)
}
function leave(s){
  place(s.players[0],s.extract)
  if(s.coop){
    step(s,65)
    assert.equal(s.progress,0)
    place(s.players[1],s.extract)
  }
  step(s,60)
  assert.equal(s.status,'won')
}

test('Relay Station rebuilds from editable data and rolls one reachable search on both peers',()=>{
  const portable=checkMission(file)
  assert.deepEqual(checkMission(JSON.parse(editorJSON(editableMap(file)))),portable)
  const seen=new Set()
  for(const seed of [...Array(20).keys(),4294967295]){
    const selection={index:1,seed}
    const a=deploymentWorld(portable,selection),b=deploymentWorld(portable,selection,true)
    const goal=a.map.operation.stages[0].goals[0]
    assert.deepEqual(goal,b.map.operation.stages[0].goals[0])
    assert.ok(!goal.at&&!goal.alternates&&!a.map.operations&&!a.map.intel)
    seen.add(goal.z)
  }
  assert.deepEqual(seen,new Set([14,0,-14]))
  for(const coop of [false,true])for(const seed of [0,42]){
    const result=walk(portable,{seed,coop})
    assert.equal(result.reason,'won',JSON.stringify(result))
  }
})

test('invalid plans cannot hide a blocked candidate, skip extraction or consume extra territorial slots',()=>{
  const bad=(fn,re)=>{
    const map=structuredClone(file),op=map.operations[0],g=op.stages[0].goals[0]
    fn(op,g)
    assert.throws(()=>checkMission(map),re)
  }
  bad((o,g)=>g.at.alternates[1].x=2.05,/blocked/)
  bad((o,g)=>g.at.alternates[1].z=14,/distinct/)
  bad((o,g)=>g.at.alternates[0].x=500,/within/)
  bad((o,g)=>g.at.other=g.at.alternates[0],/other or alternates/)
  bad((o,g)=>g.intel.text='x'.repeat(321),/intel text/)
  bad(o=>o.story.radio.request.clip='https://example.com',/clip ID/)
  bad(o=>o.stages.pop(),/extraction/)
  bad(o=>o.stages[0].mode='any',/search/)
  bad(o=>o.support=0,/both pairs/)
})

test('acquisition requires an uninterrupted search and never advertises optional or alternate material',()=>{
  const s=new Mission(file)
  const [g,extra]=goals(s)
  assert.deepEqual(s.notebook.map(e=>e.radio),['briefing','context'])
  assert.equal(s.notebook[1].text,s.operation.brief)
  assert.doesNotMatch(JSON.stringify(s.notebook),/carbon copy|civilian driver|"x"|"z"/i)
  place(s.players[0],s.extract)
  step(s,65)
  assert.equal(s.progress,0)
  place(s.players[0],{x:0,z:0})
  assert.equal(s.nextInteraction(0),null)
  place(s.players[0],extra)
  step(s,35)
  assert.ok(!extra.done)
  s.interact(0)
  step(s,13)
  place(s.players[0],g)
  step(s,1)
  assert.equal(extra.elapsed,0)
  recover(s)
  assert.ok(!extra.done&&!extra.active)
  assert.equal(s.notebook.filter(e=>e.kind==='Evidence').length,0)
  assert.equal(s.notebook.at(-2).source,g.intel.source)
  assert.equal(s.notebook.at(-1).radio,'recovered')
  leave(s)
})

test('same-tick contention, duplicate snapshots, out-of-order updates and late join are atomic',()=>{
  const run=()=>new Mission(file,{coop:true})
  const host=run(),guest=new Replica(run()),before=snapshot(host,0)
  const [g,extra]=goals(host)
  for(const p of host.players)place(p,extra)
  host.interact(0);host.interact(1)
  assert.equal(extra.side,0)
  step(host,31)
  assert.equal(host.notebook.filter(e=>e.kind==='Evidence').length,1)
  assert.ok(!host.saved)
  place(host.players[1],g)
  host.interact(1)
  step(host,30)
  assert.ok(guest.accept(snapshot(host,1)))
  assert.equal(goals(guest.sim)[0].side,1)
  step(host,30)
  const good=snapshot(host,2)
  assert.ok(guest.accept(good)&&guest.accept(good))
  assert.equal(host.notebook.filter(e=>e.kind==='Required intelligence').length,1)
  assert.equal(host.checkpoint,undefined)
  assert.deepEqual(guest.sim.notebook,host.notebook)
  assert.ok(!guest.accept(before))
  for(const edit of [p=>p.notebook.push(...p.notebook.slice(-2)),p=>p.notebook.pop(),
    p=>p.notebook[1]=300,p=>p.notebook[2]=100,p=>p.operation[7]=0,p=>delete p.notebook]){
    const bad=structuredClone(good)
    edit(bad)
    assert.ok(!guest.accept(bad))
    assert.deepEqual(guest.sim.notebook,host.notebook)
  }
  leave(host)
  assert.ok(guest.accept(snapshot(host,3)))
  const rejoin=new Replica(run())
  assert.ok(rejoin.accept(snapshot(host,4)))
  for(const {sim} of [guest,rejoin]){
    assert.deepEqual(sim.notebook,host.notebook)
    assert.deepEqual(sim.map.operation,host.map.operation)
    assert.equal(sim.status,'won')
  }
})

test('solo retry restores battle, patrol RNG, notebook and exact acquired flags at the boundary',()=>{
  const map=structuredClone(file)
  const [stage,exit]=map.operations[0].stages
  exit.goals.push(stage.goals.pop())
  const s=new Mission(map)
  recover(s)
  const saved=structuredClone(s.notebook),random=s.battlefield.random.state()
  for(let attempt=0;attempt<2;attempt++){
    const optional=s.operation.stages[1].goals[1]
    place(s.players[0],optional)
    s.interact(0)
    step(s,260)
    assert.ok(optional.done&&s.territory.outcome)
    assert.ok(s.notebook.some(e=>e.title==='Carbon copy'))
    s.status='lost'
    assert.ok(retryStage(s))
    assert.equal(s.battlefield.random.state(),random)
    assert.deepEqual(s.notebook,saved)
    assert.equal(s.territory.outcome,undefined)
    assert.equal(s.world.craters,s.battlefield.craters)
    assert.ok(goals(s)[0].done&&!s.operation.stages[1].goals[1].done)
  }
  leave(s)
  assert.deepEqual(new Mission(map).notebook.map(e=>e.kind),['Orders','Orders'])
})

test('territorial hold, loss or draw before or after recovery cannot decide a Story mission',()=>{
  for(const expected of ['won','lost','draw'])for(const early of [true,false]){
    const map=structuredClone(file)
    const op=map.operations[0]
    op.story.radio[expected]={text:'Control report'}
    const s=new Mission(map,{coop:true})
    if(!early)recover(s,1)
    // Isolate the scoring rules. Only the chosen side occupies the circle.
    const zone=s.map.battlefield.territory
    if(expected!=='draw')place(s.battlefield.teams[+(expected==='lost')].find(u=>u.hp),zone)
    for(let i=0;i<310;i++){s.time+=1/30;advanceTerritory(s,1/30)}
    assert.equal(s.territory.outcome,expected)
    assert.equal(s.status,'live')
    assert.equal(s.notebook.filter(e=>e.radio===expected).length,1)
    assert.equal(s.notebook.filter(e=>e.radio==='request').length,+(expected==='lost'))
    const remote=new Replica(new Mission(map,{coop:true}))
    assert.ok(remote.accept(snapshot(s,0)))
    assert.equal(remote.sim.territory.outcome,expected)
    assert.equal(remote.sim.status,'live')
    if(early)recover(s)
    leave(s)
    assert.equal(s.territory.outcome,expected)
    assert.ok(remote.accept(snapshot(s,1)))
    assert.deepEqual(remote.sim.notebook,s.notebook)
    assert.equal(remote.sim.status,'won')
  }
})

test('legacy territory remains terminal and a Story run can finish while the battle is still live',()=>{
  const classic=new Mission(file,{selection:{index:0,seed:42}})
  assert.ok(!classic.operation&&!classic.notebook)
  step(classic,305)
  assert.ok(classic.territory.reason&&classic.status!=='live')
  const story=new Mission(file)
  recover(story)
  leave(story)
  assert.ok(!story.territory.reason)
})

test('a non-territorial incident starts during withdrawal and times out without changing extraction',()=>{
  const map=structuredClone(file)
  delete map.battlefield.territory
  map.battlefield.events=[{kind:'outage',point:1,delay:3,interval:0}]
  const s=new Mission(map,{night:true,coop:true})
  recover(s,1)
  step(s,48)
  assert.equal(s.battlefield.incident.kind,'outage')
  assert.equal(s.battlefield.task.status,'active')
  step(s,1080)
  assert.equal(s.battlefield.task.status,'lost')
  assert.equal(s.status,'live')
  const guest=new Replica(new Mission(map,{night:true,coop:true}))
  assert.ok(guest.accept(snapshot(s,0)))
  assert.deepEqual(guest.sim.notebook,s.notebook)
  leave(s)
  assert.ok(guest.accept(snapshot(s,1)))
  assert.equal(guest.sim.status,'won')
})

test('five exact candidate sites are reproducible without an attached battle',()=>{
  const map=structuredClone(file)
  delete map.battlefield
  const op=map.operations[0]
  const {at}=op.stages[0].goals[0]
  at.alternates.push({x:0,z:-24,radius:0},{x:0,z:-31,radius:0})
  const seen=new Set()
  for(let seed=0;seed<40;seed++){
    const a=new Mission(map,{selection:{index:1,seed}})
    const g=goals(a)[0]
    if(seen.has(g.z))continue
    seen.add(g.z)
    const b=new Mission(map,{selection:{index:1,seed},coop:true})
    assert.deepEqual(g,goals(b)[0])
    for(const s of [a,b]){
      recover(s)
      leave(s)
    }
  }
  assert.equal(seen.size,5)
})

test('territorial waves stay off the Story HUD and large live rosters replicate within one packet',()=>{
  const map=structuredClone(file)
  for(const side of map.battlefield.territory.sides)
    Object.assign(side,{start:40,cap:50,reserve:150,interval:2})
  const launch=()=>new Mission(map,{coop:true})
  const host=launch(),guest=new Replica(launch())
  assert.equal(host.jeeps.length,2)
  assert.equal(host.units.length,106)
  assert.deepEqual(host.territory.active,[40,40])
  let wave=false
  for(let i=0;i<330;i++){
    host.step(1/30)
    wave||=host.events.some(e=>e.event==='infantry.wave')
    assert.ok(!host.events.some(e=>e.type==='msg'&&/reinforcement/i.test(e.text)))
    host.events.length=0
    if(i%2)continue
    const packet=snapshot(host,i)
    assert.ok(JSON.stringify(packet).length<15900)
    assert.ok(guest.accept(packet))
  }
  assert.ok(wave&&host.territory.outcome)
  assert.equal(guest.sim.territory.outcome,host.territory.outcome)
  assert.equal(guest.sim.status,'live')
  assert.deepEqual(guest.sim.notebook,host.notebook)
})
