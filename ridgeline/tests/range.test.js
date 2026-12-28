import {YARD,windFor} from '../src/scope.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {ARMORY,configure} from '../src/arsenal.js'
import {weaponFor} from '../src/kits.js'
import {RangeSession,stations,plateEcho} from '../src/range-session.js'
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
  s.reload()
  tick(s,110)
  assert.deepEqual(s.stats,{hits:0,shots:0})
  tick(s,24,true)
  tick(s,15)
  const first=s.holes.slice()
  assert(first.length>3)
  s.newCard()
  s.reload()
  tick(s,110) // Match time on the sights and starting magazine.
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

test('every 100 yard line has distinct paper and steel faces with distance-correct sound',()=>{
  const events=[],s=new RangeSession(ARMORY.m107,e=>{if(e.type!=='reload')events.push(e)})
  s.setRange(true)
  s.random=()=>.5
  assert.equal(s.targets.length,20)
  for(let j=0;j<10;j++){
    if(j)s.dial(12)
    const range=(j+1)*100*YARD
    for(const steel of [false,true]){
      s.select(j,steel)
      assert.equal(s.distance,range)
      assert.equal(s.p.dial.zero,(j+1)*100)
      assert(Math.abs(s.center.height)<.001)
      const ticks=Math.ceil(s.center.time*30)
      events.length=0
      tick(s,1,true)
      tick(s,ticks-2)
      assert.equal(s.stats.hits,0)
      assert.equal(events.length,1)
      tick(s,1)
      assert.equal(s.stats.hits,1)
      assert.equal(s.holes.length,1)
      assert.equal(events.length,steel?2:1)
      if(steel){
        const echo=events[1]
        assert.equal(echo.type,'steel')
        assert.equal(echo.delay,range/343)
        assert(Math.abs((j+1)*echo.gain-.88)<1e-7)
        if(j)assert(echo.cutoff<plateEcho(j*100*YARD,0).cutoff)
      }
      tick(s,150)
    }
  }
})

test('miss, windage and zero correction, free aim and station changes preserve the right group',()=>{
  const events=[],s=new RangeSession(ARMORY.m107,e=>events.push(e.type))
  s.setRange(true,windFor(10,2))
  s.select(9,true)
  s.random=()=>.5
  tick(s,1,true);tick(s,90)
  assert(s.card.last.short)
  for(let i=0;i<9;i++)s.dial(12)
  assert(s.center.drift>1.2)
  tick(s,1,true);tick(s,90)
  assert(!s.card.last.hit&&s.card.last.x>1.2)
  assert(!events.includes('steel'))
  for(let i=0;i<14;i++)s.dial(14)
  assert(Math.abs(s.center.drift)<.01)
  tick(s,1,true)
  s.select(0,false)
  tick(s,90)
  assert.equal(s.stats.hits,0)
  assert.deepEqual(events,['shot','shot','shot','steel'])
  s.select(9,true)
  assert.equal(s.stats.hits,1)
  assert.equal(s.stats.shots,3)
  s.look(.002,0)
  tick(s,1,true);tick(s,90)
  assert.equal(s.stats.hits,1)
  assert.equal(s.p.dial.clicks,-14)
  s.newCard()
  assert.equal(s.holes.length,0)
  s.setRange(false)
  assert.equal(s.wind.mph,0)
  assert.equal(s.p.dial.clicks,0)
})

test('short-range loads fall out of flight and cannot score underground',()=>{
  const s=new RangeSession(ARMORY.m17)
  s.setRange(true,windFor(20,6))
  s.select(9,true)
  assert.equal(s.center,null)
  assert.equal(s.dial(12),false)
  tick(s,1,true);tick(s,150)
  assert.equal(s.stats.hits,0)
  assert.equal(s.rounds.length,0)
  assert(s.card.last.short)
})

test('all four benches have separate sightlines to all twenty shared targets',()=>{
  const origins=new Set(),bearings=new Set()
  for(let b=0;b<4;b++){
    const session=new RangeSession(ARMORY.sniper)
    session.setRange(true)
    session.moveBench(b)
    session.p.crouch=true
    session.random=()=>.5
    origins.add(session.p.x)
    bearings.add(session.p.yaw)
    for(let i=0;i<10;i++){
      if(i)session.dial(12)
      for(const steel of [false,true]){
        session.select(i,steel)
        tick(session,1,true)
        tick(session,160)
        assert.equal(session.card.hits,1,'bench '+b+' at '+session.distance+' m')
        assert.equal(session.holes.length,1)
      }
    }
  }
  assert.equal(origins.size,4)
  assert.equal(bearings.size,4)
})
