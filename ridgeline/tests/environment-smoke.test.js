import test from 'node:test'
import assert from 'node:assert/strict'
import {smokeCenter,smokeBlocks,smokeHaze} from '../src/environment-smoke.js'
import {attachSites,placeSite} from '../src/environment-sites.js'
import {windFor} from '../src/scope.js'
import {emptyMap,item,pos} from '../src/world.js'
import {Mission,up,acquire} from '../src/sim.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {identify} from '../src/sync.js'
import {toolPreview} from '../src/equipment.js'
import {spatial} from '../src/weapon-feedback.js'

const site=Object.freeze({kind:'smoke',x:0,y:0,z:0,radius:3,age:3,duration:6,scale:1})
const a=pos(0,9),b=pos(0,-9)
const blocks=(sites,wind)=>smokeBlocks(sites,wind,a,b,1.3,1.3)

test('render and sight cores grow, drift downwind, then lose density without mutating a site',()=>{
  const out={},center=smokeCenter(site,null,out)
  assert.equal(center,out)
  assert.deepEqual(center,{x:0,y:1.3,z:0,radius:3,opacity:1})
  assert(smokeCenter({...site,age:.15},null,out).radius<3)
  assert(!blocks([{...site,age:.12}]))
  assert(blocks([site]))
  const east=windFor(30,2)
  assert(smokeCenter(site,east,out).x>3)
  assert(!blocks([site],east))
  assert(smokeBlocks([site],east,{x:out.x,z:9},{x:out.x,z:-9},1.3,1.3))
  assert.equal(smokeHaze([site],east,out),1)
  assert.equal(smokeHaze([site],east,{x:-.5,y:1.3,z:0}),0)
  assert(!blocks([{...site,age:5.9}]))
  assert.equal(smokeHaze([{...site,age:6}],east,out),0)
})

test('a finite column blocks symmetrically but ignores shallow edges, distant extensions and near work',()=>{
  assert(smokeBlocks([site],null,b,a,1.1,1.6))
  assert(!smokeBlocks([site],null,a,b,5,5))
  assert(!blocks([{...site,kind:'dust'},{...site,kind:'fire'}]))
  assert(!blocks([{...site,z:11},{...site,z:-11}]))
  assert(!blocks([{...site,x:2.6}]))
  assert(blocks([{...site,x:2.55,z:-3},{...site,x:2.55,z:3},{...site,x:2.55}]))
  assert(!smokeBlocks([site],null,pos(0,-1.7),pos(0,1.7),1.3,1.3))
  assert(!smokeBlocks([site],null,{...a,side:0},{...b,side:1},1.3,1.3))
  assert(smokeBlocks([site],null,{...a,side:4},{...b,side:2},1.3,1.3))
})

test('dense smoke breaks AI contact and new tags for both squads while bullets and sound pass',()=>{
  const map=emptyMap()
  map.items.push(item('guard',b.x,b.z))
  const sim=new Mission(map,{coop:true}),world=sim.world,g=sim.guards[0]
  const [p,q]=sim.players
  for(const u of sim.friendlies)Object.assign(u,a)
  g.yaw=Math.PI
  const pitch=Math.atan2(up(g)-.5-up(p),18)
  sim.perceive(g,.03)
  assert(g.sighted)
  assert.equal(acquire(sim,p,0,pitch,.12).hit,g)
  const initial=spatial(world,p,g,true)
  assert(!initial.blocked)
  const cloud=placeSite(attachSites(sim),'environment.smoke',{...site,y:world.height(0,0)})
  cloud.age=3
  assert.equal(world.smoke[0],cloud)
  sim.perceive(g,.03)
  assert(!g.sighted)
  for(const player of [p,q]){
    player.zoom=3
    assert(!sim.tag(player.side,0,pitch))
    assert(!identify(sim,player.side,0,g))
    player.zoom=0
  }
  assert.equal(g.known,0)
  assert.deepEqual(spatial(world,p,g,true),initial)
  Object.assign(q,pos(0,-1.9),{hp:30})
  Object.assign(p,pos(0,1.9))
  assert(toolPreview(sim,p,0,0).recipients.includes(q.name))
  for(const u of sim.friendlies)Object.assign(u,pos(12,6))
  Object.assign(p,a)
  launch(sim,p,0,pitch)
  advanceRounds(sim,1/30)
  assert(g.hp<60)
  cloud.age=6
  p.zoom=3
  assert(sim.tag(p.side,0,pitch))
})
