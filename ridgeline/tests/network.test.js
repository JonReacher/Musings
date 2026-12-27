import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {Online,Replica,cleanCode,inviteCode,decodeInput,snapshot} from '../src/network.js'
import {Mission,neutral,up} from '../src/sim.js'
import {checkMission,defaultMap,emptyMap,dist,item,at,pos} from '../src/world.js'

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
  g.partner.send(JSON.stringify({t:'action',session:oldSession,name:'order',args:[0,'free']}))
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
  const send=fields=>g.partner.send(JSON.stringify({session:g.session,...fields}))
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
