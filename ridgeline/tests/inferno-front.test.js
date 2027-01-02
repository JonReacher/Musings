import {observeBattle} from './observe-battle.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {infernoMap} from '../src/inferno/map.js'
import {deploymentWorld,defaultMap,checkMission} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {MAX_HP} from '../src/combat.js'

function round(seed,seconds=70){
  const map=infernoMap()
  const world=deploymentWorld(JSON.parse(JSON.stringify(map)))
  const s=new Mission(world.map,{world,battleSeed:seed}),b=s.battlefield
  observeBattle(s)
  const ids=s.units.map(u=>u.id),events=new Set(),initial=s.players[0].ammo
  let retreats=0,cover=0
  for(let i=0;i<seconds*30;i++){
    s.step(1/30)
    for(const e of s.events)if(e.type==='battle')events.add(e.event)
    s.events.length=0
    for(const u of b.units){
      if(u.shelter)cover++
      if(u.retreat>s.time)retreats++
    }
  }
  assert.equal(s.stats.shots,0)
  assert.equal(s.players[0].ammo,initial)
  assert.equal(s.status,'live')
  assert.deepEqual(s.units.map(u=>u.id),ids)
  assert.equal(s.friendlies.length,5)
  assert.equal(s.rosters[0].length,5)
  assert.equal(s.intel.length,3)
  assert(!s.intel.some(i=>i.done))
  assert(b.stats.shots.every(n=>n>20))
  assert(events.has('infantry.loss')&&events.has('position.taken')&&events.has('infantry.wave'))
  assert(cover>0)
  return {...b.stats,retreats,owners:b.points.map(p=>p.owner)}
}
test('both armies fight, seek cover and reinforce with no player input',()=>{
  const first=round(7),second=round(8)
  assert.deepEqual(round(7),first)
  assert.notDeepEqual(first.losses,second.losses)
  assert(first.retreats+second.retreats>0)
})
test('Rangers neither inherit command nor prevent a defeat',()=>{
  const s=new Mission(infernoMap())
  const ranger=s.battlefield.teams[0][0]
  assert.equal(s.switchSoldier(0,ranger.id),false)
  for(const u of s.friendlies)s.damage(s.guards[0],u,MAX_HP,false,'blast')
  s.step(1/30)
  assert.equal(s.status,'lost')
  assert(ranger.hp>0)
})
test('battlefield is optional and bounded, and every point must be accessible',()=>{
  assert(!new Mission(defaultMap()).battlefield)
  for(const change of [
    b=>b.squads=9,b=>b.waveSeconds=0,b=>b.bases.pop(),
    b=>b.points[0].x=999,b=>b.points[0].radius=-1,b=>b.points[0].name='',
    b=>Object.assign(b.points[0],{x:4,z:-5})
  ]){
    const m=infernoMap()
    change(m.battlefield)
    assert.throws(()=>checkMission(m))
  }
})
