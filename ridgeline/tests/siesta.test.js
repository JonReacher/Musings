import assert from 'node:assert/strict'
import test from 'node:test'
import {siestaMap} from '../src/siesta.js'
import {at,bearing,checkMission,dist,pos,size} from '../src/world.js'
import {acquire,EXFIL,focusShot,Mission,up} from '../src/sim.js'
import {advanceRounds} from '../src/ballistics.js'
import {aimPitch} from '../src/trajectory.js'
import {DEFAULT_SQUAD,KITS,seat,weaponFor} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'
import {intelCount,SEARCH_SECONDS,updateIntel} from '../src/intel.js'

const map=siestaMap(),alpha=at(map,'alpha'),bravo=at(map,'bravo'),exit=at(map,'extract')
const step=1/30
const name=o=>o.k+' ('+o.x+', '+o.z+')'
function ticks(n,fn){for(let i=0;i<n;i++)fn()}

test('Siesta has two screened insertions, three indoor cases and a northern exit',()=>{
  assert.equal(checkMission(map).name,'Siesta Village')
  assert(map.terrain.bound>=180)
  for(const start of [alpha,bravo]){
    assert(dist(start,exit)>330&&start.z>150&&exit.z< -150)
    assert(map.intel.every(site=>dist(start,site)>150))
  }
  assert.deepEqual(map.intel.map(site=>site.name),['Hacienda','Mercado','Radio Hill'])
  assert.equal(map.items.filter(o=>o.k==='desk').length,3)
  assert(!at(map,'prisoner'))
  // A JSON map cannot supply executable terrain or bypass the editor limits.
  assert.throws(()=>checkMission(JSON.parse(JSON.stringify(map))))
  const s=new Mission(map,{coop:true,difficulty:'veteran'}),w=s.world
  assert.equal(s.friendlies.length,10)
  const starts=s.friendlies.map(u=>pos(u.x,u.z))
  for(const u of starts){
    assert(!w.blocked(u.x,u.z))
    assert(s.guards.every(g=>dist(u,g)>70))
  }
  const hide=()=>{
    for(const u of starts)for(const g of s.guards){
      assert(!w.visible(u,g,1.82,1.82),'Unscreened guard '+g.id+' at '+g.x+', '+g.z)
    }
  }
  hide()
  for(let n=0;n<8;n++){
    ticks(300,()=>s.step(step))
    hide()
    assert.equal(s.stats.alarms,0)
    assert(!s.seen&&s.friendlies.every(u=>u.hp>0))
  }
  assert(s.guards.some(g=>g.patrol))
  for(const site of s.intel){
    const room=w.roomAt(site.x,site.z)
    assert.equal(room?.plan.site,site.code)
    const desk=map.items.find(o=>o.code===site.code)
    assert.equal(w.roomAt(desk.x,desk.z),room)
    assert(s.guards.some(g=>w.roomAt(g.home.x,g.home.z)===room))
  }
})

test('Every Siesta room is furnished and has usable thresholds for sight, movement and squad routing',()=>{
  const s=new Mission(map),w=s.world
  const structures=map.items.filter(o=>['casa','posada','bodega','iglesia','tent'].includes(o.k))
  assert.deepEqual(map.rooms,structures)
  assert.equal(structures.length,44)
  assert.equal(structures.reduce((n,o)=>n+o.plan.doors.length,0),89)
  const houses=structures.filter(o=>o.k==='casa')
  assert.equal(new Set(houses.map(h=>h.plan.address)).size,houses.length)
  for(const house of houses)assert.equal(house.plan.address%2,house.x< -3?1:0)
  for(const o of structures){
    const {plan}=o,{w:width,d}=size(o)
    assert(plan.parts.length>=3,name(o))
    const required=o.k==='casa'?['bed','kitchen','wc','basin','wardrobe']:
      ['POSADA','HOTEL'].includes(plan.sign)?['bed','counter','keyRack','basin']:
      o.k==='tent'?['cot','radio','supply']:o.k==='iglesia'?['altar','pew','font']:['counter']
    if(o.k==='bodega'&&plan.parts.some(p=>p.kind==='cabinet'))assert(plan.parts.some(p=>p.kind==='radio'))
    else for(const kind of required)assert(plan.parts.some(p=>p.kind===kind),name(o)+' needs '+kind)
    assert(plan.doors.length>=2,name(o))
    assert(!w.blocked(o.x,o.z,.4),name(o))
    for(const start of [alpha,bravo,exit])assert(w.nav.reachable(start,o),name(o))
    for(const door of plan.doors){
      const side=k=>pos(door.x+k*door.dx,door.z+k*door.dz)
      const a=side(2.1),b=side(-1.15)
      assert(w.clear(a,b,.4),name(o))
      assert(w.visible(a,b,1.62,1.62)&&w.visible(b,a,1.05,1.05),name(o))
      assert(w.nav.reachable(a,o)&&w.nav.reachable(o,b),name(o))
      assert.equal(w.roomAt(b.x,b.z),o)
      for(const [start,end] of [[a,b],[b,a]]){
        const body={...start}
        w.move(body,end.x-start.x,end.z-start.z)
        assert(dist(body,end)<1e-6,name(o))
      }
    }
    // Even on a hillside, the ground must stay under the floorboards.
    for(const dx of [-.5,0,.5])for(const dz of [-.5,0,.5]){
      assert(Math.abs(w.height(o.x+dx*width,o.z+dz*d)-w.height(o.x,o.z))<.031,name(o))
    }
    for(const p of plan.solids)assert(w.blocked(p.x,p.z,.35),name(o)+' '+p.kind)
  }
})

test('The Mk 13 Mod 7 supports directed fire and player shots across Siesta Village',()=>{
  const s=new Mission(map,{squads:[DEFAULT_SQUAD]}),w=s.world
  const rifle=s.squads[0].find(a=>weaponFor(a).id==='sniper')
  const g=s.guards.find(g=>g.x===-27&&g.z===-81)
  Object.assign(rifle,{x:-20,z:133,crouch:false})
  assert(!w.blocked(rifle.x,rifle.z))
  assert(focusShot(w,rifle,g))
  assert(s.switchSoldier(0,rifle.id))
  const p=s.players[0],d=dist(p,g),dy=up(g)-up(p)
  assert(d>210)
  Object.assign(p,{yaw:bearing(p,g),pitch:Math.atan2(dy,d),aim:true})
  assert.equal(acquire(s,p)?.hit,g)
  p.pitch=aimPitch(weaponFor(p),d,dy)
  s.shoot(0)
  ticks(12,()=>advanceRounds(s,step))
  assert.equal(s.stats.shots,1)
  assert.equal(s.stats.hits,1)
  assert.equal(g.hp,0)
})

test('a single Barrett chest shot from the south ridge drops a fresh guard across Siesta',()=>{
  const s=new Mission(map,{squads:[[seat(KITS.recon,ARMORY.m107)]]})
  const g=s.guards.find(g=>g.x===-27&&g.z===-81)
  const p=Object.assign(s.players[0],{x:-20,z:133,aim:true})
  assert.equal(g.hp,60)
  assert(dist(p,g)>210)
  p.yaw=bearing(p,g)
  p.pitch=Math.atan2(up(g)-.4-up(p),dist(p,g))
  s.shoot(0)
  ticks(12,()=>advanceRounds(s,step))
  const damage=s.events.find(e=>e.type==='damage')
  assert.equal(damage.id,g.id)
  assert.equal(damage.head,false)
  assert(g.dead)
  assert.equal(s.stats.shots,1)
  assert.equal(s.stats.neutralized,1)
})

test('Both people must enter, suppressing a guard allows the search to proceed, and only complete intel unlocks extraction',()=>{
  const s=new Mission(map),p=s.players[0],[a]=s.squads[0]
  const [first,second,last]=s.intel
  const guard=s.guards.find(g=>s.world.roomAt(g.x,g.z)?.plan.site==='A')
  for(const g of s.guards)if(g!==guard)g.hp=0
  const advance=n=>ticks(n,()=>updateIntel(s,step,EXFIL))
  const arrive=site=>{
    Object.assign(p,pos(site.x,site.z+.7))
    Object.assign(a,pos(site.x-.9,site.z+.27))
  }
  Object.assign(p,pos(exit.x,exit.z))
  advance(90)
  assert.equal(s.progress,0)
  const outside=pos(first.x,first.z+3.23)
  Object.assign(p,outside)
  assert.equal(s.nextInteraction(0)?.action,'needHelp')
  arrive(first)
  Object.assign(a,outside)
  assert.equal(s.nextInteraction(0)?.action,'needHelp')
  s.interact(0)
  assert(!first.search)
  arrive(first)
  guard.yaw=bearing(guard,first)
  s.interact(0)
  advance(30)
  assert(first.search.blocked)
  assert.equal(first.search.elapsed,0)
  guard.stress=1
  advance(30)
  assert(!first.search.blocked&&first.search.elapsed>.99)
  Object.assign(a,outside)
  advance(1)
  assert.equal(first.search,null)
  guard.hp=0
  arrive(first)
  s.interact(0)
  advance(1)
  assert(s.switchSoldier(0,a.id))
  assert.equal(first.search,null)
  assert(s.switchSoldier(0,p.id))
  for(const site of [last,first,second]){
    arrive(site)
    s.interact(0)
    advance(SEARCH_SECONDS*30-1)
    assert(!site.done&&!s.saved)
    advance(1)
    assert(site.done)
    assert.equal(s.saved,site===second)
    assert.equal(s.nextInteraction(0),null)
  }
  assert.equal(intelCount(s),3)
  assert.equal(s.objective(),exit)
  const enter=()=>Object.assign(p,pos(exit.x,exit.z))
  enter();advance(44)
  assert.equal(s.status,'live')
  p.x+=EXFIL+.1
  advance(1)
  assert.equal(s.progress,0)
  enter();advance(45)
  assert.equal(s.status,'won')
  const replay=new Mission(map)
  assert.equal(intelCount(replay),0)
  assert(replay.intel.every(site=>!site.search)&&!replay.saved)
})

test('A downed teammate must be recovered, while the last survivor can copy a file alone',()=>{
  const s=new Mission(map),site=s.intel[1],p=s.players[0]
  Object.assign(p,pos(site.x,site.z))
  for(const a of s.squads[0])a.hp=0
  assert.equal(s.nextInteraction(0)?.action,'needHelp')
  for(const a of s.squads[0])a.dead=true
  assert.equal(s.nextInteraction(0)?.helper,p)
})
