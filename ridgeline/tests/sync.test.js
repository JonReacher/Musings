import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission,lookPoint,up} from '../src/sim.js'
import {advanceRounds} from '../src/ballistics.js'
import {MAX_HP,RELOAD,rifleDamage} from '../src/combat.js'
import {bearing,dist,emptyMap,item,pos} from '../src/world.js'
import {applyCommand} from '../src/commands.js'
import {assignedGuard,clearSync,createSync,identify,releaseSync,updateSync,visibleID} from '../src/sync.js'

const step=1/30
function field({coop=false,objects=[]}={}){
  const map=emptyMap()
  for(const x of [-5,-1.75,1.75,5,8])map.items.push(item('guard',x,-7))
  map.items.push(...objects)
  const s=new Mission(map,{coop})
  s.random=()=>.5 // Isolate visibility and assignment from the accuracy tests.
  for(const p of s.players){
    Object.assign(p,pos(0,7))
    for(const a of s.squads[p.side])Object.assign(a,pos(-3+a.slot*2,5))
    s.order(p.side,0,'hold')
    s.order(p.side,0,'return') // Keep unassigned rifles quiet for the drill.
  }
  return s
}
function tag(s,index,group=0,side=0){
  const p=s.players[side],g=s.guards[index]
  const yaw=bearing(p,g),pitch=Math.atan2(up(g)-.32-up(p),dist(p,g))
  const point=lookPoint(s,p,yaw,pitch)
  assert.equal(point.id,g.id)
  return applyCommand(s,side,'identify',[group,null,point])
}
const rules=(s,side=0)=>s.teams[side].map(o=>o.roe)
const shots=s=>s.events.filter(e=>e.type==='shot').map(e=>e.id)

test('one mark uses every clear rifle, then the player and one rifle per other ID up to five',()=>{
  const s=field(),team=s.squads[0],p=s.players[0],plan=s.sync[0]
  s.order(0,1,'silent')
  for(const [i,ids] of [[1,1,1,1],[1,0,0,0],[1,2,0,0],[1,2,3,0],[1,2,3,4]].entries()){
    const g=s.guards[i]
    p.yaw=bearing(p,g);p.pitch=Math.atan2(up(g)-up(p),dist(p,g))
    assert(tag(s,i))
    assert.deepEqual(plan.assignments,ids)
    assert.equal(plan.player,i?i+1:0)
    assert.deepEqual(rules(s),['sync','sync'])
    assert.deepEqual(team.map(a=>assignedGuard(s,a)?.id),ids.map(id=>s.guards[id-1]?.id))
  }
  assert.deepEqual(shots(s),[])
  // Move the reticle just outside the first head on the trigger frame.
  p.yaw=bearing(p,s.guards[0])+.025
  p.pitch=Math.atan2(up(s.guards[0])-up(p),dist(p,s.guards[0]))
  s.shoot(0)
  assert.deepEqual(shots(s),[p.id,...team.map(a=>a.id)])
  assert.equal(s.rounds.length,5)
  assert(s.guards.every(g=>g.hp===MAX_HP))
  assert(team.every(a=>a.ammo===29))
  advanceRounds(s,step)
  assert.deepEqual(s.guards.map(g=>g.hp),[MAX_HP,0,0,0,0])
  assert.equal(s.events.filter(e=>e.type==='damage'&&e.head).length,4)
  assert.equal(s.stats.hits,0)
  assert.deepEqual(plan,createSync())
  assert.deepEqual(rules(s),['hold','return'])
  assert.equal(releaseSync(s,0),0)
})

test('three marks release only two AI shots or one if a guard is inaccessible',()=>{
  for(const blocked of [false,true]){
    const s=field(),p=s.players[0],[g,h]=s.guards
    for(const i of [0,1,2])assert(tag(s,i))
    p.yaw=bearing(p,g);p.pitch=Math.atan2(up(g)-up(p),dist(p,g))
    if(blocked)h.z=-70
    s.shoot(0)
    assert.equal(shots(s).length,blocked?2:3)
    advanceRounds(s,step)
    assert.deepEqual(s.guards.slice(0,3).map(g=>g.hp),[0,blocked?MAX_HP:0,0])
  }
})

test('casualties cap the list at the number of standing members including the commander',()=>{
  const s=field(),team=s.squads[0]
  for(let i=0;i<5;i++)assert(tag(s,i))
  team[1].hp=team[2].hp=0
  updateSync(s,0)
  assert.equal(s.sync[0].targets.length,3)
  assert(!tag(s,4))
  assert(tag(s,1))
  assert(tag(s,4))
  assert.equal(s.sync[0].targets.length,3)
  team[0].hp=team[3].hp=0
  updateSync(s,0)
  assert.equal(s.sync[0].targets.length,1)
  assert.deepEqual(s.sync[0].assignments,[0,0,0,0])
  clearSync(s,0)
  assert(tag(s,2))
  assert(!tag(s,3))
})

test('a coordinated shot uses the same range curve and head hit detection as every rifle',()=>{
  for(const aim of ['body','head'])for(const range of [7,30,55]){
    const s=field(),a=s.squads[0][1],g=s.guards[1]
    Object.assign(g,pos(a.x,a.z-range))
    assert(s.fireAI(a,g,null,aim))
    for(let i=0;i<3;i++)advanceRounds(s,step)
    const {start,end}=s.events.find(e=>e.type==='impact')
    const damage=rifleDamage(Math.hypot(end.x-start.x,end.y-start.y,end.z-start.z))
    assert.equal(s.events.find(e=>e.type==='damage').head,aim==='head')
    assert.equal(g.hp,aim==='head'?0:MAX_HP-damage)
    assert.equal(a.ammo,29)
  }
})

test('numbering a target does not grant a live map or HUD position after everyone loses sight',()=>{
  const s=field({objects:[item('cabin',0,0)]}),p=s.players[0],g=s.guards[1]
  Object.assign(p,pos(0,-4))
  assert(tag(s,1))
  assert.deepEqual(visibleID(s,0,g),{number:1,ready:false})
  Object.assign(p,pos(0,7))
  assert.equal(visibleID(s,0,g),null)
  assert.equal(s.sync[0].targets[0].number,1)
  Object.assign(s.squads[0][1],pos(0,-4))
  updateSync(s,0)
  assert.deepEqual(visibleID(s,0,g),{number:1,ready:true})
})

test('reloading, an empty magazine and a cooldown do not trigger the volley',()=>{
  const s=field(),p=s.players[0]
  assert(tag(s,0,1))
  p.cool=.1;s.shoot(0)
  p.cool=0;p.ammo=0;s.shoot(0)
  assert(p.reload>0)
  p.ammo=1;s.shoot(0)
  assert.deepEqual(shots(s),[])
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  p.reload=0;s.shoot(0)
  assert.deepEqual(shots(s),[p.id,...s.squads[0].slice(0,2).map(a=>a.id)])
  assert.deepEqual(s.sync[0],createSync())
})

test('an empty supporting rifle reloads while waiting for the signal, without firing on its own',()=>{
  const s=field(),[a,b]=s.squads[0]
  a.ammo=b.ammo=0;a.reserve=3;b.reserve=0
  assert(tag(s,0,1))
  assert.deepEqual(s.sync[0].assignments,[0,0,0,0])
  s.step(step)
  assert.equal(a.reload,RELOAD)
  assert.equal(b.reload,0)
  for(let i=0;i<Math.ceil(RELOAD/step);i++)s.step(step)
  assert.equal(a.ammo,3)
  assert.equal(a.reserve,0)
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  assert.deepEqual(shots(s),[])
  s.shoot(0)
  assert.deepEqual(shots(s),[s.players[0].id,a.id])
  assert.equal(a.ammo,2)
})

test('a teammate, the other leader or the scout can block a firing lane before and after assignment',()=>{
  for(const role of ['ally','partner','scout']){
    const s=field({coop:true}),[a,b,c]=s.squads[0],g=s.guards[1]
    const crossing=role==='ally'?c:role==='partner'?s.players[1]:s.prisoner
    for(const u of s.rosters[1])u.x+=25
    a.x=g.x;b.x=-5
    Object.assign(crossing,pos(g.x,-1),{crouch:false})
    assert(tag(s,1,1))
    assert.deepEqual(s.sync[0].assignments,[0,1,0,0])
    crossing.x=7;updateSync(s,0)
    assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
    crossing.x=g.x
    s.players[0].pitch=.45
    s.shoot(0)
    assert.deepEqual(shots(s),[s.players[0].id,b.id])
    assert.equal(a.ammo,30)
    assert.equal(b.ammo,29)
    assert.match(s.events.findLast(e=>e.type==='msg').text,/1 rifle$/)
    advanceRounds(s,step)
    assert.equal(g.hp,0)
    assert.equal(crossing.hp,MAX_HP)
  }
})

test('switching to an assigned soldier rechecks the replacement in the same slot, keeping both pairs’ IDs',()=>{
  const s=field(),p=s.players[0],[a,b,c,d]=s.squads[0]
  assert(tag(s,0,1));assert(tag(s,3,2))
  const ids=structuredClone(s.sync[0].targets)
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  p.reload=1
  assert(s.switchSoldier(0,a.id))
  assert.equal(s.players[0],a)
  assert.equal(s.squads[0][0],p)
  assert.deepEqual(s.sync[0].targets,ids)
  assert.deepEqual(s.sync[0].assignments,[0,1,0,0])
  assert.equal(assignedGuard(s,a),null)
  a.pitch=.45;s.shoot(0)
  assert.deepEqual(shots(s),[a.id,b.id])
  assert.equal(p.ammo,30)
  assert.deepEqual(s.sync[0],createSync())
  assert.deepEqual(rules(s),['return','return'])
})

test('an empty pair after takeover drops only its own IDs, even before the next tick',()=>{
  const s=field(),p=s.players[0],[a,b]=s.squads[0]
  s.order(0,1,'silent')
  assert(tag(s,0,1));assert(tag(s,3,2))
  s.damage(s.guards[0],b,MAX_HP);s.damage(s.guards[0],p,MAX_HP)
  assert(s.switchSoldier(0,a.id))
  assert.deepEqual(s.sync[0].targets,[{id:s.guards[3].id,number:2,mask:2}])
  assert.deepEqual(s.sync[0].assignments,[0,0,2,2])
  assert.deepEqual(rules(s),['hold','sync'])
})

test('a guard killed in a volley still blocks the remaining rounds in that same tick',()=>{
  const s=field(),[front,behind]=s.guards
  Object.assign(front,pos(0,-7));Object.assign(behind,pos(0,-10))
  for(const a of s.squads[0])a.x=(a.slot-1.5)*.72
  assert(tag(s,0))
  assert.deepEqual(s.sync[0].assignments,[1,1,1,1])
  s.players[0].pitch=.45
  s.shoot(0)
  advanceRounds(s,step)
  assert.equal(front.hp,0)
  assert.equal(behind.hp,MAX_HP)
  assert.equal(s.stats.neutralized,1)
  assert.equal(s.events.filter(e=>e.type==='impact'&&e.hit).length,4)
})

test('confirming On my shot directly or on standby keeps the numbered volley',()=>{
  const s=field()
  assert(tag(s,0))
  assert(s.order(0,1,'sync'))
  assert(s.order(0,2,'sync',null,false,'standby'))
  assert(s.order(0,0,'go'))
  assert.deepEqual(s.sync[0].assignments,[1,1,1,1])
  s.shoot(0)
  assert.deepEqual(shots(s),[0,1,2,3,4])
  assert.deepEqual(rules(s),['return','return'])
})

test('cycling All four into On my shot preserves IDs already armed on one pair',()=>{
  const s=field()
  assert(s.order(0,1,'free'))
  assert(tag(s,1,2))
  assert(s.order(0,0,'roe'))
  assert.deepEqual(s.sync[0].assignments,[0,0,1,1])
  s.shoot(0)
  assert.deepEqual(shots(s),[0,3,4])
  assert.deepEqual(rules(s),['free','return'])
})

test('a moving pair can gain a shot past cover, but cannot fire through it or another guard',()=>{
  const s=field({objects:[item('wall',0,0)]}),[a,b]=s.squads[0],g=s.guards[1]
  Object.assign(s.players[0],pos(0,-2))
  Object.assign(a,pos(0,2));Object.assign(b,pos(.4,2))
  b.crouch=true
  assert(tag(s,1,1))
  assert.deepEqual(s.sync[0].assignments,[0,0,0,0])
  assert.match(s.events.findLast(e=>e.type==='msg').text,/No clear shot/)
  b.crouch=false
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[0,1,0,0])
  b.crouch=true
  Object.assign(a,pos(g.x,-1))
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  Object.assign(s.guards[0],pos(g.x,-4))
  assert.equal(releaseSync(s,0),0)
  assert.deepEqual(shots(s),[])
  assert.deepEqual(rules(s),['return','return'])
  assert.deepEqual(s.sync[0],createSync())
})

test('a blocked pair cannot fire through a crossing guard on the trigger frame',()=>{
  const s=field(),[a,b,c,d]=s.squads[0]
  assert(s.order(0,1,'free'))
  assert(s.order(0,2,'sync'))
  a.x=s.guards[1].x-.5;b.x=s.guards[1].x+.5
  assert(tag(s,1,1));assert(tag(s,3,2))
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  // A closer guard crosses Pair 1's line after the last HUD update.
  Object.assign(s.guards[0],pos(s.guards[1].x,-4))
  s.clock=.12;s.inputs[0].pitch=.45;s.inputs[0].fire=true
  s.step(step)
  assert.deepEqual(shots(s),[s.players[0].id,c.id])
  assert.deepEqual(rules(s),['free','sync'])
  assert.equal(s.guards[0].hp,MAX_HP)
  assert.equal(s.guards[3].hp,0)
  assert.deepEqual(s.sync[0],createSync())
})

test('a third visible guard for a two-person pair can be picked up when another assignment clears',()=>{
  const s=field()
  assert(tag(s,0,1));assert(tag(s,1,1));assert(tag(s,2,1))
  assert.match(s.events.findLast(e=>e.type==='msg').text,/Your target/)
  assert.deepEqual(s.sync[0].assignments,[1,2,0,0])
  assert(tag(s,0,1))
  assert.deepEqual(s.sync[0].assignments,[2,0,0,0])
})

test('assignment covers constrained lines first, bypasses downed soldiers and respects rescue jobs',()=>{
  const s=field({objects:[item('rock',0,0)]}),[a,b,c,d]=s.squads[0]
  // Crouching leaves only Vega tall enough to see ID 2 past the rock.
  b.crouch=c.crouch=d.crouch=true
  Object.assign(s.players[0],pos(0,-2))
  s.guards[0].x=-10
  assert(tag(s,0))
  assert.deepEqual(s.sync[0].assignments,[1,1,1,1])
  assert(tag(s,1))
  assert(tag(s,4,2))
  s.guards[4].z=-70
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[2,1,0,0])
  // Standing gives Pike a head-only shot above cover.
  b.crouch=false
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[1,2,0,0])
  b.hp=0;c.rescue=b.id;s.release={helper:d.id}
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  s.release=null
  updateSync(s,0)
  assert.deepEqual(s.sync[0].assignments,[2,0,0,1])
  a.cool=.35
  assert.equal(releaseSync(s,0),1)
  assert.deepEqual(shots(s),[d.id])
})

test('each pair can share or remove an ID without losing the other pair or renumbering survivors',()=>{
  const s=field()
  assert(tag(s,0,1));assert(tag(s,1,2))
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  assert(tag(s,0,2))
  assert.deepEqual(s.sync[0].assignments,[1,0,0,0])
  assert.equal(s.sync[0].targets[0].mask,3)
  assert(tag(s,0,2))
  assert.equal(s.sync[0].targets[0].mask,1)
  assert(applyCommand(s,0,'clearSync',[1]))
  assert.deepEqual(s.sync[0].assignments,[0,0,2,2])
  assert.deepEqual(rules(s),['return','sync'])
  assert(tag(s,2,1))
  assert.deepEqual(s.sync[0].targets.map(t=>[t.id,t.number]),[[s.guards[2].id,1],[s.guards[1].id,2]])
  s.guards[2].hp=0
  s.step(step)
  assert.deepEqual(s.sync[0].assignments,[0,0,2,2])
  assert.deepEqual(rules(s),['return','sync'])
  s.players[0].hp=0
  s.step(step)
  assert.deepEqual(s.sync[0],createSync())
  assert.deepEqual(rules(s),['return','return'])
})

test('the two leaders own independent number spaces, trigger pulls and cancellations',()=>{
  const s=field({coop:true})
  assert(tag(s,0,0,1));assert(tag(s,1,1,0))
  assert.deepEqual(s.sync.map(p=>p.assignments),[[1,1,0,0],[1,1,1,1]])
  s.shoot(0)
  assert.deepEqual(s.sync[0],createSync())
  assert.deepEqual(s.sync[1].assignments,[1,1,1,1])
  assert.equal(s.rounds.filter(r=>r.shooter.side===1).length,0)
  assert(clearSync(s,1,2))
  assert.deepEqual(s.sync[1].assignments,[1,1,0,0])
  assert.deepEqual(rules(s,1),['sync','return'])
  assert(clearSync(s,1))
  assert(!clearSync(s,1))
  assert.deepEqual(s.sync[1],createSync())
})

test('IDs stop an existing focus and suppression. New live fire orders cancel only their recipients',()=>{
  const s=field()
  assert(s.order(0,1,'focus',s.guards[1]))
  assert(s.order(0,2,'suppress',s.guards[2]))
  for(const a of s.squads[0])a.target=a.aimTarget=s.guards[0].id
  assert(tag(s,3))
  assert(s.squads[0].every(a=>a.target===null))
  for(let n=0;n<30;n++)s.step(step)
  assert(!shots(s).some(id=>s.units[id].role==='ally'))
  assert(s.order(0,2,'silent',null,false,'standby'))
  assert.deepEqual(s.sync[0].assignments,[1,1,1,1])
  assert(s.order(0,0,'go'))
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  assert.deepEqual(rules(s),['sync','hold'])
  assert(s.order(0,1,'free'))
  assert.deepEqual(s.sync[0],createSync())
  assert.deepEqual(rules(s),['free','hold'])
})

test('numbering preserves route drafts, and clearing restores the travel rule selected since tagging',()=>{
  const s=field(),o=s.teams[0][0]
  assert(s.order(0,1,'route',pos(7,3)))
  assert(tag(s,0,1))
  assert.equal(o.draft.length,1)
  assert(applyCommand(s,0,'planRoe',[1,'hold']))
  assert(s.order(0,1,'moveRoute'))
  assert.equal(o.roe,'sync')
  assert(clearSync(s,0,1))
  assert.equal(o.roe,'hold')
  assert.equal(o.mode,'move')
  assert.equal(o.points.length,1)
})

test('a numbered volley and the plain On my shot rule coexist on two independent routes',()=>{
  const s=field(),[one,two]=s.teams[0]
  assert(s.order(0,1,'route',pos(-7,-1)))
  assert(s.order(0,2,'route',pos(7,-1)))
  assert(applyCommand(s,0,'planRoe',[1,'hold']))
  assert(applyCommand(s,0,'planRoe',[2,'sync']))
  assert(s.order(0,0,'moveRoute'))
  assert(tag(s,0,1))
  assert.deepEqual(rules(s),['sync','sync'])
  const routes=structuredClone([one.points,two.points])
  s.step(step)
  assert(s.squads[0].every(a=>a.moving>0))
  assert.deepEqual(shots(s),[])
  s.inputs[0].pitch=.45;s.inputs[0].fire=true
  s.step(step)
  assert.deepEqual(shots(s),[0,1,2])
  assert.deepEqual(rules(s),['hold','free'])
  assert.equal(one.mode,'move')
  assert.equal(two.mode,'move')
  assert.deepEqual([one.points,two.points],routes)
  assert.deepEqual(s.sync[0],createSync())
})

test('a recon pair stays on its assigned ID under fire, then returns to observation',()=>{
  const s=field(),o=s.teams[0][0],[a,b]=s.squads[0],attacker=s.guards[1],target=s.guards[2]
  s.order(0,0,'silent')
  assert(s.order(0,1,'recon',pos(-1,2)))
  assert(s.order(0,1,'moveRoute'))
  for(let i=0;i<60;i++)s.step(step)
  assert.equal(o.mode,'recon')
  s.fireAI(attacker,a)
  assert.equal(s.squadTarget(b,o),attacker)
  assert(tag(s,2,1))
  assert(s.order(0,1,'sync'))
  assert.equal(o.reconRule,null)
  for(let i=0;i<18;i++)s.step(step)
  assert.equal(s.squadTarget(b,o),null)
  assert([a,b].every(u=>u.aim&&u.aimTarget===target.id))
  assert(!shots(s).some(id=>s.units[id].role==='ally'))
  s.inputs[0].pitch=.45;s.inputs[0].fire=true
  s.step(step)
  assert.equal(target.hp,0)
  assert.equal(attacker.hp,MAX_HP)
  assert.equal(o.mode,'recon')
  assert.equal(o.roe,'hold')
  assert.equal(s.squadTarget(b,o),attacker)
})

test('only living, visible guard IDs with a current position and living recipients can be assigned',()=>{
  const s=field(),g=s.guards[0]
  for(const point of [null,s.players[0],s.prisoner,s.squads[0][0],{id:g.id},{...g,x:g.x+5},{...g,id:1e6}]){
    assert(!identify(s,0,1,point))
  }
  s.players[0].hp=0
  assert(!identify(s,0,1,g))
  s.players[0].hp=MAX_HP
  g.hp=0;assert(!identify(s,0,1,g));g.hp=MAX_HP
  for(const a of s.squads[0].slice(0,2))a.hp=0
  assert(!identify(s,0,1,g))
  assert(identify(s,0,0,g))
  assert.deepEqual(s.sync[0].assignments,[0,0,1,1])
  assert(identify(s,0,0,g))
  assert.deepEqual(s.sync[0],createSync())
  const blocked=field({objects:[item('cabin',0,0)]})
  blocked.guards[1].known=8
  assert(!identify(blocked,0,0,blocked.guards[1]))
  assert.deepEqual(blocked.sync[0],createSync())
})
