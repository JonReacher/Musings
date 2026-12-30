import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {checkMission,at} from '../src/world.js'
import {infernoMap} from '../src/inferno/map.js'
import {advanceBarrage,callBarrage} from '../src/inferno/barrage.js'
import {smokeBlocks} from '../src/environment-smoke.js'

function field(overrides={},regions=1){
  const m=infernoMap(),b=m.battlefield
  b.vehicles=[]
  b.barrages=Array.from({length:regions},()=>({...b.barrages[0],x:0,z:0,delay:0,interval:0,rounds:1,spread:0,...overrides}))
  return new Mission(checkMission(m),{battleSeed:71})
}
function advance(s,n){
  for(let i=0;i<n;i++){s.time+=1/30;advanceBarrage(s)}
}
test('incoming salvos are staggered, replayable and safe to trigger once a battery is idle',()=>{
  const s=field({rounds:3,spacingMs:500,spread:8,delay:4})
  assert(!callBarrage(s,3))
  assert(callBarrage(s,0))
  assert(!callBarrage(s,0))
  advance(s,16)
  assert.equal(s.battlefield.stats.impacts.mortar,0)
  advance(s,220)
  const hits=s.events.filter(e=>e.event==='barrage.impact')
  assert.equal(hits.length,3)
  for(const [i,e] of hits.entries()){
    assert(Math.hypot(e.x,e.z)<=8.001)
    if(i)assert(e.time-hits[i-1].time>=.49)
  }
  assert.equal(s.battlefield.craters.length,3)
  advance(s,120)
  assert.equal(s.battlefield.craters.length,0)
  assert(callBarrage(s,0))
})
test('gameplay hits cause casualties and a temporary non-stacking movement penalty',()=>{
  const s=field({kind:'artillery',duration:2})
  const u=s.battlefield.units[0]
  Object.assign(u,{x:0,z:0})
  advance(s,30)
  assert.equal(u.hp,0)
  assert(s.world.smoke.length>0)
  const walker={x:0,z:0}
  s.world.move(walker,.1,0)
  assert(Math.abs(walker.x-.068)<1e-6)
  s.world.craters.push({...s.world.craters[0]})
  s.world.move(walker,.1,0)
  assert(Math.abs(walker.x-.136)<1e-6)
  advance(s,90)
  s.world.move(walker,.1,0)
  assert(Math.abs(walker.x-.236)<1e-6)
})
test('cosmetic and distant barrages do not affect terrain, health or visibility',()=>{
  for(const kind of ['mortar','flare','smoke','artillery','distant']){
    const s=field({kind,cosmetic:kind!=='distant'})
    const u=s.players[0]
    Object.assign(u,{x:0,z:0})
    advance(s,30)
    assert.equal(u.hp,60)
    assert.equal(s.world.craters.length+s.environmentFx.sites.length,0)
    assert(s.events.some(e=>e.event==='barrage.impact'&&e.cosmetic))
  }
})
test('real smoke breaks sight but leaves ballistics intact and a flare uses the shared illumination pool',()=>{
  for(const kind of ['smoke','flare']){
    const s=field({kind})
    advance(s,30)
    const site=s.environmentFx.sites.find(o=>o.kind===kind)
    assert(site)
    if(kind==='smoke'){
      site.age=1.4
      const a={x:-5,z:0},b={x:5,z:0}
      assert(smokeBlocks(s.world.smoke,null,a,b,1.4,1.4))
      assert(!s.world.visible(a,b))
      assert(s.world.trace(a,b,1.4,1.4)>1)
    }
  }
})
test('barrages respect spawns and extraction and bound simultaneous impacts',()=>{
  for(const k of ['alpha','bravo','extract']){
    const {x,z}=at(infernoMap(),k)
    const s=field({x,z})
    advance(s,40)
    assert.equal(s.battlefield.stats.impacts.mortar,0)
  }
  const s=field({rounds:12,spacingMs:300,interval:1,duration:20},8)
  advance(s,300)
  assert.equal(s.world.craters.length,12)
  assert(s.battlefield.pending.length+s.battlefield.shellPool.length<=16)
  for(const bad of [{kind:'unknown'},{radius:0},{rounds:13},{cosmetic:2},{spacingMs:5},{duration:21}])
    assert.throws(()=>field(bad))
  assert.throws(()=>field({},9))
})
