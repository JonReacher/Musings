import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {deploymentWorld,dist2,pos} from '../src/world.js'
import {infernoMap} from '../src/inferno/map.js'
import {reinforce} from '../src/inferno/front.js'
import {advanceMotor,dispatchMotor} from '../src/inferno/motor.js'
import {triggerIncident} from '../src/inferno/incidents.js'

function field(sides=[{},{}],extras={},coop=false,before){
  const m=infernoMap()
  m.collectIntel=false
  m.items=m.items.filter(o=>['alpha','bravo','extract','prisoner'].includes(o.k))
  const {points,squads,waveSeconds}=m.battlefield
  m.battlefield={points,squads,waveSeconds,bases:[pos(0,38),pos(0,-38)],
    territory:{x:0,z:0,radius:28,sides},...extras}
  const world=deploymentWorld(m)
  before?.(world)
  return new Mission(world.map,{world,coop,battleSeed:77})
}
function at(s,time){
  s.time=time-1/30
  s.step(1/30)
}
test('Both player rosters fit within the start and cap. No trigger can duplicate a wave',()=>{
  for(const coop of [true,false]){
    const s=field(undefined,{preset:'inferno',events:[{kind:'emergency',point:1,delay:600,interval:0}]},coop)
    const t=s.territory,b=s.battlefield
    assert.deepEqual(t.starting,[40,40])
    assert.deepEqual(t.active,[40,40])
    assert.deepEqual(t.reserves,[150,150])
    assert.equal(b.units.length,100)
    b.points[1].count=[0,5]
    assert.equal(triggerIncident(s,0),false)
    assert.equal(reinforce(s,0,pos(0,0)),0)
    at(s,45-1/30)
    assert.deepEqual(t.deployed,[40,40])
    s.step(1/30)
    assert.deepEqual(t.active,[50,50])
    assert.deepEqual(t.reserves,[140,140])
    assert.deepEqual(b.stats.waves,[1,1])
    const casualty=s.squads[0][0]
    s.damage(s.guards[0],casualty,1000)
    at(s,90)
    assert.deepEqual(t.reserves,[140,140],'a revivable casualty keeps its place')
    casualty.dead=true
    at(s,135)
    assert.deepEqual(t.reserves,[139,140])
    assert.deepEqual(t.active,[50,50])
    assert(casualty.dead)
    assert.equal(b.units.length,100)
  }
})

test('Blocked starts retry without drawing from reserves; blocked waves wait for the next interval',()=>{
  let closed=true
  const s=field([{start:10,reserve:0},{start:3,cap:8,reserve:3,interval:8,wave:2}],{},false,w=>{
    const blocked=w.blocked.bind(w)
    w.blocked=(x,z,...rest)=>closed&&z< -34||blocked(x,z,...rest)
  })
  const t=s.territory
  assert.deepEqual(t.starting,[10,0])
  closed=false
  at(s,2)
  assert.deepEqual(t.starting,[10,3])
  closed=true
  at(s,8)
  assert.deepEqual(t.deployed,[10,3])
  closed=false
  at(s,16)
  assert.deepEqual(t.deployed,[10,5])
  at(s,24)
  assert.deepEqual(t.deployed,[10,6])
  assert.deepEqual(t.reserves,[0,0])
  for(const u of s.guards)s.damage(s.players[0],u,1000)
  at(s,32)
  assert.equal(s.status,'live')
  assert.deepEqual(t.active,[10,0])
  assert.deepEqual(t.deployed,[10,6])
  assert(s.events.some(e=>e.text?.includes('reserves exhausted')))
})

test('A wiped faction fields fresh soldiers at the gates and walks the authored approach',()=>{
  // Give the wave room to walk its first leg before coming into rifle range.
  const spawn=pos(29,-70),stop=pos(15,-63)
  const s=field([{start:10,reserve:0},{start:1,cap:6,reserve:3,interval:8,spawns:[spawn],route:[stop]}])
  s.damage(s.players[0],s.guards[0],1000)
  at(s,8)
  assert.deepEqual(s.territory.active,[10,3])
  const troops=s.guards.filter(u=>u.hp)
  for(const u of troops){
    assert(dist2(u,spawn)<4)
    assert(dist2(u,s.objective())>28**2)
    assert.equal(u.march,0)
  }
  for(let i=0;i<7*30;i++)s.step(1/30)
  for(const u of troops){
    assert.equal(u.march,1)
    assert(dist2(u,stop)<12**2)
  }
})

test('Armor honors availability, convoy capacity and finite replacements; APCs cannot mint infantry',()=>{
  const tank={kind:'tank',f:0,from:pos(12,40),to:pos(12,6),delay:0,respawn:18}
  const apc={...tank,kind:'apc',from:pos(-12,40),to:pos(-12,6)}
  const vehicles=[tank,apc,{...tank,f:1,from:pos(12,-40),to:pos(12,-6)}]
  const s=field([{start:10,replacements:1},{start:2,vehicles:false}],{vehicles})
  const b=s.battlefield,[a,c,d]=b.vehicles
  assert(a.hp&&c.hp&&!d.hp)
  c.progress=1
  advanceMotor(s,1/30)
  assert.equal(b.stats.vehicles.delivered,0)
  assert.deepEqual(s.territory.deployed,[10,2])
  b.hitVehicle(a,5);b.hitVehicle(c,5)
  s.time=19
  assert(!dispatchMotor(s,'convoy',1),'the pair needs two replacement sorties')
  assert.equal(s.territory.replacements[0],1)
  advanceMotor(s,1/30)
  assert.equal(b.stats.vehicles.deployed,3)
  assert.equal(s.territory.replacements[0],0)
  b.hitVehicle(a,5)
  s.time=100
  advanceMotor(s,1/30)
  assert(b.vehicles.every(v=>v.hp===0))
  assert.equal(b.stats.vehicles.deployed,3)
})

test('An inaccessible circle centre leaves reachable city entrances open',()=>{
  const s=field(undefined,{},false,w=>{
    const blocked=w.blocked.bind(w)
    w.blocked=(x,z,...rest)=>x*x+z*z<6**2||blocked(x,z,...rest)
    const path=w.nav.path.bind(w.nav)
    w.nav.path=(p,q)=>w.blocked(q.x,q.z)?[]:path(p,q)
  })
  assert.deepEqual(s.territory.active,[40,40])
  at(s,45)
  assert.deepEqual(s.territory.active,[50,50])
})

test('A clear gate reuses a verified route and a new obstruction forces a search without spending reserves',()=>{
  const s=field([{start:10,reserve:0},{start:1,cap:10,reserve:4,wave:1,interval:8,
    spawns:[pos(29,-45)],route:[pos(15,-37)]}])
  const world=s.world,gate=s.battlefield.config.territory.sides[1].spawns[0]
  const path=world.nav.path.bind(world.nav),clear=world.clear.bind(world)
  let searches=0,closed=false
  world.nav.path=(p,q)=>{
    if(p===gate){
      searches++
      if(closed)return []
    }
    return path(p,q)
  }
  world.clear=(p,q,pad)=>!(p===gate&&closed)&&clear(p,q,pad)
  at(s,8);at(s,16)
  assert.equal(searches,1)
  assert.equal(s.territory.reserves[1],2)
  closed=true
  at(s,24)
  assert.equal(searches,2)
  assert.equal(s.territory.reserves[1],2)
  closed=false
  at(s,32)
  assert.equal(s.territory.reserves[1],1)
})
