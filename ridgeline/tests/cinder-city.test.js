import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkMission,at,bearing,dist,pos,World,mapBound} from '../src/world.js'
import {Mission,neutral} from '../src/sim.js'
import {inRange,incomingFire} from '../src/engagement.js'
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

test('hostiles can open fire at 250 ft while Rangers close to 100 ft or return fire',()=>{
  const sim=new Mission(map,{battleSeed:47}),teams=sim.battlefield.teams
  for(const [f,team] of teams.entries()){
    const rifle=team.find(u=>u.hp&&u.kit==='rifleman')
    const recon=team.find(u=>u.hp&&u.kit==='recon')
    const attacker=teams[1-f].find(u=>u.hp&&u.kit==='support')
    assert.ok(inRange(sim,rifle,attacker,30.48**2))
    if(f===1){
      assert.ok(inRange(sim,rifle,attacker,76.2**2))
      assert.ok(!inRange(sim,rifle,attacker,76.21**2))
      continue
    }
    assert.ok(!inRange(sim,rifle,attacker,30.49**2))
    assert.ok(inRange(sim,recon,attacker,40**2))
    incomingFire(sim,attacker,rifle)
    assert.ok(inRange(sim,rifle,attacker,40**2))
    sim.time+=7.1
    assert.ok(!inRange(sim,rifle,attacker,40**2))
  }
})

test('both armies run down their lanes, fire on the move and use nearby cover',()=>{
  const sim=new Mission(map,{battleSeed:47}),b=sim.battlefield
  for(let tick=0;tick<30*7;tick++)sim.step(1/30)
  for(const [f,team] of b.teams.entries()){
    const live=team.filter(u=>u.hp)
    const pushing=live.filter(u=>u.sprinting&&u.moving>4.5&&(u.home.z-u.z)*(f?-1:1)>23)
    assert.ok(pushing.length>live.length*.75)
  }
  const moving=[0,0],ducked=new Set(),peeked=new Set()
  for(let tick=0;tick<30*23;tick++){
    sim.events.length=0
    sim.step(1/30)
    for(const e of sim.events)if(e.type==='shot'){
      const u=sim.units[e.id]
      if(!u.battle)continue
      assert.ok(u.crouch&&!u.sprinting)
      if(u.moving>.35)moving[u.group.f]++
    }
    for(const u of b.units)if(u.hp&&u.shelter){
      const s=u.shelter
      if(s.phase==='duck'){
        assert.ok(u.crouch&&dist(u,s.spot)<.25)
        if(!sim.world.visible(s.danger,u,s.danger.crouch?1.05:1.62,1.05))ducked.add(s)
      }
      if(s.phase==='peek'&&ducked.has(s)&&u.crouch&&u.moving>.35)peeked.add(u.group.f)
    }
  }
  assert.ok(moving.every(n=>n>5))
  assert.equal(peeked.size,2)
  assert.ok(b.stats.losses.every(n=>n>0))
})

test('a wave avoids both commanders, spends only admitted seats and runs in from the rear',()=>{
  const sim=new Mission(map,{coop:true,battleSeed:47}),b=sim.battlefield,w=sim.world
  const [,bravo]=sim.players,visible=w.visible
  // Even if only Bravo can see the entire southern deployment area,
  // no replacements may appear there or be charged to the friendly side.
  w.visible=p=>p===bravo
  sim.time=18-1/30
  sim.step(1/30)
  assert.deepEqual(b.stats.waves,[0,1])
  assert.deepEqual(sim.territory.reserves,[270,251])
  w.visible=visible
  const waiting=b.teams[0].filter(u=>u.waiting)
  sim.time=36-1/30
  sim.step(1/30)
  const wave=waiting.filter(u=>u.hp)
  assert.equal(wave.length,4)
  assert.equal(sim.territory.reserves[0],266)
  assert.equal(sim.territory.counts[0],40)
  for(const u of wave){
    assert.ok(u.home.z>150&&w.roadDistance(u.home.x,u.home.z)>3)
    for(const p of sim.players)for(const h of [.4,1.1,1.62,1.8])
      assert.ok(!w.visible(p,u.home,1.62,h))
  }
  for(let tick=0;tick<30*5;tick++)sim.step(1/30)
  for(const u of wave){
    assert.ok(u.home.z-u.z>12)
    assert.ok(dist(u.home,u)<32)
  }
})
