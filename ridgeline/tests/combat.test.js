import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission,up,neutral} from '../src/sim.js'
import {MAX_HP,rifleDamage,downed,secondsLeft,takedownTarget} from '../src/combat.js'
import {emptyMap,item,pos,dist,bearing} from '../src/world.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {applyCommand} from '../src/commands.js'
import {guardMarker} from '../src/sync.js'

function threaten(u,g){
  u.stress=1.6
  u.threat=pos(g.x,g.z)
}
function resolveShot(s){
  for(let n=0;n<12&&s.rounds.length;n++)advanceRounds(s,1/30)
  assert.equal(s.rounds.length,0)
}

function field(items=[],options={}){
  const map=emptyMap()
  map.items.push(...items)
  const s=new Mission(map,options)
  for(const p of s.players)s.order(p.side,0,'hold')
  return s
}
function ticks(s,n){
  for(let i=0;i<n;i++)s.step(1/30)
}
const place=(u,x,z)=>Object.assign(u,{x,z})
function aim(p,u,height=0){
  p.yaw=bearing(p,u)
  p.pitch=Math.atan2(up(u)-up(p)+height,dist(p,u))
  p.aim=true
}

test('60 HP, two M4A1 chest hits at mission ranges and no regeneration on any difficulty',()=>{
  assert.equal(MAX_HP,60)
  assert.deepEqual([1,8,29,50,120].map(rifleDamage),[48,47,46,45,41])
  for(const difficulty of ['scout','regular','veteran'])for(const range of [7,70]){
    const s=field([item('guard',-9,56-range)],{difficulty})
    const p=s.players[0],g=s.guards[0]
    assert.ok(s.units.every(u=>u.hp===60))
    aim(p,g,-.45)
    for(let i=0;i<2;i++){
      assert.ok(g.hp>0)
      p.cool=0;s.shoot(0);resolveShot(s)
    }
    assert.ok(g.dead);assert.equal(g.hp,0)
    s.damage(g,p,25)
    ticks(s,240)
    assert.equal(p.hp,35)
  }
})

test('headshots kill guards, down friendly-fire victims and severely wound squad members under hostile fire',()=>{
  const s=field([item('guard',-9,49)],{coop:true})
  const p=s.players[0],g=s.guards[0],a=place(s.squads[0][0],-9,53)
  aim(p,a);s.shoot(0);resolveShot(s)
  assert.ok(downed(a));assert.equal(g.hp,60)
  p.cool=0;aim(p,g);s.shoot(0);resolveShot(s)
  assert.ok(g.dead);assert.equal(s.stats.neutralized,1)
  for(const role of ['ally','leader','guard']){
    const f=field([item('guard',-9,50)])
    const target=f.units.find(u=>u.role===role)
    const shooter=role==='guard'?f.squads[0][1]:f.guards[0]
    place(target,0,0);place(shooter,0,12)
    f.random=()=>.5
    aim(shooter,target)
    launch(f,shooter,shooter.yaw,shooter.pitch);resolveShot(f)
    if(role==='guard')assert.equal(target.hp,0)
    else assert(target.hp>0&&target.bleeding>3)
    assert.equal(target.dead,role==='guard')
    assert.equal(f.events.findLast(e=>e.type==='damage').head,true)
  }
})

test('a player round keeps friendly fire after the shooter hands off command in flight',()=>{
  const s=field(),p=place(s.players[0],0,25)
  const [a,b]=s.squads[0]
  place(b,0,-15)
  aim(p,b);s.shoot(0)
  advanceRounds(s,1/30)
  assert.equal(s.rounds.length,1)
  assert(applyCommand(s,0,'switch',[a.id]))
  resolveShot(s)
  assert(downed(b))
  assert.equal(s.stats.hits,0)
  assert(s.events.some(e=>e.type==='msg'&&e.text==='Friendly fire  /  '+b.name))
})

test('taking over a rifle during a sync shot cannot turn its round into player friendly fire',()=>{
  const s=field([item('guard',0,-20)]),g=s.guards[0],p=place(s.players[0],5,28)
  const [a,b,c]=s.squads[0]
  s.random=()=>.5
  place(a,0,28);b.ammo=b.reserve=0
  assert(applyCommand(s,0,'identify',[1,null,g]))
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  p.pitch=.5;s.shoot(0)
  advanceRounds(s,1/30)
  assert(s.rounds.some(r=>r.shooter===a))
  assert(applyCommand(s,0,'switch',[a.id]))
  place(c,0,-10);c.crouch=false
  resolveShot(s)
  assert.equal(c.hp,MAX_HP)
  assert.equal(g.hp,0)
  assert.equal(a.ammo,29)
  assert.equal(s.stats.shots,1)
  assert.equal(s.stats.hits,0)
  assert.equal(s.stats.neutralized,1)
})

test('a human revival needs 150 continuous fixed ticks on the same patient, in reach',()=>{
  const s=field(),p=s.players[0],u=place(s.squads[0][0],p.x,p.z-1)
  s.damage(p,u,60)
  s.interact(0)
  assert.equal(u.hp,0)
  const i=s.inputs[0]
  i.revive=u.id;ticks(s,58);assert.ok(u.revive>1.9)
  i.revive=null;ticks(s,1);assert.equal(u.revive,0)
  i.revive=u.id;ticks(s,75);place(u,p.x+4,p.z)
  ticks(s,1);assert.equal(u.revive,0)
  place(u,p.x-1,p.z)
  ticks(s,149);assert.equal(u.hp,0);assert.equal(u.reviver,p.id)
  ticks(s,1);assert.equal(u.hp,60);assert.equal(u.down,0);assert.equal(u.reviver,null)
  ticks(s,12);assert.equal(s.stats.revives,1)
})

test('a teammate can still revive a casualty in the last ten seconds of the rescue window',()=>{
  const s=field(),p=s.players[0],u=place(s.squads[0][0],p.x,p.z-1)
  for(const a of s.squads[0].slice(1))place(a,60-a.slot,-60)
  s.damage(p,u,60)
  ticks(s,50*30)
  assert.ok(downed(u));assert.equal(secondsLeft(u),10)
  s.inputs[0].revive=u.id
  ticks(s,5*30)
  assert.equal(u.hp,MAX_HP);assert.equal(u.down,0);assert.equal(s.stats.revives,1)
})

test('co-op treatment cannot stack or transfer between revivers and walls block treatment',()=>{
  const s=field([item('wall',-9,55)],{coop:true}),p=s.players[0],q=place(s.players[1],-8,56)
  const u=place(s.squads[1][0],-9,54)
  s.damage(p,u,60)
  for(const i of s.inputs)i.revive=u.id
  ticks(s,12);assert.equal(u.revive,0)
  place(u,-9.6,56)
  ticks(s,90);assert.ok(Math.abs(u.revive-3)<1e-6)
  s.inputs[0].revive=null;ticks(s,1)
  assert.equal(u.reviver,q.id);assert.equal(u.revive,1/30)
  ticks(s,148);assert.equal(u.hp,0)
  ticks(s,1);assert.equal(u.hp,60)
})

test('automatic medics take five seconds for both a leader and a teammate',()=>{
  for(const leader of [true,false]){
    const s=field(),p=s.players[0],a=place(s.squads[0][0],p.x+1,p.z)
    const u=leader?p:a
    s.damage(p,u,60)
    if(!leader)place(s.squads[0][1],a.x-1,a.z)
    ticks(s,149);assert.equal(u.hp,0);assert.ok(u.revive>4.9)
    ticks(s,1);assert.equal(u.hp,60)
  }
})

test('a medic stays off the numbered firing line through treatment and rejoins on recovery',()=>{
  const s=field([item('guard',-9,18)]),p=s.players[0]
  const [a,b,c]=s.squads[0]
  s.order(0,2,'silent')
  s.random=()=>.5
  place(a,-13,54);place(b,-4,54);place(c,-14,54)
  assert(applyCommand(s,0,'identify',[1,null,s.guards[0]]))
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  s.damage(p,c,MAX_HP)
  a.rescue=c.id
  ticks(s,149)
  assert.equal(a.attending,c.id)
  assert.equal(c.reviver,a.id)
  assert.deepEqual(s.sync[0].assignments,[0,1,0,0])
  ticks(s,2)
  assert.equal(c.hp,MAX_HP)
  assert.equal(a.attending,null)
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  assert.equal(s.events.filter(e=>e.type==='shot').length,0)
})

test('followers separate under cover, stay silent and resume formation after contact',()=>{
  const s=field([item('wall',0,10),item('guard',0,-5)]),g=s.guards[0]
  const [a,b]=s.squads[0]
  place(s.players[0],0,16)
  place(a,3.8,10.9);place(b,-3.8,10.9)
  s.order(0,1,'follow')
  s.order(0,1,'silent')
  for(const u of [a,b]){
    assert.ok(s.world.visible(g,u,1.62,1.12))
    threaten(u,g)
  }
  ticks(s,36)
  for(const u of [a,b]){
    assert.ok(u.crouch&&u.shelter&&!s.world.visible(g,u,1.62,1.05))
    assert.equal(u.ammo,30)
  }
  assert.ok(dist(a,b)>1.2)
  assert.equal(s.teams[0][0].roe,'hold')
  ticks(s,95)
  assert.ok(a.z>14&&b.z>14)
  assert.equal(a.shelter,null);assert.equal(b.shelter,null)
})

test('soldiers on hold duck on incoming fire and do not fire through a teammate or scout',()=>{
  const s=field([item('guard',0,-5)]),g=s.guards[0]
  const a=place(s.squads[0][1],0,10)
  threaten(a,g);ticks(s,4)
  assert.ok(a.crouch);assert.equal(a.x,0);assert.equal(a.z,10)
  for(const u of [s.players[0],s.prisoner]){
    place(u,0,5);u.crouch=false
    s.fireAI(a,g)
    assert.equal(a.ammo,30)
    place(u,5,5)
  }
  s.fireAI(a,g)
  assert.equal(a.ammo,29)
})

test('medics wait out an exposed approach and route directly to a casualty when covered',()=>{
  const s=field([item('guard',-9,41)]),g=s.guards[0],p=s.players[0]
  const a=place(s.squads[0][1],p.x-4,p.z)
  s.order(0,0,'silent')
  // Keep the threat alive while the approaches are exposed.
  for(const u of s.squads[0])u.cool=2
  s.damage(g,p,60,false,'blast');g.firedUntil=5
  ticks(s,10)
  assert.equal(a.x,p.x-4);assert.equal(a.attending,null);assert.equal(p.revive,0)
  a.path=[pos(-29,57)];a.routeTime=1
  g.stress=2
  ticks(s,1)
  assert.equal(a.attending,p.id);assert.ok(a.x>p.x-4)
  ticks(s,180)
  assert.equal(s.stats.revives,1);assert.equal(a.attending,null)
})

test('switches preserve bodies, ammunition, routes and identities and cannot take Bravo',()=>{
  const s=field([],{coop:true}),p=s.players[0],q=s.players[1],a=s.squads[0][0]
  s.order(0,1,'move',pos(2,45))
  const task=structuredClone(s.teams[0][0])
  p.hp=21;p.ammo=12;p.reload=1;a.ammo=6
  assert.equal(s.switchSoldier(0,q.id),false)
  assert.equal(s.switchSoldier(0,s.squads[1][0].id),false)
  assert.equal(s.switchSoldier(0),true)
  assert.equal(s.players[0],a);assert.equal(a.name,'Vega');assert.equal(a.ammo,6)
  assert.equal(s.squads[0][0],p);assert.equal(p.hp,21);assert.equal(p.ammo,12)
  assert.deepEqual(s.teams[0][0],task)
  const seen=[a.id]
  for(let j=0;j<2;j++){s.switchSoldier(0);seen.push(s.players[0].id)}
  assert.deepEqual(seen,[1,2,0])
  assert.equal(s.players[0],p);assert.equal(s.players[1],q)
  assert.equal(new Set([p,...s.squads[0]]).size,3)
  s.damage(q,p,60)
  assert.ok(s.switchSoldier(0,a.id))
  assert.ok(downed(p));assert.ok(!s.switchSoldier(0,p.id))
  s.inputs[0].revive=p.id;place(a,p.x,p.z-1)
  ticks(s,150);assert.equal(p.hp,60)
  assert.ok(s.switchSoldier(0,p.id))
})

test('changing either participant during a team release cancels it and allows a fresh attempt',()=>{
  for(const side of [0,1]){
    const map=emptyMap()
    map.teamRescue=true
    const s=new Mission(map,{coop:true})
    s.order(0,0,'hold');s.order(1,0,'hold')
    place(s.players[0],1,-13)
    place(s.players[1],2,-13)
    s.interact(0);ticks(s,30)
    assert.equal(s.release.helper,s.players[1].id)
    const leader=s.players[side]
    assert.ok(s.switchSoldier(side))
    ticks(s,31)
    assert.equal(s.release,null);assert.equal(s.saved,false)
    assert.ok(s.switchSoldier(side,leader.id))
    s.interact(0);ticks(s,59);assert.equal(s.saved,false)
    ticks(s,1);assert.equal(s.saved,true)
  }
})

test('a distant medic can reach the leader after the original 20-second deadline',()=>{
  const s=field(),p=s.players[0]
  for(const a of s.squads[0])place(a,60-a.slot,-60)
  s.damage(p,p,60)
  ticks(s,20*30);assert.ok(downed(p))
  ticks(s,40*30);assert.equal(p.hp,MAX_HP);assert.equal(s.stats.revives,1)
})

test('bleed-out occurs at exactly 60 seconds before reassignment, and death is permanent',()=>{
  const s=field(),p=s.players[0]
  s.world.nav.reachable=()=>false // No route for an automatic rescue.
  s.damage(p,p,60)
  assert.equal(secondsLeft(p),60)
  ticks(s,20*30);assert.ok(downed(p));assert.equal(secondsLeft(p),40)
  ticks(s,40*30-1);assert.equal(s.players[0],p);assert.equal(secondsLeft(p),1);assert.ok(downed(p))
  ticks(s,1);assert.equal(p.dead,true);assert.ok(!downed(p));assert.equal(secondsLeft(p),0)
  const a=s.players[0];assert.equal(a.name,'Vega');assert.equal(s.status,'live')
  place(p,a.x,a.z-1);assert.equal(s.nextInteraction(0),null)
  assert.equal(s.order(0,0,'help'),false)
  assert.equal(s.switchSoldier(0,p.id),false)
  s.inputs[0].revive=p.id;ticks(s,155);assert.equal(p.hp,0)
})

test('a captive is safe without contact, but a nearby alerted guard must be stopped',()=>{
  const s=field([item('guard',2,-18)])
  const g=s.guards[0],v=s.prisoner
  ticks(s,500);assert.equal(s.execution,null)
  s.alarm(g,s.players[0])
  ticks(s,1);assert.equal(s.execution.id,g.id)
  s.damage(s.players[0],g,60);ticks(s,400)
  assert.equal(s.execution,null);assert.equal(s.status,'live');assert.equal(v.hp,60)
  const f=field([item('guard',2,-18)])
  for(let i=0;i<361;i++){
    if(i%60===0)f.alarm(f.guards[0],f.players[0])
    f.step(1/30)
  }
  assert.equal(f.prisoner.dead,true);assert.equal(f.status,'lost')
  assert.equal(f.events.findLast(e=>e.type==='damage').by,f.guards[0].id)
})

test('an abandoned scout can be killed after rescue but walls and suppression buy time',()=>{
  const s=field([item('guard',2,-9),item('wall',2,-12)])
  s.saved=true
  ticks(s,200);assert.equal(s.execution,null)
  const g=s.guards[0]
  g.stress=2
  place(s.prisoner,2,-10)
  ticks(s,180);assert.ok(s.execution.remaining>1.8);assert.equal(s.status,'live')
  ticks(s,65);assert.equal(s.status,'lost')
})

test('a player near miss pins the threatening guard, with no suppression through a building',()=>{
  for(const blocked of [false,true]){
    const s=field([item('guard',2,-9),...(blocked?[item('shed',2,0)]:[])])
    const g=s.guards[0],p=place(s.players[0],2,10)
    s.order(0,0,'silent')
    s.saved=true;ticks(s,1)
    const before=s.execution.remaining
    aim(p,g,-.32);p.yaw+=.06
    s.shoot(0);ticks(s,30)
    assert.equal(g.hp,60);assert.equal(s.execution.pinned,!blocked)
    assert.ok(Math.abs(before-s.execution.remaining-(blocked?1:0))<1e-6)
    ticks(s,20)
    assert.equal(s.execution.pinned,false)
    assert.ok(s.execution.remaining<before)
  }
})

test('a guard needs both ammunition and continuing sight of the scout to finish the attack',()=>{
  const s=field([item('guard',2,-9),item('wall',2,-16)])
  const g=s.guards[0]
  s.saved=true;g.ammo=0;g.reserve=0
  ticks(s,190);assert.equal(s.execution,null)
  g.reserve=30
  ticks(s,30)
  assert.equal(s.execution.remaining,6);assert.ok(g.reload>0)
  ticks(s,Math.ceil(g.reload*30)+158)
  assert.ok(s.execution.remaining<1&&s.execution.remaining>0)
  place(s.prisoner,2,-18)
  ticks(s,50);assert.equal(s.execution,null);assert.equal(s.prisoner.hp,60)
})

test('freeing a threatened captive resets the warning and staying with them prevents abandonment',()=>{
  const s=field([item('guard',2,-9)])
  const p=place(s.players[0],2,-15)
  s.alarm(s.guards[0],p)
  s.prisonerRisk(10)
  assert.equal(s.execution.remaining,2)
  s.interact(0)
  assert.ok(s.saved);assert.equal(s.execution,null)
  s.alertUntil=0;s.prisonerRisk(7)
  assert.ok(!s.prisoner.dead);assert.equal(s.execution,null)
  s.interact(0)
  s.prisonerRisk(1)
  assert.equal(s.execution.remaining,5)
  s.interact(0);s.prisonerRisk(1)
  assert.equal(s.execution,null)
})

test('combat and prisoner threats cannot grant or renew either leader’s guard markers',()=>{
  const s=field([item('guard',2,-9)],{coop:true}),p=place(s.players[0],2,10),g=s.guards[0]
  s.saved=true
  s.prisonerRisk(.1)
  assert.equal(s.execution.id,g.id)
  s.damage(p,g,1)
  assert(s.fireAI(g,p))
  assert(g.firedUntil>0&&g.phase==='engage')
  for(const side of [0,1])assert.equal(guardMarker(s,side,g),null)
  s.ping(0,g,'mark')
  for(const side of [0,1])assert(guardMarker(s,side,g))
  assert.equal(s.sync[0].targets[0].id,g.id)
  applyCommand(s,0,'clearSync',[0])
  g.known=.2
  s.damage(p,g,1)
  s.prisonerRisk(.1)
  s.fireAI(g,p)
  assert.equal(g.known,.2)
  ticks(s,7)
  for(const side of [0,1])assert.equal(guardMarker(s,side,g),null)
  s.ping(0,g,'mark')
  for(const side of [0,1])assert(guardMarker(s,side,g))
})

test('binocular tags are independent, visible only and cannot fire live rounds',()=>{
  const s=field([item('guard',-9,35),item('guard',-29,35),item('guard',-9,15),item('cabin',-9,25)])
  const [a,b,c]=s.guards,p=s.players[0]
  assert.equal(s.tag(0),false)
  s.inputs[0]={...neutral(),zoom:6,fire:true}
  ticks(s,1)
  for(const g of [a,b]){
    aim(p,g)
    assert.ok(s.tag(0));assert.equal(g.known,25)
  }
  aim(p,c);assert.equal(s.tag(0),false);assert.equal(c.known,0)
  assert.equal(s.stats.shots,0);assert.equal(p.ammo,30);assert.ok(a.known>0)
  s.order(0,1,'hold')
  ticks(s,420);assert.ok(a.tagged>10);assert.ok(b.tagged>10)
  ticks(s,331);assert.equal(a.tagged,0);assert.equal(b.tagged,0)
})

test('binocular marks and a silent takedown leave the remaining numbered shot armed',()=>{
  const s=field([item('guard',-9,54.5),item('guard',5,32)])
  const [close,far]=s.guards,p=s.players[0],[a,b]=s.squads[0]
  s.order(0,2,'silent')
  s.random=()=>.5
  place(a,-13,54);place(b,-4,54)
  assert(applyCommand(s,0,'identify',[1,null,close]))
  assert(applyCommand(s,0,'identify',[1,null,far]))
  p.zoom=6;aim(p,far)
  assert(applyCommand(s,0,'tag',[p.yaw,p.pitch]))
  assert(far.tagged>0)
  s.shoot(0)
  assert.equal(s.sync[0].targets.length,2)
  p.zoom=0
  assert(applyCommand(s,0,'takedown',[bearing(p,close)]))
  s.shoot(0)
  ticks(s,1)
  assert.equal(s.stats.shots,0)
  assert.equal(s.stats.takedowns,1)
  assert.equal(s.stats.alarms,0)
  assert.deepEqual(s.sync[0].targets,[{id:far.id,number:2,mask:1}])
  assert.deepEqual(s.sync[0].assignments,[2,2,0,0])
  assert.equal(s.teams[0][0].preSync,'hold')
  ticks(s,22)
  p.pitch=.5;s.shoot(0);resolveShot(s)
  assert.equal(s.stats.shots,1)
  assert.equal(far.hp,0)
  assert.equal(s.teams[0][0].roe,'hold')
})

test('crouching behind an unaware guard allows a silent knife takedown, only from the rear',()=>{
  const s=field([item('guard',-9,52)])
  const p=s.players[0],g=s.guards[0]
  for(const a of s.squads[0])place(a,40,44)
  s.inputs[0]={...neutral(),crouch:true,z:1}
  ticks(s,30)
  assert.equal(s.stats.alarms,0);assert.equal(takedownTarget(s,p),g)
  g.yaw=Math.PI;assert.equal(s.takedown(0),false)
  g.yaw=0;g.phase='engage';assert.equal(s.takedown(0),false)
  g.phase='idle';assert.ok(s.takedown(0));assert.equal(g.dead,true)
  assert.equal(s.stats.takedowns,1);assert.equal(s.stats.shots,0)
  assert.equal(s.stats.alarms,0);assert.equal(p.ammo,30)
  assert.ok(s.friendlies.every(a=>a.knife));assert.ok(!s.prisoner.knife)
  const w=field([item('guard',-9,54),item('wall',-9,55)])
  assert.equal(w.takedown(0,0),false)
})

test('vaults cross one low obstacle in an arc and never clip through blocked landings',()=>{
  for(const kind of ['wall','fence']){
    const s=field([item(kind,-9,55)]),p=s.players[0]
    assert.equal(s.vault(0,Math.PI),false)
    assert.ok(s.vault(0,0))
    assert.equal(s.vault(0,0),false)
    s.inputs[0].fire=true
    ticks(s,10);assert.ok(p.lift>1);assert.equal(p.ammo,30)
    ticks(s,11);assert.equal(p.vault,null);assert.equal(p.lift,0)
    assert.ok(p.z<54.5&&!s.world.blocked(p.x,p.z))
  }
  for(const blocked of [[item('wall',-9,55,0,1.5)],[item('wall',-9,55),item('wall',-9,54)],[item('cabin',-9,52)]]){
    const s=field(blocked)
    assert.equal(s.vault(0,0),false)
  }
})

test('a trigger pulled during a vault cannot release or consume a numbered shot',()=>{
  const s=field([item('fence',-9,55),item('guard',-16,36)])
  const [a,b]=s.squads[0]
  s.order(0,2,'silent')
  place(a,-16,53);place(b,-12,53)
  assert(applyCommand(s,0,'identify',[1,null,s.guards[0]]))
  assert(applyCommand(s,0,'vault',[0]))
  s.inputs[0].fire=true;ticks(s,10)
  s.inputs[0].fire=false;ticks(s,12)
  assert.equal(s.players[0].vault,null)
  assert.equal(s.stats.shots,0)
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  s.inputs[0].fire=true;s.inputs[0].pitch=.5;ticks(s,1)
  assert.equal(s.stats.shots,1)
  assert.equal(s.sync[0].targets.length,0)
  assert.equal(s.guards[0].hp,0)
})

test('a vault works across a grid boundary and an interrupted jump resolves onto clear ground',()=>{
  for(const frames of [3,16]){
    const s=field([item('wall',-9.25,55,1)])
    const p=place(s.players[0],-7.95,55)
    assert.ok(s.vault(0,-Math.PI/2))
    ticks(s,frames)
    s.damage(p,p,60,true)
    assert.ok(downed(p));assert.equal(p.vault,null);assert.equal(p.lift,0)
    assert.equal(s.world.blocked(p.x,p.z,.35),false)
    assert.equal(p.x<-9.25,frames>10)
  }
})
