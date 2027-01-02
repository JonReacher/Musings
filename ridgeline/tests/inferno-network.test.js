import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {infernoMap} from '../src/inferno/map.js'
import {incidentKinds,taskKinds} from '../src/inferno/config.js'
import {Online,Replica,snapshot} from '../src/network.js'
import {Mission,neutral} from '../src/sim.js'
import {checkMission,emptyMap,item} from '../src/world.js'
import {placeSite} from '../src/environment-sites.js'
import {MAX_STOPS} from '../src/orders.js'

// Use the ordered channel API, including version negotiation and guest
// approval, without relying on the availability of a remote broker.
function client(t,role='host'){
  const app={
    settings:{},input:{heading(){}},setup:{lobby(){return ''}},screen:'online',
    choice:'inferno',inferno:infernoMap(),library:[emptyMap()],
    start(map,side,coop,difficulty,squads){
      this.sim=new Mission(map,{coop,difficulty,squads,battleSeed:role==='host'?11:84});this.screen='game'
    },
    show(name){this.screen=name},
    leave(){this.sim=null;this.screen='menu'}
  }
  const net=new Online(app)
  Object.assign(net,{role,ticket:'0142',stage:'lobby',peer:{destroy(){}},map:role==='host'?app.inferno:null})
  t.after(()=>net.destroy())
  return net
}
function join(t,host,deploy=false){
  const guest=client(t,'guest'),a=new EventEmitter(),b=new EventEmitter()
  for(const [source,target] of [[a,b],[b,a]]){
    source.open=true;source.packets=[]
    source.send=msg=>{source.packets.push(JSON.parse(msg));target.emit('data',msg)}
    source.close=()=>{
      if(!source.open)return
      a.open=b.open=false;a.emit('close');b.emit('close')
    }
  }
  host.bind(a);guest.bind(b)
  host.accept()
  if(deploy){
    guest.setReady();host.start()
    assert(host.streaming&&guest.streaming)
  }
  return guest
}

test('Ash Crossing negotiates its key, while same-name custom maps still transfer validated settings',t=>{
  const h=client(t),g=join(t,h)
  assert.match(h.lobbyView(),/value="inferno" selected>Ash Crossing/)
  const manifest=h.partner.packets.find(p=>p.t==='manifest')
  assert.equal(manifest.inferno,5)
  const chunks=h.partner.packets.filter(p=>p.t==='chunk')
  assert.equal(chunks.length,1)
  assert.equal(JSON.parse(chunks[0].data),'ash-crossing-v5')
  assert.notEqual(h.map,g.map)
  assert.deepEqual(g.map.battlefield,h.map.battlefield)
  h.map=structuredClone(h.map)
  h.map.battlefield.waveSeconds=24
  h.offerMap()
  assert.equal(g.map.battlefield.waveSeconds,24)
  assert.equal(h.app.inferno.battlefield.waveSeconds,18)
  h.map=emptyMap()
  h.offerMap()
  assert(!g.map.battlefield)
  assert.doesNotMatch(h.lobbyView(),/id="net-intensity"/)
  assert.equal(h.setIntensity('inferno'),false)
  // No implicit opt-in based on a magic string in an old manifest.
  const id=h.revision+1
  g.manifest({...manifest,id,inferno:undefined})
  g.receiveMap({...chunks[0],id})
  assert.match(g.lastError,/invalid mission/i)
})

test('protocol 18 guests with older battlefield support can play classic maps only',t=>{
  for(const active of [false,true])for(const inferno of [undefined,1,2,3,4]){
    const net=client(t),channel=new EventEmitter(),packets=[]
    if(!active)net.map=emptyMap()
    Object.assign(channel,{open:true,send:text=>packets.push(JSON.parse(text)),close(){this.open=false}})
    net.bind(channel)
    net.receive(channel,{t:'ask',v:18,ticket:'0123',landform:2,population:1,environment:1,theater:1,operations:1,inferno})
    net.accept()
    if(active)assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
    else assert.equal(packets[0].t,'manifest')
  }
  const h=client(t),g=join(t,h)
  const first=h.partner.packets.find(p=>p.t==='manifest')
  g.manifest({...first,id:first.id+1,inferno:4})
  assert.match(g.lastError,/incompatible battlefield/i)
})

function territorialMap(hold=120){
  const map=infernoMap()
  map.battlefield.territory={x:0,z:0,radius:28,hold,minimum:1,ratio:2}
  return checkMission(map)
}

test('territory requires a matched capability and manifest even on a familiar battlefield',t=>{
  const h=client(t)
  h.map=territorialMap()
  const g=join(t,h),offer=h.partner.packets.find(p=>p.t==='manifest')
  assert.equal(offer.territory,3)
  const [friendly,enemy]=h.map.battlefield.territory.sides
  for(const peer of [h,g])assert.ok(peer.lobbyView().includes('Opening reserves · Friendly '+friendly.reserve+' · Enemy '+enemy.reserve))
  assert.deepEqual(g.map.battlefield.territory,h.map.battlefield.territory)
  assert.match(g.lobbyView(),/Territorial Supremacy/)
  for(const net of [g,h]){
    assert.match(net.lobbyView(),/Control zone.*2:1.*120 s/s)
    assert.doesNotMatch(net.lobbyView(),/Extraction|Prisoner|Copy all three/)
  }
  const request=g.partner.packets.find(p=>p.t==='ask')
  for(const territory of [undefined,1,2]){
    const old=new EventEmitter(),packets=[]
    Object.assign(old,{open:true,send:text=>packets.push(JSON.parse(text)),close(){this.open=false}})
    const other=client(t)
    other.map=h.map
    other.bind(old)
    old.emit('data',JSON.stringify({...request,territory}))
    other.accept()
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
  }
  const id=offer.id+1
  g.manifest({...offer,id,territory:undefined})
  for(const packet of h.partner.packets.filter(p=>p.t==='chunk'))g.receiveMap({...packet,id})
  assert.match(g.lastError,/invalid mission/i)
})

test('host hold survives duplicates, suspension and rejoin, then win and mutual elimination replicate',t=>{
  const h=client(t)
  h.map=territorialMap(3)
  for(const side of h.map.battlefield.territory.sides)Object.assign(side,{start:10,reserve:0})
  const g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const remove=u=>Object.assign(u,{hp:0,dead:true})
  s.guards.forEach(remove)
  Object.assign(s.players[0],{x:0,z:0})
  const first=snapshot(s,0)
  assert(!('report' in first))
  for(let i=0;i<40;i++)h.step(1/30,neutral())
  assert.equal(copy.territory.leader,0)
  assert.equal(copy.territory.held,1.33)
  assert.deepEqual(copy.territory.counts,s.territory.counts)
  assert.deepEqual(copy.territory.active,s.territory.active)
  assert(!g.replica.accept(first))
  assert(g.replica.accept(snapshot(s,0)))
  for(let i=0;i<60;i++)g.step(1/30,neutral())
  assert.equal(copy.territory.held,1.33)
  g.destroy()
  assert(h.suspended)
  for(let i=0;i<60;i++)h.step(1/30,neutral())
  const fresh=join(t,h,true)
  assert.equal(fresh.app.sim.territory.held,1.33)
  for(let i=0;i<50;i++)h.step(1/30,neutral())
  for(const net of [h,fresh]){
    assert.equal(net.app.sim.status,'won')
    assert.equal(net.app.sim.territory.held,3)
    assert.equal(net.app.sim.territory.reason,'hold')
  }
  const final=snapshot(s,0).report
  assert.deepEqual(snapshot(fresh.app.sim,0).report,final)
  fresh.destroy()
  const late=join(t,h,true)
  assert.deepEqual(snapshot(late.app.sim,0).report,final)
  h.restart()
  assert.equal(late.app.sim.territory.held,0)
  assert.deepEqual(h.app.sim.territory.report.countdowns,[0,0])
  assert.equal(h.app.sim.territory.report.samples.length,1)
  h.app.sim.units.forEach(remove)
  h.step(1/30,neutral())
  assert.equal(h.app.sim.status,'draw')
  assert.equal(late.app.sim.status,'draw')
  assert.equal(late.app.sim.territory.reason,'elimination')
  assert.deepEqual(snapshot(late.app.sim,0).report,snapshot(h.app.sim,0).report)
})

test('a report belongs to one finished round and invalid records leave the entire replica untouched',()=>{
  const map=territorialMap()
  map.battlefield.territory.timeLimit=1
  const s=new Mission(map,{coop:true}),guest=new Mission(map,{coop:true})
  const replica=new Replica(guest),before=snapshot(guest,0)
  for(let i=0;i<30;i++)s.step(1/30)
  const packet=snapshot(s,0),[totals,rows]=packet.report
  assert.equal(packet.state,'draw')
  assert(!replica.accept({...before,report:packet.report}))
  for(const report of [
    null,undefined,[],[totals],[[...totals,0],rows],
    ...totals.flatMap((_,i)=>[-1,.5,1e10].map(n=>[totals.with(i,n),rows])),
    [totals,[]],[totals,Array(66).fill(rows[0])],[totals,[rows[0],...rows]],
    [totals,rows.with(0,[0,51,0])],[totals,rows.with(0,[1,0,0])],
    [totals,rows.with(-1,[100,50,50])],[totals,rows.with(-1,[99,0,0])]
  ])assert(!replica.accept({...packet,report}))
  assert.deepEqual(snapshot(guest,0),before)
  assert(replica.accept(packet))
  assert(replica.accept(packet))
  assert.deepEqual(snapshot(guest,0).report,packet.report)
  const classic=new Mission(infernoMap(),{coop:true})
  assert(!new Replica(classic).accept({...snapshot(classic,0),report:packet.report}))
})

test('invalid territorial counters reject an entire snapshot and classic missions reject draws',()=>{
  const sim=new Mission(territorialMap(),{coop:true}),replica=new Replica(sim),before=snapshot(sim,0)
  const row=[4,2,0,100,150,150,6,4,40,40,40,40,4,4,0]
  for(const territory of [
    undefined,null,{},row.slice(1),[...row,1],
    ...row.flatMap((_,i)=>[null,.5,-2,1e9].map(n=>row.with(i,n))),
    row.with(2,-1),row.with(2,1),row.with(3,101),row.with(6,3),row.with(7,1),
    row.with(8,41),row.with(9,39),row.with(10,41),row.with(11,39),
    row.with(12,5),row.with(13,5),row.with(14,1),row.with(14,2),row.with(14,3)
  ]){
    const packet=snapshot(sim,0)
    packet.time=100;packet.territory=territory;packet.units[0][3]=1
    assert(!replica.accept(packet))
  }
  assert.deepEqual(snapshot(sim,0),before)
  assert(replica.accept({...before,time:100,territory:row}))
  for(const state of ['won','lost','draw'])
    assert(!replica.accept({...before,time:100,territory:row,state}))
  const classic=new Mission(infernoMap(),{coop:true}),guest=new Replica(classic)
  assert(!guest.accept({...snapshot(classic,0),territory:row}))
  assert(!guest.accept({...snapshot(classic,0),state:'draw'}))
})

test('a full territorial roster fits the relay and a new Bravo gets the live reserve ledger',t=>{
  const h=client(t)
  h.map=territorialMap()
  h.map.battlefield.territory.timeLimit=64
  const g=join(t,h)
  for(const net of [h,g])net.setSquad(Array(5).fill('miner'))
  g.setReady();h.start()
  const s=h.app.sim,copy=g.app.sim
  assert.equal(s.units.length,106)
  assert.deepEqual(s.territory.starting,[40,40])
  assert.deepEqual(copy.territory.reserves,[150,150])
  s.time=45
  for(let i=0;i<2;i++)h.step(1/30,neutral())
  assert.deepEqual(s.territory.deployed,[50,50])
  assert.deepEqual(copy.territory.reserves,[140,140])
  assert.deepEqual(copy.territory.active,[50,50])
  // Stress the relay budget with all 18 mines, 12 craters, 50 sightings
  // and both commanders' active and planned routes.
  for(const u of s.friendlies){
    for(let j=0;j<u.charges;j++)s.mines.push({owner:u.id,x:-40+u.id,z:-60+j,arm:1.5})
    u.charges=0;u.toolCool=1.5
  }
  for(let i=0;i<12;i++)s.battlefield.craters.push({x:-40+i,z:-45+i,radius:12,until:s.time+20})
  for(const u of s.units)Object.assign(u,{moving:2.9,alert:1,hit:.3,known:19,target:28,flash:.18,reload:1.2})
  const route=()=>Array.from({length:MAX_STOPS},(_,j)=>({x:-Math.PI/(j+1),z:-Math.E*(j+1),recon:true}))
  for(const o of s.teams.flat())Object.assign(o,{
    mode:'recon',roe:'hold',preSync:'hold',watch:-Math.PI/3,reconUntil:s.time+6,
    points:route(),draft:route()
  })
  s.sync=s.players.map((_,side)=>({
    targets:s.guards.slice(3*side,3*side+3).map((v,j)=>({id:v.id,mask:3,number:j+1})),player:3,assignments:[1,2]
  }))
  s.reports=s.guards.map(({id,x,z})=>({id,x,z,time:s.time,side:1,group:2}))
  s.territory.replacements[1]--
  // Also round-trip the maximum number of thrown grenades.
  for(const u of s.friendlies){
    u.grenades=0
    for(let index=0;index<4;index++)s.thrown.push({owner:u.id,index,x:u.x,y:1.5,z:u.z,age:.75})
  }
  h.sendState()
  const packet=h.partner.packets.at(-1)
  assert(Buffer.byteLength(JSON.stringify(packet))<15900)
  const ledger=snapshot(s,0).territory
  assert.deepEqual(snapshot(copy,0).territory,ledger)
  assert.equal(copy.reports.length,50)
  assert.equal(copy.mines.length,18)
  assert.equal(copy.thrown.length,24)
  const state=snapshot(s,0)
  assert(!g.replica.accept({...state,territory:ledger.with(13,4)}))
  assert(!g.replica.accept({...state,territory:ledger.with(4,141).with(10,49).with(6,49)}))
  g.destroy()
  const fresh=join(t,h,true)
  assert.deepEqual(snapshot(fresh.app.sim,0).territory,ledger)
  // Keep the stress roster above and include all 65 terminal graph samples.
  s.time=64;s.status='draw';s.territory.reason='time'
  const rows=Array.from({length:64},(_,i)=>[100*i,(i*7)%51,(i*13)%51])
  rows.push([6400,...s.territory.counts])
  s.territory.report.samples=rows
  h.sendState()
  const final=h.partner.packets.at(-1)
  assert(Buffer.byteLength(JSON.stringify(final))<15900)
  assert.deepEqual(fresh.app.sim.territory.report.samples,rows)
  h.restart()
  assert.deepEqual(fresh.app.sim.territory.reserves,[150,150])
  assert.deepEqual(fresh.app.sim.territory.replacements,[4,4])
})

test('both peers adjudicate the same optional round limit and reject an altered result',t=>{
  for(const resolution of ['draw','majority']){
    const h=client(t)
    h.map=territorialMap()
    Object.assign(h.map.battlefield.territory,{timeLimit:30,resolution,radius:5})
    const g=join(t,h,true),s=h.app.sim
    Object.assign(s.players[0],{x:0,z:0})
    s.time=30-1/30
    h.step(1/30,neutral())
    const result=resolution==='draw'?'draw':'won'
    assert.equal(s.status,result)
    assert.equal(g.app.sim.status,result)
    assert.equal(g.app.sim.territory.reason,'time')
    const probe=new Replica(new Mission(h.map,{coop:true}))
    assert(!probe.accept({...snapshot(s,0),state:'lost'}))
  }
})

test('only Alpha selects Ash Crossing intensity, re-offering the roster and preserving it on restart',t=>{
  const h=client(t),g=join(t,h),original=structuredClone(h.map)
  assert.match(h.lobbyView(),/id="net-intensity"[\s\S]*value="frontline" selected>Frontline/)
  assert.doesNotMatch(g.lobbyView(),/id="net-intensity"/)
  assert(!g.setIntensity('inferno'))
  assert(!h.setIntensity('frontline'))
  assert(!h.setIntensity('toString'))
  h.night=true
  for(const preset of ['inferno','restrained','frontline','inferno']){
    g.setReady()
    assert(h.ready&&h.setIntensity(preset))
    assert(!h.ready&&!g.ready&&g.night)
    const chunks=h.partner.packets.filter(p=>p.t==='chunk'&&p.id===h.revision)
    const offered=JSON.parse(chunks.map(p=>p.data).join(''))
    if(preset==='frontline')assert.equal(offered,'ash-crossing-v5')
    else assert.equal(offered.battlefield.preset,preset)
    assert.deepEqual(h.app.inferno,original)
    assert.equal(g.map.battlefield.preset,preset)
    assert.deepEqual(g.map.battlefield,h.map.battlefield)
  }
  g.setReady();h.start()
  assert(!h.setIntensity('restrained'))
  h.restart()
  for(const net of [h,g]){
    assert(net.streaming)
    assert.equal(net.app.sim.battlefield.config.preset,'inferno')
    assert.equal(net.app.sim.battlefield.config.squads,6)
  }
})

test('Bravo restores the host phase and all eight live director channels on reconnect',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const d=copy.battlefield.director,localRandom=d.random
  Object.assign(s.battlefield.director,{phase:'surge',until:23.456,infantry:1,armor:2,reinforcements:1.67,
    artillery:0,events:1.777,ambient:.3,environment:.55,audio:1.22})
  const row=['surge',2346,1,2,1.67,0,1.777,.3,.55,1.22]
  h.sendState()
  assert.equal(copy.battlefield.director,d)
  assert.equal(d.random,localRandom)
  assert.deepEqual(snapshot(copy,0).director,row)
  g.destroy()
  assert(!h.setIntensity('inferno'))
  const fresh=join(t,h,true)
  assert.deepEqual(snapshot(fresh.app.sim,0).director,row)
})

test('malformed or unconfigured director state cannot partially change a mission',()=>{
  const s=new Mission(infernoMap(),{coop:true}),replica=new Replica(s)
  const before=snapshot(s,0),row=before.director
  for(const director of [
    undefined,null,{},row.slice(1),[...row,1],['x',...row.slice(1)],
    ...[-1,1.2,1e10+1,null].map(until=>row.with(1,until)),
    ...row.slice(2).flatMap((_,i)=>[-.01,2.01,Infinity,'1',null].map(v=>row.with(i+2,v)))
  ]){
    const p=snapshot(s,0)
    p.time=100;p.units[0][3]=1;p.director=director
    assert(!replica.accept(p))
  }
  assert.deepEqual(snapshot(s,0),before)
  const map=infernoMap()
  delete map.battlefield.preset
  for(const m of [map,emptyMap()]){
    const classic=new Mission(m,{coop:true}),packet=snapshot(classic,0),remote=new Replica(classic)
    assert(!Object.hasOwn(packet,'director'))
    assert(!remote.accept({...packet,director:row}))
    assert(remote.accept(packet))
  }
})

test('Bravo receives independent objective, outage and incident clocks, including on reconnect',t=>{
  const h=client(t),g=join(t,h,true),b=h.app.sim.battlefield,copy=g.app.sim.battlefield
  b.outage={point:1,until:42.357}
  for(const [i,kind] of incidentKinds.entries()){
    b.incident={kind,point:i%3,until:9.124,private:1}
    b.task={kind:taskKinds[i%taskKinds.length],point:(i+1)%3,status:['active','secured','lost'][i%3],
      cause:kind,progress:i%2,until:37.5}
    h.sendState()
    assert.deepEqual(copy.incident,{kind,point:i%3,until:9.12})
    assert.deepEqual(copy.outage,{point:1,until:42.36})
    assert.deepEqual(copy.task,b.task)
  }
  b.task={kind:'recover',point:2,status:'active',progress:.4168,until:29.122,cause:'front'}
  g.destroy()
  const fresh=join(t,h,true),late=fresh.app.sim.battlefield
  assert.deepEqual(late.task,{...b.task,progress:.417,until:29.12})
  assert.deepEqual(late.outage,copy.outage)
  assert.deepEqual(late.incident,copy.incident)
  b.outage=null
  h.sendState()
  assert.equal(late.outage,null)
  assert(late.incident&&late.task)
  b.incident=b.task=null
  h.sendState()
  assert.equal(late.incident,null)
  assert.equal(late.task,null)
})

test('bad incident indexes, task progress and outage clocks reject the whole update',()=>{
  const s=new Mission(infernoMap(),{coop:true}),replica=new Replica(s),before=snapshot(s,0)
  const limits={task:[2,1e10,taskKinds.length-1,2,1000,incidentKinds.length],
    outage:[2,1e10],incident:[2,1e10,incidentKinds.length-1]}
  for(const [name,row] of Object.entries(limits)){
    for(const bad of [
      undefined,{},row.slice(1),[...row,0],
      ...row.flatMap((max,i)=>[-1,max+1,.2,null,'0',Infinity].map(v=>row.with(i,v)))
    ]){
      const packet=snapshot(s,0)
      packet.time=100;packet.front[0][1]=88;packet.units[0][3]=1
      Object.assign(packet,limits,{[name]:bad})
      assert(!replica.accept(packet))
    }
  }
  assert.deepEqual(snapshot(s,0),before)
  const legacy=infernoMap(),disabled=infernoMap()
  delete legacy.battlefield.events
  disabled.battlefield.events=[]
  for(const map of [emptyMap(),legacy,disabled]){
    const classic=new Mission(map,{coop:true}),packet=snapshot(classic,0),remote=new Replica(classic)
    assert(remote.accept(packet))
    for(const [name,row] of Object.entries(limits)){
      assert(!Object.hasOwn(packet,name))
      assert(!remote.accept({...packet,[name]:row}))
    }
  }
})

test('Bravo observes a live battle, recycled slots and all three points across reconnect and restart',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const units=s.units.filter(u=>u.battle)
  assert(units.some(u=>u.side===4)&&units.some(u=>u.side===2))
  assert.equal(copy.friendlies.length,6)
  for(let i=0;i<300;i++){
    g.step(1/30,neutral())
    h.step(1/30,neutral())
  }
  assert(h.partner.packets.some(p=>p.event?.type==='shot'&&s.units[p.event.id]?.battle))
  assert(h.partner.packets.some(p=>p.event?.type==='battle'&&p.event.event==='vehicle.fire'))
  assert(h.partner.packets.some(p=>p.event?.type==='battle'&&p.event.event==='vehicle.round'))
  assert(h.partner.packets.some(p=>p.event?.event==='barrage.impact'&&p.event.kind==='flare'))
  assert.deepEqual(snapshot(copy,0).motor,snapshot(s,0).motor)
  assert.equal(copy.stats.shots,0)
  assert.equal(copy.time,10)
  const u=units.find(u=>u.side===4)
  Object.assign(u,{dead:true,waiting:true,hp:0})
  h.sendState()
  assert(copy.units[u.id].waiting)
  Object.assign(u,{dead:false,waiting:false,hp:50,ammo:0,reload:1.2})
  Object.assign(s.battlefield.points[0],{owner:-1,pressure:-.54})
  h.sendState()
  assert(!copy.units[u.id].waiting)
  assert.equal(copy.units[u.id].hp,50)
  assert.equal(copy.units[u.id].reload,1.2)
  g.destroy()
  assert(h.suspended)
  const fresh=join(t,h,true),remote=fresh.app.sim
  assert.equal(remote.units[u.id].hp,50)
  assert.equal(remote.battlefield.points[0].owner,-1)
  assert.equal(remote.battlefield.points[0].pressure,-.54)
  assert.equal(remote.time,10)
  h.restart()
  assert.equal(fresh.app.sim.time,0)
  assert.equal(fresh.app.sim.units.length,s.units.length)
})

test('reject malformed front, reserve and rifle records before applying either roster',()=>{
  const sim=new Mission(infernoMap(),{coop:true}),replica=new Replica(sim)
  const u=sim.units.find(u=>u.battle&&u.side===4)
  for(const damage of [
    p=>delete p.front,p=>p.front.pop(),p=>p.front[1][0]=2,p=>p.front[0][1]=-101,
    p=>p.front[0][1]=1.5,p=>p.units[u.id].pop(),p=>p.units[u.id][4]=64,
    p=>p.units[0][4]=80
  ]){
    const packet=snapshot(sim,0)
    packet.time=4281
    damage(packet)
    assert(!replica.accept(packet))
    assert.equal(sim.time,0)
  }
  assert(replica.accept(snapshot(sim,0)))
  const classic=new Mission(emptyMap(),{coop:true})
  assert(!new Replica(classic).accept({...snapshot(classic,0),front:[]}))
  assert(!new Replica(classic).accept({...snapshot(classic,0),motor:[]}))
  assert(!new Replica(classic).accept({...snapshot(classic,0),craters:[]}))
})

test('host vehicle positions, aim, wrecks and replacements survive a Bravo reconnect',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const fleet=s.battlefield.vehicles,remote=copy.battlefield.vehicles
  const air=fleet.findIndex(v=>v.kind==='heli')
  assert(air>=0)
  const craft=remote[air]
  const identity=v=>[v.kind,v.k,v.f]
  assert.deepEqual(fleet.map(identity),remote.map(identity))
  Object.assign(fleet[air],{x:-10.574,z:32.298,y:14.231,yaw:-.8643,turret:1.4972,hp:1,active:true,crashed:false})
  h.sendState()
  assert.equal(remote[air],craft)
  assert.deepEqual([craft.x,craft.z,craft.y,craft.yaw,craft.turret,craft.hp,craft.integrity],
    [-10.57,32.3,14.23,-.864,1.497,1,1])
  g.destroy()
  Object.assign(fleet[air],{hp:0,crashed:true,y:1})
  const fresh=join(t,h,true),wreck=fresh.app.sim.battlefield.vehicles[air]
  assert(wreck.crashed&&wreck.active&&!wreck.integrity&&wreck.y===1)
  Object.assign(fleet[air],{crashed:false,active:false})
  h.sendState()
  assert(!wreck.active&&!wreck.crashed)
  Object.assign(fleet[air],{active:true,y:26,hp:2})
  h.sendState()
  assert(wreck.active&&wreck.y===26&&wreck.hp===2&&wreck.integrity===2)
  assert.deepEqual(identity(wreck),identity(craft))
})

test('bad vehicle slots, positions, flags, angles and health invalidate the entire update',()=>{
  const s=new Mission(infernoMap(),{coop:true}),replica=new Replica(s),fleet=s.battlefield.vehicles
  const i=fleet.findIndex(v=>v.kind==='tank')
  assert(i>=0)
  const before=snapshot(s,0)
  for(const corrupt of [
    p=>delete p.motor,p=>p.motor.pop(),p=>p.motor.push(p.motor[i]),p=>p.motor[i]=null,
    p=>p.motor[i].push(1),p=>p.motor[i][0]=s.world.bound*100+1,p=>p.motor[i][1]=null,
    p=>p.motor[i][2]=50000,p=>p.motor[i][3]=9999,p=>p.motor[i][4]=Infinity,
    p=>p.motor[i][5]=-1,p=>p.motor[i][5]=3,p=>p.motor[i][5]=1.1,p=>p.motor[i][6]=4,p=>p.motor[i][6]=3
  ]){
    const p=snapshot(s,0)
    p.time=123;p.front[0][1]=82;p.units[0][3]=1
    corrupt(p)
    assert(!replica.accept(p))
  }
  assert.deepEqual(snapshot(s,0),before)
})

test('only bounded live vehicle cues travel to Bravo, independently of authoritative damage',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const base={type:'battle',vehicle:0,f:s.battlefield.vehicles[0].f,time:0,x:1,y:2,z:3}
  const fire={...base,event:'vehicle.fire',end:{x:4,y:2,z:-6}}
  const hit={...base,event:'vehicle.hit'},loss={...base,event:'vehicle.loss',silent:true}
  s.events.length=copy.events.length=0
  const before=snapshot(copy,0).motor
  s.events.push({...fire,privateData:'discard'},{...hit},{...loss},{...base,event:'unknown'})
  h.flushEvents();h.flushEvents()
  assert.deepEqual(copy.events,[fire,hit,loss])
  assert.deepEqual(snapshot(copy,0).motor,before)
  for(const invalid of [
    {vehicle:-1},{vehicle:1.5},{vehicle:999},{f:1-base.f},{x:s.world.bound+5},{y:1e9},{time:NaN},
    {time:-1},{end:null},{end:{x:1,y:1,z:1e8}},{event:'vehicle.run'},{silent:true}
  ])g.receiveEvent({...fire,...invalid})
  assert.equal(copy.events.length,3)
  h.partner.dataChannel={bufferedAmount:34000}
  s.emit('battle',fire);h.flushEvents()
  assert.equal(copy.events.length,3)
  h.partner.dataChannel.bufferedAmount=0
  for(let j=0;j<32;j++)s.emit('battle',fire)
  h.flushEvents()
  assert.equal(copy.events.length,27)
  for(let j=0;j<200;j++)g.receiveEvent(hit)
  assert.equal(copy.events.length,128)
})

test('vehicle contacts carry bounded presentation data without changing Bravo damage or spawn state',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const {mobiles,bound,sight}=s.world
  const slot=kind=>mobiles.find(v=>v.kind===kind).index
  const tank=slot('tank'),mg=slot('mg'),heli=slot('heli'),apc=slot('apc')
  const at=vehicle=>({type:'battle',vehicle,f:mobiles[vehicle].f,time:2,x:-1,y:2,z:8})
  const start={x:4,y:1.7,z:-9},normal=[0,.6,-.8]
  const round={...at(mg),event:'vehicle.round',solid:true,hit:false,start}
  const contact={...round,sourceMobile:tank,material:'metal',normal}
  const cannon={...at(tank),event:'vehicle.hit',sourceMobile:apc}
  const crash={...at(heli),event:'vehicle.hit',sourceMobile:heli}
  const valid=[contact,cannon,crash,
    {...round,...at(apc),solid:false,hit:true,material:null,normal:null},
    {...round,...at(heli),solid:false,x:bound+sight},
    ...['wood','stone','glass','dirt'].map(material=>({...round,material,normal}))
  ]
  const before=snapshot(copy,0)
  s.events.length=copy.events.length=0
  for(const cue of valid)s.events.push({...cue,damage:999,secret:1,
    ...(cue.start?{start:{...start,extra:1}}:{})})
  const invalid=[
    ...[null,-1,'0',.5,mobiles.length].flatMap(sourceMobile=>[contact,cannon,crash].map(e=>({...e,sourceMobile}))),
    {...cannon,sourceMobile:tank},{...crash,sourceMobile:apc},{...cannon,...at(mg)},
    {...contact,event:'vehicle.fire',end:start},{...contact,event:'vehicle.loss'},
    ...[
      {...at(tank)},{vehicle:-1},{f:1-round.f},{time:Infinity},{x:bound+sight+1},{y:-500},
      {start:null},{start:{...start,x:bound+1}},{start:{...start,y:501}},{end:start},{silent:true},
      {solid:1},{hit:0},{hit:true},{solid:false},{sourceMobile:mg},{material:'wood'},
      {material:'unknown',sourceMobile:undefined},{material:{}},{normal:[0,1.01,1]},{normal:[0,1]},
      {normal:[1,0,null]},{normal:{x:1,y:0,z:0}}
    ].map(p=>({...contact,...p}))
  ]
  s.events.push(...invalid)
  h.flushEvents()
  assert.deepEqual(copy.events,valid)
  for(const cue of invalid)g.receiveEvent(cue)
  assert.deepEqual(copy.events,valid)
  assert.deepEqual(snapshot(copy,0),before)
})

test('battlefields preserve valid impact and blast normals and mobile slots and reject malformed ones',t=>{
  const h=client(t),g=join(t,h)
  h.setSquad(Array(5).fill('engineer'))
  g.setReady();h.start()
  const s=h.app.sim,copy=g.app.sim
  const id=s.friendlies.find(u=>u.kit==='engineer').id
  const at={x:-2,y:1,z:4},normal=[0,0,-1]
  s.events.length=copy.events.length=0
  for(const event of [
    {type:'impact',id,start:{x:0,y:1,z:0},end:at,material:'metal'},
    {type:'blast',id,kind:'armor',...at}
  ]){
    for(const bad of [[0,2,0],[1,0],{},[0,null,1]])s.events.push({...event,normal:bad})
    for(const sourceMobile of [-1,null,'0',.4,s.world.mobiles.length])s.events.push({...event,normal,sourceMobile})
    s.events.push({...event,normal,sourceMobile:0})
  }
  s.events.push({type:'shot',id,start:at,sourceMobile:0},{type:'msg',text:'invalid',sourceMobile:0})
  h.flushEvents()
  assert.deepEqual(copy.events.map(e=>[e.type,e.normal,e.sourceMobile]),[['impact',normal,0],['blast',normal,0]])
})

test('full battlefield, 18 mines, guard reports and 48 route pins still fit the relay',t=>{
  const h=client(t)
  h.map=infernoMap()
  h.map.battlefield.squads=8
  h.map.landform.size=1000
  delete h.map.terrainPaint
  for(let i=0;i<3400;i++)h.map.items.push(item('truck',100+3*Math.floor(i/100),7*(i%100)-350))
  for(let i=0;i<20;i++)h.map.items.push(item('guard',-40+4*i,-65))
  const g=join(t,h)
  for(const net of [h,g])net.setSquad(Array(5).fill('miner'))
  g.setReady();h.start()
  assert(h.streaming&&g.streaming)
  const s=h.app.sim,copy=g.app.sim
  const route=()=>Array.from({length:MAX_STOPS},(_,j)=>({x:-Math.PI/(j+1),z:-Math.E*(j+1),recon:true}))
  for(const u of s.friendlies){
    for(let j=0;j<u.charges;j++)s.mines.push({owner:u.id,x:-40+u.id,z:-60+j,arm:1.5})
    u.charges=0;u.toolCool=1.5
  }
  for(const u of s.units)Object.assign(u,{yaw:-2.71,moving:2.9,alert:1,hit:.3,known:19,target:28})
  s.time=13456.652323232384
  s.battlefield.task={kind:'resupply',point:2,status:'active',progress:.995,until:13476.33,cause:'contested'}
  s.battlefield.outage={point:2,until:13486.32}
  s.battlefield.incident={point:1,until:13466.55,kind:'contested'}
  for(let i=0;i<12;i++)s.battlefield.craters.push({x:-400+i,z:-405+i,radius:12,until:s.time+20})
  for(const o of s.teams.flat())Object.assign(o,{
    mode:'recon',roe:'hold',preSync:'hold',watch:-Math.PI/3,reconUntil:s.time+6,
    points:route(),draft:route()
  })
  s.reports=[...s.guards,...s.intel,{id:-1}].map(({id})=>({
    id,x:-13-Math.PI,z:14+Math.E,time:s.time,side:1,group:2
  }))
  s.sync=s.players.map((_,side)=>({
    targets:s.guards.slice(3*side,3*side+3).map((v,j)=>({id:v.id,mask:3,number:j+1})),player:3,assignments:[1,2]
  }))
  // Large world coordinates, dense reports and a full grenade belt in play
  // exercise the compression path even with only two route lists per group.
  for(const u of s.friendlies){
    u.grenades=0
    for(let index=0;index<4;index++)s.thrown.push({owner:u.id,index,x:u.x,y:1.5,z:u.z,age:.75})
  }
  for(const [kind,count] of [['smoke',6],['structure',4],['wreck',4],['flare',1]])
    for(let i=0;i<count;i++)placeSite(s.environmentFx,'environment.'+kind,{x:-410+i*8,z:400,y:1})
  for(const u of s.guards)Object.assign(u,{crouch:true,aim:true,flash:.17,marks:[19,15],tagged:15,reload:1.75})
  assert(JSON.stringify(snapshot(s,43512)).length>15900)
  h.sendState()
  const packet=h.partner.packets.at(-1)
  assert(packet.packed&&Buffer.byteLength(JSON.stringify(packet))<15900)
  assert.equal(copy.time,13456.65)
  assert(!g.replica.accept({...packet,packed:'invalid'}))
  assert(!g.replica.accept({...packet,session:0}))
  assert(!new Replica(new Mission(emptyMap(),{coop:true})).accept(packet))
  assert.deepEqual(copy.mines,s.mines)
  assert.deepEqual(snapshot(copy,0).craters,snapshot(s,0).craters)
  for(const field of ['task','outage','incident'])assert.deepEqual(copy.battlefield[field],s.battlefield[field])
  for(const o of copy.teams.flat())for(const stops of [o.points,o.draft])assert.deepEqual(stops,route())
})

test('Bravo restores active craters before movement prediction and clears expired zones on restart',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const zones=copy.world.craters
  assert.equal(copy.battlefield.craters,zones)
  s.time=8
  s.battlefield.craters.push({x:4.212,z:-9.141,radius:2.257,until:11.867},{x:0,z:8,radius:1,until:8})
  h.sendState()
  const active=[{x:4.21,z:-9.14,radius:2.26,until:11.87}]
  assert.equal(copy.world.craters,zones)
  assert.deepEqual(zones,active)
  g.destroy()
  const fresh=join(t,h,true),late=fresh.app.sim.world.craters
  assert.deepEqual(late,active)
  s.time=12
  h.sendState()
  assert.deepEqual(late,[])
  s.battlefield.craters.push({x:1,z:0,radius:1,until:15})
  h.sendState()
  assert.equal(late.length,1)
  h.restart()
  assert.deepEqual(fresh.app.sim.world.craters,[])
})

test('newly received crater slows replay of pending Bravo movement',()=>{
  const h=new Mission(infernoMap(),{coop:true}),s=new Mission(infernoMap(),{coop:true})
  const replica=new Replica(s),p=s.players[1],{x,z}=p
  h.battlefield.craters.push({x,z,radius:3,until:5})
  replica.predict({...neutral(),z:1,yaw:0},1/30)
  const predicted=z-p.z
  assert(predicted>0)
  assert(replica.accept(snapshot(h,0)))
  assert(z-p.z>0&&z-p.z<predicted)
})

test('invalid crater positions, sizes or clocks reject the entire snapshot',()=>{
  const s=new Mission(infernoMap(),{coop:true}),replica=new Replica(s)
  const before=snapshot(s,0)
  const row=[11,21,100,300]
  for(const craters of [
    undefined,null,{},Array(13).fill(row),[null],[[...row,0]],[[NaN,0,100,300]],
    [[8001,0,100,300]],[[0,-8001,100,300]],[[0,0,99,300]],[[0,0,1201,300]],
    [[0,0,100,100]],[[0,0,100,2101]],[[0,0,100,201.5]]
  ]){
    const p=snapshot(s,1)
    p.craters=craters;p.time=100;p.units[0][3]=1
    assert(!replica.accept(p))
  }
  assert.deepEqual(snapshot(s,0),before)
})

test('barrage cues copy only typed presentation fields and cannot create a gameplay crater',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  s.events.length=copy.events.length=0
  const cues=[]
  for(const kind of ['mortar','artillery','flare','smoke','distant'])for(const phase of ['incoming','impact']){
    const cue={type:'battle',time:3,x:1,y:.2,z:5,kind,event:'barrage.'+phase,region:7,
      cosmetic:kind==='distant',remaining:phase==='incoming'?.7:0,radius:kind==='flare'?40:3}
    cues.push(cue)
    s.events.push({...cue,damage:60,privateData:1})
  }
  h.flushEvents()
  assert.deepEqual(copy.events,cues)
  for(const bad of [
    {region:-1},{region:8},{region:.5},{kind:'shell'},{cosmetic:1},{radius:0},{radius:41},{radius:null},
    {remaining:Infinity},{remaining:-.1},{remaining:4.1},{event:'barrage.launch'},{x:9999},{time:-1}
  ])g.receiveEvent({...cues[0],...bad})
  assert.deepEqual(copy.events,cues)
  assert.deepEqual(copy.world.craters,[])
})

test('slow city loads allow two renderer builds and restore the normal disconnect window after launch',t=>{
  const callbacks=[]
  t.mock.method(globalThis,'setInterval',fn=>{callbacks.push(fn);return 0})
  const h=client(t)
  h.map=territorialMap()
  const g=join(t,h)
  g.setReady()
  // The host can still be building its local renderer before start arrives.
  const pulse=net=>{
    callbacks.length=0
    net.keepAlive()
    net.lastSeen-=31000
    callbacks[0]()
  }
  pulse(g)
  assert.ok(g.partner?.open&&g.ready)
  h.start()
  assert.ok(h.streaming&&g.streaming)
  // During restart Bravo is still showing the previous deployment.
  g.receive(g.partner,{t:'loading',session:g.session})
  pulse(g)
  assert.ok(g.partner?.open)
  h.restart()
  assert.ok(g.streaming&&h.streaming)
  assert.equal(g.loadingUntil,0)
  pulse(h)
  assert.equal(h.partner,null)
})
