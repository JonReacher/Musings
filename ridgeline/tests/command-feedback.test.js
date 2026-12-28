import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {BLEED_OUT,TAG_TIME} from '../src/combat.js'
import {actions,canStage} from '../src/orders.js'
import {emptyMap,item,pos} from '../src/world.js'

function field(...items){
  const map=emptyMap()
  map.items.push(...items)
  return new Mission(map,{coop:true})
}
function receipt(s,cmd){
  const events=s.events.splice(0)
  const messages=events.filter(e=>e.type==='msg')
  assert.equal(messages.length,1,'The map shows only the last message')
  const orders=events.filter(e=>e.type==='order')
  assert.deepEqual(orders.map(e=>e.cmd),cmd?[cmd]:[])
  return messages[0].text
}

test('One receipt distinguishes staged, immediate and rejected orders for All four',()=>{
  const s=field(),[a,b]=s.teams[0],goal=pos(-9,40)
  s.order(0,1,'stage')
  s.events.length=0
  assert(s.order(0,0,'move',goal))
  assert.equal(a.mode,'follow')
  assert.equal(a.staged.cmd,'move')
  assert.deepEqual(b.points,[goal])
  assert.match(receipt(s,'move'),/Pair 1.*Move here on standby.*Pair 2.*Move here$/)
  assert(s.order(0,1,'route',goal))
  s.events.length=0
  assert(s.order(0,0,'moveRoute'))
  assert.match(receipt(s,'moveRoute'),/Pair 1.*Move route.*Pair 2.*waypoint/)
  assert.deepEqual(a.points,[goal])
  assert.deepEqual(b.points,[goal])
})

test('The first living pair drives fire rules and the radio names the new rule',()=>{
  const s=field(),[a,b]=s.teams[0]
  a.roe='hold';b.roe='return'
  for(const u of s.squads[0].slice(0,2))u.hp=0
  for(const [rule,voice] of [['free','free'],['sync','sync'],['hold','silent'],['return','return']]){
    assert(s.order(0,0,'roe'))
    assert.equal(b.roe,rule)
    assert.equal(a.roe,'hold')
    assert.equal(s.events.find(e=>e.type==='order').group,2)
    assert.match(receipt(s,voice),/Pair 1.*No soldier available.*Pair 2/)
  }
  for(const u of s.squads[0])u.hp=0
  assert(!s.order(0,0,'roe'))
  assert.match(receipt(s),/No soldier available/)
  assert.equal(s.stats.commands,4)
  s.players[0].hp=0
  assert(!s.order(0,0,'hold'))
  assert.match(receipt(s),/revive/)
})

test('The standby shortcut freezes a draft without arming, moving or discarding an earlier plan on failure',()=>{
  const s=field(),[a,b]=s.teams[0],first=pos(-10,43),second=pos(-10,37)
  s.order(0,1,'route',first)
  s.events.length=0
  assert(s.order(0,1,'moveRoute',null,false,'standby'))
  assert.match(receipt(s,'stage'),/Move route on standby/)
  assert(!a.ready&&!b.ready&&!b.staged)
  assert.equal(a.mode,'follow')
  assert.deepEqual(a.draft,[first])
  const plan=a.staged
  s.order(0,1,'clearDraft')
  assert(!s.order(0,1,'moveRoute',null,false,'standby'))
  assert(!s.order(0,1,'pauseRoute',null,false,'standby'))
  assert(!s.order(0,1,'cover',second,false,'standby'))
  assert(!s.order(0,1,'focus',{...second,id:99},false,'standby'))
  assert.equal(a.staged,plan)
  assert(!a.ready)
  s.order(0,1,'route',second)
  s.events.length=0
  assert(s.order(1,0,'go'))
  assert.match(receipt(s,'go'),/1 pair/)
  assert.deepEqual(a.points,[first])
  assert.deepEqual(a.draft,[second])
  assert.equal(a.staged,null)
})

test('Every stageable order matches Stand by followed by the same order',()=>{
  const setup=()=>field(item('guard',-9,30),item('cabin',-19,51))
  for(const id of Object.keys(actions).filter(canStage)){
    const shortcut=setup(),manual=setup()
    for(const s of [shortcut,manual]){
      s.order(0,1,'move',pos(-10,42))
      s.order(0,1,'route',pos(-9,43))
      if(s===manual)s.order(0,1,'stage')
      assert(s.order(0,1,id,pos(-9,30),false,s===shortcut?'standby':'order'),id)
    }
    assert.deepEqual(shortcut.teams,manual.teams,id)
    assert(shortcut.order(1,0,'go'),id)
    assert(manual.order(1,0,'go'),id)
    assert.deepEqual(shortcut.teams,manual.teams,id)
    assert.deepEqual(shortcut.squads,manual.squads,id)
  }
})

test('Standby cannot dispatch a signal, run a draft edit, or execute instead of staging',()=>{
  const s=field(),goal=pos(-9,40)
  assert(s.order(0,0,'slip',goal,false,'standby'))
  for(const cmd of ['route','undoPoint','clearDraft','stage','clear','go','mark','danger','rally','ready','help']){
    assert.equal(s.order(0,0,cmd,goal,false,'standby'),false,cmd)
  }
  assert(!s.order(0,0,'move',goal,true,'standby'))
  assert.equal(s.stats.commands,1)
  for(const o of s.teams[0]){
    assert.equal(o.mode,'follow')
    assert(!o.ready&&!o.draft.length)
    assert.equal(o.staged.cmd,'slip')
  }
})

test('Execute distinguishes empty standby from a blocked pair and preserves failed orders',()=>{
  const s=field(),[a]=s.teams[0]
  assert(!s.order(1,0,'go'))
  assert.match(receipt(s),/Nothing staged/)
  s.order(0,1,'hold',null,false,'standby')
  for(const u of s.squads[0].slice(0,2))u.hp=0
  s.events.length=0
  assert(!s.order(1,0,'go'))
  assert.match(receipt(s),/Cannot execute.*Alpha Pair 1.*No soldier/)
  s.order(1,2,'hold',null,false,'standby')
  s.events.length=0
  assert(s.order(1,0,'go'))
  assert.match(receipt(s,'go'),/Execute.*1 pair.*Alpha Pair 1.*No soldier/)
  assert.equal(a.staged.cmd,'hold')
  assert.equal(s.teams[1][1].mode,'hold')
})

test('Aimed Medic picks the specified casualty across squads and a plain request still picks the nearest',()=>{
  const s=field(),[near,,a,b]=s.squads[0],far=s.squads[1][0]
  near.hp=far.hp=0
  assert(s.order(0,2,'help',far))
  assert.equal(a.rescue,far.id)
  assert.match(receipt(s,'help'),/Sato.*Vale/)
  a.rescue=null
  assert(s.order(0,2,'help'))
  assert.equal(a.rescue,near.id)
  assert(b.rescue==null)
})

test('A stale or obstructed casualty request cannot redirect a medic or interrupt a rescue',()=>{
  const s=field(item('cabin',-9,47),item('guard',-7,30)),[near,hidden,a]=s.squads[0]
  near.hp=hidden.hp=0
  Object.assign(hidden,pos(-9,34))
  assert(s.order(0,2,'help'))
  assert.equal(a.rescue,near.id)
  near.reviver=a.id;near.revive=1
  for(const target of [hidden,a,s.guards[0],{...near,x:near.x+4},{...near,id:999},{id:near.id}]){
    assert(!s.order(0,2,'help',target))
    assert.equal(near.revive,1)
    assert.equal(near.reviver,a.id)
    assert.equal(a.rescue,near.id)
  }
})

test('Medic orders use the new roster and reject soldiers who cannot arrive before bleed-out',()=>{
  const s=field(),lead=s.players[0],[next,dead,casualty]=s.squads[0]
  assert(s.switchSoldier(0,next.id))
  s.events.length=0
  dead.hp=0;dead.dead=true
  casualty.hp=0;casualty.down=BLEED_OUT-1
  assert(!s.order(0,1,'help'))
  assert.match(receipt(s),/in time/)
  casualty.down=0
  assert(s.order(0,1,'help'))
  assert.equal(lead.rescue,casualty.id)
  assert.equal(dead.rescue,null)
  assert.match(receipt(s,'help'),/Alpha.*Sato/)
})

test('Focus tracks an identified guard when another guard crosses its staged position',()=>{
  const s=field(item('guard',-9,30),item('guard',-7,30))
  const [target,other]=s.guards,[a]=s.teams[0]
  s.order(0,1,'stage')
  target.known=TAG_TIME
  assert(s.order(0,1,'focus',target))
  assert.equal(a.staged.p.id,target.id)
  other.x=target.x
  target.x+=3
  assert(s.order(1,0,'go'))
  assert.equal(a.target,target.id)
  assert.equal(target.known,TAG_TIME)
  assert(s.order(0,1,'focus',pos(other.x,other.z)))
  assert.equal(a.target,other.id,'A plain point still targets the nearest guard')
})

test('Focus never switches to another guard when a specified target dies, leaves sight or moves away',()=>{
  const s=field(item('guard',-9,30),item('guard',-7,30),item('cabin',-9,47))
  const [target,other]=s.guards,[a]=s.teams[0]
  other.known=10
  assert(!s.order(0,1,'focus',target))
  assert(!s.order(0,1,'focus',{...target,id:999}))
  target.known=10
  assert(s.order(0,1,'focus',target,false,'standby'))
  target.x+=9
  assert(!s.order(0,0,'go'))
  target.x-=9
  target.hp=0
  assert(!s.order(0,0,'go'))
  assert.equal(a.staged.p.id,target.id)
  assert.equal(a.mode,'follow')
  assert(!s.order(0,1,'focus',target))
})
