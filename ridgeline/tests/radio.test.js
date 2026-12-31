import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Mission,names,leaders} from '../src/sim.js'
import {emptyMap,item,pos,bearing} from '../src/world.js'
import {SquadRadio} from '../src/radio.js'
import {Replica,snapshot} from '../src/network.js'
import {beginRecon} from '../src/recon.js'
import {eye} from '../src/combat.js'
import {siestaMap} from '../src/siesta.js'

const bank=JSON.parse(readFileSync(new URL('../assets/radio-cues.json',import.meta.url)))
function field(coop=false,...items){
  const map=emptyMap()
  map.items.push(...items)
  const s=new Mission(map,{coop}),r=new SquadRadio(s,0)
  const tick=(t,free=true,brief=false)=>r.step(s.events.splice(0),t,free,brief)
  return {s,r,tick,lead:s.players[0],team:s.squads[0]}
}
function trigger(s,g,actor){
  g.target=s.players[0].id;g.aim=true
  actor.yaw=bearing(actor,g);actor.target=g.id
}
function scene(s,r,duration,run=()=>{}){
  let ready=0
  const lines=[]
  for(let i=0;i<duration*30;i++){
    const t=i/30
    run(i)
    const call=r.step(s.events.splice(0),t,t>=ready)
    if(!call)continue
    const {key,actor,hot}=call
    const b=bank[actor.name],cue=(hot&&b[key+'Hot'])||b[key]
    assert(cue,actor.name+' is missing '+key)
    lines.push([+t.toFixed(2),actor.name,key])
    ready=t+cue[1]/1000+.19
  }
  return lines
}

test('All ten identities have motion, danger, combat and the correct named casualty lines',()=>{
  const people=[...leaders,...names.flat()],clips=[]
  assert.deepEqual(Object.keys(bank).sort(),people.sort())
  for(const [i,squad] of names.entries())for(const who of [...squad,leaders[i]]){
    const lines=bank[who]
    for(const key of ['copy','move','hold','follow','silent','sync','stage','return','free','help','arrive','watch','flankL','flankR','cover',
      'front','left','right','rear','incoming','reload','engage','suppress','grenade','rocket','up','rescue','copyHot','moveHot']){
      assert(lines[key],who+' needs '+key)
    }
    for(const other of people){
      const down=lines['down'+other],aid=lines['revive'+other]
      if(other===who){assert(!down&&!aid);continue}
      if(squad.includes(other)||leaders[i]===other)
        assert.match(down[2],new RegExp('^'+other+'( is|’s) down!$'))
      assert.equal(aid[2],'Reviving '+other+'.')
    }
    for(const [t,d,text] of Object.values(lines)){
      assert(t>=0&&d>=300&&d<=1700&&text.length>1&&text.length<=30,text)
      clips.push([t,t+d])
    }
  }
  clips.sort(([a],[b])=>a-b)
  for(let i=1;i<clips.length;i++)assert(clips[i][0]-clips[i-1][1]>=60)
})

test('Three minutes at rest, a draft, sync edits, map pings and a distant alarm stay silent',()=>{
  const {s,r}=field()
  assert(s.order(0,2,'route',pos(-9,46)))
  assert(!s.order(0,1,'moveRoute'))
  assert(s.order(0,2,'undoPoint'))
  s.emit('alarm')
  s.emit('order',{side:0,group:0,cmd:'sync',silent:true})
  s.emit('ping',{side:0})
  s.emit('reload',{id:s.squads[0][0].id})
  const original=s.random
  const lines=scene(s,r,180,i=>{
    if(i%90===0)s.emit('shot',{id:s.players[0].id})
    if(i%150===0)s.emit('msg',{side:0,text:'Holding'})
  })
  assert.deepEqual(lines,[])
  assert.equal(s.random,original)
})

test('One living recipient acknowledges an order. Quick corrections replace stale receipts.',()=>{
  const {s,r,team:[vega,pike]}=field()
  const lines=scene(s,r,7,i=>{
    if(i===0)s.order(0,0,'hold')
    if(i===1)s.order(0,0,'follow')
    if(i>=2&&i<=5)s.order(0,0,'move',pos(-9,36))
    if(i===30)s.order(0,0,'move',pos(-9,36))
    if(i===76)s.order(0,1,'hold')
    if(i===140)s.order(0,2,'sync')
  })
  assert.deepEqual(lines.map(x=>x[2]),['move','hold','sync'])
  assert.deepEqual(lines.map(x=>x[1]),[vega.name,pike.name,'Sato'])
})

test('A staged order is acknowledged only by the soldier that executed, even on the guest',()=>{
  const {s,r}=field(true),guest=new SquadRadio(s,1)
  s.order(1,2,'hold',null,false,'standby')
  assert.equal(guest.step(s.events.splice(0),0),undefined)
  assert.equal(guest.step([], .14).key,'stage')
  s.order(0,0,'go')
  const events=s.events.splice(0)
  assert.equal(guest.step(events,2),undefined)
  assert.equal(guest.step([],2.2).actor.name,'Knox')
  assert(!r.step(events,2))
  assert(!r.step([],2.3))
})

test('The person, not the slot, owns the voice across soldier switches',()=>{
  const {s,tick,lead,team:[vega,pike]}=field()
  assert(s.switchSoldier(0,vega.id))
  s.order(0,1,'silent')
  tick(0)
  assert.equal(tick(.2).actor,lead)
  s.damage(pike,vega,60)
  assert.equal(tick(2).key,'downVega')
  s.damage(pike,lead,60)
  const line=tick(4)
  assert.equal(line.key,'downAlpha')
  assert.equal(line.actor,pike)
})

test('A real down, medic assignment, five seconds of treatment and recovery produce one report each',()=>{
  const {s,r,team:[vega,pike],lead}=field()
  Object.assign(vega,pos(pike.x+13,pike.z))
  s.quietAt[0]=4
  const lines=scene(s,r,12,i=>{
    if(!i)s.damage(lead,pike,60)
    if(i===38)assert(s.order(0,1,'help'))
    s.step(1/30)
  })
  assert.equal(pike.hp,60)
  assert.equal(s.stats.revives,1)
  assert.deepEqual(lines.map(([,actor,key])=>[actor,key]),[
    ['Vega','downPike'],['Vega','help'],['Vega','revivePike'],['Pike','up']
  ])
  assert(lines[2][0]>lines[1][0])
})

test('Treatment must persist. Cancel a queued line, allow another medic and never loop a stuttered revive.',()=>{
  const {s,tick,lead,team:[vega,pike]}=field()
  s.damage(lead,pike,60)
  assert.equal(tick(0).key,'downPike')
  pike.reviver=lead.id;pike.revive=.1
  assert(!tick(1))
  pike.revive=.25
  assert(!tick(1.1,false))
  s.stopTreatment(pike)
  assert(!tick(1.4))
  pike.reviver=vega.id;pike.revive=.26
  tick(1.7)
  const call=tick(1.8)
  assert.equal(call.key,'revivePike')
  assert.equal(call.actor,vega)
  s.stopTreatment(pike)
  tick(2)
  pike.reviver=vega.id;pike.revive=.8
  assert(!tick(3))
  assert(!tick(3.1))
  assert(!tick(4))
  const resumed=new SquadRadio(s,0)
  assert(!resumed.step([],4))
  assert(!resumed.step([],4.5))
})

test('A queued casualty report cannot come from a downed soldier. Expired incapacitations stay silent.',()=>{
  const {s,tick,lead,team:[vega,pike]}=field()
  s.damage(lead,pike,60)
  tick(0,false)
  s.damage(lead,vega,60)
  tick(.3,false)
  const report=tick(.6)
  assert.equal(report.key,'downPike')
  assert(report.actor.hp>0)
  vega.dead=true
  assert(!tick(2))
})

test('A cross-squad medic with ID zero is heard on both sides. Casualties and commands stay on their own net.',()=>{
  const {s,r,lead}=field(true)
  const replica=new Mission(s.map,{coop:true}),peer=new Replica(replica),guest=new SquadRadio(replica,1)
  const knox=s.squads[1][1]
  s.damage(lead,knox,60)
  s.order(0,2,'hold')
  const events=s.events.splice(0)
  assert(!r.step(events,0))
  assert.equal(r.step([], .2).key,'hold')
  assert(!guest.step(events,0))
  assert(peer.accept(snapshot(s,1)))
  assert.equal(guest.step([], .3).key,'downKnox')
  assert(!guest.step([], .6))
  Object.assign(lead,pos(knox.x+1,knox.z))
  assert(s.treat(lead,knox,.25))
  assert(peer.accept(snapshot(s,2)))
  for(const radio of [r,guest]){
    radio.step([],1.4)
    const call=radio.step([],1.5)
    assert.equal(call.actor.name,'Alpha')
    assert.equal(call.key,'reviveKnox')
  }
})

test('Contact needs a spotted threat to this squad and uses the current listener heading',()=>{
  for(const [turn,key] of [[0,'front'],[-Math.PI/2,'right'],[Math.PI,'rear'],[Math.PI/2,'left']]){
    const {s,tick,lead,team:[a]}=field(true,item('guard',-9,46))
    const g=s.guards[0]
    trigger(s,g,a)
    g.target=s.players[1].id
    assert(!tick(0))
    g.target=lead.id
    const visible=s.world.visible
    s.world.visible=()=>false
    assert(!tick(.15))
    s.world.visible=visible
    tick(.3,false)
    lead.yaw=turn
    const call=tick(.42)
    assert.equal(call.key,key)
    assert.equal(call.actor,a)
    assert.equal(g.known,0)
  }
})

test('A dead or concealed threat cannot be reported from the backlog',()=>{
  const {s,tick,team:[a]}=field(false,item('guard',-9,46))
  const g=s.guards[0]
  trigger(s,g,a)
  tick(0,false)
  s.world.visible=()=>false
  assert(!tick(.2))
  g.hp=0
  assert(!tick(.5))
})

test('A prolonged exchange has one directional report and occasional real reloads, never a call per shot',()=>{
  const {s,r,team:[a]}=field(false,item('guard',-9,46))
  const g=s.guards[0]
  trigger(s,g,a)
  const lines=scene(s,r,60,i=>{
    if(i%6===0){
      s.emit('shot',{id:g.id})
      s.emit('shot',{id:a.id})
    }
    a.reload=i%90<40?1:0
    if(i%90===0)s.emit('reload',{id:a.id})
  })
  assert.equal(lines.filter(x=>x[2]==='front').length,1)
  assert(lines.some(x=>x[2]==='reload'))
  assert(lines.length<=5,JSON.stringify(lines))
})

test('The first suppressing shot answers the command. No per-burst repeats.',()=>{
  const {s,r,team:[a]}=field()
  const lines=scene(s,r,9,i=>{
    if(!i)assert(s.order(0,1,'suppress',pos(-9,48)))
    if(i>=8&&i<210&&i%4===0)s.emit('shot',{id:a.id})
  })
  assert.deepEqual(lines.map(x=>x[2]),['suppress'])
})

test('Urgent-only keeps casualties and warnings above ordinary speech, including in a mixed frame',()=>{
  const {s,tick,team:[a,pike],lead}=field(false,item('guard',-9,46))
  trigger(s,s.guards[0],a)
  s.order(0,1,'hold')
  s.emit('tool',{id:a.id,kind:'grenade'})
  s.damage(lead,pike,60)
  assert.equal(tick(0,true,true).key,'downPike')
  assert.equal(tick(.5,true,true).key,'front')
  assert(!tick(1,true,true))
  pike.reviver=a.id;pike.revive=.2
  tick(1.4,true,true)
  assert.equal(tick(1.6,true,true).key,'revivePike')
  assert(!tick(2.1,true,true))
})

test('The Mercado doorway is called only while the visible guard is actually in it',()=>{
  const s=new Mission(siestaMap()),p=s.players[0],a=s.squads[0][2],g=s.guards[0]
  const site=s.intel[1],door=s.world.roomAt(site.x,site.z).plan.doors[0]
  Object.assign(g,pos(door.x,door.z))
  Object.assign(p,pos(door.x+door.dx*4,door.z+door.dz*4))
  Object.assign(a,pos(p.x,p.z))
  p.yaw=bearing(p,g)-Math.PI/2
  trigger(s,g,a)
  const line=new SquadRadio(s,0).step([],0)
  assert.equal(line.actor,a)
  assert.equal(line.key,'rightDoor')
  Object.assign(g,pos(door.x+door.dx*2,door.z+door.dz*2))
  assert.equal(new SquadRadio(s,0).step([],0).key,'right')
})

test('Pike reports one by a truck only on a fresh recon sighting, in place of a generic arrival',()=>{
  const {s,team:[,pike],tick}=field(false,item('guard',-7,43),item('truck',-10,43))
  Object.assign(pike,pos(-6,55))
  beginRecon(s,0,0)
  assert(s.reports.some(r=>r.kind==='guard'))
  tick(0)
  const call=tick(.2)
  assert.equal(call.actor,pike)
  assert.equal(call.key,'truck')
  assert(!tick(.4))
  assert.equal(s.guards[0].known,0)
  s.time=9
  beginRecon(s,0,0)
  tick(9)
  s.guards[0].x+=12
  assert.equal(tick(9.2).key,'arrive')
})

test('Pike sees the guard but leaves a hidden truck out of his recon call',()=>{
  for(const cover of [item('shed',-10.5,49),item('armor',-8.5,50)]){
    const {s,team:[,pike],tick}=field(false,item('guard',-7,43),item('truck',-10,43),cover)
    Object.assign(pike,pos(-6,55))
    beginRecon(s,0,0)
    const g=s.guards[0]
    assert(s.reports.some(r=>r.kind==='guard'&&r.id===g.id))
    assert(s.world.visible(pike,g,eye(pike),eye(g)-.15))
    tick(0)
    assert.equal(tick(.2).key,'arrive',cover.k)
  }
})

test('A speeding or slowed wheel cannot repeat a burst receipt, and a blocked shot does not claim suppressing fire',()=>{
  const {s,r,team:[a]}=field()
  const lines=scene(s,r,24,i=>{
    if(!i)assert(s.order(0,1,'suppress',pos(-9,48)))
    if(i>=8&&i<=570&&i%4===0)s.emit('shot',{id:a.id})
    if(i===600){s.time=8;assert(s.order(0,1,'suppress',pos(-9,42)))}
  })
  assert.deepEqual(lines.map(x=>x[2]),['suppress','copy'])
})

test('A quiet reload or a friendly hit stays off the net. Launcher callouts identify the shooter and weapon.',()=>{
  const {s,lead,team:[vega,pike,sato,reed],tick}=field()
  vega.reload=1
  s.emit('reload',{id:vega.id})
  s.damage(lead,pike,1)
  assert(!tick(0))
  assert(!tick(.5))
  for(const [t,a,kind,key] of [[1,sato,'grenade','grenade'],[6,reed,'rocket','rocket'],[11,pike,'heavyrocket','rocket']]){
    s.emit('tool',{id:a.id,kind})
    const line=tick(t)
    assert.equal(line.key,key)
    assert.equal(line.actor,a)
  }
  s.emit('tool',{id:lead.id,kind:'grenade'})
  assert(!tick(17))
})

test('A medic already treating Pike gives the treatment call, with no travel receipt',()=>{
  const {s,tick,lead,team:[a,pike]}=field()
  s.damage(lead,pike,60)
  assert.equal(tick(0).key,'downPike')
  Object.assign(a,pos(pike.x+1,pike.z))
  assert(s.order(0,1,'help'))
  assert(s.treat(a,pike,.4))
  assert(!tick(1.2))
  assert.equal(tick(1.5).key,'revivePike')
  assert(!tick(2.5))
})

test('An earlier assignment cannot keep a fresh treatment by the same medic silent',()=>{
  const {s,tick,lead,team:[a,pike]}=field()
  s.damage(lead,pike,60)
  tick(0)
  pike.reviver=a.id;pike.revive=.25
  tick(.2,false)
  s.stopTreatment(pike)
  assert(!tick(.8))
  pike.reviver=a.id;pike.revive=.2
  tick(2.2)
  assert.equal(tick(2.4).key,'revivePike')
})

test('Mixed standby answers come from the pair moving now',()=>{
  const {s,tick}=field()
  s.order(0,1,'stage')
  s.order(0,0,'move',pos(-9,40))
  tick(0)
  const answer=tick(.2)
  assert.equal(answer.key,'move')
  assert.equal(answer.actor.name,'Sato')
  assert(!tick(.6))
})

test('A persistent flank warning survives one busy channel, but an abandoned attack expires',()=>{
  const {s,team:[a],tick}=field(false,item('guard',5,56))
  const [g]=s.guards
  s.order(0,0,'move',pos(-9,48));tick(0)
  assert.equal(tick(.15).key,'move')
  trigger(s,g,a)
  tick(.3,false)
  for(let i=4;i<=14;i++)assert(!tick(i/10,false))
  assert.equal(tick(1.5).key,'right')
  const second=new SquadRadio(s,0)
  assert(!second.step([],2,false))
  g.aim=false;g.target=null
  assert(!second.step([],2.5))
})

test('The radio stays quiet about a synchronized shot once the player has fired it',()=>{
  const {s,tick}=field()
  s.order(0,0,'sync')
  tick(0,false)
  s.shoot(0)
  assert(!tick(.3))
})

test('A rifle that is still firing from the same direction cannot cause an endless series of warnings',()=>{
  const {s,r,team:[a]}=field(false,item('guard',-9,46))
  const g=s.guards[0]
  trigger(s,g,a)
  const calls=scene(s,r,30,i=>{
    if(i%8===0){s.emit('shot',{id:g.id});s.emit('damage',{id:a.id,by:g.id,down:false})}
  })
  assert.deepEqual(calls.map(x=>x[2]),['front'])
})

test('Quick acknowledgments never outlive a command or come from an incapacitated operator',()=>{
  const {s,tick,lead,team:[a,b]}=field()
  s.order(0,1,'hold')
  tick(0,false)
  s.damage(lead,a,60)
  tick(.2,false)
  assert.equal(tick(.4).actor,b)
  assert(!tick(2))
})

test('Continuous fire and nearby empty reloads cannot reveal a guard through a wall',()=>{
  const {s,r,team:[a]}=field(false,item('guard',-9,46))
  const g=s.guards[0]
  g.target=a.id;g.aim=true
  s.world.visible=()=>false
  const lines=scene(s,r,40,i=>{
    if(i%10===0)s.emit('shot',{id:g.id})
  })
  assert.deepEqual(lines.map(x=>x.slice(1)),[[a.name,'incoming']])
})
