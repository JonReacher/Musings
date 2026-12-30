import test from 'node:test'
import assert from 'node:assert/strict'
import {deploymentWorld,dist2,pos} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {advanceBattle} from '../src/inferno/front.js'
import {advanceDirector} from '../src/inferno/director.js'

function city(radius=28){
  const map=infernoMap()
  const {points,squads,waveSeconds,bases}=map.battlefield
  map.battlefield={points,squads,waveSeconds,bases,preset:'frontline',
    territory:{x:0,z:0,radius,sides:[{start:21},{start:16}]}}
  const world=deploymentWorld(map)
  return new Mission(world.map,{world,battleSeed:8})
}

test('Both territorial armies use the same issued weapons and withhold blocked fire',()=>{
  const s=city(),[a,b]=s.battlefield.teams
  for(let i=0;i<4;i++)assert.equal(a[i].primary,b[i].primary)
  Object.assign(a[0],pos(0,9),{cool:0})
  Object.assign(b[0],pos(0,-9),{cool:0})
  for(const [own,other] of [[a,b],[b,a]]){
    Object.assign(own[1],pos(0,0))
    assert.equal(s.fireAI(own[0],other[0]),false)
    Object.assign(own[1],pos(9,0))
    assert.equal(s.fireAI(own[0],other[0]),true)
  }
  assert.deepEqual(s.battlefield.stats.shots,[1,1])
})

test('The city fight spreads between sectors and reassigns both armies as superiority transfers',()=>{
  const s=city(),b=s.battlefield
  for(const side of b.groups)assert.equal(new Set(side.filter(g=>g.units.some(u=>u.hp)).map(g=>g.point)).size,3)
  for(const leader of [0,1]){
    s.territory.leader=leader
    for(let i=0;i<4;i++){
      s.time+=.6
      advanceBattle(s,1/30)
    }
    for(const f of [0,1])for(const g of b.groups[f]){
      if(!g.units.some(u=>u.hp))continue
      assert.equal(g.order,f===leader?'defend':'contest')
      for(const u of g.units)if(u.hp)assert(dist2(u.goal,s.objective())<=28**2)
    }
  }
  const d=b.director
  d.phase='lull';d.until=90;s.territory.held=85
  advanceDirector(s)
  assert.equal(d.phase,'rally')
  assert.deepEqual(b.nextWave,[45,45])
  assert.deepEqual(s.territory.deployed,[21,16])
  assert.deepEqual(s.territory.reserves,[150,150])
})

test('A small control zone keeps outside anchors out of the advance. Empty rifles need a supply run',()=>{
  const s=city(14),b=s.battlefield,u=b.teams[1][0]
  assert.deepEqual(b.sectors,[1])
  for(const troop of b.units)if(troop.hp)assert(dist2(troop.goal,s.objective())<=14**2)
  Object.assign(u,pos(0,0),{reserve:0,ammo:0})
  advanceBattle(s,1/30)
  assert(u.retreat>s.time)
  assert.equal(u.reserve,0)
  Object.assign(u,b.config.bases[1])
  advanceBattle(s,1/30)
  assert.equal(u.reserve,u.primary.reserve)
})

test('Unattended territorial troops exchange fire and sustain casualties on both sides',()=>{
  const s=city(),b=s.battlefield
  for(let i=0;i<30*36;i++){
    s.step(1/30)
    s.events.length=0
  }
  assert.equal(s.stats.shots,0)
  assert(b.stats.shots.every(n=>n>0))
  assert(b.stats.losses.every(n=>n>0))
  assert.deepEqual(s.territory.reserves,[150,150])
})
