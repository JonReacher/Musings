import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {deploymentWorld,item} from '../src/world.js'
import {infernoMap} from '../src/inferno/map.js'
import {advanceTerritory,startTerritory,superior} from '../src/inferno/territory.js'

const zone={x:0,z:0,radius:28,hold:120,minimum:1,ratio:2}
function match(n,m,rules={}){
  const units=Array.from({length:n+m},(_,i)=>({id:i,side:i<n?4:2,battle:true,hp:100,x:0,z:0}))
  const s={units,friendlies:[],map:{battlefield:{bases:[{x:0,z:32},{x:0,z:-32}],territory:{...zone,...rules}}},status:'live',message:()=>{}}
  startTerritory(s)
  return s
}
test('A single additional opponent resets the last tick. A new leader starts from zero',()=>{
  const s=match(40,21),u=s.units.at(-1)
  u.x=28.01
  for(let i=0;i<3599;i++)advanceTerritory(s,1/30)
  assert.equal(s.status,'live')
  assert.equal(s.territory.leader,0)
  u.x=28
  advanceTerritory(s,1/30)
  assert.equal(s.territory.held,0)
  assert.equal(s.territory.leader,-1)
  for(const v of s.units.slice(0,30))v.hp=0
  advanceTerritory(s,119)
  assert.equal(s.status,'live')
  u.x=30
  advanceTerritory(s,1)
  assert.equal(s.status,'lost')
  assert.equal(s.territory.held,120)
})
test('Exact 2:1, fixed time steps, pause, transfer and terminal state',()=>{
  const s=match(2,1)
  advanceTerritory(s,42)
  for(const u of s.units)u.side=u.side===2?4:2
  advanceTerritory(s,.5)
  assert.equal(s.territory.held,.5)
  advanceTerritory(s,0)
  assert.equal(s.territory.held,.5)
  for(const u of s.units)u.side=u.side===2?4:2
  for(let i=0;i<3600;i++)advanceTerritory(s,1/30)
  assert.equal(s.status,'won')
  s.units.length=0
  advanceTerritory(s,1)
  assert.equal(s.status,'won')
})
test('Only participating foot soldiers count, with stable slots across switches and disembarkation',()=>{
  const s=match(8,1),u=s.units
  u[0].side=0;u[1].side=1
  u[2].dead=true
  u[3].waiting=true
  u[4].hp=0
  u[5].transport=0
  u[6].incapacitated=true
  u[7].z=-28
  u.push(u[0],{id:10,side:3,hp:100,x:0,z:0})
  advanceTerritory(s,.5)
  assert.deepEqual(s.territory.counts,[3,1])
  u[5].transport=null
  advanceTerritory(s,.5)
  assert.deepEqual(s.territory.counts,[4,1])
  u[5].transport=2
  advanceTerritory(s,.5)
  assert.deepEqual(s.territory.counts,[3,1])
})
test('Empty and contested sectors never accrue time. Minimum and non-integer ratios are symmetric',()=>{
  for(const [a,b,expected] of [[0,0,-1],[1,0,-1],[2,0,0],[0,2,1],[11,10,0],[10,11,1],[10,10,-1]])
    assert.equal(superior([a,b],{ratio:1.1,minimum:2}),expected)
  const s=match(1,0)
  s.units[0].z=29
  advanceTerritory(s,200)
  assert.equal(s.status,'live')
  s.units[0].z=0
  advanceTerritory(s,120)
  assert.equal(s.status,'won')
})
test('Map opt-in replaces rescue, patrol and intel objectives in solo and co-op, preserving source',()=>{
  const map=infernoMap()
  map.items.push(item('guard',0,10))
  map.battlefield.territory={x:0,z:0,radius:28}
  for(const coop of [false,true]){
    const world=deploymentWorld(map,undefined,coop)
    const s=new Mission(world.map,{world,coop,battleSeed:6})
    assert.equal(s.prisoner,null)
    assert.ok(!s.intel)
    assert.ok(s.guards.every(u=>u.battle))
    assert.equal(s.nextInteraction(0),null)
    assert.deepEqual(s.objective(),{...s.objective(),...zone})
    for(const u of s.friendlies)u.hp=0
    s.step(1/30)
    assert.equal(s.status,'live')
    assert.ok(s.territory.active[0]>0)
  }
  assert.ok(map.collectIntel)
  for(const bad of [{radius:90},{radius:-1},{ratio:1},{hold:0},{minimum:0}]){
    map.battlefield.territory={...zone,...bad}
    assert.throws(()=>deploymentWorld(map),/territorial|occupying/i)
  }
})
test('Timeout gives priority to a completed hold, then obeys the selected resolution',()=>{
  for(const [friendly,enemy,hold,resolution,status,reason] of [
    [6,3,10,'draw','won','hold'],[5,3,120,'draw','draw','time'],
    [5,3,120,'majority','won','time'],[3,5,120,'majority','lost','time'],
    [4,4,120,'majority','draw','time']
  ]){
    const s=match(friendly,enemy,{timeLimit:10,resolution,hold})
    s.time=10
    advanceTerritory(s,10)
    assert.equal(s.status,status)
    assert.equal(s.territory.reason,reason)
  }
})
test('Force design checks gate positions, capacity, routes and the optional clock',()=>{
  for(const changes of [{spawns:[]},{spawns:[{x:0,z:0}]},{route:[{x:100,z:0}]},
    {start:42,cap:41},{cap:51},{wave:0},{reserve:-1},{interval:0},{vehicles:42},{replacements:-1}]){
    const map=infernoMap()
    map.battlefield.territory={...zone,sides:[changes,{}]}
    assert.throws(()=>deploymentWorld(map))
  }
})
test('Earlier territorial files inherit fresh assembly points in editor copies',async()=>{
  const {editableMap}=await import('../src/editor-state.js')
  const map=infernoMap()
  map.battlefield.territory={...zone}
  const {sides}=editableMap(map).battlefield.territory
  assert.deepEqual(sides[0].spawns,[map.battlefield.bases[0]])
  assert.deepEqual(sides.map(s=>s.reserve),[150,150])
  assert.ok(!map.battlefield.territory.sides)
})
