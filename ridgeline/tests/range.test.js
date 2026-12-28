import test from 'node:test'
import assert from 'node:assert/strict'
import {ARMORY,configure} from '../src/arsenal.js'
import {weaponFor} from '../src/kits.js'
import {RangeSession,stations} from '../src/range-session.js'
import {sightFov} from '../src/optic.js'

function tick(s,t=1,fire=false,aim=true){
  for(let i=0;i<t;i++)s.step({fire,aim},1/30)
}
test('the test bench cycles every player weapon and never changes its build',()=>{
  const guns=Object.values(ARMORY).filter(w=>w.role!=='guard')
  assert.equal(guns.length,38)
  for(const w of guns){
    const sounds=[],s=new RangeSession(w,e=>sounds.push(e.type))
    assert.equal(weaponFor(s.p),w)
    const initial=w.key
    s.newCard(0)
    tick(s,1,true)
    tick(s,60)
    const pulls=w.mode==='burst'?3:1
    assert.deepEqual(s.stats,{shots:pulls,hits:pulls},w.id)
    assert.equal(s.p.ammo,w.mag-pulls)
    assert.equal(sounds.length,pulls)
    s.reload()
    assert.equal(s.p.reload,w.reload)
    tick(s,Math.ceil(w.reload*30))
    assert.equal(s.p.ammo,w.mag)
    assert.equal(s.p.reload,0)
    assert.equal(s.p.reserve,Infinity)
    assert.equal(sounds.at(-1),'reload')
    assert.equal(w.key,initial)
  }
})

test('a fresh target reproduces a group and drops shots still in flight',()=>{
  const s=new RangeSession(ARMORY.carbine)
  s.newCard(2)
  tick(s,1,true)
  assert.equal(s.rounds.length,1)
  s.newCard()
  tick(s,40)
  assert.deepEqual(s.stats,{hits:0,shots:0})
  tick(s,24,true)
  tick(s,15)
  const first=s.holes.slice()
  assert(first.length>3)
  s.newCard()
  tick(s,24,true)
  tick(s,15)
  assert.deepEqual(first,s.holes)
  s.newCard(-1)
  assert.equal(s.distance,stations.at(-1))
  s.newCard(stations.length)
  assert.equal(s.distance,stations[0])
})

test('test fire holds a semi-auto shot, feeds shells individually and credits each blast once',()=>{
  const s=new RangeSession(ARMORY.m1014)
  tick(s,50,true)
  assert.deepEqual(s.stats,{hits:1,shots:1})
  assert.equal(s.holes.length,8)
  tick(s)
  tick(s,2,true)
  s.reload()
  tick(s,Math.ceil(s.gun.reload*30))
  assert.equal(s.p.ammo,s.gun.mag-1)
  assert(s.p.reload>0)
  tick(s,1,true)
  assert.equal(s.p.reload,0)
  assert.equal(s.p.ammo,s.gun.mag-2)
})

test('belt-fed test fire has finite belts, automatic reload and bounded mark history',()=>{
  const w=configure('lmg',{feed:'box'})
  assert.equal(w.mag,200)
  const s=new RangeSession(w)
  s.newCard(0)
  tick(s,1200,true)
  assert(s.stats.shots>200)
  assert(s.holes.length<=120)
  assert.equal(s.stats.shots,s.stats.hits)
})

test('the mission sight projection transitions from 3× to a clear 1× and respects reduced motion',()=>{
  const w=configure('carbine',{optic:'g33'})
  const view={w:1600,h:900,settings:{fov:67},aim:1}
  const p={id:0}
  const look=(low,motion=true)=>sightFov(view,w,p,1/30,low,true,false,motion)
  const high=look(false)
  assert(view.scoped)
  assert.equal(view.power,3)
  const inBetween=look(true)
  for(let i=0;i<5;i++)look(true)
  assert(!view.scoped&&high<inBetween&&inBetween<look(true))
  assert.equal(view.power,1)
  assert.equal(look(false,false),high)
})
