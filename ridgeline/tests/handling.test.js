import test from 'node:test'
import assert from 'node:assert/strict'
import {ARMORY,configure} from '../src/arsenal.js'
import {advanceSight,sightAngles} from '../src/handling.js'
import {Mission,neutral} from '../src/sim.js'
import {emptyMap} from '../src/world.js'
import {RangeSession} from '../src/range-session.js'
import {Replica,decodeInput,snapshot} from '../src/network.js'

const dt=1/30
const aim={...neutral(),aim:true,yaw:.31,pitch:.09}
const close=(a,b,tolerance=1e-8)=>assert(Math.abs(a-b)<tolerance,a+' != '+b)

test('ADS settles automatically, retains a trace of motion, and starts fresh after lowering or reloading',()=>{
  const s=new Mission(emptyMap()),p=s.players[0]
  s.inputs[0]={...aim}
  function measure(ticks){
    let peak=0
    for(let i=0;i<ticks;i++){
      s.step(dt)
      const {yaw,pitch}=sightAngles(p)
      peak=Math.max(peak,Math.hypot(yaw-aim.yaw,pitch-aim.pitch))
    }
    return peak
  }
  const first=measure(30),second=measure(30)
  measure(30)
  const rested=measure(60)
  assert(first>.0015&&first<.0032&&second<first)
  assert(rested>.00006&&rested<.00015)
  assert.deepEqual([p.yaw,p.pitch],[aim.yaw,aim.pitch])
  s.inputs[0].z=1
  assert(measure(30)>rested*5)
  s.inputs[0]=neutral();s.step(dt)
  assert.deepEqual(sightAngles(p),{yaw:0,pitch:0})
  s.inputs[0]={...aim}
  close(measure(30),first)
  p.ammo--;s.reload(0);s.step(dt)
  assert.equal(p.sightTime,0)
  for(const change of [{zoom:3},{tool:true},{revive:1}]){
    p.reload=0
    s.inputs[0]={...aim};measure(9)
    s.inputs[0]={...aim,...change};s.step(dt)
    assert.equal(p.sightTime,0)
  }
})

test('zero-spread rounds leave along the visible sight before each kick, then recover without dragging input',()=>{
  const s=new Mission(emptyMap()),p=s.players[0]
  p.aim=true;p.yaw=aim.yaw;p.pitch=aim.pitch
  s.random=()=>.5
  advanceSight(p,aim,.36)
  const shot=()=>{
    const {yaw,pitch}=sightAngles(p)
    s.shoot(0)
    const {velocity:v,weapon}=s.rounds.at(-1)
    close(Math.atan2(v.x,-v.z),yaw)
    close(Math.asin(v.y/weapon.speed),pitch+weapon.zeroAngle)
    return pitch
  }
  const first=shot(),kick=p.rise
  assert(kick>.004&&kick<.007&&Math.abs(p.drift)<kick*.3)
  assert.notEqual(p.drift,0)
  s.shoot(0)
  assert.equal(p.rise,kick,'cooldown cannot add another impulse')
  p.cool=0;advanceSight(p,aim,4*dt)
  assert(shot()>first&&p.rise>kick)
  advanceSight(p,aim,1)
  assert(p.rise<.000001)
  assert.deepEqual([p.yaw,p.pitch],[aim.yaw,aim.pitch])
  s.swapWeapon(0)
  assert.deepEqual(sightAngles(p),{yaw:aim.yaw,pitch:aim.pitch})
})

test('both ranges apply weapon, grip, brake and bipod control and give a shotgun just one impulse',()=>{
  function kick(gun,crouch=false,desert=false){
    const s=new RangeSession(gun)
    s.setRange(desert)
    s.p.crouch=crouch
    s.step({aim:true,fire:true},dt)
    const rise=s.p.rise
    assert(rise>0)
    s.newCard()
    assert.equal(s.p.rise,0)
    return rise
  }
  const bare=configure('carbine',{muzzle:'flash',under:'bare'})
  assert(kick(configure('carbine',{muzzle:'flash',under:'vertical'}))<kick(bare))
  assert(kick(configure('scar',{muzzle:'brake'}))<kick(configure('scar',{muzzle:'flash'})))
  assert(kick(ARMORY.sniper)>kick(bare))
  assert(kick(ARMORY.sniper,true)<kick(ARMORY.sniper)*.5)
  close(kick(ARMORY.sniper,true,true),kick(ARMORY.sniper,true))
  close(kick(ARMORY.m1014),.006*ARMORY.m1014.kick)
  const s=new RangeSession(ARMORY.pdw)
  for(let n=0;n<60;n++){
    s.step({aim:true,fire:true},dt)
    assert(s.p.rise<.02&&Math.abs(s.p.drift)<.006)
  }
  assert(s.stats.shots>20)
})

test('Bravo predicts and reconciles the same sight without doubling pending recoil, including a fresh join',()=>{
  const mission=()=>new Mission(emptyMap(),{coop:true})
  const host=mission(),guest=mission(),r=new Replica(guest)
  r.accept(snapshot(host,0))
  const compare=p=>{
    const a=sightAngles(host.players[1]),b=sightAngles(p)
    close(a.yaw,b.yaw,.00001);close(a.pitch,b.pitch,.00001)
  }
  let state
  for(let seq=1;seq<=23;seq++){
    const input={...aim,fire:seq===22}
    host.inputs[1]=decodeInput(r.predict(input,dt))
    host.step(dt)
    if(seq===21)state=snapshot(host,seq)
    if(seq===23)assert(r.accept(state))
    compare(guest.players[1])
  }
  const joined=mission()
  for(const replica of [r,new Replica(joined)]){
    assert(replica.accept(snapshot(host,23)))
    compare(replica.sim.players[1])
  }
})

test('at 100 m rapid follow-ups climb while paced shots return to zero',()=>{
  function group(weapon,interval){
    const s=new RangeSession(weapon)
    s.newCard(3)
    s.random=()=>.5 // Isolate sight motion from dispersion and wind.
    assert.equal(s.distance,100)
    for(let i=-90;i<60;i++){
      const fire=i===0||weapon.mode==='auto'&&(i===interval||i===2*interval)
      s.step({aim:true,fire},dt)
    }
    assert.equal(s.holes.length,3)
    return s.holes.map(mark=>-mark.y)
  }
  const paced=group(ARMORY.carbine,18)
  assert(paced.every(y=>Math.abs(y)<.02))
  for(const weapon of [ARMORY.carbine,ARMORY.m16]){
    const [first,second,third]=group(weapon,4)
    assert(Math.abs(first)<.02&&second>first+.1&&third>second&&third<.3)
  }
})
