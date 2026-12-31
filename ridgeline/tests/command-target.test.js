import test from 'node:test'
import assert from 'node:assert/strict'
import {bearing,dist,item,emptyMap,pos} from '../src/world.js'
import {Mission,up,lookPoint} from '../src/sim.js'
import {MAX_HP} from '../src/combat.js'
import {holdOrder,applyCommand} from '../src/commands.js'
import {quickOrder,orderProblem} from '../src/command-target.js'
import {MapUI} from '../src/mapui.js'

function field(...items){
  const m=emptyMap()
  m.items.push(...items)
  return new Mission(m)
}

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
  for(const id of ['move','route','recon'])
    assert.match(orderProblem(s,0,1,id,sky),/mission area/)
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

test('aiming at a guard always previews a destination and never assigns an attack or ID',()=>{
  const sim=field(item('guard',-9,35)),guard=sim.guards[0]
  for(const cmd of ['silent','free']){
    assert(sim.order(0,1,cmd))
    const q=quickOrder(sim,0,1,...aim(sim,guard))
    assert.equal(q.id,'move')
    assert(send(sim,1,q))
    assert.equal(sim.teams[0][0].roe,cmd==='silent'?'hold':'free')
    assert.equal(sim.teams[0][0].mode,'move')
    assert.equal(sim.sync[0].targets.length,0)
  }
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

test('Hold and Regroup use the whole living selection',()=>{
  const s=field()
  s.order(0,1,'hold')
  assert.equal(holdOrder(s,0,0),'hold')
  s.squads[0].slice(2).forEach(a=>a.hp=0)
  assert.equal(holdOrder(s,0,0),'follow')
  assert.equal(quickOrder(s,0,2,0,-.5).reason,'No soldier available')
  assert.match(orderProblem(s,0,2,'hold'),/No soldier/)
  assert(applyCommand(s,0,'toggleHold',[0]))
  assert.equal(s.teams[0][0].mode,'follow')
})
