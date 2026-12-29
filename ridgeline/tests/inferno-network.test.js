import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {infernoMap} from '../src/inferno/map.js'
import {Online,Replica,snapshot} from '../src/network.js'
import {Mission,neutral} from '../src/sim.js'
import {emptyMap,item} from '../src/world.js'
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
  assert.equal(manifest.inferno,1)
  const chunks=h.partner.packets.filter(p=>p.t==='chunk')
  assert.equal(chunks.length,1)
  assert.equal(JSON.parse(chunks[0].data),'ash-crossing-v1')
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
  // No implicit opt-in based on a magic string in an old manifest.
  const id=h.revision+1
  g.manifest({...manifest,id,inferno:undefined})
  g.receiveMap({...chunks[0],id})
  assert.match(g.lastError,/invalid mission/i)
})

test('a pre-Inferno guest can still play classic maps but cannot start an incompatible battlefield',t=>{
  for(const active of [false,true]){
    const net=client(t),channel=new EventEmitter(),packets=[]
    if(!active)net.map=emptyMap()
    Object.assign(channel,{open:true,send:text=>packets.push(JSON.parse(text)),close(){this.open=false}})
    net.bind(channel)
    net.receive(channel,{t:'ask',v:10,ticket:'0123',landform:2,population:1,environment:1,theater:1,operations:1})
    net.accept()
    if(active)assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
    else assert.equal(packets[0].t,'manifest')
  }
})

test('Bravo observes a live battle, recycled slots and all three points across reconnect and restart',t=>{
  const h=client(t),g=join(t,h,true),s=h.app.sim,copy=g.app.sim
  const units=s.units.filter(u=>u.battle)
  assert(units.some(u=>u.side===4)&&units.some(u=>u.side===2))
  assert.equal(copy.friendlies.length,10)
  for(let i=0;i<300;i++){
    g.step(1/30,neutral())
    h.step(1/30,neutral())
  }
  assert(h.partner.packets.some(p=>p.event?.type==='shot'&&s.units[p.event.id]?.battle))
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
})

test('full battlefield, 30 mines, guard reports and 72 route pins still fit the relay',t=>{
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
  for(const o of s.teams.flat())Object.assign(o,{
    mode:'recon',roe:'sync',preSync:'return',paused:true,reconRule:'return',reconUntil:s.time+6,
    points:route(),draft:route(),draftRoe:'return',staged:{cmd:'moveRoute',p:null,points:route(),roe:'return'}
  })
  s.reports=[...s.guards,...s.intel,{id:-1}].map(({id})=>({
    id,x:-13-Math.PI,z:14+Math.E,time:s.time,side:1,group:2
  }))
  s.sync=s.players.map((_,side)=>({
    targets:s.guards.slice(4*side,4*side+4).map((v,j)=>({id:v.id,mask:3,number:j+1})),assignments:[1,2,3,4]
  }))
  assert(JSON.stringify(snapshot(s,43512)).length>15900)
  h.sendState()
  const packet=h.partner.packets.at(-1)
  assert(packet.packed&&Buffer.byteLength(JSON.stringify(packet))<15900)
  assert.equal(copy.time,13456.65)
  assert(!g.replica.accept({...packet,packed:'invalid'}))
  assert(!g.replica.accept({...packet,session:0}))
  assert(!new Replica(new Mission(emptyMap(),{coop:true})).accept(packet))
  assert.deepEqual(copy.mines,s.mines)
  for(const o of copy.teams.flat())for(const stops of [o.points,o.draft,o.staged.points])assert.deepEqual(stops,route())
})
