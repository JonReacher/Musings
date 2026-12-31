import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission,activeRule} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {at,emptyMap,item,pos,checkMission} from '../src/world.js'
import {beginRecon,updateRecon,reconTarget,recordIncoming,expireReports,reconHeading,
  RECON_SECONDS,REPORT_SECONDS} from '../src/recon.js'

// One nearby sentry, another behind the cabin, and a distant sentry with
// unobstructed sight. The reporting pair can see both mission objectives.
function observation(coop=true){
  const m=emptyMap()
  m.teamRescue=true
  for(const [k,x,z] of [['alpha',0,0],['bravo',20,4],['prisoner',-4,-12],['extract',-10,2]])
    Object.assign(at(m,k),{x,z})
  m.items.push(item('guard',0,-15),item('guard',14,-14),item('guard',65,0),item('cabin',6,-6))
  const s=new Mission(m,{coop})
  for(const squad of s.squads)for(const u of squad)Object.assign(u,{x:u.slot%2?1:-1,z:0,crouch:false,yaw:0})
  return s
}

function scanFor(s,seconds){
  for(let i=0;i<seconds*30;i++){
    s.time+=1/30
    updateRecon(s,0,0,1/30)
    expireReports(s)
  }
}

test('Recon reports only visible contacts in range and keeps a time-stamped last sighting',()=>{
  const s=observation(),[near,hidden,distant]=s.guards
  assert(!s.world.visible(s.squads[0][0],hidden))
  assert(s.world.visible(s.squads[0][0],distant))
  beginRecon(s,0,0)
  assert.deepEqual(s.reports.map(r=>[r.kind,r.id]),[['guard',near.id],['scout',s.prisoner.id],['extract',-1]])
  const contact=s.reports.find(r=>r.kind==='guard')
  assert.deepEqual(contact,{kind:'guard',id:near.id,x:0,z:-15,time:0,side:0,group:1})
  assert.equal(near.known,0)
  assert.equal(s.events.at(-1).side,-1)
  assert.match(s.events.at(-1).text,/Vega.*Recon.*1 guard.*Scout.*Extraction/)
  near.x=-2
  scanFor(s,1)
  assert.equal(contact.x,-2)
  assert(Math.abs(contact.time-1)<.001)
  near.x=14
  assert(!s.world.visible(s.squads[0][0],near))
  scanFor(s,REPORT_SECONDS-1)
  assert(s.reports.includes(contact))
  assert.equal(contact.x,-2)
  assert(Math.abs(contact.time-1)<.001)
  scanFor(s,2)
  assert(!s.reports.includes(contact))
  assert.equal(s.teams[0][0].mode,'recon')
  assert.equal(s.teams[0][0].reconUntil,0)
  assert.equal(s.events.filter(e=>e.type==='msg').length,1)
})

test('Overlapping teams share a single map contact and stop reporting casualties and rescued objectives',()=>{
  const s=observation()
  beginRecon(s,1,1)
  beginRecon(s,0,0)
  assert.equal(s.reports.length,3)
  assert(s.reports.every(r=>r.side===1&&r.group===2))
  scanFor(s,1)
  assert(s.reports.every(r=>r.side===0&&r.group===1))
  s.guards[0].hp=0;s.saved=true
  expireReports(s)
  assert.deepEqual(s.reports.map(r=>r.kind),['extract'])
  s.squads[0][0].hp=0;s.squads[0][1].rescue=2
  scanFor(s,REPORT_SECONDS+1)
  assert.deepEqual(s.reports,[])
})

test('The only standing observer stops scanning while attending the leader',()=>{
  const s=observation(),[a,b]=s.squads[0]
  beginRecon(s,0,0)
  const contact=s.reports.find(r=>r.kind==='guard')
  s.players[0].hp=0
  a.attending=s.players[0].id
  b.hp=0
  s.guards[0].x=-2
  scanFor(s,1)
  assert.equal(contact.x,0)
  assert.equal(contact.time,0)
  a.attending=null
  scanFor(s,1)
  assert.equal(contact.x,-2)
  assert(contact.time>1)
})

test('New sightings update the map immediately on scan with limited radio chatter',()=>{
  const s=observation()
  beginRecon(s,0,0)
  Object.assign(s.guards[1],pos(-8,-6))
  scanFor(s,.5)
  assert.equal(s.reports.filter(r=>r.kind==='guard').length,2)
  assert.equal(s.events.filter(e=>e.type==='msg').length,1)
  Object.assign(s.guards[2],pos(-6,-6))
  scanFor(s,10)
  const messages=s.events.filter(e=>e.type==='msg')
  assert.equal(messages.length,2)
  assert.match(messages[1].text,/3 guards/)
})

test('Intermediate recon clears held targets, watches through a pause and resumes the exact remaining plan',()=>{
  const s=observation(false),o=s.teams[0][0],[a,b]=s.squads[0],goal=pos(0,-6)
  Object.assign(o,{mode:'move',roe:'hold',reconRule:'free',completed:2,points:[goal],draft:[pos(-4,3)],staged:{cmd:'follow'}})
  Object.assign(a,{target:s.guards[0].id,aimTarget:s.guards[0].id,aim:true})
  beginRecon(s,0,0)
  assert.equal(o.reconUntil,RECON_SECONDS)
  assert.equal(o.reconRule,null)
  assert.equal(a.target,null)
  assert.equal(a.aimTarget,null)
  assert(!a.aim)
  scanFor(s,1)
  assert(reconHeading(s,a)<0&&reconHeading(s,b)>0)
  o.paused=true
  scanFor(s,8)
  assert.equal(o.mode,'recon')
  assert(Math.abs(o.reconUntil-s.time-(RECON_SECONDS-1))<.001)
  assert(s.reports[0].time>8)
  assert(s.order(0,1,'silent'))
  assert.equal(o.reconRule,'hold')
  o.paused=false
  scanFor(s,RECON_SECONDS-2)
  assert.equal(o.mode,'recon')
  scanFor(s,1)
  assert.equal(o.mode,'move')
  assert.equal(o.reconUntil,0)
  assert.equal(o.reconRule,null)
  assert.equal(o.roe,'hold')
  assert.equal(o.completed,2)
  assert.deepEqual(o.points,[goal])
  assert.deepEqual(o.draft,[pos(-4,3)])
  assert.deepEqual(o.staged,{cmd:'follow'})
  assert.match(s.events.at(-1).text,/Route resumed.*Hold fire/)
})

test('Recon defends the attacked pair only, never a global alarm or unrelated shot',()=>{
  const s=observation(false),[a,b,c]=s.squads[0],[near,hidden,distant]=s.guards
  s.teams[0][0].roe='free'
  beginRecon(s,0,0)
  beginRecon(s,0,1)
  s.lastFire[0]=s.time
  near.phase='engage';near.firedUntil=s.time+5
  recordIncoming(s,near,s.players[0])
  recordIncoming(s,near,c)
  assert.equal(reconTarget(s,c),near)
  assert.equal(reconTarget(s,a),null)
  recordIncoming(s,hidden,a)
  recordIncoming(s,distant,a)
  assert.equal(reconTarget(s,b),null)
  recordIncoming(s,near,a)
  assert.equal(reconTarget(s,b),near)
  assert.equal(reconTarget(s,a),near)
  scanFor(s,6)
  assert.equal(reconTarget(s,a),null)
  recordIncoming(s,near,a)
  assert.equal(reconTarget(s,a),near)
  beginRecon(s,0,0)
  assert.equal(reconTarget(s,a),null)
})

function operation(){
  const m=emptyMap()
  for(const [k,x,z] of [['alpha',0,0],['bravo',20,4],['prisoner',-4,-25],['extract',-10,2]])
    Object.assign(at(m,k),pos(x,z))
  return m
}
function run(s,seconds){
  for(let i=0;i<seconds*30;i++)s.step(1/30)
}

test('A staged four-stop patrol watches through a route pause and settles at its final recon point',()=>{
  const s=new Mission(checkMission(operation())),[o,partner]=s.teams[0]
  s.order(0,0,'hold')
  for(const [cmd,z] of [['route',-4],['recon',-8],['route',-12],['recon',-16]])
    assert(s.order(0,1,cmd,pos(0,z)))
  assert(applyCommand(s,0,'planRoe',[1,'hold']))
  assert(s.order(0,1,'moveRoute',null,false,'standby'))
  assert.equal(o.mode,'hold')
  assert.equal(o.roe,'return')
  assert.equal(o.staged.roe,'hold')
  assert.deepEqual(o.staged.points.map(p=>!!p.recon),[false,true,false,true])
  assert(s.order(0,0,'go'))
  assert.equal(o.mode,'move')
  assert.equal(o.roe,'hold')
  run(s,5)
  assert.equal(o.mode,'recon')
  assert.equal(activeRule(o),'Defend only')
  assert.equal(o.completed,2)
  const remaining=o.reconUntil-s.time
  assert(s.order(0,1,'pauseRoute'))
  run(s,8)
  assert.equal(o.mode,'recon')
  assert(Math.abs(o.reconUntil-s.time-remaining)<.001)
  assert(s.reports.some(r=>r.kind==='scout'&&s.time-r.time<1))
  assert(s.order(0,1,'pauseRoute'))
  run(s,Math.ceil(remaining))
  assert.equal(o.mode,'move')
  assert.equal(o.roe,'hold')
  run(s,20)
  assert.equal(o.completed,4)
  assert.equal(o.mode,'recon')
  assert.equal(o.reconUntil,0)
  assert.equal(partner.mode,'hold')
  assert.equal(partner.roe,'return')
  assert(s.order(0,1,'follow'))
  run(s,1)
  assert.equal(o.mode,'follow')
})

function observingSentry(){
  const m=operation()
  m.items.push(item('guard',0,-20))
  const s=new Mission(checkMission(m))
  s.order(0,0,'hold');s.order(0,0,'silent')
  s.order(0,1,'recon',pos(0,-5));s.order(0,1,'moveRoute')
  run(s,10)
  assert.equal(s.teams[0][0].mode,'recon')
  assert(s.reports.some(r=>r.id===s.guards[0].id))
  return s
}

test('Only actual attacks on the observing pair trigger its rifles during the same alarm',()=>{
  const s=observingSentry(),g=s.guards[0],[a,b,away]=s.squads[0],o=s.teams[0][0]
  const shots=()=>s.events.filter(e=>e.type==='shot'&&(e.id===a.id||e.id===b.id))
  assert.equal(shots().length,0)
  Object.assign(away,pos(18,-28))
  s.alarm(g,away);s.fireAI(g,away)
  run(s,2)
  assert(s.alertUntil>s.time&&s.lastFire[0]>0)
  assert.equal(shots().length,0)
  s.fireAI(g,a)
  assert.equal(s.squadTarget(b,o),g)
  run(s,4)
  assert(shots().length>0)
  assert.equal(o.mode,'recon')
})

test('A numbered shot overrides recon defense until the leader fires, then normal orders still work',()=>{
  const s=observingSentry(),g=s.guards[0],[a,b]=s.squads[0],o=s.teams[0][0]
  assert(applyCommand(s,0,'identify',[1,null,g]))
  assert.deepEqual(s.sync[0].assignments,[1,1,0,0])
  s.fireAI(g,a)
  assert.equal(s.squadTarget(b,o),null)
  s.shoot(0)
  assert.deepEqual(s.rounds.filter(r=>r.shooter.role==='ally').map(r=>r.shooter.id),[a.id,b.id])
  assert.equal(o.mode,'recon')
  assert.equal(activeRule(o),'Defend only')
  assert.equal(s.squadTarget(b,o),g)
  assert(s.order(0,1,'silent'))
  assert.equal(s.squadTarget(b,o),null)
  assert(s.order(0,1,'free'))
  assert.equal(s.squadTarget(b,o),g)
})

test('Both leaders can send a pair around a building to confirm previously obscured objectives',()=>{
  for(const side of [0,1]){
    const m=operation()
    m.teamRescue=true
    Object.assign(at(m,'alpha'),pos(side?20:0,2))
    Object.assign(at(m,'bravo'),pos(side?0:20,2))
    Object.assign(at(m,'prisoner'),pos(-3,-21))
    Object.assign(at(m,'extract'),pos(3,-21))
    m.items.push(item('cabin',0,-11))
    const s=new Mission(checkMission(m),{coop:true})
    s.order(0,0,'hold');s.order(1,0,'hold')
    s.order(side,1,'recon',pos(0,-3));s.order(side,1,'moveRoute')
    run(s,5)
    assert.equal(s.teams[side][0].mode,'recon')
    assert.deepEqual(s.reports,[])
    s.order(1-side,2,'recon',pos(14,-14));s.order(1-side,2,'moveRoute')
    run(s,10)
    assert.deepEqual(s.reports.map(r=>[r.kind,r.x,r.z]),[['scout',-3,-21],['extract',3,-21]])
    assert(s.reports.every(r=>r.side===1-side&&r.group===2))
    assert(s.events.some(e=>e.side===-1&&/Scout.*Extraction/.test(e.text)))
  }
})
