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
    const [first,second,third]=group(weapon,3)
    assert(Math.abs(first)<.02&&second>first+.1&&third>second&&third<.3)
  }
})

test('all automatics follow the cyclic rate, accumulate bounded climb, and settle above the original aim',()=>{
  const automatics=Object.values(ARMORY).filter(w=>w.mode==='auto'&&w.role!=='guard')
  assert.equal(automatics.length,22)
  for(const gun of automatics){
    const s=new RangeSession(gun),p=s.p,pattern=[]
    s.newCard(1)
    for(let frame=0;frame<300&&s.stats.shots<gun.mag;frame++){
      const before=s.stats.shots
      s.step({...aim,fire:true},dt)
      if(s.stats.shots===before)continue
      assert.equal(frame,Math.max(0,Math.ceil(1800*before/gun.automatic.rpm-1e-8)),gun.name)
      pattern.push(p.climb)
      assert(p.climb<=gun.kick*gun.automatic.ceiling)
    }
    assert.equal(pattern.length,gun.mag)
    assert.equal(pattern[0],0)
    assert(pattern[9]>pattern[4]&&pattern[4]>pattern[1]&&pattern[1]>0,gun.name)
    const peak=p.climb
    for(let i=0;i<30;i++)s.step({...aim,fire:false},dt)
    assert(p.climb>0&&p.climb<peak*.2,gun.name)
    assert.equal(p.pitch,0)
    s.newCard()
    assert.equal(p.climb,0)
    assert.equal(p.restPitch,0)
  }
})

test('individual profiles, stance and attachments affect a held burst, isolated taps keep the original aim',()=>{
  function string(gun,crouch=false,tap=false){
    const s=new RangeSession(gun)
    s.p.crouch=crouch
    for(let i=0;s.stats.shots<10&&i<200;i++)s.step({aim:true,fire:!tap||i%18===0},dt)
    assert.equal(s.stats.shots,10)
    return s.p.climb
  }
  assert.equal(string(ARMORY.carbine,false,true),0)
  assert(string(ARMORY.mp5)<string(ARMORY.carbine))
  assert(string(ARMORY.carbine)<string(ARMORY.scar))
  assert(string(ARMORY.m240,true)<string(ARMORY.m240)*.5)
  assert(string(configure('carbine',{under:'vertical',muzzle:'brake'}))<string(ARMORY.carbine))
})

test('an undisturbed 25 m string rises on the actual target with the issued build',()=>{
  function climb(gun,crouch){
    const bench=new RangeSession(gun)
    bench.newCard(1)
    assert.equal(bench.distance,25)
    bench.p.crouch=crouch
    // Rest on the sights, then hold for exactly ten shots. Preserve
    // breathing, the physical projectile and normal stance modifiers.
    bench.random=()=>.5
    for(let t=-100;t<100;t++)bench.step({aim:true,fire:t>=0&&bench.stats.shots<10},dt)
    assert.equal(bench.holes.length,10)
    return (bench.holes[0].y-bench.holes[9].y)*100
  }
  for(const gun of Object.values(ARMORY).filter(w=>w.automatic&&w.role!=='guard')){
    const standing=climb(gun,false),low=climb(gun,true)
    assert(standing>5&&standing<40,gun.name)
    assert(low<standing*(gun.brace<1?.5:.85),gun.name)
  }
  close(climb(ARMORY.mp5,false),9.1,.1)
  close(climb(ARMORY.carbine,false),18.6,.1)
  close(climb(ARMORY.m240,false),35.6,.1)
  close(climb(ARMORY.m240,true),16.5,.1)
})
