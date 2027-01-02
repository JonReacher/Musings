import {guardMarker,identify,clearSync,updateSync,ageMarks} from '../src/sync.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {readFileSync} from 'node:fs'
import {Online,Replica,cleanCode,inviteCode,decodeInput,snapshot,transferLimit} from '../src/network.js'
import {openingVisibility} from '../src/ui.js'
import {Relay} from '../src/relay.js'
import {configureOperations,editableMap,environmentDefaults} from '../src/editor-state.js'
import {createOperation,createGoal,createPost,createStage,zone} from '../src/operation-plan.js'
import {theaterDefaults} from '../src/theater.js'
import {Mission,neutral,up} from '../src/sim.js'
import {BLEED_OUT,secondsLeft} from '../src/combat.js'
import {setSuppression,suppressPasses} from '../src/suppression.js'
import {sightAngles} from '../src/handling.js'
import {checkMission,defaultMap,emptyMap,dist,item,at,pos,MAX_GUARDS,LEGACY_ITEMS} from '../src/world.js'
import {MAX_STOPS} from '../src/orders.js'
import {KITS,weaponFor,seat} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'
import {toolPreview} from '../src/equipment.js'
import {cooperativeMap} from './network-operation.mjs'

// An in-memory, ordered transport exercises the same lobby, map, packet,
// prediction and simulation code as each remote WebRTC data channel.
const dt=1/30
const app=()=>({
  screen:'online',input:{heading(){}},history:[],settings:{},choice:0,
  start(map,side,coop,difficulty,squads,night,selection,fogOverride){
    this.side=side;this.sim=new Mission(checkMission(map),{coop,difficulty,squads,night,selection});this.screen='game'
    this.sim.fogOverride=fogOverride
  },
  show(name){this.screen=name},
  leave(){this.net.destroy();this.screen='menu';this.sim=null}
})
function create(t,role,localName,map=emptyMap(),squad){
  const client=new Online({...app(),squad})
  client.app.net=client
  Object.assign(client,{role,localName,peer:{destroy(){}},stage:role==='host'?'lobby':'joining'})
  if(role==='host')Object.assign(client,{code:inviteCode(),map})
  else client.ticket='0142'
  t.after(()=>client.destroy())
  return client
}
function join(t,host,name='Ash',squad){
  const guest=create(t,'guest',name,undefined,squad)
  guest.code=host.code
  const channels=[new EventEmitter(),new EventEmitter()]
  const queue=[]
  let opening=true
  channels.forEach((channel,i)=>{
    const other=channels[1-i]
    channel.packets=[]
    channel.send=data=>{
      if(!channel.open)return
      channel.packets.push(JSON.parse(data))
      if(opening)queue.push(()=>other.emit('data',data))
      else other.emit('data',data)
    }
    channel.close=()=>{
      if(!channel.open)return
      channel.open=other.open=false
      channel.emit('close')
      other.emit('close')
    }
    ;[host,guest][i].bind(channel)
  })
  for(const channel of channels)channel.open=true
  for(const channel of channels)channel.emit('open')
  opening=false
  for(const flush of queue)flush()
  return guest
}
function deploy(t,map,alpha,bravo,night=false){
  const host=create(t,'host','Birch',map,alpha),guest=join(t,host,'Ash',bravo)
  host.night=night
  host.accept()
  guest.setReady()
  host.start()
  assert(host.streaming&&guest.streaming)
  assert.equal(host.app.side,0);assert.equal(guest.app.side,1)
  return [host,guest]
}
function ticks(host,guest,count,remote=neutral()){
  for(let i=0;i<count;i++){
    guest.step(dt,remote)
    host.step(dt,neutral())
  }
}

function sightLines(){
  const m=emptyMap()
  m.initialRoe='return' // Reserve the exposed guards for Bravo's drill.
  Object.assign(at(m,'bravo'),pos(0,12))
  for(const x of [-9,-3,3,9])m.items.push(item('guard',x,-8))
  return m
}

test('co-op transfers a full-size painted and manually graded mission with room plans rebuilt locally',t=>{
  const cells=113**2
  const edits=Array.from({length:Math.ceil(cells/2)},(_,i)=>[i*2,-1234])
  const raw={...emptyMap(),version:2,landform:{size:224,base:'canyon',seed:443,relief:100,wallSmoothing:'strong',edits},
    terrainPaint:[[cells-2,1,'c']]}
  Object.assign(at(raw,'bravo'),pos(102,90))
  raw.items.push(item('casa',94,-72))
  while(raw.items.length<LEGACY_ITEMS){
    const i=raw.items.length
    raw.items.push(item('bush',-110.25+i%30,-110.25+Math.floor(i/30),0,1.23))
  }
  raw.roads.push(Array.from({length:240},(_,i)=>pos(127.25-i,-110.25)))
  const map=checkMission(raw),[host,guest]=deploy(t,map)
  const chunks=host.partner.packets.filter(p=>p.t==='chunk')
  assert(chunks.length>12&&chunks.length<=30)
  assert(chunks.every(p=>p.data.length<=5500))
  assert.deepEqual(JSON.parse(chunks.map(p=>p.data).join('')),raw)
  assert.deepEqual(guest.map,host.map)
  assert.notEqual(guest.map.rooms[0].plan,host.map.rooms[0].plan)
  assert.deepEqual(guest.map.rooms[0].plan,host.map.rooms[0].plan)
  for(const net of [host,guest]){
    const {world,players}=net.app.sim
    assert.equal(world.bound,112)
    assert.equal(players[1].x,102)
    assert.equal(world.height(-112,-112),Math.fround(-12.34))
    assert.equal(world.height(110,112),map.terrain.height(110,112))
  }
})

test('both co-op commanders can deploy at night and plan a route in the outer kilometre of a 2 km field',t=>{
  const raw={...emptyMap(),version:2,landform:{size:2000,base:'flat',seed:123,relief:100,wallSmoothing:'off'},
    terrainPaint:[[1001**2-1,1,'c']]}
  Object.assign(at(raw,'bravo'),pos(998.25,-994.5))
  const [host,guest]=deploy(t,checkMission(raw),undefined,undefined,true)
  guest.command('order',[0,'route',pos(953,-971)])
  host.sendState()
  for(const net of [host,guest]){
    const {world,players,teams}=net.app.sim
    assert.equal(net.app.sim.night,true)
    assert.equal(world.bound,1000)
    assert.equal(players[1].x,998.25)
    assert.equal(players[1].z,-994.5)
    assert.equal(teams[1][0].draft[0].x,953)
    assert.equal(teams[1][0].draft[0].z,-971)
    assert(world.height(1000,1000)>10)
  }
})

test('co-op reserves the larger manifest for terrain missions and rejects incompatible transfers',t=>{
  const host=create(t,'host','Birch'),guest=join(t,host)
  const request=guest.partner.packets.find(p=>p.t==='ask')
  assert.equal(request.landform,2)
  host.accept()
  const manifest={...host.partner.packets.find(p=>p.t==='manifest'),id:host.revision+1}
  guest.manifest({...manifest,parts:13})
  assert(!guest.transit)
  guest.manifest({...manifest,landform:true,parts:31})
  assert(!guest.transit)
  guest.manifest({...manifest,landform:true})
  assert(guest.transit)
  guest.receiveMap({id:manifest.id,i:0,data:JSON.stringify(emptyMap())})
  assert.match(guest.lastError,/invalid mission/)
  // Simulate guests from before terrain support and from the first
  // terrain release, which advertised boolean true for one-cell walls.
  for(const landform of [undefined,true]){
    const h=create(t,'host','Birch',{...emptyMap(),version:2,landform:{size:160,base:'canyon',seed:443,relief:100}})
    const previous=new EventEmitter(),packets=[]
    Object.assign(previous,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(previous)
    previous.emit('data',JSON.stringify({...request,landform}))
    assert.equal(h.pending,previous)
    h.accept()
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
  const hugeHost=create(t,'host','Birch',{...emptyMap(),version:2,padding:' '.repeat(165000)})
  join(t,hugeHost)
  hugeHost.accept()
  assert.match(hugeHost.lastError,/too large for co-op/)
})

test('new landforms and water share the same bed on both peers and refuse pre-landscape guests',t=>{
  for(const base of ['valley','foothills','rolling']){
    const w={kind:'lake',x:52,z:-30,level:4,radius:20,seed:74}
    const landform={size:224,seed:93,base,relief:100,...(base==='rolling'?{waterBodies:[w]}:{})}
    const map=checkMission({...emptyMap(),version:2,landform})
    const [host,guest]=deploy(t,map)
    const ask=guest.partner.packets.find(p=>p.t==='ask')
    assert.equal(ask.landscape,1)
    for(const [x,z] of [[0,2],[52,-30],[55,-17],[66,90]])
      assert.equal(host.app.sim.world.height(x,z),guest.app.sim.world.height(x,z))
    if(base==='rolling')assert.ok(guest.app.sim.world.height(w.x,w.z)<w.level)
    const h=create(t,'host','Birch',map),earlier=new EventEmitter(),packets=[]
    Object.assign(earlier,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(earlier)
    earlier.emit('data',JSON.stringify({...ask,landscape:undefined}))
    h.accept()
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
})

test('v3 co-op transmits authored settings, separates the host time override and omits author notes',t=>{
  const environment={...environmentDefaults,time:'night',sky:'desert',visibility:83,fixtures:false}
  for(const terrain of [{},{landform:{size:192,base:'flat',seed:9,relief:100}}]){
    const map=editableMap({...emptyMap(),version:3,...terrain,environment:{...environment,notes:'a'.repeat(170000)}})
    while(map.items.length<2000)map.items.push(item('bush',-73+map.items.length%145,72))
    assert.equal(transferLimit(map),165000)
    const host=create(t,'host','Birch',map),guest=join(t,host)
    host.selectTime()
    assert.equal(host.night,true)
    host.accept()
    assert.equal(guest.night,true)
    assert.deepEqual(guest.map.environment,environment)
    const manifest=host.partner.packets.find(p=>p.t==='manifest')
    assert.equal(manifest.environment,true)
    assert.equal(manifest.landform,!!terrain.landform)
    assert(manifest.parts>12&&manifest.parts<=30)
    host.app.night=false
    host.selectTime()
    host.offerMap()
    assert.equal(guest.night,false)
    guest.setReady()
    host.start()
    for(const n of [host,guest]){
      assert.equal(n.app.sim.night,false)
      assert.deepEqual(n.app.sim.map.environment,environment)
      assert.equal(n.app.sim.world.bound,terrain.landform?96:80)
    }
  }
})

test('fog is a host deployment choice on legacy maps, including Ready, restart and rejoin',t=>{
  const host=create(t,'host','Birch'),guest=join(t,host)
  host.accept()
  guest.setReady()
  assert(!guest.setFog(65))
  for(const invalid of ['65',true,{},25,101,-1,undefined])assert(!host.setFog(invalid))
  assert(host.ready)
  assert(host.setFog(120))
  assert(!host.ready&&!guest.ready)
  assert.equal(guest.fogOverride,120)
  assert(host.setFog(null))
  assert.equal(guest.fogOverride,null)
  assert(host.setFog(220))
  guest.setReady();host.start();host.restart()
  for(const net of [host,guest]){
    assert.equal(net.app.sim.fogOverride,220)
    assert.equal(net.map.version,1)
    assert(!net.map.environment)
  }
  guest.destroy()
  assert(host.suspended&&!host.setFog(65))
  const replacement=join(t,host)
  host.accept();replacement.setReady();host.start()
  assert.equal(replacement.app.sim.fogOverride,220)
})

test('fog overrides preserve authored operation weather and reset when switching scenarios',t=>{
  const map=cooperativeMap()
  map.operations[0].stages[0].visibility=81
  const host=create(t,'host','Birch',map),guest=join(t,host)
  host.accept()
  host.setOperation({index:1,seed:42})
  assert.equal(openingVisibility(guest.preview),81)
  host.setFog(0)
  host.setOperation({index:1,seed:43})
  assert.equal(guest.fogOverride,0)
  assert.equal(openingVisibility(guest.preview,guest.fogOverride),0)
  host.setOperation({index:0,seed:43})
  assert.equal(guest.fogOverride,null)
  host.setOperation({index:1,seed:42})
  host.setFog(0)
  guest.setReady();host.start()
  for(const net of [host,guest]){
    assert.equal(net.app.sim.fogOverride,0)
    assert.equal(net.app.sim.operation.visibility,81)
    assert.equal(net.app.sim.map.environment.visibility,135)
  }
})

test('invalid fog manifests fail closed and legacy guests require the original weather',t=>{
  const host=create(t,'host','Birch'),guest=join(t,host)
  host.accept()
  const manifest=host.partner.packets.find(p=>p.t==='manifest')
  assert(!Object.hasOwn(manifest,'fog'))
  guest.manifest({...manifest,id:manifest.id+1,fog:'120'})
  assert.match(guest.lastError,/invalid fog/)
  const other=create(t,'host','Birch')
  join(t,other)
  const channel=other.pending
  assert(channel.fog)
  channel.fog=false
  other.setFog(120)
  other.accept()
  assert.deepEqual(channel.packets,[{t:'refuse',reason:'version'}])
})

test('environment and terrain capabilities are independent and must agree with the payload',t=>{
  const v3={...emptyMap(),version:3,environment:environmentDefaults}
  const v4={...v3,version:4,theater:theaterDefaults}
  const generated={...v3,landform:{size:160,base:'flat',seed:9,relief:100}}
  const host=create(t,'host','Birch',v3),guest=join(t,host)
  const request=guest.partner.packets.find(p=>p.t==='ask')
  assert.equal(request.environment,1)
  assert.equal(request.theater,1)
  host.accept()
  const manifest=host.partner.packets.find(p=>p.t==='manifest')
  for(const [map,capability,allowed] of [
    [emptyMap(),{environment:undefined},true],
    [{...generated,version:2},{environment:undefined},true],
    [v3,{environment:undefined},false],[v3,{environment:true},false],
    [v3,{landform:undefined},true],[generated,{landform:undefined},false],
    [v3,{theater:undefined},true],[v4,{theater:undefined},false],[v4,{theater:true},false],
    [v4,{theater:1},true],[v4,{environment:undefined},false],
    [{...v4,landform:generated.landform},{landform:undefined},false]
  ]){
    const h=create(t,'host','Birch',checkMission(map)),channel=new EventEmitter(),packets=[]
    Object.assign(channel,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(channel)
    channel.emit('data',JSON.stringify({...request,...capability}))
    h.accept()
    if(allowed)assert.equal(packets[0].t,'manifest')
    else assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
  for(const [environment,payload,theater=false] of [[true,emptyMap()],[false,v3],[true,generated],
    [true,v4],[true,v3,true],[true,{...v4,theater:{...theaterDefaults,roads:'lava'}},true],
    [true,{...v3,environment:{...environmentDefaults,visibility:-1}}]]){
    const g=create(t,'guest','Ash')
    g.manifest({...manifest,parts:31})
    assert(!g.transit)
    g.manifest({...manifest,environment,theater})
    g.receiveMap({id:manifest.id,i:0,data:JSON.stringify(payload)})
    assert.match(g.lastError,/invalid mission/)
    assert.equal(g.map,null)
  }
})

test('scenery beyond 640 requires a capable guest and travels in normal mission chunks',t=>{
  const map=emptyMap()
  while(map.items.length<LEGACY_ITEMS+250)map.items.push(item('bush',-65+map.items.length%110,71))
  const [host,guest]=deploy(t,checkMission(map))
  assert.deepEqual(guest.app.sim.map.items,host.app.sim.map.items)
  const request=guest.partner.packets.find(p=>p.t==='ask')
  assert.equal(request.population,1)
  for(const count of [LEGACY_ITEMS,LEGACY_ITEMS+1]){
    const h=create(t,'host','Birch',{...map,items:map.items.slice(0,count)})
    const previous=new EventEmitter(),packets=[]
    Object.assign(previous,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(previous)
    previous.emit('data',JSON.stringify({...request,population:undefined}))
    h.accept()
    if(count===LEGACY_ITEMS)assert.equal(packets[0].t,'manifest')
    else assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
})

test('the squad protocol rejects older clients before sharing a map or loadout',t=>{
  const h=create(t,'host','Birch')
  for(const v of [3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]){
    const previous=new EventEmitter(),packets=[]
    Object.assign(previous,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(previous)
    previous.emit('data',JSON.stringify({t:'ask',v,who:'Ash',ticket:'1000'}))
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
    assert(!h.pending&&!h.approved)
  }
})

const five=kit=>Array(5).fill(kit)
// Hold ordered messages in flight so both commanders can edit independently.
function delay(channel){
  const publish=channel.send,queued=[]
  channel.send=raw=>queued.push(raw)
  return ()=>{
    channel.send=publish
    for(const message of queued)publish(message)
  }
}

test('approved commanders exchange saved five-slot profiles, including duplicates, without a new map transfer',t=>{
  const h=create(t,'host','Birch',emptyMap(),five('support'))
  h.editing=true
  const g=join(t,h,'Ash',five('recon'))
  assert(!h.editing&&h.pending)
  assert(!g.setSquad(five('support')))
  assert(h.setSquad(five('miner')))
  assert.deepEqual(h.pending.packets,[])
  assert.equal(h.squads[1],null)
  h.accept()
  assert.deepEqual(h.squads,[five('miner'),five('recon')])
  assert.deepEqual(h.squads,g.squads)
  const start=h.partner.packets.length
  g.setReady()
  assert(!h.setSquad(five('miner')))
  assert(h.ready&&g.ready)
  const alpha=['support','miner','engineer','grenadier','recon']
  const bravo=five('support')
  h.editing=g.editing=true
  const flushA=delay(h.partner),flushB=delay(g.partner)
  assert(g.setSquad(bravo));assert(h.setSquad(alpha))
  assert(!h.ready&&!g.ready)
  flushB();flushA()
  for(const n of [h,g]){
    assert(n.editing)
    assert.deepEqual(n.squads,[alpha,bravo])
    assert(!n.ready)
  }
  assert.deepEqual(h.partner.packets.slice(start).map(p=>p.t),['squad'])
  alpha[0]='rifleman';bravo[0]='rifleman'
  assert.equal(h.squads[0][0],'support')
  assert.equal(g.squads[1][0],'support')
  g.setReady()
  h.setSquad(five('grenadier'))
  assert(!h.ready&&!g.ready)
  g.setReady()
  g.setSquad(five('engineer'))
  assert(!h.ready&&!g.ready)
  h.start()
  assert(!h.connected&&!g.connected)
})

test('a partner can follow the active slot without resetting Ready or changing either squad',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  const publish=(slot,id=h.revision)=>g.partner.send(JSON.stringify({t:'selecting',id,slot}))
  publish(4)
  assert.equal(h.partnerSlot,-1)
  h.accept()
  g.setReady()
  const rosters=structuredClone(h.squads)
  g.app.setup={slot:2,highlight(){}}
  g.editing=true;g.publishSlot()
  assert.equal(h.partnerSlot,2)
  for(const slot of [3,4,5,-2,1.5,'1',null,[]])publish(slot)
  publish(1,h.revision-1)
  assert.equal(h.partnerSlot,2)
  g.back()
  assert.equal(h.partnerSlot,-1)
  assert(h.ready&&g.ready)
  assert.deepEqual(h.squads,rosters)
  h.start()
  publish(1)
  assert.equal(h.partnerSlot,-1)
})

test('a map transfer cannot leave the host watching a closed guest setup',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  h.accept()
  g.app.setup={slot:1,highlight(){}}
  g.editing=true;g.publishSlot()
  assert.equal(h.partnerSlot,1)
  h.offerMap()
  assert.equal(h.partnerSlot,1)
  const finishTransfer=delay(h.partner)
  h.offerMap()
  g.back() // This close belongs to the previous revision.
  finishTransfer()
  assert(!g.editing)
  assert.equal(h.partnerSlot,-1)
})

test('invalid, stale and pre-approval squad messages cannot take another seat or enable Deploy',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  const send=fields=>g.partner.send(JSON.stringify({t:'squad',id:h.revision,seq:99,kits:five('miner'),...fields}))
  send()
  assert.equal(h.squads[1],null)
  h.accept()
  const previous=g.partner.packets.at(-1)
  g.setSquad(five('support'))
  g.setReady()
  const ready=g.partner.packets.at(-1)
  for(const kits of [null,['support'],[...five('miner'),'support'],five(1),five('constructor'),five(['recon']),five('__proto__')]){
    send({kits})
    assert(!h.setSquad(kits))
  }
  send(previous);send({seq:2.5});send({id:h.revision-1})
  assert(h.ready)
  assert.deepEqual(h.squads,[five('rifleman'),five('support')])
  send({side:0})
  assert.deepEqual(h.squads,[five('rifleman'),five('miner')])
  send(ready)
  assert(!h.ready)
})

test('a Ready or a map transfer crossing an edit preserves the latest pair of lineups',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  h.accept()
  const flushGuest=delay(g.partner)
  g.setReady()
  h.setSquad(five('support'))
  flushGuest()
  assert(!h.ready&&!g.ready)
  const flushMap=delay(h.partner)
  h.map=defaultMap();h.offerMap()
  g.setSquad(five('engineer'))
  h.setSquad(five('miner'))
  flushMap()
  assert(!h.ready&&!g.ready)
  assert.deepEqual(h.squads,[five('miner'),five('engineer')])
  assert.deepEqual(g.squads,h.squads)
  g.setReady()
  assert(h.ready&&g.ready)
})

test('rapid edits crossing Deploy cancel stale starts in either direction, even after another Ready',t=>{
  for(const guestFirst of [true,false]){
    const h=create(t,'host','Birch'),g=join(t,h)
    h.accept();g.setReady()
    const flushHost=delay(h.partner),flushGuest=delay(g.partner)
    h.start()
    // Bravo can still be looking at the editor when Deploy is in flight.
    g.editing=true
    assert(g.ready)
    for(const kit of ['miner','support','engineer','grenadier','rifleman','recon']){
      assert(g.setSquad(five(kit)))
      assert(!g.ready)
    }
    g.back();g.setReady()
    assert(h.ready&&g.ready)
    h.step(dt,neutral())
    assert(!h.streaming&&!g.streaming)
    if(guestFirst){flushGuest();flushHost()}
    else{flushHost();flushGuest()}
    for(const n of [h,g]){
      assert.equal(n.stage,'lobby')
      assert(!n.ready&&!n.connected&&!n.app.waiting&&!n.app.sim)
      assert.deepEqual(n.squads[1],five('recon'))
    }
    // Looking at a squad without changing a slot keeps Ready intact.
    g.setReady();g.editing=true
    h.start()
    for(const n of [h,g]){
      assert(n.streaming&&!n.editing)
      assert.deepEqual(n.app.sim.rosters[1].map(u=>u.kit),Array(3).fill('recon'))
    }
  }
})

test('a disconnect during an unconfirmed deploy cannot lock a stale squad into the next invitation',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  h.accept();g.setReady()
  delay(h.partner);delay(g.partner)
  g.editing=true
  g.setSquad(five('support'))
  h.start()
  const session=h.session
  h.receive(h.partner,{t:'loaded',id:g.revision,session,a:g.edits[0],b:g.edits[1]})
  h.restart()
  assert.equal(h.session,session)
  assert(!h.streaming)
  g.destroy()
  assert(!h.suspended&&!h.connected&&!h.app.sim)
  assert.equal(h.squads[1],null)
  const replacement=join(t,h,'Beech',five('grenadier'))
  h.accept();replacement.setReady();h.start()
  for(const n of [h,replacement]){
    assert(n.streaming)
    assert.deepEqual(n.app.sim.rosters[1].map(u=>u.kit),Array(3).fill('grenadier'))
  }
})

test('the final MP7 round makes one sound even when the acknowledgement precedes the ammo snapshot',t=>{
  const [h,g]=deploy(t,emptyMap(),undefined,five('engineer'))
  const p=g.app.sim.players[1],trigger={...neutral(),fire:true,pitch:.3}
  p.ammo=h.app.sim.players[1].ammo=1
  const heard=()=>g.app.sim.events.filter(e=>e.type==='shot'&&e.id===p.id)
  for(let i=0;i<4;i++)g.step(dt,trigger)
  assert.equal(heard().length,1)
  assert(heard()[0].predicted)
  h.step(dt,neutral())
  assert.equal(g.replica.predictedShots.length,0)
  assert.equal(p.ammo,1)
  for(let i=0;i<4;i++)g.step(dt,trigger)
  assert.equal(heard().length,1)
  h.sendState()
  assert.equal(p.ammo,0)
  assert(p.reload>0)
})

test('only Bravo receives its own near miss, valid mine cues and material contacts',t=>{
  const [h,g]=deploy(t,emptyMap(),five('miner'))
  const sim=h.app.sim,{id}=sim.players[1],mine=sim.players[0].id
  const position={x:3,y:1,z:2},pass={side:1,id,weight:.5,...position}
  sim.emit('pass',pass)
  sim.emit('pass',{...pass,side:0,id:mine})
  sim.emit('armed',{id:mine,...position})
  sim.emit('impact',{id:mine,solid:true,material:'metal',start:position,end:position})
  const events=g.app.sim.events
  events.length=0
  h.flushEvents();h.flushEvents()
  assert.deepEqual(events.map(e=>e.type),['pass','armed','impact'])
  assert.equal(events[0].weight,.5)
  assert.equal(events.at(-1).material,'metal')
  for(const e of [{type:'pass',...pass,x:Infinity},{type:'pass',...pass,id:mine},
    {type:'pass',...pass,weight:2},{type:'pass',...pass,weight:'1'},
    {type:'armed',id,...position},{type:'armed',id:mine,...position,y:null},
    {type:'impact',id,start:position,end:position,material:{}},{type:'impact',id,start:position,end:{}},
    {type:'shot',id,start:{},yaw:0},{type:'shot',id,start:position,yaw:NaN}])
    g.receiveEvent(e)
  assert.equal(events.length,3)
})

test('every guest primary uses the same cooldown and magazine on both peers, including prediction',t=>{
  for(const kit of ['rifleman','support','recon','engineer']){
    const [h,g]=deploy(t,emptyMap(),undefined,five(kit))
    const leader=h.app.sim.players[1],gun=weaponFor(leader)
    const period=Math.ceil(gun.cool/dt)
    // Press three times, including the earliest legal second and third shots.
    const frames=(gun.automatic?Math.ceil(2*gun.cool/dt-1e-8):2*period)+1
    ticks(h,g,frames,{...neutral(),fire:true,pitch:.55})
    h.sendState()
    for(const n of [h,g]){
      const s=n.app.sim,p=s.players[1]
      assert.equal(p.kit,kit)
      assert.equal(p.ammo,gun.mag-3,gun.name)
      assert.equal(p.reserve,gun.reserve)
      assert.equal(s.stats.shots,3,gun.name)
      const shots=s.events.filter(e=>e.type==='shot'&&e.id===p.id)
      assert.equal(shots.length,3,gun.name)
      if(n===g)assert(shots.every(e=>e.predicted),gun.name)
    }
    g.command('reload',[])
    h.sendState()
    assert.equal(g.app.sim.players[1].reload,gun.reload)
    ticks(h,g,Math.ceil(gun.reload/dt)+2)
    h.sendState()
    for(const n of [h,g]){
      assert.equal(n.app.sim.players[1].ammo,gun.mag)
      assert.equal(n.app.sim.players[1].reserve,gun.reserve-3)
    }
  }
})

test('a fresh guest trigger after a pistol draw is timed against the correct weapon',t=>{
  const tap={...neutral(),fire:true,pitch:.55}
  for(const rifle of [ARMORY.m107,ARMORY.mk22]){
    const [h,g]=deploy(t,emptyMap(),undefined,five(seat(KITS.recon,rifle)))
    g.command('swap',[]);ticks(h,g,10)
    ticks(h,g,1,tap)
    g.command('swap',[]);ticks(h,g,11)
    assert.equal(h.app.sim.players[1].cool,0)
    ticks(h,g,1,tap);ticks(h,g,1)
    for(const {app:{sim}} of [h,g]){
      const p=sim.players[1]
      assert.equal(p.ammo,rifle.mag-1)
      assert.equal(p.stowed,p.sidearm.mag-1)
      assert.equal(sim.events.filter(e=>e.type==='shot'&&e.id===p.id).length,2)
    }
  }
})

test('a guest weapon draw preserves pending steps and look direction on the same soldier',()=>{
  const host=new Mission(emptyMap(),{coop:true}),copy=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(copy),p=copy.players[1]
  assert(replica.accept(snapshot(host,0)))
  for(let i=0;i<7;i++)replica.predict({...neutral(),z:1,yaw:.37,pitch:.22},dt)
  const pose=()=>[p.x,p.z,p.yaw,p.pitch]
  const before=pose()
  assert(host.swapWeapon(1))
  assert(replica.accept(snapshot(host,0)))
  assert(p.drawn)
  assert.deepEqual(pose(),before)
  assert.equal(replica.pending.length,7)
})

test('an unconfirmed pistol draw cannot turn a held trigger into automatic fire or phantom reports',t=>{
  const [h,g]=deploy(t),tap={...neutral(),fire:true,pitch:.55}
  const release=delay(h.partner)
  g.command('swap',[])
  ticks(h,g,13,tap) // Press before the pistol is ready, then hold.
  assert.equal(h.app.sim.stats.shots,0)
  assert(!g.app.sim.events.some(e=>e.type==='shot'))
  ticks(h,g,1)
  ticks(h,g,13,tap) // A fresh press is valid even before the draw is confirmed.
  assert.equal(h.app.sim.stats.shots,1)
  release()
  ticks(h,g,10,tap)
  for(const {app:{sim}} of [h,g]){
    const p=sim.players[1]
    assert(p.drawn)
    assert.equal(p.ammo,p.sidearm.mag-1)
    assert.equal(sim.events.filter(e=>e.type==='shot'&&e.id===p.id).length,1)
  }
  ticks(h,g,1)
  g.step(dt,tap)
  assert(g.app.sim.events.some(e=>e.type==='shot'&&e.predicted))
})

test('rejected swaps while treating a casualty or downed restore prediction even under throttling',t=>{
  const [h,g]=deploy(t),sim=h.app.sim,p=sim.players[1],patient=sim.squads[0][0]
  sim.order(0,0,'hold')
  Object.assign(patient,{x:p.x,z:p.z-1})
  sim.damage(p,patient,60)
  const aid={...neutral(),revive:patient.id}
  ticks(h,g,4,aid)
  assert.equal(patient.reviver,p.id)
  g.partner.dataChannel={bufferedAmount:41000}
  g.command('swap',[]);ticks(h,g,2,aid)
  assert.equal(patient.reviver,p.id)
  assert(!p.drawn&&!g.replica.swapSeq)
  sim.damage(patient,p,60)
  h.sendState()
  g.command('swap',[]);ticks(h,g,2)
  assert(!p.hp&&!p.drawn&&!g.replica.swapSeq)
  const medic=sim.squads[1][0]
  Object.assign(medic,{x:p.x+1,z:p.z})
  assert(sim.treat(medic,p,5))
  ticks(h,g,18)
  g.step(dt,{...neutral(),pitch:.55,fire:true})
  assert(g.app.sim.events.some(e=>e.type==='shot'&&e.predicted))
})

test('compressed burst taps respect the entire burst and recovery without losing a legal shot',t=>{
  const tap={...neutral(),pitch:.55,fire:true}
  for(const gap of [13,14]){
    const [h,g]=deploy(t,emptyMap(),undefined,five(seat(KITS.rifleman,ARMORY.m16)))
    g.partner.dataChannel={bufferedAmount:41000}
    g.step(dt,tap)
    for(let j=1;j<gap;j++)g.step(dt,neutral())
    g.step(dt,tap)
    const frames=[]
    for(let j=0;j<26;j++){
      h.step(dt,neutral())
      if(h.app.sim.stats.shots>frames.length)frames.push(j)
    }
    assert.deepEqual(frames,gap===13?[0,3,6]:[0,3,6,14,17,20])
    for(const {app:{sim}} of [h,g]){
      const p=sim.players[1]
      assert.equal(p.ammo,p.primary.mag-frames.length)
      assert.equal(sim.events.filter(e=>e.type==='shot'&&e.id===p.id).length,frames.length)
    }
  }
})

test('the trailing rounds of a burst cannot release a newer ID or affect the other soldier’s rule',t=>{
  const [h,g]=deploy(t,sightLines(),undefined,five(seat(KITS.rifleman,ARMORY.m16)))
  const {x,z,id}=h.app.sim.guards[0],tap={...neutral(),pitch:.55,fire:true}
  g.step(dt,tap)
  g.command('identify',[1,'identify',{id,x,z}])
  g.command('order',[2,'silent'])
  ticks(h,g,16)
  for(const {app:{sim}} of [h,g]){
    assert.equal(sim.stats.shots,3)
    assert.deepEqual(sim.sync[1].assignments,[1,0])
    assert.equal(sim.teams[1][1].roe,'hold')
    assert(!sim.events.some(e=>e.type==='shot'&&sim.units[e.id].role==='ally'))
  }
  ticks(h,g,1,tap);ticks(h,g,3)
  for(const {app:{sim}} of [h,g]){
    assert.equal(sim.sync[1].targets.length,0)
    assert.equal(sim.teams[1][1].roe,'hold')
    assert.deepEqual(sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].role==='ally').map(e=>e.id),[sim.squads[1][0].id])
  }
})

test('an ally reacquires the same target after drawing a backup pistol on both peers',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim
  const a=sim.squads[1][0],target=sim.guards[0]
  Object.assign(a,{x:target.x,z:target.z+9,yaw:0,ammo:0,reserve:0,aim:true,aimTarget:target.id})
  sim.engage(a,target,dt)
  assert(a.drawn&&!a.aim)
  sim.engage(a,target,dt)
  assert(a.settle>0)
  h.sendState()
  for(const {app:{sim:s}} of [h,g]){
    const ally=s.units[a.id]
    assert(ally.drawn&&ally.aim)
    assert.equal(ally.ammo,ally.sidearm.mag)
  }
})

test('a support soldier resupplies an exhausted stowed rifle across squads',t=>{
  const [h,g]=deploy(t,emptyMap(),['rifleman','support','rifleman','rifleman','rifleman'])
  const sim=h.app.sim
  sim.order(0,0,'hold')
  Object.assign(sim.players[1],{x:0,z:1,ammo:0,reserve:0})
  Object.assign(sim.squads[0][0],{x:0,z:2})
  g.command('swap',[]);ticks(h,g,6)
  for(const {app:{sim:s}} of [h,g]){
    const p=s.players[1]
    assert(p.drawn)
    assert.equal(p.spare,p.primary.mag*3)
    assert.equal(p.reserve,p.sidearm.reserve)
    assert.equal(s.stats.roundsShared,p.spare)
    assert.equal(s.squads[0][0].charges,KITS.support.charges-1)
  }
})

test('compressed guest trigger taps use the current kit’s cooldown, even across a scanner action',t=>{
  const shot={...neutral(),fire:true,pitch:.65}
  for(const kit of ['support','recon','engineer']){
    const [h,g]=deploy(t,sightLines(),undefined,five(kit)),sim=h.app.sim,p=sim.players[1]
    const period=Math.ceil(weaponFor(p).cool/dt)
    // Two legal shots reach the host together while movement is throttled.
    g.partner.dataChannel={bufferedAmount:41000}
    g.step(dt,shot)
    for(let i=1;i<period;i++)g.step(dt,neutral())
    g.step(dt,shot)
    for(let i=0;i<period;i++)h.step(dt,neutral())
    assert.equal(sim.stats.shots,1)
    h.step(dt,neutral())
    assert.equal(sim.stats.shots,2,kit)
    if(kit!=='recon')continue
    ticks(h,g,period)
    assert(sim.guards.every(guard=>!guard.tagged&&!guard.known))
    g.command('tool',[0,0])
    h.step(dt,neutral()) // The tool flushes the latest throttled pose first.
    assert.equal(p.charges,KITS.recon.charges-1)
    assert(sim.guards.some(guard=>guard.tagged>0))
    // The previous shot has cooled. This new lockout belongs to the scope.
    h.sendState();ticks(h,g,1,shot);ticks(h,g,15)
    assert.equal(sim.stats.shots,2,'A tap during the scan must not fire after it ends')
  }
})

function wallAndTruck(){
  const map=emptyMap()
  Object.assign(at(map,'bravo'),pos(0,10))
  Object.assign(at(map,'prisoner'),pos(40,-25))
  map.items.push(item('wall',0,8),item('truck',0,-8))
  return map
}

test('Bravo can stand and launch over a wall before the next host step, even under congestion',t=>{
  for(const congested of [false,true]){
    const [h,g]=deploy(t,wallAndTruck(),undefined,five('engineer')),s=h.app.sim,copy=g.app.sim
    const p=s.players[1],start=p.hp,aim=[0,-.018]
    p.crouch=true;h.sendState()
    assert(toolPreview(copy,copy.players[1],...aim).warning)
    g.partner.dataChannel={bufferedAmount:congested?41000:0}
    g.step(dt,{...neutral(),pitch:aim[1]})
    const preview=toolPreview(copy,copy.players[1],...aim)
    assert(!preview.warning&&preview.range>14)
    g.command('tool',aim)
    g.command('order',[1,'hold'])
    assert.equal(s.shells.length,0)
    assert.equal(s.teams[1][0].mode,'follow')
    // Force both the receive and simulation queues to shed movement.
    g.partner.dataChannel.bufferedAmount=0
    for(let i=0;i<22;i++)g.step(dt,{...neutral(),crouch:true})
    h.step(dt,neutral())
    assert(!p.crouch)
    assert.equal(s.teams[1][0].mode,'hold')
    assert.equal(s.shells.length,1)
    for(let i=0;i<13;i++)h.step(dt,neutral())
    for(const sim of [s,copy]){
      assert.equal(sim.players[1].hp,start)
      assert.equal(sim.players[1].charges,1)
      assert.equal(sim.vehicles[0].integrity,0)
      assert.deepEqual(sim.events.filter(e=>e.type==='blast').map(e=>e.kind),['truck'])
    }
  }
})

test('a saturated queue rejects a tool whose stance was dropped, then accepts a fresh sample',t=>{
  const [h,g]=deploy(t,wallAndTruck(),undefined,five('engineer')),s=h.app.sim
  const p=s.players[1]
  // Unusable commands still occupy ordered slots until the host checks them.
  for(let i=0;i<12;i++){
    g.step(dt,{...neutral(),crouch:true})
    g.command('tool',[0,null])
  }
  g.step(dt,{...neutral(),pitch:-.018})
  g.command('tool',[0,-.018])
  assert(h.queue.length<=9)
  for(let i=0;i<12;i++)h.step(dt,neutral())
  assert.equal(p.charges,2)
  assert.equal(s.shells.length,0)
  g.step(dt,{...neutral(),pitch:-.018})
  g.command('tool',[0,-.018])
  h.step(dt,neutral())
  assert.equal(p.charges,1)
  assert.equal(s.shells.length,1)
})

test('a correction replays unacknowledged crouch, sprint, zoom and aim for the guest tool preview',t=>{
  const [h,g]=deploy(t,wallAndTruck(),undefined,five('engineer')),s=h.app.sim,copy=g.app.sim
  const p=copy.players[1],preview=()=>toolPreview(copy,p,0,-.018)
  assert(preview().range>14)
  g.step(dt,{...neutral(),crouch:true,pitch:-.018})
  const unsafe=preview()
  assert(unsafe.warning&&unsafe.range<2)
  h.sendState() // The guest's crouch has not reached the simulation yet.
  assert(p.crouch&&preview().warning&&preview().range<2)
  h.step(dt,neutral())
  assert(toolPreview(s,s.players[1],0,-.018).warning)
  for(const input of [{sprint:true,z:1},{zoom:3},{aim:true}]){
    g.step(dt,{...neutral(),...input})
    const reason=preview().reason
    h.sendState()
    assert.equal(p.sprinting,!!input.sprint)
    assert.equal(p.zoom,input.zoom||0)
    assert.equal(p.aim,!!input.aim)
    assert.equal(preview().reason,reason)
    h.step(dt,neutral())
  }
})

test('a queued tool follows the move that placed it and cannot cross a handoff',t=>{
  for(const change of ['none','host','guest']){
    const [h,g]=deploy(t,emptyMap(),undefined,five('miner')),s=h.app.sim,copy=g.app.sim
    g.step(dt,{...neutral(),x:1})
    const placement=toolPreview(copy,copy.players[1],0,0)
    g.command('tool',[0,0])
    if(change==='guest')g.command('switch',[])
    if(change==='host')s.switchSoldier(1)
    h.step(dt,neutral())
    if(change==='none'){
      assert.equal(s.mines.length,1)
      assert.equal(s.mines[0].x,placement.x)
      assert.equal(s.mines[0].z,placement.z)
    }else{
      assert.equal(s.mines.length,0)
      assert(s.rosters[1].every(u=>u.charges===KITS.miner.charges))
    }
  }
})

test('Bravo tools use host range, cooldown, ownership and visibility checks across both squads',t=>{
  for(const kit of ['rifleman','support','recon','miner']){
    const map=emptyMap()
    Object.assign(at(map,'alpha'),pos(10,56))
    map.items.push(item('guard',12,40))
    const [h,g]=deploy(t,map,undefined,five(kit)),s=h.app.sim
    const [alpha,bravo]=s.players
    alpha.hp=28;alpha.reserve=0
    g.command('tool',[0,0,'rocket']);g.command('tool',[99,0]);g.command('tool',[0,null])
    assert.equal(bravo.charges,KITS[kit].charges)
    g.command('tool',[0,0]);g.command('tool',[0,0])
    h.flushEvents();h.flushEvents();h.sendState()
    for(const n of [h,g]){
      const sim=n.app.sim,[a,b]=sim.players
      assert.equal(b.charges,KITS[kit].charges-1)
      assert.equal(sim.stats.shots,0)
      assert.equal(sim.events.filter(e=>e.type==='tool'&&e.id===bravo.id&&e.kind===KITS[kit].tool).length,1)
      if(kit==='rifleman')assert.equal(a.hp,58)
      if(kit==='support')assert.equal(a.reserve,90)
      if(kit==='recon')assert.equal(sim.guards[0].tagged,18)
      if(kit==='miner')assert.deepEqual(sim.mines,[{owner:b.id,x:12,z:54.6,arm:1.5}])
    }
  }
})

test('an armed Bravo mine detonates on the host after a handoff and both squads see the result',t=>{
  const map=emptyMap()
  map.items.push(item('guard',12,10))
  const [h,g]=deploy(t,map,undefined,['miner','recon','support','engineer','grenadier'])
  const s=h.app.sim,miner=s.players[1]
  for(const p of s.players)s.order(p.side,0,'silent')
  g.command('tool',[0,0])
  g.command('switch',[])
  ticks(h,g,46)
  assert.equal(g.app.sim.players[1].kit,'recon')
  assert.equal(g.app.sim.mines[0].arm,0)
  Object.assign(s.guards[0],pos(12,54.6))
  ticks(h,g,2)
  for(const n of [h,g]){
    const sim=n.app.sim
    assert(!sim.mines.length)
    assert.deepEqual(sim.events.filter(e=>e.type==='blast').map(e=>[e.id,e.kind]),[[miner.id,'mine']])
    assert.equal(sim.units[miner.id].hp,miner.hp)
    assert.equal(sim.guards[0].hp,0)
  }
})

test('a rifleman throws once over the ordered channel and both players receive a hand grenade blast',t=>{
  const [h,g]=deploy(t,emptyMap(),undefined,five('rifleman'))
  const bravo=h.app.sim.players[1]
  g.command('throw',[0,0,-.25])
  g.command('throw',[0,0,-.25])
  ticks(h,g,3)
  for(const n of [h,g]){
    const s=n.app.sim
    assert.deepEqual(s.thrown.map(c=>c.owner),[bravo.id])
    assert.equal(s.players[1].grenades,14)
    assert.equal(s.players[1].charges,KITS.rifleman.charges)
  }
  ticks(h,g,135)
  for(const n of [h,g]){
    const s=n.app.sim
    assert.equal(s.thrown.length,0)
    assert.deepEqual(s.events.filter(e=>e.thrown).map(e=>[e.id,e.kind]),[[bravo.id,'grenade']])
  }
})

test('engineer launches show an airborne projectile, one authoritative blast and the vehicle result',t=>{
  for(const [kit,target] of [['engineer','truck'],['heavy','truck'],['heavy','armor'],['grenadier','truck']]){
    const map=emptyMap()
    map.items.push(item(target,12,37))
    const [h,g]=deploy(t,map,undefined,five(kit))
    const s=h.app.sim,p=s.players[1],vehicle=s.vehicles[0]
    const aim=kit==='grenadier'?-.33:Math.atan2(vehicle.y+1.35-up(p),dist(p,vehicle))
    g.command('tool',[0,aim])
    ticks(h,g,2)
    for(const n of [h,g]){
      const shells=n.app.sim.shells
      assert.equal(shells.length,1)
      assert.equal(shells[0].kind,KITS[kit].tool)
      assert.equal(shells[0].owner,p.id)
      assert.equal(n.app.sim.players[1].charges,KITS[kit].charges-1)
    }
    ticks(h,g,12)
    for(const n of [h,g]){
      const sim=n.app.sim
      assert(!sim.shells.length)
      assert.equal(sim.vehicles[0].integrity,kit==='grenadier'?1:0)
      assert.deepEqual(sim.events.filter(e=>e.type==='blast').map(e=>e.kind),[kit==='grenadier'?'grenade':target])
    }
  }
})

test('mixed vehicles keep partial damage and launcher charges when Bravo rejoins, then reset on restart',t=>{
  const map=emptyMap()
  map.items.push(item('armor',12,37),item('truck',-9,37),item('armor',29,30),item('truck',36,47))
  const [h,g]=deploy(t,map,five('heavy'),five('engineer')),s=h.app.sim
  const [armor,truck]=s.vehicles,[a,b]=s.players
  const aim=(u,v)=>Math.atan2(v.y+1.35-up(u),dist(u,v))
  const integrity=sim=>sim.vehicles.map(v=>v.integrity)
  assert.deepEqual(integrity(g.app.sim),[2,1,2,1])
  assert(s.useTool(0,0,aim(a,truck)))
  g.command('tool',[0,aim(b,armor)])
  ticks(h,g,14)
  for(const sim of [s,g.app.sim]){
    assert.deepEqual(integrity(sim),[1,0,2,1])
    assert.deepEqual(sim.players.map(u=>u.charges),[0,1])
    assert.deepEqual(sim.events.filter(e=>e.type==='blast').map(e=>e.kind).sort(),['rocket','truck'])
  }
  g.destroy()
  const fresh=join(t,h,'Ash',five('grenadier'))
  h.accept();fresh.setReady();h.start()
  const copy=fresh.app.sim
  assert.deepEqual(integrity(copy),[1,0,2,1])
  assert.deepEqual(copy.players.map(u=>[u.kit,u.charges]),[['heavy',0],['engineer',1]])
  ticks(h,fresh,65)
  assert(!s.useTool(0,0,aim(a,truck)))
  fresh.command('tool',[0,aim(b,armor)])
  ticks(h,fresh,14)
  for(const sim of [s,copy]){
    assert.deepEqual(integrity(sim),[0,0,2,1])
    assert.deepEqual(sim.players.map(u=>u.charges),[0,0])
    assert.equal(sim.events.filter(e=>e.type==='blast'&&e.kind==='armor').length,1)
  }
  h.restart()
  for(const n of [h,fresh]){
    assert.deepEqual(integrity(n.app.sim),[2,1,2,1])
    assert.deepEqual(n.app.sim.players.map(u=>u.charges),[1,2])
  }
})

test('vehicle snapshots reject invalid integrity digits atomically and blasts require the right launcher',t=>{
  const map=emptyMap()
  map.items.push(item('armor',12,37),item('truck',-9,37))
  const [h,g]=deploy(t,map,five('heavy'),five('grenadier')),s=h.app.sim,copy=g.app.sim
  const data=snapshot(s,0)
  data.units[0][26]=0
  data.shells=[[0,150,320,180],[0,170,320,180]]
  for(const vehicles of [null,[0,1],0,'','0','000','-1',' 1','0x','02','30']){
    assert(!g.replica.accept({...data,vehicles}))
    assert.deepEqual(copy.vehicles.map(v=>v.integrity),[2,1])
    assert.equal(copy.units[0].charges,1)
  }
  assert(g.replica.accept({...data,vehicles:'10'}))
  assert.equal(copy.units[0].charges,0)
  assert.deepEqual(copy.shells,[{owner:0,kind:'heavyrocket',x:1.5,z:3.2,y:1.8}])
  const blast={type:'blast',id:0,kind:'heavyrocket',x:12,y:1.2,z:33}
  for(const invalid of [{kind:'rocket'},{kind:'armor',id:5},{kind:'truck',id:5},{kind:'armor',type:'tool'},
    {kind:['armor']},{kind:'constructor'},{x:null},{id:999}]){
    g.receiveEvent({...blast,...invalid})
  }
  assert.deepEqual(copy.events,[])
  g.receiveEvent(blast)
  assert.deepEqual(copy.events,[blast])
})

test('restart keeps chosen kits while rejoin restores spent gear, permanent mine owners and both handoffs',t=>{
  const alpha=['miner','support','grenadier','recon','engineer']
  const bravo=['recon','miner','engineer','grenadier','support']
  const map=emptyMap()
  map.items.push(item('truck',23,21))
  const [h,g]=deploy(t,map,alpha,bravo)
  const s=h.app.sim
  assert(!g.setSquad(five('miner')))
  g.partner.send(JSON.stringify({t:'squad',kits:five('miner'),id:h.revision,seq:99}))
  assert.deepEqual(h.squads,[alpha,bravo])
  s.switchSoldier(0);s.switchSoldier(1)
  const miner=s.players[1]
  Object.assign(miner,{charges:1,toolCool:.84,ammo:34})
  s.mines=[{owner:miner.id,x:9.5,z:52.75,arm:1.2}]
  s.shells=[{owner:2,kind:'grenade',x:-6.5,y:12.13,z:23}]
  s.vehicles[0].integrity=0
  h.sendState()
  g.destroy()
  const fresh=join(t,h,'Ash',five('support'))
  h.accept()
  assert(fresh.suspended&&h.suspended)
  assert.deepEqual(fresh.squads,[alpha,bravo])
  assert.deepEqual(fresh.app.squad,five('support')) // Rejoin cannot rewrite local preferences.
  assert(!fresh.setSquad(five('support'))&&!h.setSquad(five('recon')))
  fresh.partner.send(JSON.stringify({t:'squad',kits:five('support'),id:h.revision,seq:100}))
  fresh.setReady();h.start()
  const restored=fresh.app.sim
  assert.equal(restored.players[0].kit,'support')
  assert.equal(restored.players[1].kit,'miner')
  assert.equal(restored.players[1].charges,1)
  assert.equal(restored.players[1].toolCool,.84)
  assert.equal(restored.players[1].ammo,34)
  assert.deepEqual(restored.mines,s.mines)
  assert.deepEqual(restored.shells,s.shells)
  assert.equal(restored.vehicles[0].integrity,0)
  h.restart()
  for(const n of [h,fresh]){
    const sim=n.app.sim
    assert.deepEqual(sim.rosters.map(r=>r.map(u=>u.kit)),[alpha.slice(0,3),bravo.slice(0,3)])
    assert.deepEqual(sim.players.map(u=>u.kit),['miner','recon'])
    assert(sim.friendlies.every(u=>u.charges===KITS[u.kit].charges))
    assert(!sim.mines.length&&!sim.shells.length&&sim.vehicles[0].integrity===1)
  }
})

test('invalid kit IDs fail atomically, while equipment counters and effects are bounded by the catalog',()=>{
  const host=new Mission(emptyMap(),{coop:true,squads:[five('miner'),five('recon')]})
  const guest=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(guest)
  host.switchSoldier(1)
  const data=snapshot(host,0),miner=host.players[0]
  const last=data.units[host.friendlies.at(-1).id],kit=last[25]
  last[25]=999
  assert(!replica.accept(data))
  assert.equal(guest.players[1].id,3)
  assert.equal(guest.players[0].kit,'rifleman')
  last[25]=kit
  const row=data.units[miner.id]
  row[13]=row[14]=row[26]=999
  data.mines=[[9,200,0,0],[-1,2,0,0],[0,0,0,200],[0,99999,0,0],null,[0,200,100,50]]
  data.shells=[[9,0,0,0],[0,0,0,0],{x:0}]
  assert(replica.accept(data))
  const p=guest.players[0]
  assert.equal(p.charges,KITS.miner.charges)
  assert.equal(p.ammo,weaponFor(p).mag)
  assert.equal(p.reserve,weaponFor(p).reserve)
  assert.deepEqual(guest.mines,[{owner:0,x:2,z:1,arm:.5}])
  assert.deepEqual(guest.shells,[])
})

test('guest IDs rebalance the selected rifles and fire only on Bravo’s shot',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,remote=g.app.sim
  assert.equal(g.partner.packets.find(p=>p.t==='ask').v,18)
  const plans=[[1,1],[1,0],[1,2],[1,2]] // A fourth ID exceeds the three-person roster.
  for(const [i,{x,z,id}] of sim.guards.entries()){
    g.command('identify',[0,'identify',{x,z,id}])
    h.sendState()
    assert.deepEqual(remote.sync[1],sim.sync[1])
    assert.deepEqual(remote.sync[1].assignments,plans[i])
    assert(remote.teams[1].every(o=>o.roe==='hold'&&o.preSync==='hold'))
    assert(!remote.sync[0].targets.length)
  }
  h.step(dt,{...neutral(),pitch:.5,fire:true})
  assert.equal(sim.sync[1].targets.length,3)
  ticks(h,g,1,{...neutral(),pitch:.5,fire:true})
  ticks(h,g,2)
  for(const s of [sim,remote]){
    assert(!s.sync[1].targets.length)
    assert.deepEqual(s.sync[1].assignments,[0,0])
    const rifles=s.squads[1].map(a=>a.id)
    assert.deepEqual(s.events.filter(e=>e.type==='shot'&&rifles.includes(e.id)).map(e=>e.id),rifles)
  }
})

test('a delayed trigger tap cannot release an ID acquired after the shot',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[1]
  // Start with a pending shot, then tag two guards and clear just Knox.
  // The input backlog is long enough for the host to drop surplus movement.
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  g.command('identify',[0,'identify',{x,z,id}])
  const next=sim.guards[2]
  g.command('identify',[0,'identify',{x:next.x,z:next.z,id:next.id}])
  g.command('clearSync',[2])
  for(let i=0;i<16;i++)g.step(dt,neutral())
  for(let i=0;i<16;i++)h.step(dt,neutral())
  for(const s of [sim,g.app.sim]){
    assert.equal(s.stats.shots,1)
    assert.deepEqual(s.sync[1].assignments,[1,0])
    assert.equal(s.teams[1][1].roe,'hold')
    assert(!s.events.some(e=>e.type==='shot'&&s.units[e.id]?.role==='ally'))
  }
  ticks(h,g,1,{...neutral(),pitch:.5,fire:true})
  ticks(h,g,1)
  assert.deepEqual(g.app.sim.sync[1].assignments,[0,0])
  assert.equal(sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].role==='ally').length,1)
})

test('a congested guest channel still transmits the shot that triggers a volley',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.command('identify',[1,'identify',{id,x,z}])
  g.partner.dataChannel={bufferedAmount:41000}
  const start=g.partner.packets.length
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  g.step(dt,neutral())
  // Keep throttling ordinary movement. A missing release cannot hold RT.
  assert.equal(g.partner.packets.length-start,1)
  for(let i=0;i<12;i++)h.step(dt,neutral())
  for(const s of [sim,g.app.sim]){
    assert.equal(s.stats.shots,1)
    assert.equal(s.sync[1].targets.length,0)
    assert.equal(s.events.filter(e=>e.type==='shot'&&s.units[e.id].side===1).length,2)
  }
})

test('dropping guest movement keeps the aim from the trigger sample',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.command('identify',[1,'identify',{id,x,z}])
  g.step(dt,{...neutral(),pitch:.65,fire:true})
  for(let i=0;i<12;i++)g.step(dt,{...neutral(),pitch:-.7})
  for(let i=0;i<12;i++)h.step(dt,neutral())
  const impact=sim.events.find(e=>e.type==='impact'&&e.id===sim.players[1].id)
  assert(impact.end.y>impact.start.y,'The leader fired into the sky before lowering their aim')
  assert.equal(sim.stats.shots,1)
  assert.equal(sim.sync[1].targets.length,0)
})

test('a stale guest cooldown cannot discard a fresh trigger press under congestion',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.command('identify',[1,'identify',{id,x,z}])
  g.partner.dataChannel={bufferedAmount:41000}
  g.app.sim.players[1].cool=.1
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  assert.equal(g.replica.predictedShots.length,0)
  for(let i=0;i<8;i++)h.step(dt,neutral())
  assert.equal(sim.stats.shots,1)
  assert.equal(sim.sync[1].targets.length,0)
  assert.equal(g.app.sim.events.filter(e=>e.type==='shot'&&e.id===sim.players[1].id).length,1)
})

test('compressed movement between legal guest shots cannot swallow a numbered volley',t=>{
  for(const congested of [false,true]){
    const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
    if(congested)g.partner.dataChannel={bufferedAmount:41000}
    g.step(dt,{...neutral(),pitch:.5,fire:true})
    g.command('identify',[1,'identify',{id,x,z}])
    for(let i=0;i<8;i++)g.step(dt,neutral())
    g.step(dt,{...neutral(),pitch:.5,fire:true})
    const frames=[]
    for(let i=0;i<14;i++){
      h.step(dt,neutral())
      if(sim.stats.shots>frames.length)frames.push(i)
    }
    assert.equal(frames.length,2)
    assert(frames[1]-frames[0]>=Math.ceil(ARMORY.carbine.cool/dt),'Host cooldown must still apply')
    for(const s of [sim,g.app.sim]){
      assert.equal(s.sync[1].targets.length,0)
      assert.equal(s.events.filter(e=>e.type==='shot'&&s.units[e.id].side===1).length,3)
    }
  }
})

test('a guest tap inside the weapon cooldown cannot become a later volley',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  g.command('identify',[1,'identify',{id,x,z}])
  g.step(dt,neutral())
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  for(let i=0;i<12;i++)g.step(dt,neutral())
  for(let i=0;i<14;i++)h.step(dt,neutral())
  assert.equal(sim.stats.shots,1)
  assert.deepEqual(sim.sync[1].assignments,[1,0])
})

test('a delayed held trigger keeps the first sample that clears cooldown',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  g.command('identify',[1,'identify',{id,x,z}])
  for(const fire of [false,false,true,true,false])g.step(dt,{...neutral(),pitch:.5,fire})
  for(let i=0;i<10;i++)h.step(dt,neutral())
  assert.equal(sim.stats.shots,2)
  assert.equal(sim.sync[1].targets.length,0)
  assert.equal(sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].role==='ally').length,1)
})

test('Bravo starts a planned recon route under the current rule and rejoins during the scan',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim
  const first=pos(0,8),last=pos(0,-1)
  g.command('order',[1,'free'])
  g.command('order',[1,'recon',first])
  g.command('order',[1,'route',last])
  g.command('order',[1,'silent'])
  h.sendState()
  for(const s of [sim,g.app.sim]){
    const o=s.teams[1][0]
    assert.equal(o.roe,'hold')
    assert.deepEqual(o.draft,[{...first,recon:true},last])
  }
  g.command('quick',[1,'moveRoute',null])
  ticks(h,g,120)
  const live=sim.teams[1][0]
  assert.equal(live.mode,'recon')
  assert(live.reconUntil>sim.time)
  assert(sim.reports.some(r=>r.kind==='guard'&&r.side===1&&r.group===1))
  assert(sim.reports.some(r=>r.kind==='scout'))
  g.destroy()
  const fresh=join(t,h)
  h.accept();fresh.setReady();h.start()
  const copy=fresh.app.sim.teams[1][0]
  assert.equal(copy.mode,'recon')
  assert.equal(copy.roe,'hold')
  assert.deepEqual(copy.draft,[])
  assert.equal(copy.reconUntil,live.reconUntil)
  assert.deepEqual(copy.points,[last])
  assert.deepEqual(fresh.app.sim.reports,sim.reports)
  const remaining=live.reconUntil-sim.time
  ticks(h,fresh,Math.ceil(remaining/dt)+2)
  assert.equal(fresh.app.sim.teams[1][0].mode,'move')
  assert.equal(fresh.app.sim.teams[1][0].roe,'hold')
})

test('two all-miner squads, 640 objects, reports, IDs and 48 high-precision stops fit one state packet',t=>{
  const map=emptyMap()
  for(let j=0;j<MAX_GUARDS;j++)map.items.push(item('guard',j*4-38,0))
  for(let row=-11;row<=11;row++)for(const side of [-1,1])for(let j=0;j<14&&map.items.length<LEGACY_ITEMS;j++)
    map.items.push(item('truck',side*(41+j*2.8),row*6.5))
  assert.equal(map.items.length,LEGACY_ITEMS)
  verifyStatePacket(t,map)
})

test('vehicle integrity fits one live state packet near the version 2 mission transfer budget',t=>{
  const map={...emptyMap(),version:2,landform:{size:1000,base:'flat',seed:44,relief:100}}
  for(let j=0;j<MAX_GUARDS;j++)map.items.push(item('guard',j*4-38,0))
  // Every truck costs a digit on each live update. Pack the last chunk
  // with vehicles away from the rescue and run the same full squad case.
  for(let j=0;j<3921;j++)map.items.push(item('truck',56+Math.floor(j/100)*3,7*(j%100)-350))
  const size=JSON.stringify(map).length
  assert(size<=transferLimit(map)&&size>transferLimit(map)-100)
  verifyStatePacket(t,checkMission(map))
})

test('32 objectives plus full rosters, mines, routes and a vehicle-heavy v5 field fit a single state packet',t=>{
  const map=emptyMap(),op=createOperation(map,'survival')
  op.cap=20;op.issue='personal'
  op.posts=Array.from({length:MAX_GUARDS},(_,j)=>createPost(pos(j*4-38,0)))
  op.stages=Array.from({length:8},()=>({...createStage(map),
    goals:Array.from({length:4},(_,j)=>({...createGoal(map,'defend'),seconds:300,optional:j>0,at:zone(pos(j*10-15,-18))}))}))
  configureOperations(map,[op],{index:1,seed:4294967295})
  map.landform={size:1000,base:'flat',seed:44,relief:100}
  let available=transferLimit(map)-JSON.stringify(map).length
  for(let j=0;available>0;j++){
    const truck=item('truck',56+Math.floor(j/100)*3,7*(j%100)-350)
    available-=1+JSON.stringify(truck).length
    if(available>=0)map.items.push(truck)
  }
  const checked=checkMission(map),size=JSON.stringify(checked).length
  assert(size<=transferLimit(map)&&size>transferLimit(map)-100)
  verifyStatePacket(t,checked)
})

function verifyStatePacket(t,map){
  const [h,g]=deploy(t,map,five('miner'),five('miner')),sim=h.app.sim,remote=g.app.sim
  sim.vehicles.forEach((v,i)=>v.integrity=i%2)
  for(const u of sim.friendlies){
    for(let j=0;j<u.charges;j++)sim.mines.push({owner:u.id,x:-40+u.id,z:-60+j,arm:1.5})
    u.charges=0;u.toolCool=1.5
  }
  const route=()=>Array.from({length:MAX_STOPS},(_,j)=>({x:-Math.PI/(j+1),z:-Math.E*(j+1),recon:true}))
  sim.time=13456.652323232384
  for(const o of sim.teams.flat())Object.assign(o,{
    mode:'recon',roe:'hold',preSync:'hold',reconUntil:sim.time+6,
    points:route(),draft:route()
  })
  sim.sync=sim.players.map((_,side)=>({
    targets:sim.guards.slice(3*side,3*side+3).map((v,j)=>({id:v.id,mask:3,number:j+1})),player:3,assignments:[1,2]
  }))
  sim.reports=[...sim.guards,sim.prisoner,{id:-1}].filter(Boolean).map(({id,role})=>({
    id,x:-Math.PI,z:Math.E,time:sim.time,side:1,group:2,kind:id===-1?'extract':role==='vip'?'scout':'guard'
  }))
  if(sim.operation){
    Object.assign(sim.operation,{stage:7,since:13000.23,bonus:21})
    sim.operation.stages.forEach((s,i)=>{
      for(const g of s.goals)Object.assign(g,{elapsed:i===7?299.99:300,breach:i===7?9.99:0,
        active:i===7,done:i<7,taken:true,contested:i===7})
    })
  }
  const before=h.partner.packets.length
  h.sendState()
  assert.equal(h.partner.packets.length,before+1)
  assert(Buffer.byteLength(JSON.stringify(h.partner.packets.at(-1)))<15900)
  assert.equal(remote.mines.length,18)
  assert.deepEqual(remote.mines,sim.mines)
  assert.deepEqual(remote.vehicles.map(o=>o.integrity),sim.vehicles.map(o=>o.integrity))
  assert.deepEqual(remote.reports,sim.reports)
  assert.deepEqual(remote.sync,sim.sync)
  if(sim.operation){
    assert.deepEqual(remote.operation.stages,sim.operation.stages)
    assert.equal(remote.operation.since,sim.operation.since)
    assert.equal(remote.operation.bonus,sim.operation.bonus)
    assert.equal(h.partner.packets.at(-1).operation.length,39)
  }
  for(const o of remote.teams.flat()){
    assert.equal(o.preSync,'hold')
    assert.equal(o.reconUntil,sim.time+6)
    for(const points of [o.points,o.draft])assert.deepEqual(points,route())
  }
}

test('replicas discard malformed IDs, assignments for the wrong soldier and expired observations',()=>{
  const s=new Mission(sightLines(),{coop:true}),copy=new Mission(sightLines(),{coop:true})
  const replica=new Replica(copy),[one,two,three,four]=s.guards
  s.time=42
  s.squads[1][0].hp=four.hp=0
  const data=snapshot(s,0)
  data.sync[1]={targets:[
    {id:one.id,number:1,mask:1},
    {id:two.id,number:1,mask:2},
    {id:three.id,number:2,mask:7},
    {id:four.id,number:3,mask:2}
  ],assignments:[1,1,1,3]}
  data.reports=[
    [one.id,9,4,42,1,2],   // A sighting stores a position, not a live guard.
    [two.id,8,6,1,1,1],    // Expired
    [three.id,6,2,50,0,2], // Future
    [four.id,3,5,42,0,2],  // Dead this frame
    [0,0,0,42,0,2],        // A leader is not an objective.
    [-1,'1',0,42,0,1]
  ]
  Object.assign(data.teams[1][0],{
    roe:'constructor',preSync:'invalid',points:[null,{x:0,z:1,recon:'true'}],
    staged:{cmd:'moveRoute',points:[{x:2,z:3,recon:true}],roe:'invalid'}
  })
  assert(replica.accept(data))
  assert.deepEqual(copy.sync[1],{player:0,targets:[{id:one.id,number:1,mask:1}],assignments:[0,0]})
  assert.deepEqual(copy.reports,[{kind:'guard',id:one.id,x:9,z:4,time:42,side:1,group:2}])
  const o=copy.teams[1][0]
  assert.equal(o.roe,'hold')
  assert.equal(o.preSync,undefined)
  assert.equal(o.staged,undefined)
  assert.deepEqual(o.points,[{x:0,z:1}])
  data.sync[1]={targets:[{id:{toString:null}}]}
  data.reports=null
  assert(replica.accept(data))
  assert.deepEqual(copy.sync[1],{player:0,targets:[],assignments:[0,0]})
  assert.deepEqual(copy.reports,[])
})

test('invites use a non-ambiguous alphabet and accept a pasted link or code',()=>{
  const codes=new Set(Array.from({length:128},inviteCode))
  assert.equal(codes.size,128)
  for(const code of codes){
    assert.match(code,/^[A-HJ-NP-Z2-9]{8}$/)
    assert.equal(cleanCode(code.toLowerCase()),code)
    assert.equal(cleanCode('https://sample.test/play/#join='+code.slice(0,4)+'-'+code.slice(4)),code)
  }
  for(const wrong of ['ABCD','ABCD1234','!A!A!A!A','ABCD-EFGH-I','ABCDE0GH'])assert.equal(cleanCode(wrong),'')
})

test('the host must approve the person and check number before transfer or deployment',t=>{
  const h=create(t,'host','Birch',defaultMap())
  const g=join(t,h,'<Ash>')
  assert.equal(g.stage,'requested')
  assert.equal(h.opponent,'Ash');assert.equal(h.ticket,g.ticket)
  assert.equal(g.map,null);assert.equal(h.pending.packets.length,0)
  g.partner.send(JSON.stringify({t:'ready',ready:true,id:0}))
  g.partner.send(JSON.stringify({t:'action',name:'order',args:[0,'hold'],session:0}))
  g.setReady();h.start()
  assert.equal(h.connected,false);assert.equal(h.ready,false)
  const wrong=join(t,h,'Uninvited')
  assert.match(wrong.lastError,/request in progress/)
  assert.equal(wrong.map,null);assert.equal(h.opponent,'Ash')
  h.reject()
  assert.match(g.lastError,/declined/);assert.equal(g.map,null)
  assert.equal(h.pending,null)
  const real=join(t,h)
  h.accept()
  assert(h.partner.packets.filter(p=>p.t==='chunk').length>1)
  assert.deepEqual(real.map,checkMission(h.map))
  assert(h.approved&&real.approved)
  h.start();assert.equal(h.connected,false)
  real.setReady()
  const first=real.revision
  h.map={...emptyMap(),name:'Custom glacier route'}
  h.level='veteran';h.offerMap()
  assert.equal(real.map.name,h.map.name);assert.equal(real.level,'veteran')
  assert.equal(real.ready,false);assert.equal(h.ready,false)
  real.partner.send(JSON.stringify({t:'ready',ready:true,id:first}))
  assert.equal(h.ready,false)
  real.setReady();h.start()
  assert.equal(h.app.sim.difficulty,'veteran');assert.equal(real.app.sim.difficulty,'veteran')
})

test('two simultaneous private lobbies have separate maps, actors, orders and ready gates',t=>{
  const [h,g]=deploy(t,{...emptyMap(),name:'High pass'})
  const [h2,g2]=deploy(t,{...emptyMap(),name:'Signal station'})
  assert.notEqual(h.code,h2.code)
  for(const n of [h,h2,g,g2])assert.deepEqual(n.app.sim.squads.map(arr=>arr.length),[2,2])
  assert.equal(g.app.sim.map.name,'High pass');assert.equal(g2.app.sim.map.name,'Signal station')
  const extra=join(t,h,'Extra')
  assert.match(extra.lastError,/two players/)
  assert.equal(extra.map,null);assert.equal(h.opponent,'Ash')
  const from=h.app.sim.players[1].z
  g.command('order',[1,'hold'])
  g.command('order',[2,'move',{x:3,z:22}])
  g.command('order',[2,'route',{x:3,z:10}])
  g.command('order',[0,'silent'])
  ticks(h,g,30,{...neutral(),z:1})
  ticks(h2,g2,30)
  assert(h.app.sim.players[1].z<from-3.9)
  assert(dist(h.app.sim.players[1],g.app.sim.players[1])<.03)
  assert.equal(h2.app.sim.players[1].z,from)
  for(const n of [h,g]){
    const {teams,pings}=n.app.sim
    assert.equal(teams[0][0].mode,'follow')
    assert.equal(teams[1][0].mode,'hold');assert.equal(teams[1][0].roe,'hold')
    assert.equal(teams[1][1].mode,'move');assert.deepEqual(teams[1][1].points,[{x:3,z:22}])
    assert.deepEqual(teams[1][1].draft,[{x:3,z:10}])
    assert.equal(pings[1],null)
  }
  for(const n of [h2,g2]){
    assert.equal(n.app.sim.teams[1][0].mode,'follow')
    assert.equal(n.app.sim.teams[1][0].roe,'hold')
    assert.equal(n.app.sim.pings[1],null)
  }
})

test('independent co-op fire rules and the host range survive route dispatch and handoff',t=>{
  const [h,g]=deploy(t),sim=h.app.sim
  sim.squadRange=65
  sim.order(0,1,'free')
  sim.order(0,1,'route',pos(-14,30))
  g.command('order',[2,'route',pos(14,28)])
  g.command('order',[2,'free'])
  g.command('quick',[0,'moveRoute',null])
  h.sendState()
  for(const {app:{sim:s}} of [h,g]){
    assert.equal(s.squadRange,65)
    assert.deepEqual(s.teams[0][0].draft,[pos(-14,30)])
    assert.deepEqual(s.teams[1].map(o=>o.mode),['follow','move'])
    assert.deepEqual(s.teams[1].map(o=>o.roe),['hold','free'])
    assert.deepEqual(s.teams[1][1].points,[pos(14,28)])
    assert.equal(s.teams[1][1].draft.length,0)
  }
  g.command('switch',[sim.squads[1][1].id])
  h.sendState()
  assert.equal(g.app.sim.squads[1][1].name,'Bravo')
  assert.equal(g.app.sim.teams[1][1].roe,'free')
  assert.deepEqual(g.app.sim.teams[1][1].points,[pos(14,28)])
})

test('quick movement resolves pending map orders on the host and duplicate route presses stay safe',t=>{
  const [h,g]=deploy(t),s=h.app.sim,point=pos(10,35)
  g.command('order',[2,'route',point])
  assert.deepEqual(g.app.sim.teams[1][1].draft,[])
  g.command('quick',[2,'move',pos(13,44)])
  g.command('quick',[2,'moveRoute',null])
  g.command('quick',[2,'free'])
  g.command('quick',[2,'focus',{...point,id:'abc'}])
  h.sendState()
  for(const {app:{sim}} of [h,g]){
    const [one,two]=sim.teams[1]
    assert.deepEqual(two.points,[point])
    assert.equal(two.roe,'hold')
    assert.equal(one.mode,'follow')
  }
})

test('rapid guest Hold and fire toggles use the current host selection before a snapshot',t=>{
  const [h,g]=deploy(t),s=h.app.sim,guest=g.app.sim
  const o=s.teams[1][0]
  g.command('toggleHold',[1])
  assert.equal(o.mode,'hold')
  g.command('toggleHold',[1])
  assert.equal(o.mode,'follow')
  g.command('order',[1,'roe'])
  assert.equal(o.roe,'free')
  assert.equal(guest.teams[1][0].roe,'hold')
  g.command('order',[1,'roe'])
  assert.equal(o.roe,'hold')
  h.sendState()
  assert.deepEqual(guest.teams[1].map(o=>o.roe),['hold','hold'])
})

test('host and guest switch only within their own squad and old inputs cannot move the new leader',t=>{
  const [h,g]=deploy(t),s=h.app.sim
  const alpha=s.players[0],bravo=s.players[1],vale=s.squads[1][0]
  s.order(0,0,'hold');s.order(1,0,'hold')
  vale.ammo=7;vale.hp=33
  const start={x:vale.x,z:vale.z}
  g.command('switch',[alpha.id])
  assert.equal(s.players[1],bravo)
  g.step(dt,{...neutral(),x:1,fire:true})
  g.command('switch',[vale.id])
  s.switchSoldier(0)
  ticks(h,g,2,{...neutral(),z:1,fire:true})
  assert.equal(g.replica.pending.length,0)
  assert.equal(dist(start,vale),0)
  for(const n of [h,g]){
    const {players,squads,stats}=n.app.sim
    assert.deepEqual(players.map(p=>p.name),['Vega','Vale'])
    assert.deepEqual(squads.map(a=>a[0].name),['Alpha','Bravo'])
    assert.equal(players[1].ammo,7);assert.equal(players[1].hp,33)
    assert.equal(stats.shots,0)
  }
  s.damage(alpha,vale,60)
  vale.down=45
  h.sendState()
  assert.equal(secondsLeft(g.app.sim.units[vale.id]),15)
  vale.down=BLEED_OUT-.05
  ticks(h,g,2)
  for(const n of [h,g]){
    assert.equal(n.app.sim.players[1].name,'Knox')
    assert.equal(n.app.sim.units[vale.id].dead,true)
    assert.equal(n.app.sim.units[vale.id].down,BLEED_OUT)
  }
  g.destroy()
  const back=join(t,h)
  h.accept();back.setReady();h.start()
  assert.equal(back.app.sim.players[1].name,'Knox')
  assert.equal(back.app.sim.squads[1][0].name,'Bravo')
  assert.equal(back.app.sim.units[vale.id].dead,true)
})

test('a guest handoff updates numbered firing lanes and both peers see friendly damage',t=>{
  const [h,g]=deploy(t,sightLines()),s=h.app.sim
  const [alpha]=s.players,[bravo,vale,knox]=s.rosters[1],{id,x,z}=s.guards[1]
  s.order(0,0,'hold');g.command('order',[0,'hold'])
  // Alpha stands directly between Vale and the guard. The AI must withhold
  // Vale's assignment, although a human taking over can still hit Alpha.
  for(const [i,u] of s.rosters[1].entries())Object.assign(u,{x:i*3-6,z:12,crouch:false})
  Object.assign(alpha,{x:-3,z:6})
  g.command('identify',[0,'identify',{id,x,z}])
  h.sendState()
  assert.deepEqual(g.app.sim.sync[1].assignments,[0,1])
  g.command('switch',[vale.id])
  g.command('clearSync',[1]) // Sent with the old leader's ID before the next snapshot.
  h.sendState()
  for(const sim of [s,g.app.sim]){
    assert.equal(sim.players[1].id,vale.id)
    assert.equal(sim.squads[1][0].id,bravo.id)
    assert.deepEqual(sim.sync[1].assignments,[1,1])
  }
  const pitch=Math.atan2(up(alpha)-.4-up(vale),dist(alpha,vale))
  ticks(h,g,1,{...neutral(),aim:true,pitch,fire:true})
  ticks(h,g,3)
  for(const sim of [s,g.app.sim]){
    assert.equal(sim.players[0].hp,12)
    assert.equal(sim.sync[1].targets.length,0)
    assert.deepEqual(sim.events.filter(e=>e.type==='shot').map(e=>e.id),[vale.id,bravo.id,knox.id])
    assert(sim.events.some(e=>e.type==='damage'&&e.id===alpha.id&&e.by===vale.id))
  }
})

test('a malformed handoff cannot partially replace the squads in a guest snapshot',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(guest)
  host.switchSoldier(0);host.switchSoldier(1)
  const bad=snapshot(host,0)
  const [first,second]=host.squads[1]
  bad.units[second.id]=bad.units[first.id] // Duplicate slot in the second roster.
  assert.equal(replica.accept(bad),false)
  assert.deepEqual(guest.players.map(u=>u.name),['Alpha','Bravo'])
  assert.deepEqual(guest.squads.map(pair=>pair[0].name),['Vega','Vale'])
  host.players[1].hp=100
  assert(replica.accept(snapshot(host,0)))
  assert.deepEqual(guest.players.map(u=>u.name),['Vega','Vale'])
  assert.equal(guest.players[1].hp,60)
})

test('Bravo can revive a downed Alpha soldier, but releasing the button restarts the five seconds',t=>{
  const [h,g]=deploy(t),s=h.app.sim
  const a=s.squads[0][0],p=s.players[1]
  s.order(0,0,'hold')
  Object.assign(a,{x:p.x,z:p.z-1})
  s.damage(p,a,60)
  const aid={...neutral(),revive:a.id}
  ticks(h,g,60,aid)
  const local=g.app.sim.units[a.id]
  assert.equal(local.reviver,p.id);assert.equal(local.revive,2)
  ticks(h,g,2)
  assert.equal(local.reviver,null);assert.equal(local.revive,0)
  ticks(h,g,148,aid)
  assert.equal(local.hp,0);assert.ok(local.revive>4.9)
  ticks(h,g,2,aid)
  for(const n of [h,g]){
    assert.equal(n.app.sim.units[a.id].hp,60)
    assert.equal(n.app.sim.stats.revives,1)
  }
})

test('Bravo sees vault motion, binocular tags and the silent knife result',t=>{
  const map=emptyMap()
  map.items.push(item('wall',12,55),item('guard',12,42))
  const [h,g]=deploy(t,map),s=h.app.sim
  const p=s.players[1],guard=s.guards[0]
  for(const u of s.players)s.order(u.side,0,'silent')
  g.command('order',[0,'hold'])
  g.command('vault',[0])
  ticks(h,g,10)
  const guest=g.app.sim,peer=guest.players[1]
  assert.equal(guest.teams[1][1].mode,'hold')
  assert.ok(p.vault&&peer.vault&&peer.lift>1)
  ticks(h,g,14)
  assert.ok(!peer.vault&&!p.vault&&p.z<55)
  assert.ok(dist(peer,p)<.03)
  const optics={...neutral(),zoom:9,pitch:Math.atan2(up(guard)-up(p),dist(guard,p))}
  ticks(h,g,4,optics)
  g.command('tag',[0,optics.pitch])
  ticks(h,g,2,optics)
  assert.equal(peer.zoom,9);assert.ok(guest.guards[0].known>24);assert.ok(guest.guards[0].tagged)
  Object.assign(p,{x:12,z:43.6})
  ticks(h,g,2,{...neutral(),crouch:true})
  g.command('takedown',[0])
  ticks(h,g,2)
  assert.ok(peer.melee>0)
  for(const n of [h,g]){
    assert.equal(n.app.sim.guards[0].dead,true)
    assert.equal(n.app.sim.stats.takedowns,1);assert.equal(n.app.sim.stats.shots,0)
  }
})

test('both clients receive the threat, prisoner death and final loss',t=>{
  const map=emptyMap()
  map.items.push(item('guard',2,-9))
  const [h,g]=deploy(t,map)
  h.app.sim.saved=true
  ticks(h,g,30)
  const s=g.app.sim
  assert.equal(s.execution.id,s.guards[0].id);assert.equal(s.execution.remaining,5)
  h.app.sim.guards[0].stress=.8
  ticks(h,g,12)
  assert.ok(s.execution.pinned);assert.equal(s.execution.remaining,5)
  ticks(h,g,14);assert.equal(s.execution.pinned,false)
  ticks(h,g,152)
  assert.equal(s.prisoner.dead,true);assert.equal(s.status,'lost');assert.equal(s.execution,null)
})

test('the host owns shots, ammo, reloads and casualties while Bravo predicts immediate feedback',t=>{
  const [h,g]=deploy(t)
  g.step(dt,{...neutral(),fire:true})
  assert.equal(g.app.sim.players[1].ammo,30)
  assert.equal(g.app.sim.events.filter(e=>e.type==='shot'&&e.predicted).length,1)
  h.step(dt,neutral());ticks(h,g,1)
  assert.equal(g.app.sim.events.filter(e=>e.type==='shot').length,1)
  assert.equal(g.app.sim.players[1].ammo,29)
  assert.equal(g.app.sim.stats.shots,1)
  g.command('reload',[])
  ticks(h,g,2)
  assert(g.app.sim.players[1].reload>1)
  ticks(h,g,68)
  assert.equal(g.app.sim.players[1].ammo,30);assert.equal(g.app.sim.players[1].reserve,149)
  h.app.sim.squads[1][1].hp=0
  ticks(h,g,2)
  assert.equal(g.app.sim.squads[1][1].hp,0)
})

test('guest can free the prisoner and both clients see a victory and clean restart',t=>{
  const map=emptyMap()
  map.items.find(o=>o.k==='prisoner').z=55
  map.items.find(o=>o.k==='prisoner').x=12
  Object.assign(map.items.find(o=>o.k==='extract'),{z:54,x:13})
  const [h,g]=deploy(t,map)
  const oldSession=g.session
  g.command('interact',[]);ticks(h,g,48)
  for(const n of [h,g]){
    assert.equal(n.app.sim.saved,true);assert.equal(n.app.sim.escort,1)
    assert.equal(n.app.sim.status,'won')
  }
  g.restart();assert.equal(h.session,oldSession)
  h.restart();assert.equal(g.session,oldSession+1);assert(g.streaming&&h.streaming)
  g.partner.send(JSON.stringify({t:'action',actor:g.app.sim.players[1].id,session:oldSession,name:'order',args:[0,'free']}))
  for(const n of [h,g]){
    assert.equal(n.app.sim.saved,false)
    assert.equal(n.app.sim.status,'live')
    assert.equal(n.app.sim.teams[1][0].roe,'hold')
  }
})

test('an interrupted host keeps the mission and can approve a fresh rejoin',t=>{
  const [h,g]=deploy(t)
  ticks(h,g,36,{...neutral(),x:1})
  const previous=h.app.sim,oldX=previous.players[1].x
  g.destroy()
  assert(h.suspended);assert.equal(h.connected,false);assert.equal(h.app.screen,'online')
  const rejoin=join(t,h)
  assert.equal(rejoin.map,null)
  h.accept();rejoin.setReady();h.start()
  assert.equal(h.app.sim,previous);assert.equal(h.app.screen,'game')
  assert(Math.abs(rejoin.app.sim.players[1].x-oldX)<.01)
  assert.equal(rejoin.app.sim.stats.shots,previous.stats.shots)
  ticks(h,rejoin,4)
  assert(h.streaming&&rejoin.streaming)
})

test('a new Bravo connection picks up the host suppression rules, exposure and burst in progress',t=>{
  const [host,guest]=deploy(t,emptyMap())
  const s=host.app.sim,p=s.players[1]
  setSuppression(s,'half','off')
  ticks(host,guest,15,{...neutral(),aim:true,fire:true,pitch:.45})
  const from={x:p.x+.5,y:up(p),z:p.z-3}
  for(let i=0;i<3;i++)suppressPasses(s,[p],{start:from,shooter:{side:2}},from,{...from,z:p.z+3},null)
  assert.equal(p.suppression,.5)
  assert(p.climb>0&&p.follow>0)
  host.sendState()
  function verify(client){
    const sim=client.app.sim,q=sim.players[1]
    assert.equal(sim.humanSuppression,'half')
    assert.equal(sim.aiSuppression,'off')
    assert.equal(q.suppression,p.suppression)
    assert(Math.abs(q.climb-p.climb)<1e-6)
    assert(Math.abs(q.follow-p.follow)<1e-6)
    assert(Math.abs(sightAngles(q).pitch-sightAngles(p).pitch)<.00051)
  }
  verify(guest)
  guest.destroy()
  const fresh=join(t,host)
  host.accept();fresh.setReady();host.start()
  verify(fresh)
  setSuppression(s,'off','full')
  host.sendState()
  assert.equal(fresh.app.sim.players[1].suppression,0)
  assert.equal(fresh.app.sim.humanSuppression,'off')
  assert.equal(fresh.app.sim.aiSuppression,'full')
})

test('guest motion is reconciled by replaying only unacknowledged inputs',()=>{
  const server=new Mission(emptyMap(),{coop:true})
  const local=new Mission(emptyMap(),{coop:true}),replica=new Replica(local)
  assert(replica.accept(snapshot(server,0)))
  const input={...neutral(),x:1,yaw:.35,pitch:.25}
  for(let i=0;i<10;i++){
    const packet=replica.predict(input,dt)
    if(i<6){server.inputs[1]=decodeInput(packet);server.step(dt)}
  }
  const predicted={...local.players[1]}
  assert(dist(server.players[1],predicted)>.4)
  assert(replica.accept(snapshot(server,6)))
  assert.equal(replica.pending.length,4);assert.equal(replica.pending[0].input.seq,7)
  assert(dist(predicted,local.players[1])<.01)
  assert(Math.hypot(replica.correction.x,replica.correction.z)<.01)
  server.players[1].x=35
  assert(replica.accept(snapshot(server,10)))
  assert.equal(local.players[1].x,35)
  assert.equal(replica.pending.length,0)
  assert.equal(replica.accept({t:'state',state:'live',ack:10,units:[]}),false)
})

test('untrusted input cannot set host outcomes, call arbitrary methods, or keep running after a drop',t=>{
  const [h,g]=deploy(t)
  const send=fields=>g.partner.send(JSON.stringify({session:g.session,actor:g.app.sim.players[1].id,...fields}))
  send({t:'state',state:'won',time:0,units:[]})
  send({t:'input',i:[1,0,null,0,0,0]})
  for(const args of [[0,'move'],[4,'hold'],[0,'@signals'],[0,'constructor'],[0,'hold fire']]){
    send({t:'action',name:'order',args})
  }
  send({t:'action',name:'step',args:[3000]})
  assert.equal(h.app.sim.status,'live')
  assert.equal(h.app.sim.stats.commands,0);assert.equal(h.app.sim.time,0)
  assert.equal(h.queue.length,0)
  g.step(dt,{...neutral(),z:1})
  for(let i=0;i<10;i++)h.step(dt,neutral())
  const stop=h.app.sim.players[1].z
  for(let i=0;i<12;i++)h.step(dt,neutral())
  assert.equal(h.app.sim.players[1].z,stop)
  assert(stop<56&&stop>54)
  assert.equal(decodeInput([1,9999,-9999,0,0,0]).x,1)
})

test('a Ready cancellation crossing the launch signal leaves both players in the lobby',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  h.accept();g.setReady()
  const send=g.partner.send
  // Model an in-flight cancellation. The host temporarily sees the old Ready.
  g.partner.send=raw=>{if(JSON.parse(raw).t!=='ready')send(raw)}
  g.setReady()
  assert(h.ready&&!g.ready)
  h.start()
  assert.equal(h.stage,'lobby');assert.equal(g.stage,'lobby')
  assert(!h.connected&&!h.ready&&!h.app.waiting)
  g.partner.send=send
  g.setReady();h.start()
  assert(h.streaming&&g.streaming)
})

test('radio messages are delivered once even between fixed simulation steps',t=>{
  const [h,g]=deploy(t)
  g.command('order',[1,'hold'])
  h.flushEvents();h.flushEvents()
  const messages=g.app.sim.events.filter(e=>e.type==='msg'&&e.text.includes('Hold position'))
  assert.equal(messages.length,1)
  assert.equal(g.app.sim.events.filter(e=>e.type==='order').length,1)
  assert.equal(h.app.sim.time,0)
  h.app.sim.events.length=0
  h.step(dt,neutral())
  assert.equal(g.app.sim.events.filter(e=>e.type==='order').length,1)
})

test('a burst of delayed movement does not discard a tap or repeat a released trigger',t=>{
  const [h,g]=deploy(t)
  for(let i=0;i<14;i++)g.step(dt,{...neutral(),fire:i===1})
  for(let i=0;i<18;i++)h.step(dt,neutral())
  assert.equal(h.app.sim.stats.shots,1)
  assert.equal(g.app.sim.stats.shots,1)
  assert.equal(g.app.sim.events.filter(e=>e.type==='shot').length,1)
  assert.equal(g.replica.pending.length,0)
  assert.equal(h.app.sim.inputs[1].fire,false)
})

test('an overflowing queue cannot carry a shot into the soldier selected after the tap',t=>{
  const [h,g]=deploy(t)
  g.step(dt,{...neutral(),fire:true})
  g.command('switch',[])
  h.sendState()
  assert.equal(g.app.sim.players[1].name,'Vale')
  for(let i=0;i<14;i++)g.step(dt,neutral())
  for(let i=0;i<18;i++)h.step(dt,neutral())
  for(const n of [h,g]){
    assert.equal(n.app.sim.stats.shots,0)
    assert.equal(n.app.sim.players[1].ammo,30)
  }
})

test('a host reassignment between input and simulation cancels the old shot and its pending ID',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.step(dt,{...neutral(),fire:true})
  g.command('identify',[1,'identify',{id,x,z}])
  sim.switchSoldier(1)
  h.step(dt,neutral())
  assert.equal(sim.stats.shots,0)
  assert.equal(sim.sync[1].targets.length,0)
  assert.equal(sim.players[1].ammo,30)
})

test('a custom map cannot bypass editor validation during the transfer',t=>{
  const h=create(t,'host','Birch'),g=join(t,h)
  h.map.items=h.map.items.filter(o=>o.k!=='prisoner')
  h.accept()
  assert.equal(g.stage,'entry')
  assert.match(g.lastError,/invalid mission/)
  assert.equal(h.partner,null)
  assert(!g.approved&&!h.approved)
})

test('Guest sees one predicted shot and exactly one later impact and hit from the host',t=>{
  const m=emptyMap()
  m.items.push(item('guard',12,-44))
  const [host,guest]=deploy(t,m)
  const s=host.app.sim,g=guest.app.sim
  const p=s.players[1],target=s.guards[0]
  const pitch=Math.atan2(up(target)-.4-up(p),dist(p,target))
  ticks(host,guest,1,{...neutral(),pitch,aim:true,fire:true})
  assert.equal(s.stats.hits,0)
  assert.equal(g.events.filter(e=>e.type==='shot'&&e.predicted).length,1)
  assert.equal(s.rounds.length,1)
  ticks(host,guest,7)
  assert.equal(g.rounds.length,0)
  assert.equal(g.stats.hits,1)
  assert.equal(g.guards[0].hp,18)
  assert.equal(g.guards[0].known,0)
  for(const type of ['shot','impact','damage'])assert.equal(g.events.filter(e=>e.type===type).length,1,type)
  assert.equal(g.events.find(e=>e.type==='damage').by,p.id)
})

test('Co-op leaders can free the scout together and see the same progress',t=>{
  const m=emptyMap()
  m.teamRescue=true
  Object.assign(at(m,'alpha'),pos(0,2.5))
  Object.assign(at(m,'bravo'),pos(0,-2.5))
  Object.assign(at(m,'prisoner'),pos(0,0))
  const [host,guest]=deploy(t,m)
  host.app.sim.order(0,0,'hold')
  guest.command('order',[0,'hold'])
  guest.command('interact',[])
  ticks(host,guest,30)
  for(const {app:{sim}} of [host,guest]){
    assert(!sim.saved)
    assert.equal(sim.release.helper,sim.players[0].id)
    assert.equal(sim.release.side,1)
    assert(Math.abs(sim.release.elapsed-1)<.001)
  }
  ticks(host,guest,30)
  for(const {app:{sim}} of [host,guest]){
    assert.equal(sim.release,null)
    assert(sim.saved&&sim.escort===1)
  }
})

test('Rejoining restores a live route, its fire rule, skill range and a separate draft',t=>{
  const [h,g]=deploy(t)
  const first=pos(12,30),second=pos(14,24),third=pos(17,24)
  h.app.sim.squadRange=84
  for(const [cmd,p] of [['free'],['move',first],['route',second],['route',third]])g.command('order',[1,cmd,p])
  ticks(h,g,4)
  g.destroy()
  const fresh=join(t,h)
  h.accept();fresh.setReady();h.start()
  const state=()=>fresh.app.sim.teams[1][0]
  assert.equal(fresh.app.sim.squadRange,84)
  assert.equal(state().roe,'free')
  assert.deepEqual(state().points,[first])
  assert.deepEqual(state().draft,[second,third])
  fresh.command('quick',[1,'moveRoute',null])
  ticks(h,fresh,2)
  assert.deepEqual(state().points,[second,third])
  assert.deepEqual(state().draft,[])
  assert.equal(state().roe,'free')
})

test('scope input transmits absolute turret values and rejects invalid steps',()=>{
  const input=[1,0,0,0,0,1,5,-1,0]
  assert.equal(decodeInput([...input,300,-12]).clicks,-12)
  for(const invalid of [[0,0],[250,201],[300,-201],[300,.5],[301,0],[1050,0]])
    assert.equal(decodeInput([...input,...invalid]),null)
})

test('operation lobbies keep the whole map and bind a new Ready to the chosen seed and both squads',t=>{
  const map=cooperativeMap(),original=JSON.stringify(map)
  const h=create(t,'host','Birch',map),g=join(t,h,'Ash',five('miner'))
  h.selectTime();h.accept()
  assert.equal(g.partner.packets.find(p=>p.t==='ask').operations,1)
  const manifest=h.partner.packets.find(p=>p.t==='manifest')
  assert.equal(manifest.operations,1)
  assert.deepEqual(manifest.selection,map.deployment)
  for(const n of [h,g]){
    assert.deepEqual(n.selection,{index:2,seed:23})
    assert.equal(n.preview.operation.name,'Watch <east>')
    assert.equal(n.map.operations.length,2)
    assert.equal(n.preview.version,4)
    assert.equal(n.level,'veteran')
    assert.equal(n.night,false)
    assert(!n.map.operations[0].authorNote)
  }
  g.setReady()
  const stale=g.partner.packets.at(-1)
  assert(h.ready)
  assert(!g.setOperation({index:1,seed:13}))
  const first={index:1,seed:0},last={index:1,seed:4294967295}
  assert(h.setOperation(first))
  assert(!h.ready&&!g.ready)
  assert.equal(h.level,'scout')
  assert(h.night&&g.night)
  assert.deepEqual(g.preview.operation,h.preview.operation)
  assert.equal(h.preview.operation.posts.length,1)
  assert.deepEqual(g.squads[1],five('miner'))
  const previous=h.preview.operation.stages[0].goals
  g.setReady();assert(h.ready)
  assert(h.setOperation(last))
  assert.notDeepEqual(h.preview.operation.stages[0].goals,previous)
  assert.deepEqual(g.preview.operation,h.preview.operation)
  assert(!h.ready&&!g.ready)
  h.receive(h.partner,stale)
  h.receive(h.partner,{...stale,id:h.revision,selection:first})
  assert(!h.ready)
  for(const invalid of [{index:3,seed:0},{index:1,seed:-1},{index:2,seed:4294967296},{index:true,seed:1}]){
    assert(!h.setOperation(invalid))
    assert.deepEqual(h.selection,last)
  }
  assert.equal(JSON.stringify(h.map),original)
  assert.deepEqual(g.map,checkMission(map))
  h.level='regular';h.offerMap()
  assert.equal(g.level,'regular')
  assert(h.setOperation({index:0,seed:12}))
  assert(!g.preview.operation&&!h.preview.operation)
  h.night=true;h.offerMap()
  assert(g.night)
  h.map=emptyMap();h.selectTime();h.offerMap()
  assert(!h.selection&&!g.selection&&!g.preview)
  assert.equal(g.map.version,1)
})

test('the operation capability is mandatory in both directions, even for a classic v5 deployment',t=>{
  const map=cooperativeMap()
  const h=create(t,'host','Birch',map),g=join(t,h)
  h.selectTime();h.accept()
  const request=g.partner.packets.find(p=>p.t==='ask')
  const manifest=h.partner.packets.find(p=>p.t==='manifest')
  assert.equal(manifest.parts,1)
  for(const operations of [undefined,false,true,0,2,'1']){
    const host=create(t,'host','Stag',{...map,deployment:{index:0,seed:17}})
    const previous=new EventEmitter(),packets=[]
    Object.assign(previous,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    host.bind(previous)
    previous.emit('data',JSON.stringify({...request,operations}))
    host.accept()
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
  for(const [extra,raw=map] of [
    [{operations:undefined,selection:undefined}],[{operations:true}],[{operations:2}],[{theater:false}],
    [{environment:false}],[{selection:null}],[{selection:{index:3,seed:0}}],[{night:true}],
    [{selection:{index:1,seed:1.1}}],[{selection:{index:1,seed:-1}}],[{selection:{index:1,seed:2**32}}],
    [{},emptyMap()],[{},{...map,version:4}]
  ]){
    const net=create(t,'guest','Ash')
    net.manifest({...manifest,...extra})
    if(net.transit)net.receiveMap({id:manifest.id,i:0,data:JSON.stringify(raw)})
    assert.equal(net.map,null)
    assert(!net.transit&&!net.approved)
    assert.match(net.lastError,/invalid|incompatible/)
  }
})

test('checkpoint missions require capable peers even when small enough to fit the old limits',t=>{
  const raw=cooperativeMap(),op=raw.operations[0]
  const [a,b]=op.stages[0].goals
  a.kind='secure'
  Object.assign(b,{kind:'search',after:1,holdPoint:true})
  raw.deployment.index=1
  const map=checkMission(raw),host=create(t,'host','Birch',map),guest=join(t,host)
  host.selectTime()
  host.accept()
  const manifest=host.partner.packets.find(p=>p.t==='manifest')
  assert.equal(transferLimit(map),330000)
  assert.equal(manifest.operations,2)
  assert.ok(guest.preview.operation.stages[0].goals[1].holdPoint)
  assert(host.setFog(120))
  assert.equal(guest.fogOverride,120)
  assert.ok(guest.preview.operation.stages[0].goals[1].holdPoint)
  const oldHost=create(t,'host','Larch',map)
  join(t,oldHost)
  oldHost.pending.squadOps=false
  const packets=oldHost.pending.packets
  oldHost.accept()
  assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  const incoming=create(t,'guest','Elm')
  incoming.manifest({...manifest,operations:1,parts:1})
  incoming.receiveMap({id:manifest.id,i:0,data:JSON.stringify(map)})
  assert.equal(incoming.map,null)
  assert.match(incoming.lastError,/invalid|incompatible/)
})

test('v5 keeps the standard transfer budget and rebuilds generated terrain after chunking',t=>{
  const raw=cooperativeMap()
  raw.landform={size:192,base:'flat',seed:19,relief:100}
  while(raw.items.length<1850)raw.items.push(item('bush',-90+raw.items.length%160,82))
  const map=checkMission(raw),h=create(t,'host','Birch',map),g=join(t,h)
  h.selectTime();h.accept()
  const parts=h.partner.packets.filter(p=>p.t==='chunk')
  assert.equal(transferLimit(map),165000)
  assert(parts.length>12&&parts.length<=30)
  assert(parts.every(p=>p.data.length<=5500))
  assert.deepEqual(g.map,checkMission(map))
  assert.deepEqual(g.preview.operation,h.preview.operation)
  assert.equal(g.preview.terrain.bound,96)
  const oversized=create(t,'host','Birch',{...map,items:[...map.items,...Array(4200).fill(item('bush',15,65))]})
  join(t,oversized);oversized.accept()
  assert.match(oversized.lastError,/too large for co-op/)
})

test('corrupt operation state, illegal reserve transitions and packed armor values are rejected atomically',()=>{
  const map=cooperativeMap(),options={coop:true,selection:{index:1,seed:195}}
  const sim=new Mission(map,options),remote=new Mission(map,options),replica=new Replica(remote)
  const before=snapshot(remote,0)
  sim.time=1.25
  sim.vehicles[0].integrity=0
  sim.players[1].hp=17
  const packet=snapshot(sim,1)
  assert.equal(packet.vehicles,'6') // Truck at zero and the carrier still at two.
  const slot=sim.guards[0].id
  for(const corrupt of [
    p=>delete p.operation,p=>p.operation.pop(),p=>p.operation.push(0),p=>p.operation[0]++,
    p=>p.operation[1]++,p=>p.operation[2]=-1,p=>p.operation[2]=3,p=>p.operation[3]=126,
    p=>p.operation[4]=1,p=>p.operation[5]=4,p=>p.operation[6]=1,p=>p.operation[7]=1.2,
    p=>p.operation[7]=3,p=>p.operation[7]=3<<4,p=>p.operation[7]=1001<<6,p=>p.operation[7]=201<<16,
    p=>p.operation[10]=2,p=>p.operation[9]|=16,p=>p.saved=0,p=>p.progress=30001,
    p=>p.vehicles='66',p=>p.vehicles='?',p=>p.vehicles='2',p=>p.vehicles='9',
    p=>p.units[slot][3]=1,p=>p.units[slot][4]^=16,p=>p.units[slot][4]|=128,
    p=>p.units[slot][4]=0,p=>p.units[sim.squads[1][1].id][4]|=64,
    p=>p.units[0][4]|=64,p=>p.units[sim.squads[1][1].id][20]=-1
  ]){
    const bad=structuredClone(packet)
    corrupt(bad)
    assert(!replica.accept(bad),String(corrupt))
    assert.deepEqual(snapshot(remote,0),before)
  }
  assert(replica.accept(packet))
  assert.equal(remote.players[1].hp,17)
  assert.equal(remote.vehicles[0].integrity,0)
  assert.equal(remote.vehicles[1].integrity,2)
  const classic=new Mission(emptyMap(),{coop:true})
  assert(!replica.accept(snapshot(classic,2)))
  assert(!new Replica(classic).accept({...snapshot(classic,2),operation:packet.operation}))
})

test('a paused operation keeps its selection, handoff and progress for a new approved Bravo',t=>{
  const m=cooperativeMap(),h=create(t,'host','Birch',m),g=join(t,h,'Ash',five('miner'))
  h.accept()
  const selection={index:1,seed:195}
  h.setOperation(selection);g.setReady();h.start()
  const sim=h.app.sim
  const backup=sim.squads[1][1].id
  g.command('switch',[sim.guards[0].id])
  assert.equal(sim.players[1].name,'Bravo')
  ticks(h,g,32)
  const [search,disable]=sim.operation.stages[0].goals
  for(const [i,goal] of [search,disable].entries())Object.assign(sim.players[i],pos(goal.x,goal.z))
  h.sendState()
  sim.interact(0);g.command('interact',[])
  ticks(h,g,18)
  const midway=snapshot(sim,0)
  assert.deepEqual(midway.operation,snapshot(g.app.sim,0).operation)
  assert.equal(disable.side,1)
  g.destroy()
  assert(h.suspended&&!h.streaming)
  assert(!h.setOperation(m.deployment)&&!h.setSquad(five('recon')))
  const next=join(t,h,'Alder',five('engineer'))
  h.accept()
  assert(next.suspended)
  assert.deepEqual(next.selection,selection)
  assert.deepEqual(next.squads[1],five('miner'))
  assert(!next.setSquad(five('recon')))
  next.setReady();h.start()
  assert.equal(h.app.sim,sim)
  const restored=next.app.sim
  assert.deepEqual(snapshot(restored,0).operation,midway.operation)
  assert.equal(restored.operation.stages[0].goals[1].elapsed,.6)
  ticks(h,next,42)
  for(const s of [sim,restored]){
    assert.equal(s.operation.stage,1)
    assert.equal(s.operation.visibility,72)
    assert.equal(s.operation.bonus,1)
    assert(!s.units[backup].waiting&&s.units[backup].hp>0)
    assert(!s.guards[0].waiting&&s.guards[0].hp>0)
    assert.equal(s.vehicles[0].integrity,0)
  }
  assert(!next.replica.accept(midway))
  next.command('switch',[backup]);h.sendState()
  assert.equal(restored.players[1].id,backup)
  const previous=next.session
  h.restart()
  assert(next.streaming&&next.session>previous)
  next.receive(next.partner,{...snapshot(sim,20),session:previous})
  for(const n of [h,next]){
    assert.equal(n.app.sim.operation.stage,0)
    assert.equal(n.app.sim.operation.bonus,0)
    assert.equal(n.app.sim.time,0)
    assert.deepEqual(n.app.sim.map.operation,sim.map.operation)
  }
})

test('only the host can end, restart or advance a survival task',t=>{
  const [h,g]=deploy(t,cooperativeMap())
  const s=h.app.sim,r=g.app.sim
  assert.equal(s.operation.index,2)
  assert(!s.prisoner&&!r.prisoner)
  assert.equal(s.vehicles.length,0)
  g.restart()
  h.receive(h.partner,{...snapshot(r,0),session:h.session,state:'won',progress:30000})
  assert.equal(s.status,'live')
  assert.equal(s.time,0)
  ticks(h,g,180)
  assert.equal(s.status,'won')
  assert.equal(r.status,'won')
  assert.equal(r.operation.reason,'won')
  assert.equal(r.operation.stages[0].goals[0].elapsed,6)
  h.restart()
  for(const unit of h.app.sim.friendlies){unit.hp=0;unit.dead=true}
  ticks(h,g,2)
  assert.equal(g.app.sim.status,'lost')
  assert.equal(g.app.sim.operation.reason,'team')
})

test('a dropped operation update pauses a live mission, including during manual play',t=>{
  for(const direct of [true,false]){
    const [h,g]=deploy(t,cooperativeMap())
    ticks(h,g,4)
    const sim=h.app.sim,time=sim.time
    h.direct=direct
    h.partner.send=()=>{throw Error('Channel is closing')}
    h.sendState()
    assert.equal(h.app.screen,'online')
    assert.equal(h.stage,'lobby')
    assert(h.suspended&&!h.connected&&!h.streaming&&!h.partner)
    assert.equal(h.app.sim,sim)
    h.step(dt,neutral())
    assert.equal(sim.time,time)
    assert(!h.setOperation({index:1,seed:12}))
  }
})

test('a delayed operation launch accepts only the same seed, map revision and squad choices',t=>{
  const m=cooperativeMap(),h=create(t,'host','Birch',m),g=join(t,h)
  h.accept();g.setReady()
  let ack
  const send=g.partner.send
  g.partner.send=raw=>{
    const p=JSON.parse(raw)
    if(p.t==='loaded')ack=p
    else send(raw)
  }
  for(const start of [()=>h.start(),()=>h.restart()]){
    start()
    assert(h.connected&&!h.streaming&&ack)
    for(const stale of [{id:ack.id-1},{selection:{...ack.selection,seed:3}},{a:8},{b:6},{session:ack.session-1}]){
      h.receive(h.partner,{...ack,...stale})
      assert(!h.streaming)
    }
    h.receive(h.partner,ack)
    assert(h.streaming&&g.streaming)
    ack=null
  }
})

async function relayLobby(t,m){
  // Only the two remote mailboxes are local. Exercise the actual relay
  // queues, acknowledgements, packet sizes and ordered channel bindings.
  const boxes={host:'',guest:''},bytes=[]
  async function mailbox(url,{body}){
    const {op,box}=JSON.parse(body)
    bytes.push(Buffer.byteLength(JSON.stringify(box)))
    const result={active:true,tag:'ash'}
    if(op==='host'||op==='guest'){
      boxes[op]=box
      result.box=boxes[op==='host'?'guest':'host']
    }
    return {ok:true,json:async()=>result}
  }
  const h=create(t,'host','Birch',checkMission(m)),g=create(t,'guest','Ash')
  h.selectTime()
  for(const n of [h,g]){
    n.peer=null
    n.relay=new Relay(n,n===h,h.code,mailbox)
    n.relay.schedule=()=>{} // The test clocks every request explicitly.
    await n.relay.start()
  }
  async function until(done,polls=24){
    for(let i=0;i<polls&&!done();i++){
      await g.relay.poll()
      await h.relay.poll()
    }
    assert(done(),'Relay did not reach '+done)
  }
  await until(()=>h.pending)
  h.accept()
  return {h,g,until,bytes}
}

test('the site relay carries Karska Basin XL through approval, reselection and deployment',async t=>{
  const m=JSON.parse(readFileSync(new URL('../missions/karska-basin-xl.json',import.meta.url),'utf8'))
  const {h,g,until,bytes}=await relayLobby(t,m)
  assert.ok(h.relay.link?.open,'XL transfer closed the relay before the first poll')
  await until(()=>g.transit&&!g.map)
  assert(h.setOperation({index:2,seed:443}))
  // The XL transfer needs nine envelopes, each with a send, read and ack.
  await until(()=>g.revision===h.revision&&h.edits[1]>0,36)
  assert.deepEqual(g.map,h.map)
  g.setReady()
  await until(()=>h.ready)
  h.start()
  await until(()=>h.streaming&&g.streaming)
  assert.equal(g.app.sim.operation.index,2)
  assert.equal(g.app.sim.guards.length,32)
  assert(Math.max(...bytes)<=104000)
  // The additional space ends with the transfer. Ordinary stalled traffic
  // must still close the link at the original buffer limit.
  const link=h.relay.link
  for(let i=0;i<21;i++)link.send('x'.repeat(15000))
  assert.equal(link.open,false)
})

test('the site relay replaces partially transferred operations and delivers the latest complete state',async t=>{
  const m=cooperativeMap()
  m.operations[0].brief='Approach the café. Cover the east gate.'
  while(m.items.length<2400)m.items.push(item('bush',-70+m.items.length%130,70))
  const {h,g,until,bytes}=await relayLobby(t,m)
  await until(()=>g.transit&&!g.map)
  for(const seed of [0,84,4294967295,195])assert(h.setOperation({index:1,seed}))
  await until(()=>g.revision===h.revision&&h.edits[1]>0)
  assert.deepEqual(g.selection,{index:1,seed:195})
  assert.equal(g.preview.operation.brief,m.operations[0].brief)
  assert.equal(g.revision,h.revision)
  assert.deepEqual(g.map,h.map)
  g.setReady()
  await until(()=>h.ready)
  h.start()
  await until(()=>h.streaming&&g.streaming)
  ticks(h,g,40)
  assert.equal(h.relay.link.queue.filter(([,msg])=>JSON.parse(msg).t==='state').length,1)
  await until(()=>g.app.sim.operation.bonus===1)
  assert.equal(g.app.sim.operation.bonus,1)
  assert.equal(g.app.sim.time,1.33)
  assert(Math.max(...bytes)<=104000)
})

test('held fire preserves fractional cadence, shot sounds and Bravo sight correction on all automatic primaries',t=>{
  for(const gun of Object.values(ARMORY).filter(w=>w.automatic&&w.role!=='guard')){
    const [h,g]=deploy(t,emptyMap(),undefined,five(seat(KITS[gun.role],gun,ARMORY.m17)))
    const p=h.app.sim.players[1],q=g.app.sim.players[1]
    for(let i=0;i<32;i++){
      const fire={...neutral(),fire:true,aim:true,pitch:.45}
      g.step(dt,fire)
      h.step(dt,neutral())
      const spent=Math.floor(i*gun.automatic.rpm/1800+1e-8)+1
      assert.equal(gun.mag-p.ammo,spent,gun.name+' on tick '+i)
      assert(Math.abs((q.climb||0)-(p.climb||0))<.000003,gun.name)
      assert(Math.abs(q.rise-p.rise)<.000003,gun.name)
      assert.equal(g.app.sim.events.filter(e=>e.type==='shot'&&e.id===p.id).length,spent)
    }
    assert(g.app.sim.events.filter(e=>e.type==='shot'&&e.id===p.id).every(e=>e.predicted),gun.name)
  }
})

test('Bravo sends prone intent and predicts the same crawl under the host firefight rules',t=>{
  const map=emptyMap()
  map.firefight={regularSeconds:5,recovery:3}
  const [h,g]=deploy(t,map)
  const host=h.app.sim,guest=g.app.sim
  assert.deepEqual(guest.firefight,host.firefight)
  assert.equal(guest.firefight.recovery,3)
  ticks(h,g,15,{...neutral(),prone:true,z:1,sprint:true,lean:1})
  h.sendState()
  for(const sim of [host,guest]){
    const p=sim.players[1]
    assert(p.prone&&p.crouch&&!p.sprinting&&!p.lean)
    assert(Math.abs(p.moving-.85)<.06)
  }
  ticks(h,g,4)
  h.sendState()
  assert(!host.players[1].prone&&!guest.players[1].prone)
})

test('Bravo can bandage from a prone crawl and reconnect with the same detached rifle and wounds',t=>{
  const [h,g]=deploy(t,{...emptyMap(),firefight:{bleedSeconds:12,bandageSeconds:2}})
  const host=h.app.sim,guest=g.app.sim,p=host.players[1],q=guest.players[1]
  for(const a of host.friendlies)a.charges=0
  p.ammo=12;p.reserve=33
  host.damage({side:2,x:0,z:20},p,45)
  h.sendState()
  ticks(h,g,30,{...neutral(),prone:true,z:1})
  h.sendState()
  assert(p.prone&&q.prone&&q.bleeding===7.5)
  assert(Math.abs(p.moving-q.moving)<.06)
  ticks(h,g,205,{...neutral(),prone:true})
  const input={...neutral(),prone:true,bandage:true}
  ticks(h,g,20,input)
  h.sendState()
  assert(p.bandage>0&&p.bandage===q.bandage)
  assert(q.drawn&&q.drop&&q.drop.ammo===12&&q.drop.reserve===33)
  assert.deepEqual(q.drop,p.drop)
  assert(!q.stowed&&!q.spare)
  assert(!host.swapWeapon(1))
  const rejoined=new Replica(new Mission(host.map,{coop:true}))
  assert(rejoined.accept(snapshot(host,0)))
  assert.deepEqual(rejoined.sim.players[1].drop,p.drop)
  for(const mutate of [a=>a.medical[p.id][0]=-1,a=>a.medical[p.id][1]=Infinity,
    a=>a.medical[p.id][7]=900,a=>a.units[p.id][30]=0,a=>a.units[p.id][32]=30]){
    const packet=snapshot(host,0)
    mutate(packet)
    assert(!rejoined.accept(packet))
    assert.deepEqual(rejoined.sim.players[1].drop,p.drop)
  }
  ticks(h,g,42,input)
  h.sendState()
  assert(!q.bleeding&&!q.bandage&&q.blood===p.blood&&q.blood<30)
  assert(host.switchSoldier(1))
  h.sendState()
  assert.notEqual(guest.players[1].id,q.id)
  assert.equal(q.blood,p.blood)
  assert.deepEqual(q.drop,p.drop)
})

test('rapid Bravo sector changes are authoritative before a snapshot and reject invalid headings',t=>{
  const [h,g]=deploy(t,emptyMap()),s=h.app.sim
  g.command('order',[1,'route',pos(12,42)])
  g.command('awareness',[1,0])
  g.command('awareness',[2,-Math.PI/2])
  for(const args of [[1],[1,null],[1,'0'],[1,7],[-1,1],[3,0],[1,1,2]])g.command('awareness',args)
  h.sendState()
  for(const sim of [s,g.app.sim]){
    assert.deepEqual(sim.teams[1].map(o=>o.watch),[0,-Math.PI/2])
    assert.deepEqual(sim.teams[1][0].draft,[pos(12,42)])
    assert(sim.teams[0].every(o=>o.watch==null))
  }
  g.command('awareness',[2,2])
  g.command('awareness',[2,.9])
  h.sendState()
  assert.equal(g.app.sim.teams[1][1].watch,.9)
  const data=structuredClone(snapshot(s,0))
  data.teams[1][0].watch='0'
  data.teams[1][1].watch=99
  assert(new Replica(g.app.sim).accept(data))
  assert(g.app.sim.teams[1].every(o=>o.watch==null))
})

test('both leaders see each other’s IDs without sharing assignments, removal or targeting',t=>{
  const [h,g]=deploy(t,sightLines()),s=h.app.sim,copy=g.app.sim
  const [one,two]=s.guards
  Object.assign(s.players[0],pos(-1,12))
  assert(identify(s,0,1,one))
  g.command('identify',[2,'identify',{id:two.id,x:two.x,z:two.z}])
  h.sendState()
  for(const sim of [s,copy])for(const side of [0,1]){
    const own=sim.guards[side],partner=sim.guards[1-side]
    assert.equal(guardMarker(sim,side,own).number,1)
    assert.deepEqual(guardMarker(sim,side,partner),{number:0})
    assert.deepEqual(sim.sync[side].targets.map(t=>t.id),[own.id])
    assert.equal(guardMarker(sim,side,{...partner}),null)
  }
  assert(identify(s,0,1,two))
  g.command('clearSync',[0])
  h.sendState()
  assert.equal(guardMarker(copy,0,copy.guards[1]).number,2)
  assert.deepEqual(guardMarker(copy,1,copy.guards[1]),{number:0})
  assert(clearSync(s,0))
  h.sendState()
  for(const sim of [s,copy])for(const side of [0,1]){
    assert(sim.guards.every(u=>!guardMarker(sim,side,u)))
    assert(sim.sync[side].assignments.every(n=>!n))
  }
})

test('overlapping optical tags expire per owner, including on rejoin and guard death',()=>{
  const s=new Mission(sightLines(),{coop:true,squadRange:5})
  const guard=s.guards[1],a=s.squads[0][0],b=s.squads[1][0]
  const attention=u=>{
    s.squadTarget(u,s.teams[u.side][0])
    return u.attention
  }
  function verify(first,second){
    const copy=new Mission(sightLines(),{coop:true})
    assert(new Replica(copy).accept(JSON.parse(JSON.stringify(snapshot(s,0)))))
    for(const sim of [s,copy]){
      const target=sim.units[guard.id]
      assert.deepEqual(sim.sync.map(p=>p.targets.length),[+first,+second])
      for(const side of [0,1]){
        const marker=guardMarker(sim,side,target)
        if(first||second)assert.equal(marker.number,Number(side?second:first))
        else assert.equal(marker,null)
      }
    }
  }
  function elapse(seconds){
    ageMarks(guard,seconds)
    for(const side of [0,1])updateSync(s,side)
  }
  s.ping(0,guard,'mark',true)
  verify(true,false)
  assert.equal(attention(a),guard.id)
  assert.equal(attention(b),null)
  elapse(10)
  s.ping(1,guard,'mark',true)
  verify(true,true)
  elapse(15)
  verify(false,true)
  assert.equal(attention(a),null)
  assert.equal(attention(b),guard.id)
  elapse(10)
  verify(false,false)
  s.ping(0,guard,'mark',true)
  s.damage(s.players[0],guard,1000)
  updateSync(s,0)
  verify(false,false)
  assert.equal(s.pings[0].id,null)
  assert.equal(guard.marks,null)
  const data=snapshot(s,0)
  data.pings[0].id=s.players[0].id
  const copy=new Mission(sightLines(),{coop:true})
  assert(new Replica(copy).accept(data))
  assert.equal(copy.pings[0].id,null)
})

test('partner optics never bias a clear local shot, even when the owner has no ID slots',()=>{
  const s=new Mission(sightLines(),{coop:true})
  const a=s.squads[1][0],[near,far]=s.guards
  Object.assign(a,pos(0,10))
  Object.assign(near,pos(-4,0))
  Object.assign(far,pos(4,-2))
  s.order(1,0,'free')
  const pick=()=>s.squadTarget(a,s.teams[1][0])
  assert.equal(pick(),near)
  // Fill Alpha's plan manually. Only the more distant guard gets a timed tag.
  for(const g of [near,...s.guards.slice(2)])assert(identify(s,0,0,g))
  assert.equal(s.sync[0].targets.length,3)
  s.ping(0,far,'mark',true)
  assert.deepEqual(guardMarker(s,1,far),{number:0})
  assert.equal(pick(),near)
  assert.equal(a.attention,near.id)
  assert.equal(s.sync[1].targets.length,0)
})

test('clearing the final scanner assignment retracts only that player’s tag',t=>{
  const [h,g]=deploy(t,sightLines(),five('recon'),five('recon'))
  const s=h.app.sim
  Object.assign(s.players[0],pos(1,12))
  assert(s.useTool(0,0,0))
  h.sendState()
  assert(!toolPreview(g.app.sim,g.app.sim.players[1],0,0).reason)
  g.command('tool',[0,0])
  h.sendState()
  for(const sim of [s,g.app.sim])assert.deepEqual(sim.guards[0].marks,[18,18])
  g.command('clearSync',[1])
  h.sendState()
  for(const sim of [s,g.app.sim])assert.deepEqual(sim.guards[0].marks,[18,18])
  g.command('clearSync',[2])
  h.sendState()
  for(const sim of [s,g.app.sim]){
    assert.deepEqual(sim.guards[0].marks,[18,0])
    assert.equal(guardMarker(sim,1,sim.guards[0]).number,0)
    assert.equal(guardMarker(sim,0,sim.guards[0]).number,1)
  }
  assert(clearSync(s,0))
  h.sendState()
  for(const sim of [s,g.app.sim])for(const side of [0,1])assert.equal(guardMarker(sim,side,sim.guards[0]),null)
})

test('guest binocular tag resolves after the queued zoom sample',t=>{
  const [h,g]=deploy(t,sightLines()),s=h.app.sim
  const p=s.players[1],target=s.guards[1]
  const yaw=Math.atan2(target.x-p.x,p.z-target.z),pitch=Math.atan2(up(target)-.2-up(p),dist(p,target))
  g.step(dt,{...neutral(),yaw,pitch,zoom:6})
  assert(!p.zoom)
  g.command('tag',[yaw,pitch])
  h.step(dt,neutral())
  h.sendState()
  for(const sim of [s,g.app.sim]){
    const mark=sim.units[target.id]
    assert.equal(guardMarker(sim,1,mark).number,1)
    assert.deepEqual(guardMarker(sim,0,mark),{number:0})
    assert.deepEqual(mark.marks,[0,25])
    assert(!sim.sync[0].targets.length)
  }
})
