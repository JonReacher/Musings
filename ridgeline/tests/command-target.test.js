import test from 'node:test'
import assert from 'node:assert/strict'
import {bearing,dist,item,emptyMap,pos} from '../src/world.js'
import {Mission,acquire,up,lookPoint} from '../src/sim.js'
import {MAX_HP,REVIVE_TIME} from '../src/combat.js'
import {holdOrder,applyCommand} from '../src/commands.js'
import {quickOrder,orderProblem,specialistHint} from '../src/command-target.js'
import {MapUI,nearestGuard} from '../src/mapui.js'
import {stagedLabel,fieldPins} from '../src/orders.js'

function field(...items){
  const m=emptyMap()
  m.items.push(...items)
  return new Mission(m)
}

test('wheel hints depend on the selected pair, equipment left and exact truck target',()=>{
  const map=emptyMap()
  map.items.push(item('truck',0,0))
  const s=new Mission(map,{squads:[['recon','engineer','grenadier','recon','support']]})
  const hint=(group,cmd,p=pos(0,0))=>specialistHint(s,0,group,cmd,p)
  assert.match(hint(1,'suppress'),/^AT rocket/)
  assert.match(hint(2,'suppress'),/No AT/)
  assert.match(hint(0,'suppress',pos(7,0)),/grenade/)
  assert.match(hint(2,'watch'),/Recon/)
  assert.equal(hint(1,'watch'),'')
  s.squads[0][0].charges=0
  assert.match(hint(0,'suppress'),/No AT/)
  s.vehicles[0].integrity=0
  s.squads[0][1].hp=0
  assert.equal(hint(0,'suppress'),'')
})
test('the suppress hint follows the preferred launcher as armor takes damage',()=>{
  const map=emptyMap()
  map.items.push(item('armor',0,0))
  const s=new Mission(map,{squads:[['recon','engineer','heavy','recon','support']]})
  const hint=()=>specialistHint(s,0,1,'suppress',pos(0,0))
  assert.match(hint(),/Heavy AT/)
  s.squads[0][1].charges=0
  assert.match(hint(),/Two hits/)
  s.squads[0][1].charges=1
  s.vehicles[0].integrity=1
  assert.match(hint(),/One light/)
  s.squads[0][0].hp=0
  assert.match(hint(),/Heavy AT/)
})

function aim(sim,target,height=-.15){
  const p=sim.players[0]
  return [bearing(p,target),Math.atan2(up(target)-up(p)+height,dist(p,target))]
}
const send=(sim,group,quick)=>applyCommand(sim,0,'quick',[group,quick.id,quick.point])

test('the terrain preview is the destination, while the sky is only a bearing',()=>{
  const s=field(),p=s.players[0],q=quickOrder(s,0,2,0,-.5)
  assert.equal(q.id,'move')
  assert.equal(q.range,Math.round(dist(p,q.point)))
  assert.equal(s.stats.commands,0)
  assert(send(s,2,q))
  assert.equal(s.teams[0][0].mode,'follow')
  assert.deepEqual(s.teams[0][1].points,[q.point])
  const sky=lookPoint(s,p,0,1)
  assert(sky.offMap)
  assert.deepEqual(quickOrder(s,0,2,0,1),{reason:'Aim at terrain'})
  for(const id of ['move','route','slip','push','suppress','focus','flankL','flankR'])
    assert.match(orderProblem(s,0,1,id,sky),/mission area/)
  assert.equal(orderProblem(s,0,1,'watch',sky),'')
  assert.equal(orderProblem(s,0,1,'mark',sky),'')
  assert.equal(s.stats.commands,1)
})

test('quick move refuses blocked and unreachable positions, allowing valid partial orders',()=>{
  const s=field()
  s.world.nav.reachable=a=>a.slot!==0
  assert.equal(quickOrder(s,0,1,0,-.5).reason,'No route')
  const both=quickOrder(s,0,0,0,-.5)
  assert.equal(both.id,'move')
  assert(send(s,0,both))
  assert.deepEqual(s.teams[0].map(o=>o.mode),['follow','move'])
  s.world.safe=()=>pos(-5,45)
  assert.equal(quickOrder(s,0,0,0,-.5).reason,'Position blocked')
})

test('guard selection assists orders only, respects protected pairs, and never promotes Watch to Focus',()=>{
  const s=field(item('guard',-9,41)),g=s.guards[0],p=s.players[0]
  const [yaw,pitch]=aim(s,g,-.45)
  const assisted=[yaw+.04,pitch] // Off the rifle's hit cylinder, in the order cone.
  assert.equal(acquire(s,p,...assisted),null)
  const shot=quickOrder(s,0,1,...assisted)
  assert.equal(shot.id,'focus')
  assert.equal(shot.point.id,g.id)
  assert.equal(acquire(s,p,...assisted),null)
  assert.equal(g.known,0)
  for(const rule of ['hold','sync']){
    s.teams[0][1].roe=rule
    const watch=quickOrder(s,0,0,...assisted)
    assert.equal(watch.id,'watch')
    assert.equal(quickOrder(s,0,1,...assisted).id,'focus')
    s.teams[0][1].roe='free'
    assert(send(s,0,watch))
    assert(s.teams[0].every(o=>o.mode==='watch'))
    s.teams[0][1].roe=rule
    assert(send(s,2,shot)) // An earlier preview cannot override the current rule.
    assert.equal(s.teams[0][1].mode,'watch')
    assert.equal(s.teams[0][1].roe,rule)
  }
  assert(send(s,1,shot))
  assert.equal(s.teams[0][0].target,g.id)
  assert.equal(s.stats.shots,0)
})

test('the leader may identify a head above a wall but the selected soldiers need a firing line',()=>{
  const s=field(item('wall',0,0),item('guard',0,-4)),g=s.guards[0],p=s.players[0]
  Object.assign(p,pos(0,4))
  for(const a of s.squads[0])Object.assign(a,pos(0,-2))
  const q=quickOrder(s,0,1,...aim(s,g,-.1))
  assert.equal(q.id,'focus')
  assert.equal(orderProblem(s,0,1,'focus',q.point),'')
  assert(send(s,1,q))
  s.ping(0,q.point)
  assert.equal(s.pings[0].id,g.id)
  Object.assign(p,pos(0,-2))
  for(const a of s.squads[0])Object.assign(a,pos(0,2))
  assert.equal(quickOrder(s,0,2,...aim(s,g,-.1)).id,'watch')
  assert.equal(s.squadTarget(s.squads[0][0],s.teams[0][0]),null)
})

test('an occluded guard or casualty cannot be acquired through a cabin',()=>{
  const s=field(item('cabin',-9,47),item('guard',-9,35))
  const guard=s.guards[0],a=s.squads[0][3]
  Object.assign(a,pos(-9,34),{hp:0})
  for(const u of [a,guard]){
    const q=quickOrder(s,0,1,...aim(s,u))
    assert.equal(q.point?.id,undefined)
    assert(!['help','focus','watch'].includes(q.id))
  }
  assert.match(orderProblem(s,0,1,'focus',guard),/visible/)
  guard.known=2
  assert.equal(orderProblem(s,0,1,'focus',guard),'')
})

test('a second Medic press preserves progress and the same casualty is actually revived',()=>{
  const s=field(),[medic,,,a]=s.squads[0]
  Object.assign(medic,pos(-8,51))
  Object.assign(a,pos(-9,51),{hp:0})
  const q=quickOrder(s,0,1,...aim(s,a))
  assert.equal(q.id,'help')
  assert.equal(q.label,'Revive Reed')
  assert.equal(q.point.id,a.id)
  assert(send(s,1,q))
  assert.equal(medic.rescue,a.id)
  for(let i=0;i<REVIVE_TIME*30;i++){
    if(i===30||i===60)assert(send(s,1,q))
    s.step(1/30)
  }
  assert.equal(a.hp,MAX_HP)
  assert.equal(s.stats.revives,1)
  assert.equal(s.stats.commands,1)
  assert(!send(s,1,q))
})

test('Quick Medic follows the soldier’s name through takeover and never sends help to the dead',()=>{
  const s=field(),old=s.players[0],[next,,medic,partner]=s.squads[0]
  assert(applyCommand(s,0,'switch',[next.id]))
  Object.assign(old,pos(next.x,next.z-5),{hp:0})
  Object.assign(medic,pos(old.x+1,old.z))
  const q=quickOrder(s,0,2,...aim(s,old))
  assert.equal(q.label,'Revive Alpha')
  assert.equal(q.point.id,old.id)
  old.dead=true
  assert.match(orderProblem(s,0,2,'help'),/No wounded/)
  assert.notEqual(quickOrder(s,0,2,...aim(s,old)).id,'help')
  partner.hp=0
  assert(!send(s,2,q),'A stale target cannot redirect to a different casualty')
  assert.equal(medic.rescue,null)
  assert(s.order(0,2,'help'))
  assert.equal(medic.rescue,partner.id)
})

test('Quick focus changes to Watch when a teammate blocks every selected rifle',()=>{
  const s=field(item('guard',-9,40)),g=s.guards[0],[a,b,blocker]=s.squads[0]
  Object.assign(a,pos(-9.2,51))
  Object.assign(b,pos(-8.8,51))
  Object.assign(blocker,pos(-9,45))
  const target=aim(s,g)
  assert.equal(quickOrder(s,0,1,...target).id,'watch')
  blocker.x+=2
  assert.equal(quickOrder(s,0,1,...target).id,'focus')
})

test('Co-op map cards follow each soldier’s name, health and numbered assignments on either side',()=>{
  for(const side of [0,1]){
    const sim=new Mission(emptyMap(),{coop:true}),[next,partner]=sim.squads[side],lead=sim.players[side]
    assert(applyCommand(sim,side,'switch',[next.id]))
    lead.hp=MAX_HP/2
    partner.hp=0;partner.dead=true
    sim.sync[side].assignments=[1,2]
    const ui=new MapUI({screen:'map',sim,side,group:1,pad:true})
    const output={}
    // Capture the actual map summary without needing a canvas or a browser.
    Object.assign(ui,{chart:{},timer:0,cursorLabel:{},describe(){},drawChart(){},html(k,v){output[k]=v}})
    ui.frame(.1)
    assert.deepEqual([...output.summary.matchAll(/aria-label="Select ([^"]+)"/g)].map(m=>m[1]),[lead.name,partner.name])
    for(const soldier of sim.squads[1-side])assert(output.ally.includes(soldier.name+' · Follow'))
    assert(output.summary.includes(lead.name+'<b class="tm-id">1</b>'))
    assert(!output.summary.includes(next.name))
    assert(output.summary.includes('width:50%'))
    assert(output.summary.includes('KIA'))
    assert(!output.summary.includes('<b class="tm-id">2</b>'))
  }
})

test('the team rescue prompt can call a pair in, then the player can free the scout',()=>{
  const s=field(),p=s.players[0],v=s.prisoner
  s.map.teamRescue=true
  Object.assign(v,pos(-9,47))
  const q=quickOrder(s,0,1,...aim(s,v))
  assert.equal(q.label,'Move to scout')
  assert.deepEqual(q.point,pos(v.x,v.z))
  Object.assign(p,pos(-9,49))
  s.order(0,0,'hold')
  assert.equal(s.nextInteraction(0).action,'needHelp')
  // The objective is just behind the player, outside the reticle.
  assert.deepEqual(quickOrder(s,0,1,Math.PI,0).point,q.point)
  assert(send(s,1,q))
  for(let i=0;i<120;i++)s.step(1/30)
  assert.equal(s.nextInteraction(0).action,'vip')
  s.interact(0)
  for(let i=0;i<61;i++)s.step(1/30)
  assert(s.saved)
  assert.equal(s.escort,0)
})

test('Hold/Regroup uses the whole live selection and failed standby remains cancellable',()=>{
  const s=field()
  s.order(0,1,'hold')
  assert.equal(holdOrder(s,0,0),'hold')
  s.order(0,2,'hold',null,false,'standby')
  s.squads[0].slice(2).forEach(a=>a.hp=0)
  assert.equal(holdOrder(s,0,0),'follow')
  assert.equal(quickOrder(s,0,2,0,-.5).reason,'No soldier available')
  assert.match(orderProblem(s,0,2,'hold'),/No soldier/)
  assert.equal(orderProblem(s,0,2,'mark'),'')
  assert.equal(orderProblem(s,0,2,'go'),'')
  assert(!s.order(0,0,'go'))
  assert.equal(orderProblem(s,0,2,'clear'),'')
  assert(s.order(0,0,'clear'))
  assert.equal(s.teams[0][1].staged,null)
  assert.match(orderProblem(s,0,0,'go'),/No staged/)
  s.players[0].hp=0
  assert.match(quickOrder(s,0,1,0,-.5).reason,/revive/)
})

test('staging a split squad freezes one resume decision and one fire rule across both pairs',()=>{
  const s=field(),team=s.teams[0]
  s.order(0,0,'move',pos(-9,44))
  s.order(0,1,'pauseRoute')
  s.order(0,0,'pauseRoute',null,false,'standby')
  assert.deepEqual(team.map(o=>o.paused),[true,false])
  assert(team.every(o=>stagedLabel(o.staged)==='Resume route'))
  assert(s.order(0,0,'go'))
  assert.deepEqual(team.map(o=>o.paused),[false,false])
  s.order(0,1,'return')
  s.order(0,2,'silent')
  s.order(0,0,'roe',null,false,'standby')
  assert.deepEqual(team.map(o=>o.staged.cmd),['free','free'])
  assert(s.order(0,0,'go'))
  assert.deepEqual(team.map(o=>o.roe),['free','free'])
})

test('map focus locks the closest living tagged guard at the cursor',()=>{
  const s=field(item('guard',-8,41),item('guard',-9,41))
  const [a,b]=s.guards
  a.known=1
  assert.equal(nearestGuard(s,pos(-9,41)).id,a.id)
  b.known=1
  assert.equal(nearestGuard(s,pos(-9,41)).id,b.id)
  b.hp=0
  assert.equal(nearestGuard(s,pos(-9,41)).id,a.id)
  assert.equal(nearestGuard(s,pos(0,41)).id,undefined)
})

test('matching staged orders share one field pin, and split orders keep their recipients',()=>{
  const s=field(),team=s.teams[0],p=pos(-9,40)
  s.order(0,0,'move',p,false,'standby')
  assert.deepEqual(fieldPins(team).map(pin=>[pin.pair,pin.order.cmd,pin.points]),[[0,'move',[p]]])
  s.order(0,2,'watch',p,false,'standby')
  assert.deepEqual(fieldPins(team).map(pin=>[pin.pair,pin.order.cmd]),[[1,'move'],[2,'watch']])
  s.order(0,0,'go')
  assert.deepEqual(fieldPins(team),[{kind:'active',pair:1,points:[p],first:1}])
})
