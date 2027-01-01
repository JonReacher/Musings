import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {emptyMap,cleanMap,deploymentWorld,pos} from '../src/world.js'
import {editableMap,editorJSON} from '../src/editor-state.js'
import {cleanForces,forceBudget} from '../src/forces/format.js'
import {forceIssues} from '../src/forces/validate.js'
import {admit,createDeployment,forceStatus,request,service} from '../src/forces/deployment.js'
import {exposed} from '../src/forces/access.js'

const area={x:0,z:0,radius:20}
const garrison={policy:'garrison',id:'east',area,posts:[{x:2,z:0,to:pos(4,5)}],
  shelters:[{building:'inn',count:2}],reserve:2}
const field={policy:'territorial',id:'north',area,starts:[pos(0,-30)],start:1,
  gates:[{x:0,z:-66,radius:3}],route:[pos(0,-26)],destinations:[pos(0,0)],reserve:4}
const layer=(...groups)=>({version:1,groups})
test('canonical mixed contract, unambiguous keys and a single range table',()=>{
  const input=layer(garrison,field)
  const data=cleanForces(input,80)
  assert.deepEqual(cleanForces(JSON.parse(JSON.stringify(data)),80),data)
  assert.equal(data.groups[0].response,150)
  assert.deepEqual(data.groups.map(v=>v.clearance),[6,24])
  assert.equal(input.groups[0].response,undefined)
  for(const raw of [layer(garrison,garrison),layer({...garrison,start:3}),layer({...field,wave:-1}),
    layer({...field,area:{x:0,z:0}}),layer({...garrison,enabled:0}),{...input,version:2},
    layer({...field,route:[{x:NaN,z:1}]}),layer({...garrison,faction:'friendly'})])
    assert.throws(()=>cleanForces(raw,80),e=>!!e.issue?.location.field&&!!e.issue.fix)
})
test('budgets, exclusive ownership, spatial limits and actionable issues',()=>{
  const forces=cleanForces(layer(garrison,field),80)
  const map={items:[{k:'casa',forceId:'inn',x:0,z:7}],forces}
  assert.deepEqual(forceIssues(map),[])
  assert.deepEqual(forceBudget(map),{initial:2,peak:8,slots:8,cap:96,authored:0})
  forces.groups.push({...forces.groups[0],id:'second'})
  forces.cap=2
  forces.groups[1].gates[0].z=-46
  const codes=forceIssues(map).map(v=>v.code)
  for(const code of ['owner','budget','overlap','staging'])assert(codes.includes('force.'+code))
  map.items.pop()
  assert(forceIssues(map).some(i=>i.code==='force.missing'))
})
test('Cinder retains the authored city, both readers keep sparse historical defaults',()=>{
  const raw=JSON.parse(readFileSync(new URL('../missions/cinder-inferno.json',import.meta.url)))
  for(const expected of [[270,255],[150,150]]){
    const runtime=cleanMap(raw)
    const studio=editableMap(raw)
    assert.deepEqual(runtime.battlefield,cleanMap(JSON.parse(editorJSON(studio))).battlefield)
    assert.equal(runtime.forces,undefined)
    assert.deepEqual(runtime.battlefield.territory.sides.map(s=>s.reserve),expected)
    delete raw.battlefield.territory.sides
  }
})

function queue(){
  const forces=createDeployment(cleanForces(layer(field,{...field,id:'south',faction:'friendly'}),80),true)
  const sim={time:1,status:'live',world:deploymentWorld(emptyMap()),players:[],units:[],forces}
  sim.combatants=sim.units
  forces.cap=1
  for(const [i,p] of forces.groups.entries()){
    const gate={x:0,z:i?66:-66,radius:3}
    p.spec.gates=[gate]
    p.sources=[{gate,points:[pos(gate.x,gate.z)],cursor:0,via:[pos(0,0)]}]
    const u={id:i,battle:true,dead:true,waiting:true,hp:0,force:p,returnAt:0,side:i?4:2}
    p.units.push(u)
    sim.units.push(u)
    assert(request(p))
    assert(!request(p))
  }
  return sim
}
function activate(s,u,p){Object.assign(u,p,{hp:60,dead:false,waiting:false})}
test('competing groups alternate scarce seats and cannot charge a duplicate request',()=>{
  const sim=queue(),[first,second]=sim.forces.groups
  service(sim,activate)
  assert.deepEqual([first.remaining,second.remaining],[3,4])
  assert(!admit(sim,first,activate))
  Object.assign(first.units[0],{hp:0,dead:true})
  sim.time++
  service(sim,activate)
  assert.deepEqual([first.remaining,second.remaining],[3,3])
  assert.equal(forceStatus(sim).groups[1].active[0].id,1)
  assert(!admit(sim,{...first},activate))
  assert.equal(second.deployed,1)
})
test('all living commanders block entry from any facing and no retry spends early',()=>{
  const sim=queue(),[first]=sim.forces.groups,q=first.sources[0].points[0]
  sim.players=[{x:0,z:77,hp:60},{x:0,z:-36,hp:60,yaw:0}]
  assert(exposed(sim,q,8,'infantry'))
  assert(!admit(sim,first,activate))
  assert.equal(first.remaining,4)
  sim.players[1].dead=true
  sim.players[0].dead=true
  const open=sim.world.blocked.bind(sim.world)
  sim.world.blocked=()=>true
  assert(!admit(sim,first,activate))
  sim.world.blocked=open
  sim.units.push({...q,hp:60,side:0})
  assert(!admit(sim,first,activate))
  sim.units.pop()
  assert.equal(first.remaining,4)
  assert(admit(sim,first,activate))
  assert.equal(first.remaining,3)
})
