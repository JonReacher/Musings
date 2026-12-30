import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {checkMission} from '../src/world.js'
import {startTerritory,countForces,advanceTerritory} from '../src/inferno/territory.js'
import {territoryReport} from '../src/inferno/debrief.js'

function contest(limit=0){
  const units=[0,0,1,2,2].map((side,id)=>({id,side,battle:side===2,hp:100,x:30,z:0}))
  const territory={x:0,z:0,radius:28,hold:120,minimum:2,ratio:2,timeLimit:limit}
  const map={battlefield:{bases:[{x:0,z:32},{x:0,z:-32}],territory}}
  const s={units,friendlies:units.slice(0,3),map,status:'live',time:0,message(){}}
  startTerritory(s)
  countForces(s)
  function tick(dt,...ids){
    for(const u of units)u.x=ids.includes(u.id)?0:30
    s.time+=dt
    advanceTerritory(s,dt)
  }
  return {tick,s}
}

test('time in control, contested, below minimum and empty are disjoint, squad presence counts each second once',()=>{
  const {tick,s}=contest(16),r=s.territory.report
  tick(1)
  tick(2,0)
  tick(3,0,1,3)
  tick(1,0,1,3)
  tick(2,0,1,2,3,4)
  tick(2,1,3,4)
  tick(2,1,2,3)
  tick(3,3,4)
  assert.equal(s.status,'draw')
  assert.deepEqual(r.control,[6,5])
  assert.deepEqual([r.contested,r.below,r.empty],[2,2,1])
  assert.deepEqual(r.countdowns,[2,2])
  assert.deepEqual(r.presence,[12,4])
  assert.deepEqual(r.samples.at(-1),[1600,0,2])
  const before=structuredClone(r)
  tick(1,0)
  assert.deepEqual(r,before)
})

test('bounded sampling retains the start, even intervals and the exact last tick of a long round',()=>{
  const {tick,s}=contest(10800)
  for(let i=0;i<10799;i++)tick(1,0,1,3,4)
  tick(.75,3,4)
  tick(.25,0,1)
  assert.equal(s.territory.reason,'time')
  const {samples}=s.territory.report
  assert.ok(samples.length<=65&&samples.length>=33)
  assert.deepEqual(samples[0],[0,0,0])
  assert.deepEqual(samples.at(-1),[1080000,2,0])
  for(let i=1;i<samples.length-1;i++)assert.deepEqual(samples[i],[samples[1][0]*i,2,2])
})

test('the report distinguishes two squads, field troops, wounded infantry and lost vehicles',()=>{
  const map=infernoMap()
  map.battlefield.territory={x:0,z:0,radius:28,timeLimit:1}
  const s=new Mission(checkMission(map),{coop:true,battleSeed:1})
  const {battlefield:b,territory:t}=s
  for(const v of b.vehicles)if(v.hp){
    b.hitVehicle(v,10,s.players[0])
    b.hitVehicle(v,10,s.players[0])
  }
  assert.equal(b.stats.vehicles.kills,4) // includes two static guns
  assert.deepEqual(t.report.vehicles,[1,1])
  const [a,b1,c,d]=s.guards.filter(u=>u.hp)
  s.damage(s.players[0],a,999)
  s.damage(s.players[1],a,999)
  s.damage(s.rosters[1][1],b1,999)
  s.damage(s.units.find(u=>u.side===4&&u.hp),c,999)
  s.damage(d,s.rosters[1][1],999)
  assert.deepEqual(t.report.kills,[1,1])
  s.time=1
  advanceTerritory(s,1)
  s.map.name='<example>'
  const html=territoryReport(s,n=>String(n),'','')
  assert.match(html,/&lt;example&gt;/)
  assert.match(html,/Time expired before/)
  assert.match(html,/Infantry killed<\/th><td>0<\/td><td>3/)
  assert.match(html,/Wounded<\/th><td>1<\/td><td>0/)
  assert.match(html,/Bravo<\/th>\s*<td>\d+<\/td><td>1<\/td>\s*<td>0<\/td><td>1/)
  assert.doesNotMatch(html,/NaN|undefined/)
})
