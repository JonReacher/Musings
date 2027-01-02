import assert from 'node:assert/strict'
import test from 'node:test'
import {Mission,movePlayer,neutral} from '../src/sim.js'
import {alpine,emptyMap,item,bearing,eye,rng,up} from '../src/world.js'
import {aimChance} from '../src/engagement.js'
import {assessExposure} from '../src/exposure.js'
import {advanceRounds,contact,launch} from '../src/ballistics.js'
import {pressureHaze,recoverPressure,suppressPasses} from '../src/suppression.js'
import {snapshot,Replica} from '../src/network.js'

const dt=1/30
function lane(difficulty='regular',count=1,options={}){
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  for(let i=0;i<count;i++)map.items.push(item('guard',i-(count-1)/2,25))
  const s=new Mission(map,{difficulty,jeeps:false,...options})
  for(const u of s.friendlies)Object.assign(u,{x:44+u.id,z:40})
  const p=s.players[0],g=s.guards[0]
  Object.assign(p,{x:0,z:0})
  for(const u of s.guards)Object.assign(u,{yaw:bearing(u,p),cool:60})
  function watch(seconds,target=p){
    for(let i=0;i<Math.round(seconds/dt);i++){
      s.time+=dt
      s.engage(g,target,dt)
    }
    return aimChance(s,g,target,1)
  }
  return {s,g,p,watch}
}
const close=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b)

test('isolated stationary acquisition uses the full opening then a continuous, capped ramp',()=>{
  for(const [level,opening,max] of [['scout',6,.4],['regular',4,.55],['veteran',3,.7]]){
    const {watch}=lane(level)
    close(watch(opening+dt),.01)
    const a=watch(1),b=watch(1.5),c=watch(1.5)
    assert(.01<a&&a<b&&b<c&&c<max)
    close(b,(max+.01)/2)
    close(watch(3),max)
  }
})

test('aim belongs to the observed body, loses progress on occlusion and resets after sustained loss',()=>{
  const {s,g,p,watch}=lane(),other=s.squads[0][0]
  Object.assign(other,{x:1,z:0})
  close(watch(12),.55)
  close(watch(.2,other),.01)
  const retained=watch(dt)
  assert(retained>.01&&retained<.55)
  const clear=s.world.contrast
  s.world.contrast=()=>0
  watch(2)
  assert(!g.aim)
  s.world.contrast=clear
  close(watch(3),.01)
  close(watch(8),.55)
  // A partial silhouette sampled at discharge leaves the next shot worse
  // even after the target steps back into the clear.
  assert(aimChance(s,g,p,.2)<.02)
  assert(watch(dt)<.1)
})

test('motion, poor contrast, pressure and distance slow correction, going prone cannot be farmed',()=>{
  for(const change of ['target','shooter','contrast','pressure','range']){
    const {s,g,p,watch}=lane()
    if(change==='target')p.moving=4
    if(change==='contrast')s.world.contrast=()=>.47
    if(change==='pressure')g.suppression=.9
    if(change==='range'){g.z=70;g.primary={...g.primary,aiSpread:.027}}
    for(let i=0;i<241;i++){
      if(change==='shooter')g.z+=.08
      watch(dt)
    }
    const chance=aimChance(s,g,p,1)
    assert(chance>.01&&chance<.42,change+' '+chance)
    if(change==='pressure')assert(g.confidence<.7)
  }
  const {watch,p}=lane()
  close(watch(11),.55)
  p.crouch=true
  assert(watch(dt)<.4)
  p.prone=true
  close(watch(dt),.0062)
  for(let i=0;i<50;i++){p.prone=false;watch(.1);p.prone=true;watch(.1)}
  assert(watch(dt)>.12)
})

test('a prone commander crawls, cannot lean or sprint, and has a low, elongated hit volume',()=>{
  const {s,g,p}=lane()
  movePlayer(s.world,p,{...neutral(),prone:true,sprint:true,lean:1,z:1},dt)
  assert(p.crouch&&p.prone&&!p.sprinting&&!p.lean&&!p.mountHeight)
  close(p.moving,.85)
  close(eye(p),.46)
  const sweep=(z,y)=>contact(s.world,{x:-2,z,y},{x:2,z,y},[p])
  assert.equal(sweep(0,1).hit,null)
  assert.equal(sweep(0,.46).zone,'head')
  assert.equal(sweep(.35,.29).zone,'chest')
  assert.equal(sweep(1.45,.15).zone,'legs')
  assert(assessExposure(s.world,g,p).mark.y<.4)
  // A catastrophic head hit is still lethal at the start of an engagement.
  s.random=()=>0
  launch(s,g,0,Math.atan2(up(p)-up(g)+.07,25)-g.primary.zeroAngle)
  advanceRounds(s,.06)
  assert.equal(p.hp,0)
  assert(p.dead)
})

test('crossfire on one target produces repeated passes with bounded opening hits and dangerous sustained fire',t=>{
  for(const count of [1,6,32]){
    const {s,p}=lane('regular',count)
    let hits=0,early=0,shots=0,passes=0,tracers=0
    s.random=rng(346)
    // Keep the same exposed body alive to sample the entire flight distribution.
    s.damage=(_,v)=>{if(v===p)hits++}
    for(let frame=0;frame<450;frame++){
      s.time+=dt
      for(const g of s.guards){
        g.cool=frame%10?60:0;g.ammo=30-Math.floor(frame/10)%20
        s.engage(g,p,dt)
      }
      advanceRounds(s,dt)
      for(const e of s.events){
        if(e.type==='shot')shots++
        if(e.type==='pass'&&e.weight)passes++
        if(e.type==='impact'&&e.tracer)tracers++
      }
      s.events.length=0
      if(frame===119)early=hits
    }
    t.diagnostic(JSON.stringify({count,shots,passes,tracers,early,hits}))
    assert(shots>count*36&&passes>count*12&&tracers>count*6)
    assert(early<3&&hits>early+3&&hits<60)
  }
})

test('suppression direction follows the muzzle and survives snapshot correction independently of injury',()=>{
  const {s,g}=lane('regular',1,{coop:true}),p=s.players[1]
  const start={x:p.x+.5,z:p.z-12,y:up(p)}
  suppressPasses(s,[p],{shooter:g,start},start,{...start,z:p.z+4},null)
  const facing={x:0,y:-p.pressureYaw}
  const front=pressureHaze(p,facing),side=pressureHaze(p,{x:0,y:.9})
  assert(front.opacity>side.opacity&&side.x>0&&front.opacity<.1)
  assert.equal(pressureHaze(p,{x:0,y:Math.PI}),null)
  const r=new Replica(lane('regular',1,{coop:true}).s)
  assert(r.accept(snapshot(s,0)))
  const remote=r.sim.players[1]
  assert(Math.abs(remote.pressureYaw-p.pressureYaw)<.0001)
  assert.equal(p.hp,60)
  s.firefight.recovery=3
  recoverPressure(s,p,.32+.5)
  close(p.suppression,1/6)
})

test('normal patrol cadence gives a lone commander time to react even under 32 rifles',t=>{
  for(const count of [1,8,32]){
    let early=0,downs=0,elapsed=0,passes=0
    for(let seed=1;seed<=40;seed++){
      const {s,p}=lane('regular',count)
      s.random=rng(seed)
      for(const a of s.squads[0])Object.assign(a,{hp:0,dead:true})
      for(const u of s.guards){u.cool=0;s.alarm(u,p)}
      for(let frame=0;frame<600&&p.hp;frame++){
        s.step(dt)
        if(frame<120){
          if(!p.hp)early++
          passes+=s.events.filter(e=>e.type==='pass'&&e.weight).length
        }
        s.events.length=0
      }
      elapsed+=s.time
      if(!p.hp)downs++
    }
    t.diagnostic(JSON.stringify({count,early,passes,downs,meanSeconds:elapsed/40}))
    assert(passes>=count*40&&early<=3&&downs>=36)
    assert(elapsed/40>6)
  }
})

test('a hard wall shields the face and takes the incoming impacts',()=>{
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  map.items.push(item('guard',0,10),item('wall',0,1,0,1.5))
  const s=new Mission(map),p=s.players[0],g=s.guards[0]
  Object.assign(p,{x:.5,z:0})
  for(let i=0;i<5;i++)launch(s,g,0,-g.primary.zeroAngle)
  advanceRounds(s,dt)
  assert.equal(p.hp,60)
  assert.equal(p.suppression,0)
  assert.equal(s.events.filter(e=>e.type==='impact'&&e.solid).length,5)
  assert(!s.events.some(e=>e.type==='pass'))
})
