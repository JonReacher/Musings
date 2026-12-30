import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkMission,at,bearing,dist,pos,World,mapBound} from '../src/world.js'
import {Mission,neutral} from '../src/sim.js'
import {validate} from '../../ghost-studio/headless/validate.mjs'
import {readMission,exportMission} from '../../ghost-studio/src/files.js'

const source=readFileSync(new URL('../missions/cinder-inferno.json',import.meta.url),'utf8')
const original=readMission(readFileSync(new URL('../../ghost-studio/examples/cinder-lane.json',import.meta.url),'utf8'))
const map=checkMission(readMission(exportMission(readMission(source))))

test('Inferno round trips through Studio at four times the original area with all doors clear',()=>{
  assert.equal(original.name,'Cinder Lane')
  assert.equal(map.name,'Cinder Lane: Inferno')
  assert.equal(mapBound(map),mapBound(original)*2)
  const report=validate(source,{budget:{coop:true}})
  assert.equal(report.errors,0,JSON.stringify(report.issues))
  assert.ok(report.metrics.rooms>=60&&report.metrics.doors>=200)
  assert.equal(report.issues.filter(i=>i.code==='door').length,0)
})

test('four armoured avenues stay open and each approach connects to the avenue, market and roofs',()=>{
  const world=new World(map),roofs=map.items.filter(o=>o.k==='casemate')
  for(const x of [-72,-24,24,72])assert.ok(world.clear(pos(x,-145),pos(x,145),2.1))
  assert.equal(roofs.length,3)
  for(const roof of roofs){
    assert.equal(world.height(roof.x,roof.z),5)
    assert.ok(world.trace(pos(roof.x-12,roof.z),pos(roof.x+12,roof.z),1.5,1.5)<=1)
  }
  for(const p of [at(map,'alpha'),at(map,'bravo'),pos(0,-130),pos(0,130)])
    for(const q of [pos(-48,0),pos(0,0),pos(48,0),...roofs]){
      assert.ok(!world.blocked(q.x,q.z,.45))
      assert.ok(world.nav.path(p,q).length)
    }
})

test('an ordinary squad can climb South Battery on foot and descend into the market',()=>{
  const sim=new Mission(map)
  const leader=sim.players[0]
  for(const guard of sim.guards)Object.assign(guard,{hp:0,dead:true})
  for(const goal of [pos(0,60),pos(0,40)]){
    for(const p of sim.world.nav.path(leader,goal)){
      let remaining=900
      while(dist(leader,p)>.1){
        assert.ok(--remaining>0)
        sim.inputs[0]={...neutral(),yaw:bearing(leader,p),z:1}
        sim.step(1/30)
      }
    }
    assert.ok(dist(leader,goal)<.12)
    assert.equal(sim.world.height(leader.x,leader.z),goal.z===60?5:0)
  }
})
