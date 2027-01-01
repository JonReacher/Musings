import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {quickOrder} from '../src/command-target.js'
import {identify} from '../src/sync.js'
import {routes,squadRoutes,unavailable} from '../src/orders.js'
import {emptyMap,item,pos} from '../src/world.js'

const first=pos(-9,46),last=pos(-9,34),watch={...last,recon:true}
function move(s,side,group){
  const q=quickOrder(s,side,group,0,-.35)
  assert(!q.reason,q.reason)
  return applyCommand(s,side,'quick',[group,q.id,q.point])
}

test('A full draft can change its last stop without moving the pin',()=>{
  const s=new Mission(emptyMap()),o=s.teams[0][0]
  for(let i=0;i<6;i++)assert(s.order(0,1,'route',pos(-9,49-i*3)))
  assert.equal(unavailable('recon',[o],last),'')
  assert(s.order(0,1,'recon',pos(-9,34.2)))
  assert.deepEqual(o.draft.at(-1),watch)
  assert.equal(o.draft.length,6)
  assert(!s.order(0,1,'recon',last))
  assert(!s.order(0,1,'route',pos(-9,37)))
  assert(s.order(0,1,'route',last))
  assert.deepEqual(o.draft.at(-1),last)
})

test('A shared route respects each pair’s latest fire rule, including during final Recon',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(s.order(0,0,'hold'))
  assert(s.order(0,0,'route',first))
  assert(s.order(0,0,'recon',last))
  assert(s.order(0,2,'free'))
  assert.deepEqual(squadRoutes([a,b]),[{kind:'draft',points:[first,watch],first:1,pair:0}])
  assert.equal(quickOrder(s,0,0,0,1).id,'moveRoute','Terrain is optional when following map pins')
  assert(move(s,0,0))
  assert.match(s.events.at(-1).text,/Pair 1.*Hold fire.*Pair 2.*Weapons free/)
  assert.notEqual(a.points,b.points)
  for(const o of [a,b]){
    assert.deepEqual(o.points,[first,watch])
    assert.deepEqual(o.draft,[])
    assert.equal(o.mode,'move')
  }
  for(let i=0;i<345;i++)s.step(1/30)
  assert([a,b].every(o=>o.mode==='recon'&&o.completed===2))
  assert.deepEqual([a.roe,b.roe],['hold','free'])
})

for(const coop of [false,true])test('Move resolves each selected '+(coop?'soldier in both squads':'pair in solo')+' independently',()=>{
  const s=new Mission(emptyMap(),{coop})
  for(const {side} of s.players){
    const [a,b]=s.teams[side]
    assert(s.order(side,1,'route',first))
    assert(s.order(side,2,'free'))
    assert.equal(quickOrder(s,side,1,0,1).id,'moveRoute')
    assert.equal(quickOrder(s,side,2,0,-.35).id,'move')
    assert(move(s,side,2))
    assert.equal(b.mode,'move')
    assert.equal(b.roe,'free')
    const prior=b.points
    assert.deepEqual(a.draft,[first])
    assert(move(s,side,0))
    assert.deepEqual(a.points,[first])
    assert.equal(b.points,prior,'An unplanned group keeps its previous task')
    assert.equal(a.roe,'hold')
    assert.equal(quickOrder(s,side,1,0,-.35).id,'move')
    assert(s.order(side,0,'route',last))
    assert(s.order(side,1,'recon',first))
    assert(move(s,side,2))
    assert.deepEqual(a.draft,[last,{...first,recon:true}])
    assert.deepEqual(b.points,[last])
    assert.equal(b.roe,'free')
    assert.equal(a.roe,'hold')
  }
})

test('Editing, undoing and clearing a draft leave the current route and its numbering intact',()=>{
  const s=new Mission(emptyMap()),o=s.teams[0][0]
  s.order(0,1,'route',first)
  s.order(0,1,'route',last)
  assert(move(s,0,1))
  for(let i=0;i<140&&!o.completed;i++)s.step(1/30)
  assert.equal(o.completed,1)
  const soldier=s.squads[0][0],path=soldier.path
  s.order(0,1,'recon',last)
  s.order(0,1,'route',first)
  assert(s.order(0,1,'undoPoint'))
  assert.deepEqual(routes(o),[{kind:'active',points:[last],first:2},{kind:'draft',points:[watch],first:1}])
  assert(s.order(0,1,'clearDraft'))
  assert.equal(soldier.path,path)
  assert.deepEqual(routes(o),[{kind:'active',points:[last],first:2}])
  assert(!s.order(0,1,'clearDraft'))
})

test('Moving and changing fire rules preserve explicit IDs until a real shot',()=>{
  const map=emptyMap()
  map.items.push(item('guard',-9,24))
  const s=new Mission(map),guard=s.guards[0],o=s.teams[0][0]
  assert(identify(s,0,1,guard))
  s.order(0,1,'route',first)
  s.order(0,1,'free')
  assert(move(s,0,1))
  assert.equal(o.roe,'free')
  assert.equal(o.preSync,'free')
  assert.equal(s.sync[0].targets[0].id,guard.id)
  s.shoot(0)
  assert.equal(s.sync[0].targets.length,0)
  assert.equal(o.preSync,undefined)
  assert.equal(o.roe,'free')
  assert(s.events.some(e=>e.type==='shot'&&s.squads[0].some(a=>a.id===e.id)))
})

test('Unreachable drafts and incapacitated recipients keep their orders until they can move',()=>{
  const s=new Mission(emptyMap()),[a,b]=s.teams[0]
  assert(s.order(0,0,'route',first))
  s.squads[0][2].hp=s.squads[0][3].hp=0
  s.players[0].hp=0
  assert(!s.order(0,0,'moveRoute'))
  s.players[0].hp=10
  const reachable=s.world.nav.reachable
  s.world.nav.reachable=()=>false
  assert(!s.order(0,0,'moveRoute'))
  assert.deepEqual(a.draft,[first])
  s.world.nav.reachable=reachable
  s.squads[0][0].hp=0
  assert(move(s,0,0))
  assert.deepEqual(a.points,[first])
  assert.deepEqual(b.draft,[first])
  assert.equal(b.mode,'follow')
})
