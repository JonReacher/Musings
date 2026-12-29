import test from 'node:test'
import assert from 'node:assert/strict'
import {retryStage} from '../src/checkpoint.js'
import {advanceSites,packSites,placeSite} from '../src/environment-sites.js'
import {Online,Replica,snapshot} from '../src/network.js'
import {windFor} from '../src/scope.js'
import {Mission} from '../src/sim.js'
import {emptyMap,item,pos} from '../src/world.js'
import {cooperativeMap} from './network-operation.mjs'

const sight=sim=>sim.world.visible(pos(0,-9),pos(0,9))
const blast=sim=>sim.emit('blast',{kind:'truck',x:0,y:sim.world.height(0,0),z:0})
const wire=sim=>JSON.parse(JSON.stringify(snapshot(sim,0)))

test('late join and repeated snapshots restore one authoritative set of fires and wind-driven smoke',()=>{
  const map=emptyMap()
  map.items.push(item('truck',6,0))
  const host=new Mission(map,{coop:true,night:true}),guest=new Mission(map,{coop:true,night:true})
  const fx=host.environmentFx,replica=new Replica(guest)
  host.wind=windFor(4,2)
  host.vehicles[0].integrity=0
  assert(sight(host)&&sight(guest))
  blast(host)
  const fire=placeSite(fx,'environment.structure',{x:12,y:1,z:6,normal:[0,0,-1]})
  advanceSites(fx,1,host)
  assert.equal(placeSite(fx,'environment.structure',{x:12,y:1,z:7}),fire)
  placeSite(fx,'environment.dust',{x:0,y:0,z:1})
  const packet=wire(host)
  assert.equal(packet.sites.length,4)
  assert(!sight(host))
  for(let i=0;i<2;i++){
    assert(replica.accept(packet))
    assert.deepEqual(packSites(guest.environmentFx),packet.sites)
    assert.deepEqual(guest.wind,host.wind)
    assert.equal(guest.world.smokeWind,guest.wind)
    assert.equal(guest.world.smoke.length,1)
    assert.equal(guest.world.smoke[0],guest.environmentFx.sites.find(s=>s.kind==='smoke'))
    assert(!sight(guest))
    const sites=guest.environmentFx.sites
    assert.equal(sites.find(s=>s.kind==='wreck').vehicle,0)
    assert.deepEqual(sites.find(s=>s.kind==='structure').normal,fire.normal)
    assert(!sites.some(s=>s.secondary))
  }
  // Only the host schedules a secondary. Bravo receives the transient event.
  advanceSites(fx,6,host)
  const cookoffs=host.events.filter(e=>e.type==='cookoff')
  assert.equal(cookoffs.length,1)
  const online=new Online({sim:guest})
  online.receiveEvent(cookoffs[0])
  assert.equal(guest.events.filter(e=>e.type==='cookoff').length,1)
  assert(replica.accept(wire(host)))
  assert.equal(guest.world.smoke.length,0)
  assert.equal(guest.environmentFx.sites.length,3)
  assert(sight(host)&&sight(guest))
})

test('missing legacy sites and empty arrays clear stale smoke and restore vision on rejoin',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(guest),legacy=wire(host)
  assert(!Object.hasOwn(legacy,'sites'))
  blast(host)
  advanceSites(host.environmentFx,1,host)
  for(const packet of [legacy,{...legacy,sites:[]}]){
    assert(replica.accept(wire(host)))
    assert(!sight(guest))
    assert(replica.accept(packet))
    assert(sight(guest))
    assert.equal(guest.environmentFx.sites.length,0)
    assert.equal(guest.world.smoke.length,0)
  }
})

test('a full relay packet drops decorative rows first and preserves all six active sight blockers',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const fx=host.environmentFx,online=new Online({sim:host}),replica=new Replica(guest)
  const packets=[]
  online.partner={open:true,send:text=>packets.push(text)}
  online.ack=0
  // Reserve room for a dense mission's orders and reports without depending
  // on the particular route encoding or the current map's vehicle counts.
  host.stats.padding='x'.repeat(15490-JSON.stringify(snapshot(host,0)).length)
  for(const kind of ['smoke','structure','wreck','flare']){
    for(let i=0;i<6;i++)placeSite(fx,'environment.'+kind,{x:8*i,y:0,z:0})
  }
  advanceSites(fx,1,host)
  assert.equal(fx.sites.length,15)
  assert(JSON.stringify(snapshot(host,0)).length>15900)
  online.sendState()
  assert.equal(packets.length,1)
  assert(Buffer.byteLength(packets[0])<=15900)
  assert(replica.accept(JSON.parse(packets[0])))
  assert.equal(guest.environmentFx.sites.length,6)
  assert.equal(guest.world.smoke.length,6)
  assert(!sight(guest))
  delete host.stats.padding
  online.sendState()
  assert(replica.accept(JSON.parse(packets[1])))
  assert.equal(guest.environmentFx.sites.length,15)
  assert.equal(guest.world.smoke.length,6)
})

test('invalid site rows reject the entire state before moving soldiers or changing smoke',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(guest)
  blast(host)
  advanceSites(host.environmentFx,1,host)
  const previous=wire(host)
  assert(replica.accept(previous))
  const soldier=guest.players[1],hp=soldier.hp
  host.players[1].hp-=18
  host.time=17
  host.wind=windFor(30,2)
  const packet=wire(host),row=packet.sites[0]
  const fields=[[0,-1],[0,4],[1,999999],[2,-50001],[3,null],[4,-1],[4,row[5]+1],
    [5,24001],[6,0],[6,65536],[7,9],[8,4501],[9,0],[10,.5],[11,'1']]
  const invalid=[null,{},[null],[row.slice(1)],[row,row],[Object.assign([...row],{10:1,11:1})],
    Array.from({length:7},(_,i)=>Object.assign([...row],{6:i+1})),
    ...fields.map(([i,v])=>[Object.assign([...row],{[i]:v})])]
  for(const sites of invalid){
    assert.equal(replica.accept({...packet,sites}),false,JSON.stringify(sites))
    assert.equal(guest.time,0)
    assert.equal(soldier.hp,hp)
    assert.deepEqual(packSites(guest.environmentFx),previous.sites)
    assert(!sight(guest))
  }
  assert(replica.accept(packet))
  assert.equal(guest.time,17)
  assert.equal(soldier.hp,hp-18)
})

test('solo stage retry reconnects sight to the copied smoke and replays a pending cook-off once',()=>{
  const map=cooperativeMap(),stages=map.operations[1].stages
  stages.push({...structuredClone(stages[0]),name:'Hold the crossing'})
  const sim=new Mission(map,{night:true})
  sim.wind=windFor(4,2)
  // This plan saves its first stage at six seconds. Ignite just before it.
  for(let i=0;i<150;i++)sim.step(1/30)
  blast(sim)
  for(let i=0;i<31;i++)sim.step(1/30)
  assert.equal(sim.operation.stage,1)
  const saved=sim.checkpoint.state.environmentFx
  assert(saved.sites.some(s=>s.secondary))
  const initial=structuredClone(saved)
  for(let i=0;i<2;i++){
    const old=sim.environmentFx
    advanceSites(old,181,sim)
    sim.wind=windFor(30,2)
    assert(sight(sim))
    assert.equal(sim.events.filter(e=>e.type==='cookoff').length,1)
    sim.status='lost'
    assert(retryStage(sim))
    assert.deepEqual(sim.environmentFx,initial)
    assert.notEqual(sim.environmentFx,old)
    assert.notEqual(sim.world.smoke,saved.smoke)
    assert.equal(sim.world.smoke,sim.environmentFx.smoke)
    assert.equal(sim.world.smoke[0],sim.environmentFx.sites.find(s=>s.kind==='smoke'))
    assert.equal(sim.world.smokeWind,sim.wind)
    assert.deepEqual(sim.wind,windFor(4,2))
    assert(!sight(sim))
    assert(!sim.events.some(e=>e.type==='cookoff'))
  }
  assert.deepEqual(saved,initial)
})
