import test from 'node:test'
import assert from 'node:assert/strict'
import {emptyMap,item,bearing,dist,height,defaultMap,cleanMap} from '../src/world.js'
import {Mission,up,lookPoint} from '../src/sim.js'
import {KITS,DEFAULT_SQUAD,weaponFor} from '../src/kits.js'
import {applyCommand} from '../src/commands.js'
import {orderProblem} from '../src/command-target.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {beginRecon} from '../src/recon.js'
import {advanceEquipment,toolPreview,vehicleAt} from '../src/equipment.js'
import {RescueTrack} from '../src/benchmark.js'

const dt=1/30
const place=(u,x,z)=>Object.assign(u,{x,z})
const five=kit=>Array(5).fill(kit)
const equipment=u=>[u.kit,u.ammo,u.reserve,u.charges,u.toolCool,u.cool,u.reload]
const tools=s=>s.events.filter(e=>e.type==='tool')
const blasts=s=>s.events.filter(e=>e.type==='blast')
function ticks(s,n){
  for(let i=0;i<n;i++)s.step(dt)
}
function field(kit,items=[],bravo=null){
  const map=emptyMap()
  map.items.push(...items)
  const s=new Mission(map,{coop:!!bravo,squads:[Array.isArray(kit)?kit:[kit],bravo]})
  for(const p of s.players)s.order(p.side,0,'hold')
  const p=place(s.players[0],0,10)
  s.inputs[0].yaw=p.yaw=0
  s.inputs[0].pitch=p.pitch=0
  // Keep the objective well away from the test firing lanes by default.
  place(s.prisoner,60,55)
  return s
}
function aim(u,v,y=1.2){
  u.yaw=bearing(u,v)
  u.pitch=Math.atan2(height(v.x,v.z)+y-up(u),dist(u,v))
}
function finishFlight(s){
  for(let i=0;i<125&&s.shells.length;i++)advanceEquipment(s,dt)
  assert.equal(s.shells.length,0)
}

test('every specialist can fill all six co-op seats and an edited lobby cannot change deployed equipment',()=>{
  for(const [id,kit] of Object.entries(KITS)){
    const choices=five(id),s=field(choices,[],choices)
    choices.fill('invalid')
    assert.equal(s.friendlies.length,6)
    for(const u of s.friendlies){
      const w=weaponFor(u)
      assert.equal(w.id,kit.weapon)
      assert.deepEqual(equipment(u),[id,w.mag,w.reserve,kit.charges,0,0,0])
      assert.equal(u.role,u.slot===-1?'leader':'ally')
    }
  }
  const legacy=new Mission(emptyMap())
  assert(legacy.friendlies.every(u=>u.kit==='rifleman'))
  const mixed=field(['constructor','__proto__','miner',[],null])
  assert.deepEqual(mixed.friendlies.map(u=>u.kit),['rifleman','rifleman','miner','rifleman','rifleman'])
})

test('First Light stays playable with the mixed roster and every single-specialty roster',()=>{
  const map=defaultMap()
  for(const squad of [DEFAULT_SQUAD,...Object.keys(KITS).map(five)]){
    const s=new Mission(map,{difficulty:'scout',squads:[squad]})
    new RescueTrack(s).advance(60)
    assert.equal(s.status,'won',squad.join(', '))
  }
})

test('weapons set magazine, velocity, damage, fire interval and reload for every soldier',()=>{
  for(const [kit,damage] of Object.entries({rifleman:47,support:46,recon:92,engineer:27})){
    const s=field(kit,[item('guard',0,-8)]),p=s.players[0],g=s.guards[0],w=weaponFor(p)
    s.random=()=>.5
    s.order(0,0,'silent')
    aim(p,g);s.shoot(0)
    const {velocity:v}=s.rounds[0]
    assert(Math.abs(Math.hypot(v.x,v.y,v.z)-w.speed)<1e-8)
    assert.equal(p.cool,w.cool)
    assert.equal(p.ammo,w.mag-1)
    s.shoot(0)
    assert.equal(s.stats.shots,1)
    assert(s.switchSoldier(0))
    assert(!s.fireAI(p,g),'handing off does not reset the previous soldier’s cooldown')
    advanceRounds(s,dt)
    assert.equal(g.hp,Math.max(0,60-damage))
    assert.equal(s.stats.hits,1)
    g.ammo=g.reserve=0
    s.reloadRifle(p)
    assert.equal(p.reload,w.reload)
    ticks(s,Math.ceil(w.reload/dt)-1)
    assert.equal(p.ammo,w.mag-1)
    ticks(s,1)
    assert.deepEqual([p.ammo,p.reserve,p.reload],[w.mag,w.reserve-1,0])
    assert(s.fireAI(p,g))
    assert(p.cool>=w.aiCool&&p.cool>=w.cool)
    assert(s.switchSoldier(0,p.id))
    s.shoot(0)
    assert.equal(p.ammo,w.mag-1)
  }
})

test('kit, tool charges, cooldown and reserve stay with the person during handoffs and revive',()=>{
  const s=field(['miner','recon','support','grenadier','engineer'],[],DEFAULT_SQUAD)
  const lead=s.players[0],recon=s.squads[0][0],partner=s.players[1]
  assert(s.useTool(0))
  const initial=equipment(lead)
  assert(s.switchSoldier(0,recon.id))
  assert.equal(s.players[0].kit,'recon')
  assert.deepEqual(equipment(s.squads[0][0]),initial)
  assert(!s.switchSoldier(0,partner.id))
  assert(s.switchSoldier(0,lead.id))
  assert.deepEqual(equipment(lead),initial)
  s.damage(partner,lead,60)
  assert(!s.useTool(0))
  assert(s.switchSoldier(0,recon.id))
  place(recon,lead.x+1,lead.z)
  s.inputs[0].revive=lead.id
  ticks(s,150)
  assert.equal(lead.hp,60)
  assert.equal(lead.kit,'miner')
  assert.equal(lead.charges,2)
  assert.equal(s.mines[0].owner,lead.id)
  assert.equal(s.players[1],partner)
})

test('support and carbine rounds use the same two face distances',()=>{
  for(const kit of ['support','rifleman'])for(const [offset,weight] of [[.5,1],[1.5,.5],[1.9,0],[3.8,0]]){
    const s=field(kit,[item('guard',offset,0)]),p=s.players[0],g=s.guards[0]
    launch(s,p,0,Math.atan2(up(g)-up(p),10))
    advanceRounds(s,dt)
    assert.equal(g.suppression,weight/3)
    assert.equal(g.stress>0,weight>0)
    assert.equal(g.hp,60)
  }
})

test('dressings and ammo packs share help across squads without treating the dead or bypassing walls',()=>{
  for(const kit of ['rifleman','support']){
    const medical=kit==='rifleman'
    const s=field(kit,[item('wall',0,8)],['recon','miner','support'])
    const lead=s.players[0],other=place(s.players[1],1,10),[behind,down]=s.squads[1],far=s.squads[0][0]
    place(behind,0,7);place(down,-1,10);place(far,0,16)
    assert(!s.useTool(0),'do not consume an unnecessary charge')
    for(const u of [lead,other,behind,down,far]){u.hp=18;u.reserve=0}
    other.hp=53
    s.damage(lead,down,60)
    const before=lead.charges
    assert(!toolPreview(s,lead).reason)
    assert.equal(lead.charges,before,'a preview is not an action')
    assert(applyCommand(s,0,'tool',[0,0]))
    assert.equal(lead.charges,before-1)
    assert.deepEqual([lead.hp,other.hp],medical?[48,60]:[18,53])
    assert.deepEqual([lead.reserve,other.reserve],medical?[0,0]:[300,15])
    assert.deepEqual([s.stats.healedHP,s.stats.roundsShared],medical?[37,0]:[0,315])
    for(const u of [behind,down,far]){
      assert.equal(u.hp,u===down?0:18);assert.equal(u.reserve,0)
    }
    assert.equal(other.ammo,5)
    assert.equal(other.charges,3)
    assert(!s.useTool(0))
    assert.equal(tools(s).length,1)
    assert.equal(s.stats.revives,0)
  }
})

test('the host rejects forged tool parameters, unavailable hands, empty charges and late actions',()=>{
  const s=field('miner'),p=s.players[0]
  for(const args of [[],[0],[0,0,'grenade'],[0,null],[0,1.3],[NaN,0],[99,0],[0,-Infinity]])
    assert(!applyCommand(s,0,'tool',args))
  for(const [key,value] of Object.entries({cool:.2,toolCool:.5,melee:.4,vault:{},zoom:3,reload:1,hp:0,charges:0})){
    const before=p[key];p[key]=value
    assert(!applyCommand(s,0,'tool',[0,0]),key)
    p[key]=before
  }
  s.friendlies[2].reviver=p.id
  assert(!s.useTool(0))
  s.friendlies[2].reviver=null
  s.status='won'
  assert(!s.useTool(0))
  assert.equal(p.charges,KITS.miner.charges)
  assert.equal(s.mines.length,0)
})

test('recon shares only live visible guards in front and leaves numbered shots armed',()=>{
  const s=field('recon',[item('guard',-4,-10),item('guard',4,-10),item('guard',0,14),
    item('guard',0,-9),item('shed',0,-5),item('guard',-1,2)],DEFAULT_SQUAD)
  const p=s.players[0],[left,right,back,hidden,dead]=s.guards
  dead.hp=0
  assert(applyCommand(s,0,'identify',[1,null,left]))
  assert(s.useTool(0,0,0))
  assert.equal(p.charges,2)
  assert.deepEqual([left,right,back,hidden,dead].map(u=>u.tagged),[18,18,0,0,0])
  assert.equal(s.stats.scanTags,2)
  assert.equal(s.sync[0].targets[0].id,left.id)
  assert.equal(s.stats.shots,0)
  assert.equal(s.stats.alarms,0)
  ticks(s,120)
  assert.equal(p.toolCool,0)
  assert(!s.useTool(0,Math.PI/2,0))
})

test('only a recon rifle covers distant sync shots and extends a pair’s observation range',()=>{
  for(const kit of ['recon','rifleman']){
    const s=field(['rifleman',kit,'support'],[item('guard',0,-45)])
    const p=place(s.players[0],-5,35),[a,b]=s.squads[0],g=s.guards[0]
    s.random=()=>.5
    place(a,0,35);place(b,-2,35)
    beginRecon(s,0,0)
    assert.equal(s.reports.some(r=>r.id===g.id),kit==='recon')
    assert(applyCommand(s,0,'identify',[1,null,g]))
    assert.deepEqual(s.sync[0].assignments,[kit==='recon'?1:0,0,0,0])
    p.pitch=.5;s.shoot(0);ticks(s,6)
    assert.equal(g.dead,kit==='recon')
  }
})

test('a rocket must actually contact a live truck, preserves wreck cover and respects intervening walls',()=>{
  for(const blocked of [false,true]){
    const s=field('engineer',[item('truck',20,0),item('truck',0,-8),item('guard',0,-12),
      item('wall',3.5,-8,1),item('guard',4,-8),...(blocked?[item('shed',0,1)]:[])])
    const lead=s.players[0],truck=s.vehicles[1]
    aim(lead,truck)
    const preview=toolPreview(s,lead)
    assert.equal(preview.label==='Disable truck',!blocked)
    assert(s.useTool(0))
    assert.equal(s.shells.length,1)
    assert.equal(truck.integrity,1)
    finishFlight(s)
    assert.equal(truck.integrity,blocked?1:0)
    assert.equal(s.vehicles[0].integrity,1)
    assert.equal(blasts(s).length,1)
    const impact=blasts(s)[0]
    assert.deepEqual([impact.x,impact.y,impact.z],[preview.x,preview.y,preview.z])
    assert.equal(impact.kind,blocked?'rocket':'truck')
    assert.equal(s.guards[0].dead,!blocked)
    assert.equal(s.guards[1].hp,60)
    assert(s.world.blocked(truck.x,truck.z))
    assert(!s.map.items.some(o=>'integrity' in o))
  }
})

test('light AT damages then disables the same armored hull without altering the saved mission',()=>{
  for(const rotation of [0,1,2,3]){
    const s=field('engineer',[item('truck',12,-12),item('armor',0,-8,rotation,1.2),item('armor',20,-8)])
    const p=s.players[0],v=s.vehicles[1]
    aim(p,v,1.5)
    const mark=lookPoint(s,p)
    assert.equal(vehicleAt(s,mark),v)
    assert.equal(toolPreview(s,p).label,'Damage armor')
    assert.deepEqual(s.vehicles.map(t=>t.integrity),[1,2,2])
    assert(s.useTool(0))
    finishFlight(s)
    assert.deepEqual(s.vehicles.map(t=>t.integrity),[1,1,2])
    assert.equal(vehicleAt(s,mark),v)
    assert(!s.useTool(0),'the second light shot still needs a cooldown')
    ticks(s,50)
    aim(p,v,1.5)
    assert.equal(toolPreview(s,p).label,'Disable armor')
    assert(s.useTool(0))
    finishFlight(s)
    assert.deepEqual(blasts(s).map(e=>e.kind),['rocket','armor'])
    assert.equal(p.charges,0)
    assert.deepEqual(s.vehicles.map(t=>t.integrity),[1,0,2])
    assert.equal(vehicleAt(s,mark),undefined)
    assert(s.world.blocked(v.x,v.z))
    assert(!s.map.items.some(t=>'integrity' in t))
    const restart=new Mission(cleanMap(s.map))
    assert.deepEqual(restart.vehicles.map(t=>t.integrity),[1,2,2])
  }
})

test('heavy AT disables either vehicle in one direct hit while a blocked shot leaves it intact',()=>{
  for(const type of ['truck','armor'])for(const blocked of [false,true]){
    const s=field('heavy',[item(type,0,-8),...(blocked?[item('shed',0,1)]:[])])
    const p=s.players[0],v=s.vehicles[0],start=v.integrity
    aim(p,v)
    const preview=toolPreview(s,p)
    assert.equal(preview.label==='Disable '+type,!blocked)
    assert(s.useTool(0))
    assert.equal(s.shells[0].kind,'heavyrocket')
    assert.equal(v.integrity,start)
    finishFlight(s)
    assert.equal(p.charges,0)
    assert.equal(v.integrity,blocked?start:0)
    assert.deepEqual(blasts(s).map(e=>e.kind),[blocked?'heavyrocket':type])
  }
})

test('simultaneous light AT shots from both squads resolve against integrity at impact',()=>{
  const s=field('engineer',[item('armor',0,-8)],['engineer'])
  const v=s.vehicles[0]
  place(s.players[1],2,10)
  for(const p of s.players){
    aim(p,v)
    assert.equal(toolPreview(s,p).label,'Damage armor')
    assert(s.useTool(p.side))
  }
  finishFlight(s)
  assert.deepEqual(blasts(s).map(e=>e.kind),['rocket','armor'])
  assert.deepEqual(new Set(blasts(s).map(e=>e.id)),new Set(s.players.map(p=>p.id)))
  assert.equal(v.integrity,0)
})

test('a grenade or rifle impact cannot remove vehicle integrity',()=>{
  const s=field('grenadier',[item('armor',0,-8)]),p=s.players[0],v=s.vehicles[0]
  aim(p,v)
  launch(s,p,p.yaw,p.pitch)
  advanceRounds(s,dt)
  assert(s.events.some(e=>e.type==='impact'&&e.solid))
  assert(s.useTool(0))
  finishFlight(s)
  assert.equal(blasts(s)[0].kind,'grenade')
  assert.equal(v.integrity,2)
})

test('an arcing launcher warns before friendly fire, then resolves against a teammate entering its flight path',()=>{
  const s=field('grenadier'),lead=s.players[0],[a,b]=s.squads[0]
  const predicted=toolPreview(s,lead,0,.1)
  assert(predicted.path.length>4&&predicted.path.some(q=>q.y>up(lead)))
  place(a,predicted.x+1,predicted.z)
  assert.match(toolPreview(s,lead,0,.1).warning,/Friendly/)
  assert(s.useTool(0,0,.1))
  advanceEquipment(s,dt)
  assert(s.shells.length)
  place(b,0,-14.5)
  assert(s.switchSoldier(0,b.id))
  finishFlight(s)
  assert.equal(blasts(s).length,1)
  assert(dist(blasts(s)[0],b)<1)
  assert.equal(a.hp,60)
  assert.equal(b.hp,0)
  assert.equal(lead.charges,KITS.grenadier.charges-1)
  assert.equal(s.stats.shots,0)
})

test('mine placement requires open ground and arming before a visible guard can trigger it',()=>{
  const blocked=field('miner',[item('wall',0,9)])
  assert(!blocked.useTool(0))
  assert.equal(blocked.players[0].charges,3)
  const s=field('miner',[item('guard',0,8.8)])
  const p=s.players[0],g=s.guards[0]
  assert(s.useTool(0))
  const mine=s.mines[0]
  assert.equal(mine.owner,p.id)
  place(p,8,8)
  for(let i=0;i<44;i++)advanceEquipment(s,dt)
  assert(mine.arm>0&&g.hp===60)
  place(g,20,20);place(s.squads[0][0],mine.x,mine.z)
  advanceEquipment(s,dt)
  assert.equal(mine.arm,0)
  assert.equal(blasts(s).length,0)
  place(s.squads[0][0],30,30);place(g,mine.x,mine.z);place(s.prisoner,mine.x+1,mine.z)
  advanceEquipment(s,dt)
  assert.equal(blasts(s).length,0)
  place(s.prisoner,60,55)
  advanceEquipment(s,dt)
  assert.equal(s.mines.length,0)
  assert.equal(g.hp,0)
  assert.equal(s.stats.blastKills,1)
  assert.equal(s.stats.neutralized,1)
  assert.equal(blasts(s)[0].kind,'mine')
  assert.equal(blasts(s)[0].id,p.id)
})

test('dangerous placements and launches near the scout cannot spend ordnance',()=>{
  for(const kit of ['engineer','heavy','grenadier','miner']){
    const at=kit==='engineer'||kit==='heavy'
    const s=field(kit,at?[item(kit==='heavy'?'armor':'truck',0,-8)]:[]),p=s.players[0]
    if(at)aim(p,s.vehicles[0])
    const target=toolPreview(s,p)
    if(at)place(s.prisoner,0,-12)
    else place(s.prisoner,target.x+1,target.z+1.5)
    assert.match(toolPreview(s,p).reason,/Scout/)
    assert(!s.useTool(0))
    assert.equal(p.charges,KITS[kit].charges)
    assert.equal(tools(s).length,0)
  }
})

test('nearby AI use limited supplies for urgent needs, skip active sync marks and never leave their order',()=>{
  const s=field(DEFAULT_SQUAD,[item('guard',0,-42)])
  const lead=s.players[0],[a,b]=s.squads[0]
  place(a,-1,10);place(b,1,10)
  s.order(0,0,'silent')
  assert(applyCommand(s,0,'identify',[1,null,s.guards[0]]))
  lead.hp=22;lead.reserve=0
  ticks(s,10)
  assert.equal(tools(s).length,0)
  assert(applyCommand(s,0,'clearSync',[1]))
  ticks(s,10)
  assert.deepEqual([lead.hp,lead.reserve],[52,90])
  assert.equal(tools(s).length,2)
  assert.equal(a.charges,1);assert.equal(b.charges,1)
  assert.equal(s.teams[0][0].mode,'hold')
  assert.deepEqual([a.x,b.x],[-1,1])
})

test('Watch never auto-tags and Suppress uses one specialist tool even with duplicates',()=>{
  for(const kit of ['recon','engineer','heavy','grenadier']){
    const at=kit==='engineer'||kit==='heavy',scout=kit==='recon'
    const s=field(['rifleman',kit,kit],[item(kit==='heavy'?'armor':at?'truck':'guard',0,-8)])
    const [a,b]=s.squads[0],target=at?s.vehicles[0]:s.guards[0]
    place(a,0,10);place(b,2,10);place(s.players[0],-4,10)
    a.yaw=b.yaw=0
    s.order(0,1,'silent')
    ticks(s,12)
    assert.equal(tools(s).length,0)
    s.order(0,1,'stage')
    s.order(0,1,scout?'watch':'suppress',target)
    ticks(s,12)
    assert.equal(tools(s).length,0)
    assert(s.order(0,1,'go'))
    ticks(s,120)
    assert.deepEqual(tools(s).map(e=>e.kind),scout?[]:[KITS[kit].tool])
    assert.equal(a.charges+b.charges,KITS[kit].charges*2-(scout?0:1))
    if(scout){
      assert.equal(target.tagged,0)
      assert.equal(target.known,0)
      assert.equal(s.events.filter(e=>e.type==='shot').length,0)
    }else if(at)assert.equal(target.integrity,0)
    else assert(target.dead)
  }
})

test('mixed launchers prioritize a matching safe shot with fallback for blocked or unavailable partners',()=>{
  for(const [type,hp,first,second,condition,expected] of [
    ['armor',2,'engineer','heavy','turning','heavyrocket'],
    ['armor',1,'heavy','engineer','turning','rocket'],
    ['truck',1,'heavy','engineer','clear','rocket'],
    ['armor',2,'engineer','heavy','blocked','rocket'],
    ['truck',1,'heavy','engineer','blocked','heavyrocket'],
    ['armor',2,'engineer','heavy','empty','rocket'],
    ['armor',2,'engineer','heavy','down','rocket'],
    ['armor',2,'engineer','heavy','unselected','rocket']
  ]){
    const s=field(['rifleman',first,'grenadier',second],[item(type,0,-8),...(condition==='blocked'?[item('shed',5,4)]:[])])
    const [a,,b]=s.squads[0],v=s.vehicles[0],lead=s.players[0]
    v.integrity=hp
    place(a,0,10);place(b,6,10);place(lead,-4,10)
    aim(a,v);aim(b,v);aim(lead,v)
    if(condition==='turning')b.yaw+=Math.PI
    if(condition==='empty')b.charges=0
    if(condition==='down')s.damage(lead,b,60)
    const group=condition==='unselected'?1:0
    assert(s.order(0,group,'suppress',lookPoint(s,lead)))
    ticks(s,220)
    assert.deepEqual(tools(s).map(e=>e.kind),[expected],condition)
    assert.equal(v.integrity,expected==='heavyrocket'?0:hp-1)
  }
})

test('a second Suppress order can finish armor and the hull shields a guard until disabled',()=>{
  const s=field(['rifleman','engineer','engineer'],[item('armor',0,-8),item('guard',0,-12)])
  const [a,b]=s.squads[0],guard=s.guards[0],v=s.vehicles[0]
  place(a,0,10);place(b,2,10);place(s.players[0],-4,10)
  a.yaw=b.yaw=0
  // Isolate hull shielding from incoming rifle fire that could down the leader.
  guard.ammo=guard.reserve=0
  for(const remaining of [1,0]){
    assert(s.order(0,1,'suppress',v))
    ticks(s,220)
    assert.equal(v.integrity,remaining)
    assert.equal(a.charges+b.charges,2+remaining)
    assert.equal(guard.hp,remaining?60:0)
  }
  assert.deepEqual(blasts(s).map(e=>e.kind),['rocket','armor'])
})

test('the marked truck gets the AT shot even with a grenadier and a nearby guard',()=>{
  const s=field(['rifleman','grenadier','engineer'],[item('truck',0,-8),item('guard',6,-8)])
  const [a,b]=s.squads[0]
  place(a,3,10);place(b,0,10);place(s.players[0],-4,10)
  a.yaw=b.yaw=0
  assert(s.order(0,1,'suppress',s.vehicles[0]))
  ticks(s,90)
  assert.deepEqual(tools(s).map(e=>e.kind),['rocket'])
  assert.equal(s.vehicles[0].integrity,0)
})

test('a field Suppress order on the exterior of a First Light truck reaches the engineer',()=>{
  const s=new Mission(defaultMap(),{squads:[DEFAULT_SQUAD]})
  s.order(0,0,'hold')
  const truck=s.vehicles[0],lead=place(s.players[0],-5,-7),a=place(s.squads[0][3],-7,-7)
  aim(lead,truck);aim(a,truck)
  const mark=lookPoint(s,lead)
  // The front grille extends slightly beyond the navigation hull.
  assert(mark.z<truck.top&&mark.z>truck.top-.1)
  assert.equal(orderProblem(s,0,2,'suppress',mark),'')
  assert(applyCommand(s,0,'order',[2,'suppress',mark,false]))
  ticks(s,36)
  assert.deepEqual(tools(s).map(e=>[e.id,e.kind]),[[a.id,'rocket']])
  assert.equal(a.charges,1)
  assert.equal(truck.integrity,0)
})

test('empty tools leave guard vision, damage and squad fire orders intact for all kits',()=>{
  for(const kit of Object.keys(KITS)){
    const s=field(five(kit),[item('guard',0,-8)])
    const [a,b]=s.squads[0],guard=s.guards[0]
    place(s.players[0],-20,10);place(a,0,10);place(b,2,10)
    for(const u of s.friendlies)u.charges=0
    s.random=()=>.5
    guard.heading=guard.yaw=Math.PI
    a.yaw=b.yaw=0
    assert(s.order(0,0,'silent'))
    ticks(s,60)
    assert(guard.sighted&&guard.phase==='engage',kit)
    assert(a.hp>0&&a.hp<60,kit)
    assert.equal(a.ammo,weaponFor(a).mag)
    assert.equal(guard.hp,60)
    assert(s.order(0,1,'suppress',guard))
    ticks(s,220)
    assert(guard.dead,kit)
    assert(a.ammo<weaponFor(a).mag&&b.ammo<weaponFor(b).mag,kit)
    assert.equal(s.teams[0][0].mode,'hold')
    assert.equal(tools(s).length,0)
  }
})

test('an AI launcher holds ordnance if a squadmate is at the target',()=>{
  const s=field(['rifleman','engineer','engineer'],[item('truck',0,-8)],DEFAULT_SQUAD)
  place(s.squads[0][0],0,10);place(s.squads[0][1],2,10)
  place(s.players[0],-4,10)
  place(s.players[1],2,-8)
  assert(s.order(0,1,'suppress',s.vehicles[0]))
  ticks(s,160)
  assert.equal(tools(s).length,0)
  assert.equal(s.vehicles[0].integrity,1)
  for(const u of s.squads[0].slice(0,2))assert.equal(u.charges,KITS.engineer.charges)
})
