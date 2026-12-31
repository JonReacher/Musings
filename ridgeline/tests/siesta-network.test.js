import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {Online,Replica,snapshot} from '../src/network.js'
import {Mission,neutral} from '../src/sim.js'
import {configure} from '../src/arsenal.js'
import {KITS,seat,weaponFor} from '../src/kits.js'
import {MAX_STOPS} from '../src/orders.js'
import {siestaMap,siestaName} from '../src/siesta.js'
import {emptyMap,pos} from '../src/world.js'

// In-memory data channels exercise the real approval, transfer and resume
// paths without contacting a signalling service.
function client(t,role='host'){
  const app={
    settings:{},input:{heading(){}},setup:{lobby(){return ''}},screen:'online',
    choice:'siesta',siesta:siestaMap(),library:[emptyMap()],
    start(map,side,coop,difficulty,squads){
      this.sim=new Mission(map,{coop,difficulty,squads});this.screen='game'
    },
    show(name){this.screen=name},
    leave(){this.sim=null;this.screen='menu'}
  }
  const net=new Online(app)
  Object.assign(net,{role,ticket:'0142',stage:'lobby',peer:{destroy(){}},map:role==='host'?app.siesta:null})
  t.after(()=>net.destroy())
  return net
}
function join(t,host){
  const guest=client(t,'guest'),a=new EventEmitter(),b=new EventEmitter()
  for(const [source,target] of [[a,b],[b,a]]){
    source.open=true;source.sent=[]
    source.send=msg=>{source.sent.push(JSON.parse(msg));target.emit('data',msg)}
    source.close=()=>{
      if(!source.open)return
      a.open=b.open=false;a.emit('close');b.emit('close')
    }
  }
  host.bind(a);guest.bind(b)
  host.accept()
  return guest
}
function deploy(t,host){
  const guest=join(t,host)
  guest.setReady();host.start()
  assert(host.streaming&&guest.streaming)
  return guest
}
function ticks(host,guest,count){
  for(let i=0;i<count;i++){
    guest.step(1/30,neutral())
    host.step(1/30,neutral())
  }
}

test('Siesta uses one built-in key and a local map, never trusted scenario data from the host',t=>{
  const h=client(t),g=join(t,h)
  const chunks=h.partner.sent.filter(p=>p.t==='chunk')
  assert.equal(chunks.length,1)
  assert.equal(JSON.parse(chunks[0].data),'siesta-v2')
  assert.notEqual(h.map,g.map)
  assert.deepEqual(g.map,h.map)
  assert.equal(typeof g.map.terrain.height,'function')
  assert.match(h.lobbyView(),/value="siesta" selected>Siesta Village/)
  for(const net of [h,g]){
    assert.match(net.lobbyView(),/Recon point/)
    assert.doesNotMatch(net.lobbyView(),/prisoner|rescue|escort/i)
  }
  // A custom mission may have the same title. It still needs the normal
  // markers and cannot grant itself different bounds or intel cases.
  h.map={...emptyMap(),name:siestaName,terrain:{bound:400},intel:h.map.intel}
  h.offerMap()
  assert(!g.map.intel&&!g.map.terrain)
  assert.match(g.lobbyView(),/Prisoner/)
  h.map={...h.map,items:[],scenario:'siesta-v2'}
  h.offerMap()
  assert.match(g.lastError,/invalid mission/)
  assert(!g.map)
})

test('Bravo can stage a distant route, share concurrent searches, rejoin and extract north',t=>{
  const h=client(t),g=deploy(t,h),s=h.app.sim,copy=g.app.sim
  assert(!copy.prisoner)
  assert.equal(copy.guards.length,s.guards.length)
  assert(copy.guards.length>40)
  assert(copy.players.every(p=>p.z>150))
  for(const u of s.units){
    assert(Math.abs(copy.units[u.id].x-u.x)<.006)
    assert(Math.abs(copy.units[u.id].z-u.z)<.006)
  }
  g.command('order',[1,'recon',s.extract])
  g.command('standby',[1,'moveRoute'])
  g.command('order',[0,'rally',s.extract])
  h.sendState()
  const exit=pos(s.extract.x,s.extract.z)
  assert.deepEqual(copy.teams[1][0].staged.points,[{...exit,recon:true}])
  assert.deepEqual(copy.pings[1],{...exit,kind:'rally',life:12,id:null})
  // Isolate timing and replication from combat.
  for(const guard of s.guards)guard.hp=0
  for(const side of [0,1])s.order(side,0,'hold')
  const [a,b,c]=s.intel
  function place(site,u,v){
    Object.assign(u,pos(site.x-.9,site.z+.8))
    Object.assign(v,pos(site.x+.9,site.z+.8))
  }
  // Alpha lends one soldier to each leader. Bravo sends both to case C.
  place(a,s.players[0],s.squads[0][0])
  place(b,s.players[1],s.squads[0][1])
  place(c,...s.squads[1])
  s.interact(0)
  g.command('interact',[])
  g.command('order',[0,'clearDraft'])
  g.command('order',[0,'recon',pos(c.x,c.z)])
  g.command('order',[0,'moveRoute'])
  ticks(h,g,30)
  assert.deepEqual(copy.intel.map(site=>site.search?.pair),[null,null,0])
  assert(copy.reports.some(r=>r.kind==='intel'&&r.id===c.id))
  g.destroy()
  assert(h.suspended)
  const fresh=deploy(t,h),remote=fresh.app.sim
  assert.deepEqual(remote.intel,copy.intel)
  assert.deepEqual(remote.reports,copy.reports)
  ticks(h,fresh,70)
  assert(remote.saved&&remote.intel.every(site=>site.done&&!site.search))
  assert(!remote.reports.some(r=>r.kind==='intel'))
  Object.assign(s.players[1],exit)
  ticks(h,fresh,20)
  assert(remote.progress>0&&remote.status==='live')
  ticks(h,fresh,25)
  assert.equal(remote.status,'won')
  h.restart()
  assert(!fresh.app.sim.saved&&fresh.app.sim.intel.every(site=>!site.done&&!site.search))
})

test('Siesta snapshots keep remote gear and reject malformed case updates before changing soldiers',()=>{
  const s=new Mission(siestaMap(),{coop:true,squads:[Array(5).fill('miner'),Array(5).fill('engineer')]})
  const copy=new Mission(siestaMap(),{coop:true}),replica=new Replica(copy)
  const guard=s.guards.at(-1),p=s.players[1],edge=s.world.bound
  s.mines.push({owner:0,x:-140,z:133,arm:1.3})
  s.shells.push({owner:p.id,kind:'rocket',x:170,z:-175,y:22})
  p.vault={start:pos(112,-120),end:pos(112,-122),elapsed:.1,lift:1.1}
  Object.assign(guard,pos(-135,158))
  s.intel[0].done=true
  s.intel[1].search={side:1,lead:p.id,helper:0,pair:null,elapsed:1.5,blocked:true}
  const packet=snapshot(s,0)
  for(const bad of [undefined,[],[1,[1,p.id,guard.id,null,0,0],0],[1,[1,1,2,0,0,0],0],[1,[1,p.id,0,null,999,0],0]]){
    assert(!replica.accept({...packet,intel:bad}))
    assert(!copy.intel[0].done&&!copy.players[1].vault)
  }
  packet.mines.push([1,edge*100+1,0,0])
  packet.shells.push([p.id,0,-edge*100-1,200])
  packet.reports=[[guard.id,-135,158,0,0,1],[-2,0,0,0,0,1],[-6,0,0,0,0,1],[-1,edge+1,0,0,0,1]]
  Object.assign(packet,{saved:true,escort:0,progress:120,execution:[guard.id,900,false]})
  assert(replica.accept(packet))
  assert.deepEqual(copy.intel,s.intel)
  assert(!copy.saved&&!copy.progress&&!copy.execution&&copy.escort===null)
  assert.deepEqual(copy.mines,s.mines)
  assert.deepEqual(copy.shells,s.shells)
  assert.deepEqual(copy.players[1].vault,p.vault)
  assert.equal(copy.units[guard.id].x,guard.x)
  assert.deepEqual(copy.reports.map(r=>r.id),[guard.id])
})

test('a Siesta guest keeps both custom weapons and patrol reloads beyond the alpine bounds',()=>{
  const primary=configure('mk22',{optic:'pmii',finish:'woodland',muzzle:'ultra338'})
  const pistol=configure('g19',{optic:'acro',rail:'x400',finish:'fde'})
  const seatB=seat(KITS.recon,primary,pistol)
  const s=new Mission(siestaMap(),{coop:true,squads:[[],Array(5).fill(seatB)]})
  const guest=new Mission(siestaMap(),{coop:true}),replica=new Replica(guest)
  const p=s.players[1],g=s.guards.find(u=>u.primary.id==='pkm')
  Object.assign(p,{x:112,z:116,drawn:true,ammo:9,reserve:22,stowed:4,spare:7,
    vault:{start:pos(112,115),end:pos(112,117),elapsed:.1,lift:1.1}})
  Object.assign(g,{ammo:0,reload:1.89})
  assert(replica.accept(snapshot(s,0)))
  const lead=guest.players[1],guard=guest.units[g.id]
  assert.deepEqual(lead.vault,p.vault)
  assert.equal(weaponFor(lead).key,pistol.key)
  assert.equal(weaponFor(lead,true).key,primary.key)
  assert.deepEqual([lead.ammo,lead.reserve,lead.stowed,lead.spare],[9,22,4,7])
  assert.deepEqual([guard.primary.id,guard.ammo,guard.reload],['pkm',0,1.89])
  assert.deepEqual(guest.guards.map(u=>u.primary.key),s.guards.map(u=>u.primary.key))
})

test('all Siesta guards, reports, 18 mines and 72 precise route pins fit a single relay packet',()=>{
  const squads=[0,1].map(()=>Array(5).fill('miner'))
  const s=new Mission(siestaMap(),{coop:true,squads}),copy=new Mission(siestaMap(),{coop:true})
  const route=()=>Array.from({length:MAX_STOPS},(_,j)=>({x:-101-Math.PI/(j+1),z:-141-Math.E*(j+1),recon:true}))
  for(const u of s.friendlies){
    for(let j=0;j<u.charges;j++)s.mines.push({owner:u.id,x:-140+u.id,z:-160+j,arm:1.5})
    u.charges=0;u.toolCool=1.5
  }
  s.time=13456.652323232384
  for(const o of s.teams.flat())Object.assign(o,{
    mode:'recon',roe:'sync',preSync:'return',paused:true,reconRule:'return',reconUntil:s.time+6,
    points:route(),draft:route(),draftRoe:'return',staged:{cmd:'moveRoute',p:null,points:route(),roe:'return'}
  })
  s.sync=s.players.map((_,side)=>({
    targets:s.guards.slice(3*side,3*side+3).map((v,j)=>({id:v.id,mask:3,number:j+1})),player:3,assignments:[1,2]
  }))
  s.reports=[...s.guards,...s.intel,{id:-1}].map(({id})=>({
    id,x:-133-Math.PI,z:141+Math.E,time:s.time,side:1,group:2,kind:id===-1?'extract':id<0?'intel':'guard'
  }))
  const wire=JSON.stringify({...snapshot(s,43512),session:23})
  assert(Buffer.byteLength(wire)<15900)
  assert(new Replica(copy).accept(JSON.parse(wire)))
  assert.deepEqual(copy.reports,s.reports)
  assert.deepEqual(copy.mines,s.mines)
  assert.deepEqual(copy.sync,s.sync)
  for(const o of copy.teams.flat())for(const stops of [o.points,o.draft,o.staged.points])assert.deepEqual(stops,route())
})
