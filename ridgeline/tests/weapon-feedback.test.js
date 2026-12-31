import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Mission,up} from '../src/sim.js'
import {emptyMap,item,pos,height} from '../src/world.js'
import {weaponFor} from '../src/kits.js'
import {ARMORY,configure} from '../src/arsenal.js'
import {KNIFE_TIME} from '../src/combat.js'
import {advanceRounds,launch} from '../src/ballistics.js'
import {advanceEquipment,ARM_SECONDS} from '../src/equipment.js'
import {WeaponFeedback,spatial} from '../src/weapon-feedback.js'

function field(...objects){
  const map=emptyMap()
  map.items.push(...objects)
  const sim=new Mission(map)
  const p=sim.players[0],cues=[],motors=[]
  Object.assign(p,pos(0,0),{yaw:0})
  p.previous={...p}
  const app={sim,side:0,screen:'game',input:{rumble:(...args)=>motors.push(args)},
    sound:{ctx:{currentTime:1},weaponsAudible:true,stopWeapons(){},cue:(...args)=>cues.push(args)}}
  const feedback=new WeaponFeedback(app)
  const emit=(type,data={})=>feedback.event({type,id:p.id,...data})
  return {sim,p,app,feedback,emit,cues,motors}
}

test('local reports follow the body kit, separate catch-up rounds and leave squad fire off the motors',()=>{
  for(const [kit,id] of [['rifleman','carbine'],['support','lmg'],['recon','sniper'],['engineer','pdw']]){
    const {p,sim,app,emit,cues,motors}=field()
    const buddy=sim.squads[0][0]
    p.kit=buddy.kit=kit
    emit('shot')
    assert.equal(cues[0][0],id)
    assert.equal(cues[0][2].delay,0)
    if(id!=='sniper'){
      emit('shot')
      const next=cues.filter(([name])=>name===id)[1]
      assert(Math.abs(next[2].delay-weaponFor(p).cool)<1e-6)
    }
    assert(cues.some(([name])=>name==='brass'))
    assert(cues.some(([name])=>name==='valley'))
    assert.equal(cues.some(([name])=>name==='links'),id==='lmg')
    assert.equal(motors[0][0],id)
    cues.length=motors.length=0
    emit('shot',{id:buddy.id})
    assert.equal(cues[0][0],id)
    assert(cues[0][2].delay>0)
    assert(!cues.some(([name])=>name==='brass'))
    assert.equal(motors.length,0)
    app.sound.weaponsAudible=false
    cues.length=0
    emit('shot')
    assert.equal(cues.length,0)
    assert.equal(motors[0][0],id)
  }
})

test('a world source stays at the muzzle, follows sound travel and is muffled behind cover',()=>{
  const {sim,p}=field(item('wall',0,-3))
  p.crouch=true
  const world=sim.world,y=up(p),source={x:0,y,z:-7}
  const behind=spatial(world,p,source,true)
  assert(behind.blocked)
  assert.equal(behind.delay,7/343)
  Object.assign(source,{x:7,z:0})
  const clear=spatial(world,p,source,true)
  assert(!clear.blocked)
  assert(clear.cutoff>behind.cutoff)
  assert.equal(clear.pan,1)
  assert.deepEqual(behind.at,pos(0,-7))
  p.yaw=Math.PI
  assert.equal(spatial(world,p,source).pan,-1)
})

test('the discharge position and direction survive a move before the event is played',()=>{
  const {sim,feedback,cues}=field()
  const buddy=sim.squads[0][0]
  Object.assign(buddy,pos(0,10))
  launch(sim,buddy,0,0);launch(sim,buddy,Math.PI,0)
  Object.assign(buddy,pos(10,-1))
  feedback.event(sim.events[0]);feedback.event(sim.events[1])
  const [toward,away]=cues.filter(c=>c[0]==='carbine')
  assert.deepEqual(toward[2].at,pos(0,10))
  assert(toward[1]>away[1]&&toward[2].cutoff>away[2].cutoff)
})

test('a nearby wall adds a timed reflection and repeated shots reuse the acoustic survey',()=>{
  const {sim,p,emit,cues,app}=field(item('wall',0,-4))
  p.crouch=true
  const world=sim.world,trace=world.trace.bind(world)
  let probes=0
  world.trace=(...args)=>{probes++;return trace(...args)}
  emit('shot')
  const first=cues.find(c=>c[0]==='report')
  assert(first[2].delay>.018&&first[2].delay<.025)
  const survey=probes
  assert(survey>0)
  app.sound.ctx.currentTime++
  emit('shot')
  assert.equal(probes,survey)
  app.sound.ctx.currentTime++
  p.z=5;emit('shot')
  assert(probes>survey)
})

test('gunfire adapts to the source enclosure and pulls back distant tails as the mixer fills',()=>{
  const {sim,p,emit,cues,app}=field()
  const room={k:'house'}
  sim.world.roomAt=x=>x<0?room:null
  sim.world.roadDistance=()=>8
  const take=(x,id=p.id)=>{
    cues.length=0
    app.sound.ctx.currentTime++
    sim.units[id].x=x
    emit('shot',{id})
    return Object.fromEntries(cues.map(([name,level,options])=>[name,{level,...options}]))
  }
  const street=take(.2),hall=take(-.2)
  assert(street.valley.cutoff>4000)
  assert(!hall.valley&&hall.indoor.delay<street.valley.delay)
  assert(hall.brass.level>street.brass.level)
  room.k='tent'
  assert(take(-.2).valley.level<street.valley.level)
  const buddy=sim.squads[0][0],quiet=take(58,buddy.id)
  app.sound.voices={size:48}
  const busy=take(58,buddy.id)
  assert(quiet.valley&&!busy.valley)
  assert(busy.carbine.level<quiet.carbine.level)
  assert.equal(take(.2).carbine.level,street.carbine.level)
})

test('crossing a doorway before playback keeps the reflections and brass at the muzzle',()=>{
  const {sim,p,emit,cues,feedback}=field()
  const room={k:'house'}
  sim.world.roomAt=x=>x<0?room:null
  sim.world.roadDistance=()=>10
  p.x=1
  const start={x:-1,y:up(p)-.06,z:0}
  emit('shot',{start})
  assert.equal(feedback.room.x,start.x)
  assert.equal(feedback.room.interior,room)
  assert(cues.some(([name])=>name==='indoor'))
  assert(!cues.some(([name])=>name==='valley'))
  assert.equal(cues.find(([name])=>name==='brass')[2].cutoff,14700)
})

test('the Barrett retains its two original reports and its own suppressor',()=>{
  const {p,emit,cues}=field()
  p.kit='recon'
  p.primary=ARMORY.m107
  emit('shot')
  const [blast,crack]=cues
  assert.deepEqual([blast[0],crack[0]],['heavy','sniper'])
  assert.equal(crack[2].delay,.003)
  assert.equal(crack[1],blast[1]*.67)
  assert(Math.abs(blast[2].rate-.82)<.016)
  cues.length=0
  p.primary=configure('m107',{muzzle:'qdl'})
  emit('shot')
  assert.deepEqual(cues.slice(0,2).map(c=>c[0]),['heavy','qdl'])
  assert.equal(cues[0][2].cutoff,1580)
})

test('the nearest visible part selects wood, masonry, metal, glass or soil on the original ray',()=>{
  for(const [kind,x,y,material] of [['wall',0,1,'stone'],['crate',.38,.38,'wood'],
    ['fir',0,1.4,'wood'],['truck',0,1.75,'glass'],['truck',0,1.13,'metal'],['armor',0,1.1,'metal']]){
    const {sim,emit,cues}=field(item(kind,0,0))
    const h=height(0,0)+y,surface={}
    assert(sim.world.trace(pos(x,-6),pos(x,6),h,h,0,false,false,surface)<=1)
    assert.equal(surface.material,material)
    assert.equal(surface.vehicle,['truck','armor'].includes(kind)?0:null)
    emit('impact',{solid:true,end:{x,y:h,z:-1},material:surface.material})
    emit('impact',{solid:false,end:{x,y:h,z:-1}})
    assert.deepEqual(cues.map(c=>c[0]),[material])
  }
  const {sim,p}=field()
  launch(sim,p,0,-.7)
  advanceRounds(sim,1/30)
  assert.equal(sim.events.find(e=>e.type==='impact').material,'dirt')
})

test('a round cracks once at the closest approach, never on a hit or past its stopping point',()=>{
  for(const [x,wall,expected] of [[.53,false,1],[1.6,false,1],[3,false,0],[0,false,0],[.53,true,0]]){
    const {sim,p,feedback,cues,motors}=field(item('guard',x,9),...wall?[item('wall',0,4,0,2)]:[])
    const guard=sim.guards[0]
    launch(sim,guard,0,Math.atan2(up(p)-up(guard),9))
    for(let i=0;i<7;i++)advanceRounds(sim,1/240)
    const passes=sim.events.filter(e=>e.type==='pass')
    assert.equal(passes.length,expected)
    if(expected){
      feedback.event({...passes[0],side:1})
      feedback.event(passes[0])
      assert.equal(cues.length,1)
      assert.equal(cues[0][0],'pass')
      assert(cues[0][2].pan>.9)
      assert.equal(motors.length,x<1?1:0)
    }else if(!x)assert(sim.events.some(e=>e.type==='damage'&&e.cause==='shot'))
    else if(wall)assert(sim.events.some(e=>e.type==='impact'&&e.material==='stone'))
  }
})

test('seating, belt handling and bolt sounds obey phase, corrections, handoffs and cancellation',()=>{
  for(const kit of ['rifleman','engineer','recon','support']){
    const {p,emit,feedback,cues,motors}=field()
    p.kit=kit;p.ammo=0
    const frame=phase=>{p.reload=weaponFor(p).reload*(1-phase);feedback.frame(p,1/60)}
    emit('reload')
    for(const phase of [.09,.2,.3,.55,.64,.70])frame(phase)
    assert(!motors.some(m=>m[0]==='seat'))
    for(const phase of [.72,.68,.74,.9,.95])frame(phase)
    assert.equal(motors.filter(m=>m[0]==='seat').length,1)
    assert.equal(cues.filter(c=>c[0]==='lock').length,1)
    assert.equal(cues.some(c=>c[0]==='links'),kit==='support')
    assert.equal(cues.some(c=>c[0]==='rack'),kit==='support'||kit==='recon')
    p.ammo=4;frame(1)
    cues.length=0
    emit('reload');frame(.4);frame(1);frame(.76)
    assert(!cues.some(c=>['seat','boxIn','lock'].includes(c[0])))
    feedback.reset();frame(.76)
    assert(!cues.some(c=>['seat','boxIn'].includes(c[0])))
  }
})

test('the Mk 13 cycles between rounds, the knife makes contact at full extension, and a dry pull clicks',()=>{
  const {p,feedback,emit,cues,motors,sim}=field()
  p.kit='recon'
  emit('shot')
  const dt=weaponFor(p).cool/10
  for(let i=0;i<12;i++)feedback.frame(p,dt)
  assert.deepEqual(motors.map(m=>m[0]),['sniper','bolt','bolt'])
  cues.length=motors.length=0
  emit('damage',{id:sim.squads[0][0].id,cause:'knife',by:p.id})
  for(const phase of [.1,.25,.47]){
    p.melee=KNIFE_TIME*(1-phase);feedback.frame(p,dt)
  }
  assert.deepEqual(cues.map(c=>c[0]),['draw','swipe'])
  p.melee=KNIFE_TIME*.51;feedback.frame(p,dt)
  assert.equal(cues.at(-1)[0],'stab')
  p.ammo=p.reserve=0;feedback.dry(p)
  p.melee=0;feedback.dry(p)
  assert.deepEqual(motors.map(m=>m[0]),['draw','stab','dry'])
})

test('every issued platform and muzzle plays valid layers with the matching feed and action',()=>{
  const bank=JSON.parse(readFileSync(new URL('../assets/weapon-cues.json',import.meta.url)))
  const {p,sim,feedback,emit,cues,motors}=field(item('guard',0,-9))
  for(const base of Object.values(ARMORY))for(const muzzle of base.compatible.muzzle){
    const w=configure(base.id,{muzzle}),enemy=w.role==='guard'
    const actor=enemy?sim.guards[0]:p
    actor.drawn=!!w.pistol
    if(w.pistol)actor.sidearm=w
    else {actor.kit=w.role;actor.primary=w}
    assert.equal(weaponFor(actor),w)
    feedback.reset();cues.length=motors.length=0
    emit('shot',{id:actor.id})
    assert(cues.length,w.key)
    if(enemy){
      assert.equal(motors.length,0)
      assert(cues.some(c=>c[0]==='kalash'),w.id)
    }else{
      assert.equal(!!feedback.cycling,w.mode==='bolt',w.key)
      assert.equal(cues.some(c=>c[0]==='links'),!!w.belt,w.key)
      assert.equal(cues.some(c=>c[0]==='cycle'),w.mode!=='bolt',w.key)
      assert.equal(cues.some(c=>c[0]==='baffle'||c[0]==='qdl'),!!w.suppressed&&!w.pistol,w.key)
      if(w.pistol)assert.equal(cues[0][0],w.suppressed?'pistolCan':'pistol')
      if(w.pellets)assert.equal(cues[0][0],'shotgun')
      assert(motors[0][1]>0&&motors[0][1]<=1)
    }
    for(const [name,gain,{rate,delay=0}] of cues){
      assert(bank[name]&&rate>0&&delay>=0&&gain>0,w.key+' / '+name)
    }
  }
})

test('suppression softens the direct crack and the reflected field, a stationary bipod reduces recoil',()=>{
  const {p,feedback,emit,cues,motors}=field(item('wall',0,-4))
  const shot=(muzzle,crouch)=>{
    feedback.reset();cues.length=motors.length=0
    p.crouch=crouch;p.kit='recon';p.primary=configure('sniper',{muzzle})
    emit('shot')
    const gain=name=>cues.find(c=>c[0]===name)?.[1]
    return {crack:gain('sniper'),echo:gain('valley'),room:gain('report'),recoil:motors[0][1]}
  }
  const loud=shot('brake',true),quiet=shot('ultra',true),standing=shot('ultra',false)
  assert(quiet.crack<loud.crack*.5&&quiet.echo<loud.echo*.5&&quiet.room<loud.room*.5)
  assert(quiet.recoil<standing.recoil)
})

test('swapping cancels a bolt cycle and shotgun reloads have a separate insertion per shell',()=>{
  const {p,feedback,emit,cues,motors,sim}=field()
  p.kit='recon'
  emit('shot')
  assert(feedback.cycling)
  sim.swapWeapon(0);feedback.event(sim.events.at(-1))
  feedback.frame(p,.47)
  assert(!feedback.cycling&&motors.at(-1)[0]==='swap')
  assert(!cues.some(([n])=>n==='rack'))
  p.drawn=false;p.kit='engineer';p.primary=ARMORY.m1014
  cues.length=motors.length=0
  for(let i=0;i<3;i++){
    p.ammo=i;emit('reload')
    p.reload=.23*p.primary.reload
    feedback.frame(p,.01)
    feedback.frame(p,.01)
  }
  assert.equal(motors.filter(m=>m[0]==='shell').length,3)
  assert(!cues.some(c=>['boxIn','seat','remove','links'].includes(c[0])))
  emit('shot')
  for(let i=0;i<p.primary.pellets;i++)
    emit('impact',{solid:true,material:'wood',end:{x:0,y:1,z:-5}})
  const debris=cues.filter(c=>c[0]==='wood')
  assert.equal(debris.length,4)
  assert(debris[0][1]>debris[1][1]&&debris[0][2].delay<debris[1][2].delay)
})

test('a volley of pellets produces one body impact per recipient, even across a swap',()=>{
  const {p,sim,feedback,cues,emit}=field(item('guard',0,-3))
  p.kit='engineer';p.primary=ARMORY.m1014
  launch(sim,p,0,-.26)
  feedback.event(sim.events.shift())
  p.drawn=true
  advanceRounds(sim,1/30)
  assert(sim.events.filter(e=>e.type==='damage').length>1)
  for(const e of sim.events)feedback.event(e)
  assert.equal(cues.filter(c=>c[0]==='vest').length,1)
  const second={id:sim.squads[0][0].id,by:p.id,cause:'shot'}
  emit('damage',second);emit('damage',second)
  assert.equal(cues.filter(c=>c[0]==='vest').length,2)
  emit('shot');emit('damage',second)
  assert.equal(cues.filter(c=>c[0]==='vest').length,3)
})

test('launchers, mine arming and detonations use the local action and actual impact location',()=>{
  const {sim,p,emit,feedback,cues,motors,app}=field()
  for(const kind of ['rocket','heavyrocket','grenade','mine']){
    emit('tool',{kind})
    assert.equal(motors.at(-1)[0],kind==='mine'?'place':kind)
    assert(cues.some(c=>c[0]===motors.at(-1)[0]))
  }
  sim.mines.push({owner:p.id,x:0,z:-1,arm:ARM_SECONDS})
  for(let i=0;i<90;i++)advanceEquipment(sim,1/30)
  const armed=sim.events.filter(e=>e.type==='armed')
  assert.equal(armed.length,1)
  feedback.event(armed[0])
  assert.equal(motors.at(-1)[0],'arm')
  for(const kind of ['rocket','heavyrocket','grenade','mine','truck','armor']){
    const blast=x=>emit('blast',{kind,x,y:up(p),z:0})
    cues.length=motors.length=0
    blast(4);blast(17);blast(42)
    assert.equal(cues[0][0],['armor','truck'].includes(kind)?'wreck':'pressure')
    assert.equal(motors.length,2)
    assert(motors[0][1]>motors[1][1])
    assert.equal(motors[0][2].delay,4/343)
  }
  emit('damage',{cause:'blast',angle:-Math.PI/2})
  assert.equal(motors.at(-1)[0],'wound')
  assert.equal(motors.at(-1)[2].pan,-1)
  assert(cues.at(-1)[2].pan<0)
  app.screen='map';emit('shot')
  assert.equal(motors.at(-1)[0],'wound')
})
