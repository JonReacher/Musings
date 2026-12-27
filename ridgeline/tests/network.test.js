import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {Online,Replica,cleanCode,inviteCode,decodeInput,snapshot} from '../src/network.js'
import {Mission,neutral,up} from '../src/sim.js'
import {checkMission,defaultMap,emptyMap,dist,item,at,pos,MAX_GUARDS} from '../src/world.js'
import {MAX_STOPS} from '../src/orders.js'

// An in-memory, ordered transport exercises the same lobby, map, packet,
// prediction and simulation code as each remote WebRTC data channel.
const dt=1/30
const app=()=>({
  screen:'online',input:{heading(){}},history:[],settings:{},choice:0,
  start(map,side,coop,difficulty){
    this.side=side;this.sim=new Mission(checkMission(map),{coop,difficulty});this.screen='game'
  },
  show(name){this.screen=name},
  leave(){this.net.destroy();this.screen='menu';this.sim=null}
})
function create(t,role,localName,map=emptyMap()){
  const client=new Online(app())
  client.app.net=client
  Object.assign(client,{role,localName,peer:{destroy(){}},stage:role==='host'?'lobby':'joining'})
  if(role==='host')Object.assign(client,{code:inviteCode(),map})
  else client.ticket='0142'
  t.after(()=>client.destroy())
  return client
}
function join(t,host,name='Ash'){
  const guest=create(t,'guest',name)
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
function deploy(t,map){
  const host=create(t,'host','Birch',map),guest=join(t,host)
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
  Object.assign(at(m,'bravo'),pos(0,12))
  for(const x of [-9,-3,3,9])m.items.push(item('guard',x,-8))
  return m
}

test('the combined protocol rejects combat-only and planning-only clients before sharing a map',t=>{
  const h=create(t,'host','Birch')
  for(const v of [3,4]){
    const previous=new EventEmitter(),packets=[]
    Object.assign(previous,{open:true,send:data=>packets.push(JSON.parse(data)),close(){this.open=false}})
    h.bind(previous)
    previous.emit('data',JSON.stringify({t:'ask',v,who:'Ash',ticket:'1000'}))
    assert.deepEqual(packets,[{t:'refuse',reason:'version'}])
    assert(!h.pending&&!h.approved)
  }
})

test('guest IDs rebalance the selected rifles and fire only on Bravo’s shot',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,remote=g.app.sim
  assert.equal(g.partner.packets.find(p=>p.t==='ask').v,5)
  const plans=[[1,1,1,1],[1,1,2,2],[1,1,2,3],[1,2,3,4]]
  for(const [i,{x,z,id}] of sim.guards.entries()){
    g.command('identify',[0,'identify',{x,z,id}])
    h.sendState()
    assert.deepEqual(remote.sync[1],sim.sync[1])
    assert.deepEqual(remote.sync[1].assignments,plans[i])
    assert(remote.teams[1].every(o=>o.roe==='sync'&&o.preSync==='return'))
    assert(!remote.sync[0].targets.length)
  }
  h.step(dt,{...neutral(),pitch:.5,fire:true})
  assert.equal(sim.sync[1].targets.length,4)
  ticks(h,g,1,{...neutral(),pitch:.5,fire:true})
  ticks(h,g,2)
  for(const s of [sim,remote]){
    assert(!s.sync[1].targets.length)
    assert.deepEqual(s.sync[1].assignments,[0,0,0,0])
    const rifles=s.squads[1].map(a=>a.id)
    assert.deepEqual(s.events.filter(e=>e.type==='shot'&&rifles.includes(e.id)).map(e=>e.id),rifles)
  }
})

test('a delayed trigger tap cannot release an ID acquired after the shot',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[1]
  // Start with a pending shot, then tag two guards and clear just Pair 2.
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
    assert.deepEqual(s.sync[1].assignments,[1,2,0,0])
    assert.equal(s.teams[1][1].roe,'return')
    assert(!s.events.some(e=>e.type==='shot'&&s.units[e.id]?.role==='ally'))
  }
  ticks(h,g,1,{...neutral(),pitch:.5,fire:true})
  ticks(h,g,1)
  assert.deepEqual(g.app.sim.sync[1].assignments,[0,0,0,0])
  assert.equal(sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].role==='ally').length,2)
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
    assert.equal(s.events.filter(e=>e.type==='shot'&&s.units[e.id].side===1).length,3)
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
    assert(frames[1]-frames[0]>=4,'Host cooldown must still apply')
    for(const s of [sim,g.app.sim]){
      assert.equal(s.sync[1].targets.length,0)
      assert.equal(s.events.filter(e=>e.type==='shot'&&s.units[e.id].side===1).length,4)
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
  assert.deepEqual(sim.sync[1].assignments,[1,1,0,0])
})

test('a delayed held trigger keeps the first sample that clears cooldown',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim,{id,x,z}=sim.guards[0]
  g.step(dt,{...neutral(),pitch:.5,fire:true})
  g.command('identify',[1,'identify',{id,x,z}])
  for(const fire of [false,false,true,true,false])g.step(dt,{...neutral(),pitch:.5,fire})
  for(let i=0;i<10;i++)h.step(dt,neutral())
  assert.equal(sim.stats.shots,2)
  assert.equal(sim.sync[1].targets.length,0)
  assert.equal(sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].role==='ally').length,2)
})

test('Bravo can stage a recon route with its own fire rule and rejoin during the scan',t=>{
  const [h,g]=deploy(t,sightLines()),sim=h.app.sim
  const first=pos(0,8),last=pos(0,-1)
  g.command('planRoe',[1,'hold'])
  g.command('order',[1,'recon',first])
  g.command('order',[1,'route',last])
  g.command('standby',[1,'moveRoute'])
  g.command('planRoe',[1,'free'])
  h.sendState()
  for(const s of [sim,g.app.sim]){
    const o=s.teams[1][0]
    assert.equal(o.roe,'return')
    assert.equal(o.draftRoe,'free')
    assert.equal(o.staged.roe,'hold')
    assert.deepEqual(o.staged.points,[{...first,recon:true},last])
    assert.deepEqual(o.draft,o.staged.points)
  }
  sim.order(0,0,'go')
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
  assert.equal(copy.draftRoe,'free')
  assert.deepEqual(copy.draft,[{...first,recon:true},last])
  assert.equal(copy.reconUntil,live.reconUntil)
  assert.deepEqual(copy.points,[last])
  assert.deepEqual(fresh.app.sim.reports,sim.reports)
  const remaining=live.reconUntil-sim.time
  ticks(h,fresh,Math.ceil(remaining/dt)+2)
  assert.equal(fresh.app.sim.teams[1][0].mode,'move')
  assert.equal(fresh.app.sim.teams[1][0].roe,'hold')
})

test('all reports, IDs and 72 high-precision recon stops fit one ordered state packet',t=>{
  const map=emptyMap()
  for(let j=0;j<MAX_GUARDS;j++)map.items.push(item('guard',j*4-38,0))
  const [h,g]=deploy(t,map),sim=h.app.sim,remote=g.app.sim
  const route=()=>Array.from({length:MAX_STOPS},(_,j)=>({x:-Math.PI/(j+1),z:-Math.E*(j+1),recon:true}))
  sim.time=13456.652323232384
  for(const o of sim.teams.flat())Object.assign(o,{
    mode:'recon',roe:'sync',preSync:'return',paused:true,reconRule:'return',reconUntil:sim.time+6,
    points:route(),draft:route(),draftRoe:'return',staged:{cmd:'moveRoute',p:null,points:route(),roe:'return'}
  })
  sim.sync=sim.players.map((_,side)=>({
    targets:sim.guards.slice(4*side,4*side+4).map((v,j)=>({id:v.id,mask:3,number:j+1})),assignments:[1,2,3,4]
  }))
  sim.reports=[...sim.guards,sim.prisoner,{id:-1}].map(({id,role})=>({
    id,x:-Math.PI,z:Math.E,time:sim.time,side:1,group:2,kind:id===-1?'extract':role==='vip'?'scout':'guard'
  }))
  const before=h.partner.packets.length
  h.sendState()
  assert.equal(h.partner.packets.length,before+1)
  assert(Buffer.byteLength(JSON.stringify(h.partner.packets.at(-1)))<15900)
  assert.deepEqual(remote.reports,sim.reports)
  assert.deepEqual(remote.sync,sim.sync)
  for(const o of remote.teams.flat()){
    assert.equal(o.reconRule,'return')
    assert.equal(o.reconUntil,sim.time+6)
    for(const points of [o.staged.points,o.points,o.draft])assert.deepEqual(points,route())
  }
})

test('replicas discard malformed IDs, cross-pair assignments and expired observations',()=>{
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
    draftRoe:'constructor',reconRule:'free',points:[null,{x:0,z:1,recon:'true'}],
    staged:{cmd:'moveRoute',points:[{x:2,z:3,recon:true}],roe:'invalid'}
  })
  assert(replica.accept(data))
  assert.deepEqual(copy.sync[1],{targets:[{id:one.id,number:1,mask:1}],assignments:[0,1,0,0]})
  assert.deepEqual(copy.reports,[{kind:'guard',id:one.id,x:9,z:4,time:42,side:1,group:2}])
  const o=copy.teams[1][0]
  assert.equal(o.draftRoe,null)
  assert.equal(o.reconRule,null)
  assert.equal(o.staged.roe,null)
  assert.deepEqual(o.points,[{x:0,z:1}])
  assert.deepEqual(o.staged.points,[{x:2,z:3,recon:true}])
  data.sync[1]={targets:[{id:{toString:null}}]}
  data.reports=null
  assert(replica.accept(data))
  assert.deepEqual(copy.sync[1],{targets:[],assignments:[0,0,0,0]})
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
  for(const n of [h,h2,g,g2])assert.deepEqual(n.app.sim.squads.map(arr=>arr.length),[4,4])
  assert.equal(g.app.sim.map.name,'High pass');assert.equal(g2.app.sim.map.name,'Signal station')
  const extra=join(t,h,'Extra')
  assert.match(extra.lastError,/two players/)
  assert.equal(extra.map,null);assert.equal(h.opponent,'Ash')
  const from=h.app.sim.players[1].z
  g.command('order',[1,'hold'])
  g.command('order',[2,'move',{x:3,z:22}])
  g.command('order',[2,'route',{x:3,z:10}])
  g.command('order',[0,'silent'])
  g.command('order',[0,'rally',{x:8,z:2}])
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
    assert.equal(pings[1].kind,'rally');assert.equal(pings[1].x,8)
  }
  for(const n of [h2,g2]){
    assert.equal(n.app.sim.teams[1][0].mode,'follow')
    assert.equal(n.app.sim.teams[1][0].roe,'return')
    assert.equal(n.app.sim.pings[1],null)
  }
})

test('online commands include synchronized execution across both leaders and split fireteams',t=>{
  const [h,g]=deploy(t)
  h.app.sim.order(0,1,'stage');h.app.sim.order(0,1,'hold')
  g.command('order',[2,'stage']);g.command('order',[2,'watch',{x:10,z:18}])
  ticks(h,g,2)
  for(const n of [h,g]){
    const teams=n.app.sim.teams
    assert.equal(teams[0][0].staged.cmd,'hold')
    assert.equal(teams[1][1].staged.cmd,'watch')
    assert.equal(teams[1][1].mode,'follow')
  }
  g.command('order',[0,'go'])
  ticks(h,g,2)
  for(const n of [h,g]){
    const teams=n.app.sim.teams
    assert.equal(teams[0][0].mode,'hold');assert.equal(teams[1][1].mode,'watch')
    assert.equal(teams[0][1].mode,'follow');assert.equal(teams[1][0].mode,'follow')
    assert.equal(teams[1][1].staged,null)
  }
})

test('an Xbox standby is one ordered action, never a transient live move or primed pair',t=>{
  const [h,g]=deploy(t),point=pos(12,40),s=h.app.sim
  const start=g.partner.packets.length
  g.command('standby',[2,'move',point,false])
  const sent=g.partner.packets.slice(start)
  assert.equal(sent.length,1)
  assert.equal(sent[0].name,'standby')
  ticks(h,g,3)
  for(const client of [h,g]){
    const [one,two]=client.app.sim.teams[1]
    assert.deepEqual(two.staged,{cmd:'move',p:point})
    assert(!two.ready&&!one.staged&&!one.ready)
    assert.equal(two.mode,'follow')
    assert.deepEqual(two.points,[])
  }
  g.command('standby',[2,'go'])
  g.command('standby',[2,'move',pos(13,44),true])
  g.command('standby',[2,'help'])
  g.command('quick',[0,'go'])
  g.command('quick',[2,'focus',{...point,id:'abc'}])
  g.command('quick',[2,'help',{...point,id:3.5}])
  assert.equal(s.stats.commands,1)
  assert.deepEqual(s.teams[1][1].staged,{cmd:'move',p:point})
  assert(s.order(0,0,'go'))
  ticks(h,g,3)
  for(const client of [h,g]){
    const o=client.app.sim.teams[1][1]
    assert.equal(o.mode,'move')
    assert.deepEqual(o.points,[point])
    assert.equal(o.staged,null)
  }
})

test('rapid guest Hold and quick Focus respect all newer host orders before a snapshot',t=>{
  const map=emptyMap()
  map.items.push(item('guard',12,40))
  const [h,g]=deploy(t,map),s=h.app.sim,guest=g.app.sim
  const o=s.teams[1][0],v=s.guards[0],target={x:v.x,z:v.z,id:v.id}
  g.command('toggleHold',[1])
  assert.equal(o.mode,'hold')
  g.command('toggleHold',[1])
  assert.equal(o.mode,'follow')
  g.command('order',[1,'free'])
  h.sendState()
  g.command('order',[1,'roe'])
  assert.equal(guest.teams[1][0].roe,'free')
  assert.equal(o.roe,'sync')
  g.command('quick',[1,'focus',target])
  assert.equal(o.mode,'watch')
  assert.equal(o.roe,'sync')
  g.command('order',[1,'free'])
  g.command('order',[1,'stage'])
  g.command('quick',[1,'focus',target])
  h.sendState()
  assert.deepEqual(guest.teams[1][0].staged,{cmd:'focus',p:target,quick:true})
  g.command('order',[1,'silent'])
  assert(s.order(0,0,'go'))
  assert.equal(o.mode,'watch')
  assert.equal(o.roe,'hold')
  g.command('order',[1,'focus',target])
  assert.equal(o.mode,'focus','A deliberate wheel order can engage a specific guard')
  assert.equal(o.target,target.id)
  assert.equal(s.teams[0][0].mode,'follow')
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
  vale.down=19.95
  ticks(h,g,2)
  for(const n of [h,g]){
    assert.equal(n.app.sim.players[1].name,'Knox')
    assert.equal(n.app.sim.units[vale.id].dead,true)
    assert.equal(n.app.sim.units[vale.id].down,20)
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
  g.command('identify',[1,'identify',{id,x,z}])
  h.sendState()
  assert.deepEqual(g.app.sim.sync[1].assignments,[0,1,0,0])
  g.command('switch',[vale.id])
  g.command('clearSync',[1]) // Sent with the old leader's ID before the next snapshot.
  h.sendState()
  for(const sim of [s,g.app.sim]){
    assert.equal(sim.players[1].id,vale.id)
    assert.equal(sim.squads[1][0].id,bravo.id)
    assert.deepEqual(sim.sync[1].assignments,[1,1,0,0])
  }
  const pitch=Math.atan2(up(alpha)-.4-up(vale),dist(alpha,vale))
  ticks(h,g,1,{...neutral(),aim:true,pitch,fire:true})
  ticks(h,g,3)
  for(const sim of [s,g.app.sim]){
    assert.equal(sim.players[0].hp,35)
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
  h.app.sim.squads[1][2].hp=0
  ticks(h,g,2)
  assert.equal(g.app.sim.squads[1][2].hp,0)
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
    assert.equal(n.app.sim.teams[1][0].roe,'return')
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
  assert.equal(g.guards[0].hp,46)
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

test('Rejoining restores a paused route, a frozen standby plan and a newer draft independently',t=>{
  const [h,g]=deploy(t)
  const first=pos(12,30),second=pos(14,24),third=pos(17,24)
  for(const [cmd,p] of [['move',first],['pauseRoute'],['route',second],['stage'],['moveRoute'],['route',third]]){
    g.command('order',[1,cmd,p])
  }
  ticks(h,g,4)
  g.destroy()
  const fresh=join(t,h)
  h.accept();fresh.setReady();h.start()
  const state=()=>fresh.app.sim.teams[1][0]
  assert(state().paused)
  assert.deepEqual(state().points,[first])
  assert.deepEqual(state().staged.points,[second])
  assert.deepEqual(state().draft,[second,third])
  h.app.sim.order(0,0,'go')
  ticks(h,fresh,2)
  assert(!state().paused)
  assert.deepEqual(state().points,[second])
  assert.deepEqual(state().draft,[second,third])
})
