import {windFor,windLabel,adjustDial,dialFor} from '../src/scope.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {ARMORY,configure} from '../src/arsenal.js'
import {advanceRounds,launch} from '../src/ballistics.js'
import {MAX_HP,up} from '../src/combat.js'
import {KITS,seat,weaponFor} from '../src/kits.js'
import {RangeSession,stations} from '../src/range-session.js'
import {Mission} from '../src/sim.js'
import {aimPitch,flight,GRAVITY,impactDamage,trajectoryAt,weaponDamage} from '../src/trajectory.js'
import {alpine,emptyMap,item} from '../src/world.js'

const dt=1/30
function lane(gun,range){
  const map=emptyMap()
  map.terrain={...alpine,bound:192,sight:260,height:()=>0}
  map.items.push(item('guard',0,-range/2))
  const kit=gun.pistol?seat(KITS.rifleman,ARMORY.carbine,gun):seat(KITS[gun.role],gun)
  const s=new Mission(map,{squads:[[kit]]})
  const p=s.players[0],g=s.guards[0]
  Object.assign(p,{x:0,z:range/2,aim:true,yaw:0,pitch:0})
  if(gun.pistol){s.swapWeapon(0);p.cool=0}
  assert.equal(weaponFor(p),gun)
  s.random=()=>.5
  return {s,p,g}
}
function resolve(s){
  for(let i=0;s.rounds.length&&i<125;i++)advanceRounds(s,dt)
  assert.equal(s.rounds.length,0)
  return s.events.find(e=>e.type==='damage')
}

test('a drag-free control follows gravity and splitting a host tick preserves the trajectory',()=>{
  const start={x:0,y:0,z:0},velocity={x:0,y:0,z:-800}
  const vacuum=flight({drag:0},start,{...velocity},.125)
  assert(Math.abs(vacuum.z+100)<1e-9)
  assert(Math.abs(vacuum.y+.5*GRAVITY*.125**2)<1e-9)
  const v={...velocity},w={...velocity}
  const a=flight(ARMORY.carbine,start,v,dt)
  const b=flight(ARMORY.carbine,flight(ARMORY.carbine,start,w,dt/2),w,dt/2)
  assert.deepEqual(a,b)
  assert.deepEqual(v,w)
})

test('all 44 firearms share sight zero, deceleration, gravity and energy-based Armory numbers',()=>{
  for(const w of Object.values(ARMORY)){
    const near=trajectoryAt(w,10),far=trajectoryAt(w,100),long=trajectoryAt(w,200)
    assert(w.mass>0&&w.drag>0&&w.sightHeight>0,w.id)
    assert(Math.abs(trajectoryAt(w,w.zero).height)<.0001,w.id)
    assert(w.speed>near.speed&&near.speed>far.speed&&far.speed>long.speed,w.id)
    assert(long.time>200/w.speed&&long.time>2*far.time,w.id)
    assert(long.height<far.height&&long.height<0,w.id)
    assert.equal(w.near,impactDamage(w,near.speed))
    assert.equal(w.far,impactDamage(w,far.speed))
    assert(w.near>w.far&&w.far>weaponDamage(w,200),w.id)
  }
  assert(trajectoryAt(ARMORY.m17,200).height < -1)
  assert(trajectoryAt(ARMORY.m107,200).height > -.15)
  assert(trajectoryAt(ARMORY.sd,100).time>trajectoryAt(ARMORY.mp5,100).time)
})

test('Barrett chest hits stop full-health guards across the map, even after a weapon switch',()=>{
  for(const gun of [ARMORY.m107,configure('m107',{muzzle:'qdl'})]){
    for(const range of [10,60,100,200,260,350]){
      const {s,p,g}=lane(gun,range)
      p.pitch=aimPitch(gun,range,1.2-up(p))
      s.shoot(0)
      assert(s.swapWeapon(0))
      const event=resolve(s)
      assert.equal(event?.head,false,range+' m')
      assert.equal(g.hp,0)
      assert(g.dead)
      assert.equal(s.stats.hits,1)
      assert.equal(s.stats.neutralized,1)
    }
  }
})

test('stance-relative chest, abdomen and leg hits differ and a spent pellet cannot force an instant kill',()=>{
  for(const crouch of [false,true]){
    for(const [zone,fraction] of [['chest',.74],['abdomen',.51],['legs',.25]]){
      const {s,p,g}=lane(ARMORY.carbine,25)
      g.crouch=crouch
      p.pitch=aimPitch(p.primary,25,up(g)*fraction-up(p))
      s.shoot(0)
      assert.equal(resolve(s).head,false)
      assert.equal(g.hp,MAX_HP-impactDamage(p.primary,trajectoryAt(p.primary,24.665).speed,zone))
    }
  }
  const {s,p,g}=lane(ARMORY.m1014,100)
  p.pitch=aimPitch(p.primary,100,up(g)-up(p))
  s.shoot(0)
  assert.equal(resolve(s).head,true)
  assert(g.hp>0&&g.hp<MAX_HP)
  assert.equal(s.stats.hits,1)
})

test('a level shot can fall short, while a compensated shot can hit the same target',()=>{
  for(const compensate of [false,true]){
    const {s,p,g}=lane(ARMORY.mk23,200)
    if(compensate)p.pitch=aimPitch(p.sidearm,200,1.2-up(p))
    s.shoot(0)
    const damage=resolve(s)
    assert.equal(!!damage,compensate)
    assert.equal(g.hp,compensate?MAX_HP-weaponDamage(p.sidearm,200):MAX_HP)
    if(!compensate)assert.equal(s.events.find(e=>e.type==='impact').material,'dirt')
  }
})

test('a subsonic near miss has no supersonic crack',()=>{
  for(const w of [ARMORY.mp5,ARMORY.sd]){
    const {s,p,g}=lane(w,20)
    Object.assign(g,{x:1,z:10,primary:w})
    p.z=0
    launch(s,g,0,0)
    resolve(s)
    assert.equal(s.events.some(e=>e.type==='pass'),w===ARMORY.mp5)
  }
})

test('the range and field agree on flight time and impact offset at the extended stations',()=>{
  for(const w of [ARMORY.carbine,ARMORY.m107,ARMORY.m17]){
    for(const distance of [100,200]){
      const r=new RangeSession(w)
      r.newCard(stations.indexOf(distance))
      r.random=()=>.5
      const {s,p}=lane(w,distance)
      p.pitch=0
      s.shoot(0)
      let ticks=0
      do{
        r.step({aim:true,fire:ticks===0},dt)
        advanceRounds(s,dt)
        ticks++
        if(r.rounds.length&&s.rounds.length){
          const a=r.rounds[0],b=s.rounds[0]
          assert.equal(a.pos.y,b.pos.y)
          assert(Math.abs(a.pos.z-(b.pos.z-b.start.z))<1e-8)
          assert.deepEqual(a.velocity,b.velocity)
        }
      }while(r.rounds.length&&ticks<60)
      assert.equal(ticks,Math.ceil(r.center.time/dt))
      if(Math.abs(r.center.height)>.72)assert.equal(r.holes.length,0)
      else assert(Math.abs(r.holes[0].y+r.center.height)<.002)
    }
  }
})

test('wind acts through air drag and accounts for every firing direction',()=>{
  const gun=ARMORY.m107
  const calm=trajectoryAt(gun,800)
  const east=trajectoryAt(gun,800,undefined,windFor(10,2))
  const west=trajectoryAt(gun,800,undefined,windFor(10,6))
  const head=trajectoryAt(gun,800,undefined,windFor(10,4))
  const tail=trajectoryAt(gun,800,undefined,windFor(10,0))
  assert(Math.abs(east.drift+west.drift)<1e-8&&east.drift>.9)
  assert(Math.abs(east.drift-4.4704*(east.time-800/(gun.speed*Math.cos(gun.zeroAngle))))<1e-6)
  assert(head.time>calm.time&&tail.time<calm.time)
  assert(head.height<calm.height&&tail.height>calm.height)
  const free=flight({drag:0},{x:0,y:0,z:0},{x:0,y:0,z:-800},.5,windFor(30,2))
  assert.equal(free.x,0)
  assert.equal(windLabel(windFor(10,2),Math.PI),'← 10 MPH E')
  assert.equal(windLabel(windFor(10,2),Math.PI/2),'↑ 10 MPH E')
})

test('in the field both the dial and weather are captured at discharge',()=>{
  const {s,p,g}=lane(ARMORY.sniper,300)
  s.wind=windFor(30,2)
  p.dial=dialFor(p.primary,300,-17)
  p.pitch=Math.atan2(up(g)-.4-up(p),300)
  s.shoot(0)
  const round=s.rounds[0]
  assert(round.velocity.x<0)
  p.dial=dialFor(p.primary,50,20)
  s.wind=windFor(30,6)
  assert.equal(round.wind.heading,2)
  const hit=resolve(s)
  assert.equal(hit?.id,g.id)
  assert.equal(hit.head,false)
  const other=lane(ARMORY.sniper,300)
  other.s.wind=windFor(30,2)
  other.p.dial=dialFor(other.p.primary,300)
  other.p.pitch=p.pitch
  other.s.shoot(0)
  assert.equal(resolve(other.s),undefined)
})

test('dial settings stay per soldier and have no effect on a sidearm or an AI shot',()=>{
  const {s,p}=lane(ARMORY.m107,250)
  adjustDial(p,p.primary,15)
  adjustDial(p,p.primary,12)
  assert.equal(p.dial.clicks,1)
  assert.equal(p.dial.zero,150)
  assert.equal(ARMORY.m107.zero,100)
  launch(s,p,0,0)
  assert(Math.abs(Math.atan2(s.rounds[0].velocity.x,-s.rounds[0].velocity.z)-.0001)<1e-9)
  s.swapWeapon(0)
  assert(!adjustDial(p,weaponFor(p),12))
  launch(s,p,0,0)
  assert.equal(s.rounds[1].velocity.x,0)
  p.drawn=false;p.role='ally'
  launch(s,p,0,0)
  assert.equal(s.rounds[2].velocity.x,0)
  assert.equal(s.rounds[2].velocity.y,p.primary.speed*Math.sin(p.primary.zeroAngle))
})
