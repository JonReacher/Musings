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
  const sim=new Mission(map,{battleSeed:47})
  const leader=sim.players[0]
  for(const goal of [pos(0,60),pos(0,40)]){
    for(const p of sim.world.nav.path(leader,goal)){
      let remaining=900
      while(dist(leader,p)>.1){
        assert.ok(--remaining>0,JSON.stringify([p,leader.x,leader.z,sim.time,sim.status]))
        sim.inputs[0]={...neutral(),yaw:bearing(leader,p),z:1}
        sim.step(1/30)
      }
    }
    assert.ok(dist(leader,goal)<.12)
    assert.equal(sim.world.height(leader.x,leader.z),goal.z===60?5:0)
  }
})

test('the showcase runs a continuous two-minute hold with two finite armies and no clock limit',()=>{
  const {territory:z,preset,vehicles,barrages,events}=map.battlefield
  assert.deepEqual([z.x,z.z,z.radius,z.ratio,z.hold,z.minimum,z.timeLimit],[0,0,98,2,120,1,0])
  assert.equal(preset,'inferno')
  assert.deepEqual(z.sides.map(s=>s.start),[40,40])
  for(const side of z.sides){
    assert.equal(side.spawns.length,3)
    assert.equal(side.starts.length,3)
    assert.ok(side.spawns.every(p=>dist(p,z)>z.radius))
    assert.ok(side.starts.every(p=>dist(p,z)<z.radius))
    assert.ok(side.reserve>150&&side.cap<=50&&side.replacements>0)
  }
  assert.deepEqual(['tank','apc','heli','mg'].map(k=>vehicles.filter(v=>v.kind===k).length),[4,4,2,2])
  assert.deepEqual(['mortar','artillery','smoke','flare'].map(k=>barrages.filter(r=>r.kind===k).length),[2,1,2,1])
  assert.ok(events.some(e=>e.kind==='counterattack')&&events.some(e=>e.kind==='crash'))
  assert.ok(map.studioEffects.cues.length>=35)
})
