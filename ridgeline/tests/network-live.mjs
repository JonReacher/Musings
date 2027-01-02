/**
 * Optional native WebRTC integration check. It is separate from npm test, which
 * stays offline and has no native dependencies. Run from the project root.
 *
 *   npm install --prefix tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0 ws@8 https-proxy-agent@9
 *   node tests/network-live.mjs --direct
 *   node tests/network-live.mjs --direct --injury
 *   node tests/network-live.mjs --direct --forces
 *   node tests/network-live.mjs --direct --story
 *   node tests/network-live.mjs --direct --cinder
 *   node tests/network-live.mjs --direct --play   (also walk all five Iron Junction operations)
 *   node tests/network-live.mjs --broker
 *
 * --direct exchanges the in-game offer and answer with local ICE only.
 * --broker contacts the public PeerJS service and uses the game's normal ICE
 * servers with synthetic clients. It does not exercise two separate home NATs.
 */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {setTimeout as wait} from 'node:timers/promises'
import {guardMarker} from '../src/sync.js'
import {Online} from '../src/network.js'
import {KITS,seat} from '../src/kits.js'
import {configure} from '../src/arsenal.js'
import {EXFIL,Mission,neutral,movePlayer,focusShot} from '../src/sim.js'
import {BLEED_OUT,clearShot,up} from '../src/combat.js'
import {bearing,checkMission,defaultMap,emptyMap,dist,at,item,pos} from '../src/world.js'
import {editableMap,editorJSON,MapEdits,move} from '../src/editor-state.js'
import {siestaMap} from '../src/siesta.js'
import {infernoMap} from '../src/inferno/map.js'
import {setSuppression} from '../src/suppression.js'
import {issuedSquad} from '../src/operation-plan.js'
import {cooperativeMap} from './network-operation.mjs'

const mode=process.argv[2]
if(!['--direct','--broker'].includes(mode)){
  console.log('Select --direct for manual WebRTC or --broker for the public PeerJS smoke test.')
  process.exit(0)
}
const require=createRequire(new URL('./network-runtime/package.json',import.meta.url))
const rtc=require('@roamhq/wrtc')
globalThis.RTCPeerConnection=rtc.RTCPeerConnection
if(mode==='--broker'){
  // PeerJS detects the browser at module load. Supply the browser interface of
  // node-webrtc and a standard WebSocket transport using the configured proxy.
  const WS=require('ws')
  const proxy=process.env.HTTPS_PROXY
  const agent=proxy?new (require('https-proxy-agent').HttpsProxyAgent)(proxy):undefined
  globalThis.window=globalThis
  globalThis.location={protocol:'https:',hostname:'ridgeline.test'}
  globalThis.RTCIceCandidate=rtc.RTCIceCandidate
  globalThis.RTCSessionDescription=rtc.RTCSessionDescription
  // The native binding puts these fields on instances. Advertise their
  // presence to keep webrtc-adapter from redefining a native event property.
  Object.assign(rtc.RTCIceCandidate.prototype,{foundation:null,relayProtocol:null})
  Object.defineProperty(globalThis,'navigator',{value:{
    userAgent:'Mozilla/5.0 Chrome/141.0.0.0 Safari/537.36',webkitGetUserMedia(){},mediaDevices:{getUserMedia(){}}
  }})
  globalThis.WebSocket=class extends WS{
    constructor(url,protocols){super(url,protocols||[],{agent,origin:'null'})}
  }
}

const clients=[]
function client(name,map=defaultMap()){
  const game={screen:'online',settings:{callsign:name},library:[map],choice:0,input:{heading(){}},
    start(map,side,coop,difficulty,squads,night,selection){this.sim=new Mission(checkMission(map),{coop,difficulty,squads,night,selection});this.screen='game';this.side=side},
    show(screen){this.screen=screen},
    leave(){this.net.destroy();this.screen='menu';this.sim=null}}
  game.net=new Online(game)
  clients.push(game.net)
  return game.net
}
async function until(predicate,delay=50){
  for(let i=0;i<25000/delay&&!predicate();i++)await wait(delay)
  const errors=clients.map(c=>c.lastError).filter(Boolean).join(' ')
  assert(predicate(),errors||'Timed out waiting for peer state')
}
async function deploy(h,g,edit=false,selection){
  await until(()=>h.pending)
  assert.equal(h.ticket,g.ticket)
  assert.equal(h.opponent,g.localName)
  assert.equal(g.map,null)
  h.accept()
  await until(()=>g.stage==='lobby')
  assert.deepEqual(g.map,checkMission(h.map))
  if(h.direct&&!h.suspended){
    // Exercise both peers' full equipment selections over the native
    // channel. Keep the issued roles for the synchronization exercise.
    await until(()=>h.squads[1])
    const alpha=h.squads[0].slice(),bravo=g.squads[1].slice()
    alpha[0]=seat(KITS.rifleman,configure('carbine',{optic:'g33',rail:'ngal',finish:'woodland'}),
      configure('m17',{optic:'rmr',rail:'tlr',finish:'ranger'}))
    bravo[0]=seat(KITS.rifleman,configure('carbine',{optic:'t2pair',rail:'peq',finish:'desert'}),
      configure('g19',{optic:'acro',rail:'x400',finish:'bronze'}))
    assert(h.setSquad(alpha))
    assert(g.setSquad(bravo))
    await until(()=>g.squads[0][0]===alpha[0]&&h.squads[1][0]===bravo[0])
    assert.deepEqual(h.squads,g.squads)
  }
  if(edit){
    await until(()=>h.squads[1])
    const alpha=['support','rifleman','heavy','recon','miner']
    const bravo=Array(5).fill('engineer')
    for(const [n,slot] of [[h,2],[g,0]]){
      n.app.setup={slot,highlight(){}}
      n.editing=true
      n.publishSlot()
    }
    assert(h.setSquad(alpha))
    assert(g.setSquad(bravo))
    await until(()=>h.partnerSlot===0&&g.partnerSlot===2&&h.squads[1][0]==='engineer'&&g.squads[0][0]==='support')
    for(const n of [h,g]){
      assert.deepEqual(n.squads,[alpha,bravo])
      n.editing=false
      n.publishSlot()
    }
    g.setReady()
    await until(()=>h.ready)
    assert(h.setSquad(['support','rifleman','grenadier','recon','miner']))
    assert(!h.ready)
    await until(()=>!g.ready&&g.squads[0][2]==='grenadier'&&g.partnerSlot===-1&&h.partnerSlot===-1)
    console.log('Both lobby selections, simultaneous unrestricted edits and Ready invalidation passed.')
  }
  if(selection){
    assert.deepEqual(g.selection,h.map.deployment)
    g.setReady()
    await until(()=>h.ready)
    assert(h.setOperation(selection))
    assert(!h.ready)
    await until(()=>g.revision===h.revision&&h.edits[1]>0)
    assert(!g.ready)
    assert.deepEqual(g.selection,selection)
    assert.deepEqual(g.preview.operation,h.preview.operation)
  }
  g.setReady()
  await until(()=>h.ready)
  h.start()
  await until(()=>h.streaming&&g.streaming)
  assert.equal(h.app.side,0);assert.equal(g.app.side,1)
  for(const n of [h,g]){
    const seats=n.app.sim.rosters.map(team=>team.map(u=>seat(KITS[u.kit],u.primary,u.sidearm)))
    assert.deepEqual(seats,h.squads.map((personal,side)=>issuedSquad(n.app.sim.operation,personal,side).slice(0,3)))
  }
  if(h.direct)console.log('Both customized primaries and sidearms survived direct deployment.')
}
async function direct(){
  // Four uncovered sentries in front of Bravo, facing away from the squad.
  const map=emptyMap()
  Object.assign(at(map,'bravo'),pos(0,12))
  for(const x of [-9,-3,3,9])map.items.push(item('guard',x,-8))
  const [h,g]=await connectDirect(map)
  await directOrders(h,g)
  await infernoFire()
  await village()
  await canyon()
  await larkspur()
  await lantern()
  await relayStation()
  await belfry(false)
  await belfry(true)
  await timberLine()
  await splitOperation()
  await ironJunction()
}
async function connectDirect(map,night,selection,edit=false){
  const h=client('Birch',map),g=client('Ash')
  for(const [n,role] of [[h,'host'],[g,'guest']]){
    Object.assign(n,{role,stage:'exchange',direct:true,localName:n.app.settings.callsign,ticket:'0218',
      map:role==='host'?n.app.library[0]:null})
    await n.createDirect(role==='host',{iceServers:[]},n.generation)
  }
  h.selectTime()
  if(night!==undefined)h.night=night
  await g.acceptExchange(h.invite)
  await h.acceptExchange(g.invite)
  await deploy(h,g,edit,selection)
  return [h,g]
}
// Exercise the actual manual offer and answer, including on machines where
// a headless browser cannot gather ICE candidates. No public broker is used.
async function injury(){
  const [h,g]=await connectDirect({...emptyMap(),firefight:{bleedSeconds:12,bandageSeconds:2}})
  const a=h.app.sim,b=g.app.sim,p=a.players[1],q=b.players[1],tick=stepTogether(h,g)
  a.damage({side:2,x:0,z:20},p,48)
  const crawl={...neutral(),prone:true,z:1}
  for(let i=0;i<240;i++)await tick(neutral(),i<30?crawl:{...crawl,z:0})
  h.sendState()
  await until(()=>q.drop&&b.time>=a.time-.006)
  assert(p.prone&&q.prone&&q.drawn&&q.bleeding)
  assert.deepEqual(q.drop,p.drop)
  for(let i=0;i<61;i++)await tick(neutral(),{...crawl,z:0,bandage:true})
  h.sendState()
  await until(()=>!q.bleeding&&b.time>=a.time-.006)
  assert(q.blood===p.blood&&p.blood<30)
  console.log('Native WebRTC synchronized crawling, critical drop and stabilization.')
}
async function infernoFire(){
  const [h,g]=await connectDirect(infernoMap())
  const a=h.app.sim,b=g.app.sim,p=a.players[1],guest=b.players[1]
  const field=a.battlefield,v=field.vehicles.find(o=>o.kind==='mg'&&o.f===1)
  const {tick}=await walkTogether(h,g)
  const near=()=>{
    const start={x:p.x+.55,y:up(p),z:p.z+2}
    field.salvos.push({v,start,end:{...start,z:p.z-2},arrival:a.time,cannon:false})
  }
  setSuppression(a,'half','off')
  near();near();near()
  await tick()
  h.sendState()
  await until(()=>guest.suppression===.5)
  assert.equal(b.humanSuppression,'half')
  assert.equal(b.aiSuppression,'off')
  assert.equal(b.events.filter(e=>e.type==='pass'&&e.weight===1&&e.id===guest.id).length,3)
  assert.deepEqual(b.battlefield.points.map(t=>t.owner),field.points.map(t=>t.owner))
  setSuppression(a,'off','full')
  near()
  const ammo=p.ammo
  for(let i=0;i<15;i++)await tick(neutral(),{...neutral(),fire:true,pitch:.55})
  h.sendState()
  await until(()=>b.time>=a.time-.006&&guest.ammo===p.ammo)
  assert.equal(b.humanSuppression,'off')
  assert.equal(b.aiSuppression,'full')
  assert.equal(guest.suppression,0)
  assert(p.ammo<ammo-1&&p.climb>0)
  assert(Math.abs(p.climb-guest.climb)<.000002)
  const peak=p.climb
  for(let i=0;i<30;i++)await tick()
  h.sendState()
  await until(()=>b.time>=a.time-.006)
  assert(p.climb>0&&p.climb<peak*.2)
  assert(Math.abs(p.climb-guest.climb)<.000002)
  console.log('Ash Crossing passed direct deployment, mounted fire, live suppression settings and automatic sight recovery.')
}
function stepTogether(h,g,crouch=false){
  const a=h.app.sim,dt=1/30
  // Feed each Bravo input over the channel before advancing the host tick.
  return async (alpha=neutral(),bravo=neutral())=>{
    assert.equal(a.status,'live')
    g.step(dt,{...bravo,crouch})
    await until(()=>h.queue.length,2)
    h.step(dt,{...alpha,crouch})
  }
}
async function walkTogether(h,g,crouch=false){
  const a=h.app.sim,tick=stepTogether(h,g,crouch)
  a.order(0,0,'hold')
  g.command('order',[0,'hold'])
  await until(()=>a.teams[1].every(o=>o.mode==='hold'))
  async function walk(left,right){
    const aims=[left,right]
    for(let i=0;i<900;i++){
      if(a.status==='won')return // A crouched crossing can finish before reaching the exact centre.
      const inputs=a.players.map((p,side)=>dist(p,aims[side])<.2?neutral():
        {...neutral(),z:1,yaw:bearing(p,aims[side])})
      if(inputs.every(v=>!v.z))return
      await tick(...inputs)
    }
    assert.fail('The two commanders could not reach '+JSON.stringify(aims))
  }
  return {walk,tick}
}
async function storyOperation(){
  const file=JSON.parse(await readFile(new URL('./fixtures/story.json',import.meta.url),'utf8'))
  const [h,g]=await connectDirect(editableMap(file))
  const a=h.app.sim,b=g.app.sim
  assert.deepEqual(a.map.operation,b.map.operation)
  const {walk,tick}=await walkTogether(h,g)
  const [required]=a.operation.stages[0].goals
  await walk(pos(0,22),pos(0,30))
  a.interact(0)
  await walk(pos(0,22),required)
  g.command('interact',[])
  await until(()=>required.side===1)
  while(a.time<11)await tick()
  h.sendState()
  await until(()=>b.saved&&b.territory.outcome)
  assert.equal(a.status,'live')
  assert.equal(a.territory.outcome,b.territory.outcome)
  assert.equal(a.operation.bonus,1)
  assert.deepEqual(a.notebook,b.notebook)
  await walk(a.extract,required)
  assert.equal(a.progress,0)
  await walk(a.extract,a.extract)
  for(let i=0;i<65&&a.status==='live';i++)await tick()
  await until(()=>b.status==='won')
  assert.equal(a.operation.reason,'won')
  assert.deepEqual(a.notebook,b.notebook)
  console.log('Story passed direct WebRTC with Alpha evidence, Bravo intelligence, independent battle and joint extraction.')
}

// Two complete squads, live armies, real vehicle collisions and no unit relocation.
async function cinderOperation(){
  const {approach,steer,walker}=await import('./cinder-story-runs.mjs')
  const file=JSON.parse(await readFile(new URL('../missions/cinder-story.json',import.meta.url)))
  const [h,g]=await connectDirect(file)
  const a=h.app.sim,b=g.app.sim,tick=stepTogether(h,g)
  const goal=a.operation.stages[0].goals.find(o=>!o.optional)
  assert.deepEqual(a.map.operation,b.map.operation)
  assert.deepEqual(a.notebook,b.notebook)
  assert.equal(a.jeeps.length,2)
  async function sync(){
    h.sendState()
    await until(()=>b.time>=a.time-.006,2)
    assert.deepEqual(a.notebook,b.notebook)
  }
  async function interact(action){
    await sync()
    assert.equal(a.nextInteraction(0)?.action,action)
    assert.equal(b.nextInteraction(1)?.action,action)
    a.interact(0)
    g.command('interact',[])
    const aboard=action==='drive'
    await until(()=>a.players.every(p=>(p.transport!=null)===aboard),2)
    h.sendState()
    await until(()=>b.players.every(p=>(p.transport!=null)===aboard),2)
  }
  for(let i=0;i<90&&a.players.some(p=>!a.nextInteraction(p.side));i++)
    await tick(...a.players.map(p=>a.nextInteraction(p.side)?neutral():{...neutral(),z:1,yaw:bearing(p,a.jeeps[p.side])}))
  await interact('drive')
  assert.ok(a.rosters.every((team,i)=>team.every(u=>u.transport===i)))
  // Stagger departures and pull up short of the first jeep.
  const leg=[0,0]
  for(let i=0;i<1200&&leg.some(n=>n<approach.length);i++){
    await tick(...a.jeeps.map((v,side)=>{
      if(side&&i<60)return neutral()
      const target=approach[leg[side]]
      if(target&&dist(v,target)<(target===approach.at(-1)?20+side*20:5))leg[side]++
      return leg[side]<approach.length?steer(v,approach[leg[side]]):neutral()
    }))
  }
  assert.ok(leg.every(n=>n===approach.length)&&a.jeeps.every(v=>v.travel>300))
  for(let i=0;i<55;i++)await tick()
  await interact('exit')
  // Both squads bypass the fighting. Alpha watches the road as Bravo searches.
  a.order(0,0,'silent')
  g.command('order',[0,'silent'])
  await until(()=>a.teams[1].every(o=>o.roe==='hold'),2)
  const [alpha,bravo]=[walker(a,0),walker(a,1)]
  async function walk(point){
    for(let i=0;i<2400&&a.status==='live'&&a.players.some(p=>dist(p,point)>1);i++)
      await tick(alpha(point),bravo(point))
    assert.ok(a.players.every(p=>dist(p,point)<=1),'Could not reach '+JSON.stringify(point))
  }
  await walk(pos(-120,80))
  const watch=pos(-120,-10)
  while(a.time<120&&a.nextInteraction(1)?.action!=='operation')await tick(alpha(watch),bravo(goal))
  await sync()
  assert.equal(b.nextInteraction(1)?.action,'operation')
  g.command('interact',[])
  await until(()=>goal.side===1,2)
  for(let i=0;i<goal.seconds*30+1;i++)await tick()
  await sync()
  assert.ok(goal.done&&a.saved&&b.saved&&b.operation.stages[0].goals.some(o=>!o.optional&&o.done))
  assert.equal(a.status,'live')
  assert.equal(b.notebook.filter(e=>e.kind==='Required intelligence').length,1)
  assert.ok(b.notebook.some(e=>e.radio==='recovered'))
  await walk(pos(-120,-80))
  await walk(pos(-165,-165))
  await walk(pos(-155,-350))
  // Alpha arrives alone. Bravo closes the last few metres only after checking the timer.
  while(a.time<220&&dist(a.players[0],a.extract)>1)
    await tick(alpha(a.extract),dist(a.players[1],a.extract)>12?bravo(a.extract):neutral())
  assert.ok(dist(a.players[0],a.extract)<EXFIL&&dist(a.players[1],a.extract)>EXFIL)
  assert.equal(a.progress,0)
  await walk(a.extract)
  while(a.status==='live'&&a.time<240)await tick()
  assert.equal(a.status,'won')
  await until(()=>b.status==='won')
  assert.ok(a.players.every(p=>p.hp&&dist(p,a.extract)<EXFIL))
  assert.deepEqual(a.notebook,b.notebook)
  assert.equal(a.territory.outcome,b.territory.outcome)
  assert.deepEqual(a.territory.report.presence,[0,0])
  assert.equal(a.stats.neutralized,0)
  console.log('Cinder Lane over direct WebRTC, seed',a.operation.seed,a.jeeps.map(v=>Math.round(v.travel)),
    'metres driven. Bravo recovered and both extracted without entering the control zone in',a.time.toFixed(2),'game seconds.')
}
async function answer(h,name,ticket){
  await h.reinvite()
  const guest=client(name)
  Object.assign(guest,{role:'guest',stage:'exchange',direct:true,localName:name,ticket})
  await guest.createDirect(false,{iceServers:[]},guest.generation)
  await guest.acceptExchange(h.invite)
  await h.acceptExchange(guest.invite)
  await until(()=>h.pending)
  return guest
}

async function forceOperation(){
  const {pressureTrial}=await import('./force-pressure.mjs')
  const {capacity}=await import('../src/forces/deployment.js')
  const {map}=pressureTrial(true)
  const [h,g]=await connectDirect(map,false,undefined,true)
  const host=h.app.sim
  const ledger=s=>s.forces.groups.map(p=>[p.deployed,p.remaining,p.pending,p.waves])
  const roster=s=>s.units.map(u=>[u.id,u.force?.spec.id,Math.round(u.hp),!!u.dead,!!u.waiting])
  const before=ledger(host)
  let peak=0
  async function run(guest,count,fire=false){
    const tick=stepTogether(h,guest)
    for(let i=0;i<count;i++){
      await tick({...neutral(),pitch:.65,fire:fire&&i===6})
      const used=host.forces.cap-capacity(host)
      assert(used<=host.forces.cap)
      peak=Math.max(used,peak)
    }
    h.sendState()
    await until(()=>guest.app.sim.time===Math.round(host.time*100)/100)
    assert.deepEqual(roster(guest.app.sim),roster(host))
    assert.deepEqual(ledger(guest.app.sim),before)
  }
  await run(g,72,true)
  const spent=ledger(host)
  assert(host.forces.locals[0].remaining<before[0][1])
  assert(host.forces.fields.every(p=>p.pending>0))
  g.destroy()
  await until(()=>h.suspended)
  const fresh=await answer(h,'Cedar','0567')
  await deploy(h,fresh)
  assert.equal(h.app.sim,host)
  assert.deepEqual(ledger(host),spent)
  assert.deepEqual(roster(fresh.app.sim),roster(host))
  await run(fresh,288)
  assert.equal(peak,100)
  for(const p of host.forces.groups)assert.equal(p.deployed-p.starting,p.spec.reserve-p.remaining)
  h.restart()
  await until(()=>h.streaming&&fresh.streaming&&h.app.sim!==host&&fresh.app.sim.time===0)
  assert.deepEqual(ledger(h.app.sim),before)
  assert.deepEqual(roster(fresh.app.sim),roster(h.app.sim))
  console.log('Ashbrook passed direct WebRTC at 100 active AI, with both field waves pending on rejoin and a fresh restart.')
}

async function splitOperation(){
  const selection={index:1,seed:195},map=cooperativeMap()
  const [h,g]=await connectDirect(map,undefined,selection)
  const a=h.app.sim,b=g.app.sim
  const [search,disable]=a.operation.stages[0].goals
  for(const sim of [a,b]){
    assert(sim.night&&sim.operation.seed===selection.seed)
    assert(sim.guards[0].waiting)
    assert(sim.friendlies.length===6&&sim.friendlies.every(u=>!u.waiting))
  }
  assert.deepEqual(a.map.operation,b.map.operation)
  const first=await walkTogether(h,g)
  for(let i=0;i<32;i++)await first.tick()
  await first.walk(search,disable)
  h.sendState()
  await until(()=>b.nextInteraction(1)?.action==='operation')
  g.command('interact',[])
  a.interact(0)
  await until(()=>disable.side===1)
  for(let i=0;i<30;i++)await first.tick()
  h.sendState()
  await until(()=>b.operation.stages[0].goals[1].elapsed===1)
  assert.deepEqual(b.operation.stages[0].goals.map(g=>[g.side,g.elapsed]),[[0,1],[1,1],[-1,1]])
  for(let i=0;i<30;i++)await first.tick()
  h.sendState()
  await until(()=>b.operation.stage===1)
  for(const sim of [a,b]){
    assert.equal(sim.operation.bonus,1)
    assert.equal(sim.operation.visibility,72)
    assert.equal(sim.vehicles[0].integrity,0)
    assert(sim.guards[0].hp>0&&!sim.guards[0].waiting)
    assert(sim.friendlies.length===6&&sim.friendlies.every(u=>!u.waiting&&u.hp>0))
  }
  const relief=b.squads[1][1].id
  g.command('switch',[relief])
  await until(()=>a.players[1].id===relief)
  h.sendState()
  await until(()=>b.players[1].id===relief)
  const elapsed=a.time
  g.destroy()
  await until(()=>h.suspended)
  assert(!h.setOperation(map.deployment))
  await h.reinvite()
  assert(h.invite&&h.stage==='exchange')
  h.back()
  assert(h.suspended&&!h.invite&&!h.pc&&h.app.sim===a)
  const declined=await answer(h,'Elm','0987')
  h.reject()
  await until(()=>!h.pc&&h.suspended&&declined.lastError)
  assert.match(declined.lastError,/declined/)
  assert.equal(h.app.sim,a)
  const fresh=await answer(h,'Cedar','0567')
  await deploy(h,fresh)
  const restored=fresh.app.sim
  assert.equal(h.app.sim,a)
  assert.equal(a.time,elapsed)
  assert.equal(restored.time,Math.round(elapsed*100)/100)
  assert.equal(restored.players[1].id,relief)
  assert.equal(restored.vehicles[0].integrity,0)
  assert.equal(restored.operation.stage,1)
  assert.equal(restored.operation.visibility,72)
  assert.equal(restored.operation.bonus,1)
  const second=await walkTogether(h,fresh)
  for(let i=0;i<150;i++)await second.tick()
  await until(()=>restored.saved)
  const {x,z}=a.extract
  await second.walk(pos(x-1,z),a.players[1])
  for(let i=0;i<31;i++)await second.tick()
  assert.equal(a.progress,0)
  await second.walk(pos(x-1,z),pos(x+1,z))
  for(let i=0;i<90&&a.status==='live';i++)await second.tick()
  await until(()=>restored.status==='won')
  assert.equal(restored.progress,3)
  assert.equal(restored.operation.reason,'won')
  assert.equal(a.status,'won')
  h.restart()
  await until(()=>h.streaming&&fresh.streaming&&fresh.app.sim!==restored)
  for(const n of [h,fresh]){
    const replay=n.app.sim
    assert.deepEqual(replay.map.operation,a.map.operation)
    assert.equal(replay.operation.stage,0)
    assert.equal(replay.operation.bonus,0)
    assert(replay.vehicles[0].integrity&&replay.guards[0].waiting)
    assert(replay.friendlies.length===6&&replay.friendlies.every(u=>!u.waiting))
  }
  console.log('Split operation passed selection, simultaneous tasks, reinforcements, handoff, manual rejoin, joint extraction and same-seed replay.')
}
// Optional full walks on the two native peers. Choose directions with
// the actual squad pathfinder. Never relocate units, clear hostiles,
// skip tasks or write progression state to make a run succeed.
async function playIronJunction(h,g){
  const sim=h.app.sim,replica=g.app.sim,op=sim.operation,dt=1/30
  // Give the two squads permission to engage before crossing the yard.
  // Use the real Bravo command and wait for the host to accept it.
  assert(sim.order(0,0,'free'))
  g.command('order',[0,'free'])
  await until(()=>sim.teams[1].every(o=>o.roe==='free'),2)
  const paths=[[],[]],targets=[null,null],angles=sim.players.map(p=>p.yaw)
  const goals=()=>op.stages[op.stage].goals
  let defended=false,climbed=false
  for(let tick=0;sim.status==='live'&&tick<30*210;tick++){
    const inputs=[]
    for(let side=0;side<2;side++){
      const p=sim.players[side],input={...neutral(),yaw:angles[side]}
      inputs.push(input)
      if(!p.hp){
        if(sim.squads[side].some(u=>u.hp)){
          if(side)g.command('switch',[])
          else sim.switchSoldier(0)
        }
        continue
      }
      // One leader per site in Twin Signals. At Last Freight defend the
      // starting position instead of taking the shorter market exit.
      const separate=op.index===4&&op.stage===0&&goals()[side].active
      const goal=separate?goals()[side]:op.index===5?goals()[0]:sim.objective(side)
      if(!goal.active)continue
      const onSite=['hold','secure','defend'].includes(goal.kind)&&dist(p,goal)<1.3
      if(goal.kind==='survive'||onSite){
        // Defend occupied sites during their timers, including after a
        // handoff. Stay low and return short bursts only down a clear lane.
        if(goal.kind==='survive')defended=true
        input.crouch=true
        const target=sim.guards.filter(g=>focusShot(sim.world,p,g)&&clearShot(sim,p,g,up(g)-.32))
          .sort((a,b)=>dist(p,a)-dist(p,b))[0]
        if(target){
          input.aim=true
          input.yaw=bearing(p,target)
          input.pitch=Math.atan2(up(target)-.32-up(p),dist(p,target))
          input.fire=tick%30<8
        }
        continue
      }
      if((goal.kind==='search'||goal.kind==='disable')&&sim.inReach(p,goal)){
        if(sim.nextInteraction(side)?.action==='operation'){
          if(side)g.command('interact',[])
          else sim.interact(0)
        }
        continue
      }
      if(dist(p,goal)<1.3&&sim.world.clear(p,goal,.15))continue
      if(goal!==targets[side]||!paths[side].length||tick%46===0){
        paths[side]=sim.world.nav.path(p,goal)
        targets[side]=goal
      }
      const steps=paths[side]
      while(steps.length>1&&dist(p,steps[0])<.25)steps.shift()
      input.z=1
      angles[side]=input.yaw=bearing(p,steps[0]??goal)
    }
    const phase=op.stage
    if(replica.players[1].id!==sim.players[1].id){
      h.sendState()
      await until(()=>replica.players[1].id===sim.players[1].id,2)
    }
    g.step(dt,inputs[1])
    await until(()=>h.queue.length||replica.players[1].id!==sim.players[1].id,2)
    h.step(dt,inputs[0])
    if(defended&&sim.players.some(p=>p.climb>0))climbed=true
    if(phase!==op.stage){
      h.sendState()
      await until(()=>replica.operation.stage===op.stage,2)
      assert.equal(replica.operation.visibility,op.visibility)
    }
    sim.events.length=replica.events.length=0
  }
  await until(()=>replica.status===sim.status)
  assert.equal(replica.operation.reason,op.reason)
  assert.equal(sim.status,'won',op.name+' / '+op.reason+' / '+sim.time)
  if(defended)assert(climbed&&sim.stats.shots>1,'the defending commanders never fired a burst')
  console.log(op.name,'completed on both native peers in',sim.time.toFixed(2),'game seconds.')
}

async function ironJunction(){
  const example=new URL('../../ghost-studio/examples/iron-junction.json',import.meta.url)
  const raw=JSON.parse(await readFile(example,'utf8')),map=editableMap(raw)
  assert(map.operations.length>=5)
  for(const [i,plan] of map.operations.entries()){
    // Exercise the authored default on one connection and change the
    // scenario after an initial Ready on every other fresh connection.
    const selection={index:i+1,seed:map.deployment.seed}
    const [h,g]=await connectDirect(map,undefined,selection.index===map.deployment.index?undefined:selection)
    const first=g.app.sim,dt=1/30
    const issued=h.preview.operation,weather=h.preview.environment
    assert.equal(issued.name,plan.name)
    assert.equal(issued.posts.length,plan.posts.length)
    assert(plan.posts.some(p=>p.coop))
    const check=()=>{
      for(const n of [h,g]){
        const sim=n.app.sim
        assert.deepEqual(n.selection,selection)
        assert.deepEqual(n.preview.operation,issued)
        assert.deepEqual(sim.map.operation,issued)
        assert.deepEqual(sim.map.environment,weather)
        assert.equal(sim.difficulty,plan.level)
        assert.equal(sim.night,weather.time==='night')
        assert.equal(sim.guards.length,plan.posts.length)
        assert.equal(sim.operation.stage,0)
        assert.equal(sim.operation.bonus,0)
        assert.equal(sim.time,0)
        assert(sim.friendlies.length===6&&sim.friendlies.every(u=>!u.waiting))
      }
      assert.deepEqual(g.app.sim.vehicles.map(v=>v.k),h.app.sim.vehicles.map(v=>v.k))
    }
    check()
    for(let j=0;j<4;j++){
      g.step(dt,neutral())
      await until(()=>h.queue.length,2)
      h.step(dt,neutral())
    }
    await until(()=>first.time===.13)
    h.restart()
    await until(()=>h.streaming&&g.streaming&&g.app.sim!==first)
    check()
    if(process.argv.includes('--play'))await playIronJunction(h,g)
    console.log('Iron Junction /',issued.name,'passed native lobby, deployment, live updates and same-seed replay.')
    h.destroy();g.destroy()
  }
  assert.deepEqual(JSON.parse(editorJSON(map)),raw)
}
async function timberLine(){
  const example=new URL('../../ghost-studio/examples/timber-line.json',import.meta.url)
  const map=editableMap(JSON.parse(await readFile(example,'utf8')))
  const [h,g]=await connectDirect(map)
  const a=h.app.sim,b=g.app.sim
  assert.equal(a.map.theater.region,'forest')
  assert.equal(b.world.bound,256)
  assert(b.map.items.length>=3000)
  assert.equal(b.guards.length,20)
  assert.deepEqual(b.map,a.map)
  assert.deepEqual(b.guards.map(o=>[o.x,o.z,o.hp]),a.guards.map(o=>[o.x,o.z,o.hp]))
  console.log('Timber Line transferred',b.map.items.length,'items and the full roster without dropping scenery.')
}
async function belfry(night){
  const example=new URL('../../ghost-studio/examples/belfry-crossing.json',import.meta.url)
  const raw=JSON.parse(await readFile(example,'utf8'))
  raw.theater.notes='private'.repeat(25000)
  const map=editableMap(raw)
  const [h,g]=await connectDirect(map,night?true:undefined)
  const a=h.app.sim,b=g.app.sim
  assert.equal(a.night,night)
  assert.equal(b.night,night)
  assert.equal(a.map.environment.time,'day')
  assert.deepEqual(a.map.theater,b.map.theater)
  assert.equal(b.map.theater.notes,undefined)
  assert.deepEqual(JSON.parse(editorJSON(map)),raw)
  assert.deepEqual(a.map.items,b.map.items)
  assert.equal(b.world.roomAt(0,-10).k,'church')
  const {walk,tick}=await walkTogether(h,g)
  await walk(pos(-.42,49),pos(.42,49))
  await walk(pos(-.42,-9.5),pos(.42,-9.5))
  h.sendState()
  await until(()=>b.nextInteraction(1)?.action==='vip')
  g.command('interact',[])
  await until(()=>a.release)
  for(let i=0;i<61;i++)await tick()
  h.sendState()
  await until(()=>b.saved)
  assert.equal(b.escort,1)
  await walk(pos(-.42,-57),pos(.42,-57))
  for(let i=0;i<180&&a.status==='live';i++)await tick()
  await until(()=>b.status==='won')
  assert.equal(a.status,'won')
  console.log('Belfry Crossing',night?'night override':'day default','through the church with both leaders and the prisoner passed.')
}
async function lantern(){
  const example=new URL('../../ghost-studio/examples/lantern-pass.json',import.meta.url)
  const raw=JSON.parse(await readFile(example,'utf8'))
  raw.environment.notes='private'.repeat(25000) // Too large for the wire if extras leak.
  const map=editableMap(raw)
  const [h,g]=await connectDirect(map)
  const a=h.app.sim,b=g.app.sim
  assert(a.night&&b.night&&a.map.teamRescue)
  assert.deepEqual(a.map.environment,b.map.environment)
  assert.equal(b.map.environment.notes,undefined)
  assert.deepEqual(JSON.parse(editorJSON(map)),raw)
  for(const s of [a,b])assert(s.teams.flat().every(o=>o.roe==='hold'))
  const {walk,tick}=await walkTogether(h,g)
  await walk(pos(-1,30),pos(1,30))
  await walk(pos(-1,0),pos(1,0))
  h.sendState()
  await until(()=>b.nextInteraction(1)?.action==='vip')
  g.command('interact',[])
  await until(()=>a.release)
  for(let i=0;i<30;i++)await tick()
  h.sendState()
  await until(()=>b.release?.elapsed>=.99)
  for(const s of [a,b]){
    assert.equal(s.release.side,1)
    assert.equal(s.release.helper,s.players[0].id)
    assert(!s.saved)
  }
  for(let i=0;i<30;i++)await tick()
  h.sendState()
  await until(()=>b.saved)
  assert.equal(b.escort,1)
  await walk(pos(-1,-35),pos(1,-35))
  for(let i=0;i<120&&a.status==='live';i++)await tick()
  await until(()=>b.status==='won')
  assert.equal(a.status,'won')
  assert.equal(a.stats.alarms,0)
  console.log('Lantern Pass authored night, team release by Bravo and both leaders walking to extraction passed.')
}
async function relayStation(){
  const example=new URL('../../ghost-studio/examples/relay-station.json',import.meta.url)
  const raw=JSON.parse(await readFile(example,'utf8'))
  raw.intel=[{code:'custom',done:true}]
  const first=at(raw,'desk')
  first.code={author:'private'}
  const state=new MapEdits(raw)
  first.x=2.15
  state.change(m=>move(m,{index:m.intel[0].index},first))
  assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
  const [h,g]=await connectDirect(state.map)
  const a=h.app.sim,b=g.app.sim
  assert.deepEqual(b.intel,a.intel)
  assert.equal(b.intel[0].x,.1)
  assert.equal(at(b.map,'desk').code,'A')
  assert(!JSON.stringify(b.map).includes('private'))
  assert(!a.night&&!b.night&&!a.prisoner&&!b.prisoner)
  const {walk,tick}=await walkTogether(h,g,true)
  await walk(pos(-.6,28),pos(.6,28))
  for(const [i,site] of a.intel.entries()){
    const other=b.intel[i],side=i%2
    await walk(pos(-.6,site.z+.6),pos(.6,site.z+.6))
    h.sendState()
    await until(()=>b.nextInteraction(side)?.action==='intel')
    if(side)g.command('interact',[])
    else a.interact(0)
    await until(()=>site.search)
    for(let j=0;j<45;j++)await tick()
    h.sendState()
    await until(()=>other.search?.elapsed===1.5)
    assert.equal(other.search.side,side)
    assert.equal(other.search.helper,b.players[1-side].id)
    for(let j=0;j<45;j++)await tick()
    h.sendState()
    await until(()=>other.done)
    assert.equal(b.saved,i===2)
  }
  // A wounded leader may fall behind. Regroup outside the extraction
  // radius so the faster commander cannot finish the mission alone.
  await walk(pos(-.6,-30),pos(.6,-30))
  await walk(pos(-.6,-36),pos(.6,-36))
  for(let i=0;i<60&&a.status==='live';i++)await tick()
  await until(()=>b.status==='won')
  assert.equal(a.status,'won')
  assert(a.players.every(p=>dist(p,a.extract)<EXFIL))
  // The patrols can now see the exposed crossings between the desks.
  assert(a.stats.alarms>0&&b.seen)
  assert.equal(b.stats.alarms,a.stats.alarms)
  console.log('Relay Station shared alarms, alternating commander searches and joint extraction passed.')
}
async function canyon(){
  const example=new URL('../../ghost-studio/examples/rimrock-pass.json',import.meta.url)
  const map=JSON.parse(await readFile(example,'utf8'))
  const [host,guest]=await connectDirect(map,true)
  const a=host.app.sim,b=guest.app.sim
  assert(a.night&&b.night)
  assert.equal(b.world.bound,1000)
  assert.deepEqual(b.map.landform,map.landform)
  assert.deepEqual(b.map.terrainPaint,map.terrainPaint)
  assert.equal(b.map.rooms.length,a.map.rooms.length)
  for(const [x,z] of [[0,0],[12,-28],[42,-12],[-622,-548],[766,670],[930,860]])
    assert.equal(b.world.height(x,z),a.world.height(x,z))
  guest.command('order',[1,'route',pos(930,860)])
  await until(()=>a.teams[1][0].draft[0]?.x===930)
  host.sendState()
  await until(()=>b.teams[1][0].draft[0]?.z===860)
  console.log('Rimrock Pass transferred over direct WebRTC at night with identical terrain and a distant Bravo waypoint.')
}
async function larkspur(){
  const example=new URL('../../ghost-studio/examples/larkspur-pass/larkspur-pass.json',import.meta.url)
  const map=editableMap(JSON.parse(await readFile(example,'utf8')))
  const [host,guest]=await connectDirect(map,false)
  const a=host.app.sim,b=guest.app.sim
  assert.equal(host.partner.landscape,true)
  assert.deepEqual(b.map.landform,map.landform)
  assert.equal(b.map.theater.region,'forest')
  assert.equal(b.map.items.length,map.items.length)
  const {waterBodies,grassZones}=b.map.landform
  assert.equal(waterBodies.length,3)
  assert.equal(grassZones.length,2)
  for(const {x,z,radius} of [...waterBodies,...grassZones]){
    for(let i=-radius;i<=radius;i++)assert.equal(b.world.height(x+i,z),a.world.height(x+i,z))
  }
  const {x,z,level}=waterBodies[0]
  assert(b.world.height(x,z)<level)
  // Queue a real stop for one Bravo soldier. Make sure the transfer does
  // not start the route or change either squad's opening fire rule.
  assert.equal(host.partner.squadOps,true)
  assert.equal(host.partner.fog,true)
  guest.command('order',[1,'route',pos(x,z)])
  await until(()=>a.teams[1][0].draft[0]?.x===x)
  host.sendState()
  await until(()=>b.teams[1][0].draft[0]?.z===z)
  for(const sim of [a,b]){
    assert.deepEqual(sim.rosters.map(team=>team.length),[3,3])
    assert.equal(sim.teams[1][0].mode,'follow')
    assert.equal(sim.teams[1][1].draft.length,0)
    assert(sim.teams.flat().every(order=>order.roe==='hold'))
  }
  guest.command('quick',[1,'moveRoute',null])
  await until(()=>a.teams[1][0].mode==='move')
  host.sendState()
  await until(()=>b.teams[1][0].mode==='move')
  for(const sim of [a,b]){
    assert.equal(sim.teams[1][0].points[0].x,x)
    assert.equal(sim.teams[1][0].points[0].z,z)
    assert.equal(sim.teams[1][0].roe,'hold')
    assert.equal(sim.teams[1][1].mode,'follow')
  }
  console.log('Larkspur Pass transferred terrain, water, local grass and a single-soldier Bravo route over direct WebRTC.')
}
async function village(){
  const [h,g]=await connectDirect(siestaMap())
  const s=h.app.sim,remote=g.app.sim
  assert.equal(remote.map.rooms.length,s.map.rooms.length)
  assert.equal(remote.world.bound,s.world.bound)
  for(const guard of s.guards)guard.hp=0
  for(const side of [0,1])s.order(side,0,'hold')
  function position(side,site){
    Object.assign(s.players[side],pos(site.x,site.z+.6))
    Object.assign(s.squads[side][0],pos(site.x-.82,site.z+.3))
  }
  const advance=n=>{
    for(let i=0;i<n;i++)s.step(1/30)
    h.flushEvents();h.sendState()
  }
  position(0,s.intel[0]);position(1,s.intel[1])
  h.sendState()
  await until(()=>remote.nextInteraction(1)?.action==='intel')
  g.command('interact',[])
  h.app.sim.interact(0)
  await until(()=>s.intel[1].search)
  advance(45)
  await until(()=>remote.intel[1].search?.elapsed>1)
  assert.equal(remote.intel[0].search.side,0)
  advance(45)
  await until(()=>remote.intel[0].done&&remote.intel[1].done)
  position(0,s.intel[2]);s.interact(0)
  advance(90)
  await until(()=>remote.saved)
  Object.assign(s.players[1],pos(s.extract.x,s.extract.z))
  advance(45)
  await until(()=>remote.status==='won')
  console.log('Siesta Village local transfer, simultaneous searches and Bravo extraction passed.')
}
async function directOrders(h,g){
  g.command('order',[1,'hold'])
  await until(()=>h.app.sim.teams[1][0].mode==='hold')
  g.command('toggleHold',[1])
  g.command('order',[2,'hold'])
  g.command('order',[2,'free'])
  await until(()=>h.app.sim.teams[1][1].roe==='free')
  h.sendState()
  await until(()=>g.app.sim.teams[1][1].roe==='free')
  for(const n of [h,g])assert.deepEqual(n.app.sim.teams[1].map(o=>[o.mode,o.roe]),[['follow','hold'],['hold','free']])
  g.command('order',[2,'silent'])
  await until(()=>h.app.sim.teams[1][1].roe==='hold')
  console.log('Manual offer, answer, approval, deployment, Hold/Regroup and independent fire rules passed.')
  const host=h.app.sim,guest=g.app.sim
  g.command('awareness',[1,1.25])
  g.command('awareness',[2,-1.25])
  await until(()=>host.teams[1][1].watch===-1.25)
  h.sendState()
  await until(()=>guest.teams[1][1].watch===-1.25)
  for(const sim of [host,guest]){
    assert.equal(sim.teams[1][0].watch,1.25)
    assert(sim.teams[0].every(o=>o.watch==null))
  }
  g.command('awareness',[0,0])
  await until(()=>host.teams[1].every(o=>o.watch==null))
  await planAndSync(h,g)
  await handoff(h,g)
}
async function planAndSync(h,g){
  const s=h.app.sim,guest=g.app.sim,scout=()=>guest.teams[1][0],dt=1/30
  // Send Vale left of center, outside Knox's firing lane.
  g.command('order',[1,'recon',pos(-3,8)])
  g.command('order',[1,'route',pos(0,-1)])
  await until(()=>s.teams[1][0].draft.length===2)
  h.sendState()
  await until(()=>scout().draft.length===2)
  assert.equal(scout().mode,'follow')
  assert(scout().draft[0].recon)
  g.command('quick',[1,'moveRoute',null])
  await until(()=>s.teams[1][0].mode==='move')
  assert.equal(s.teams[1][1].mode,'hold')
  // Advance the host to arrival without flooding the channel with states.
  for(let n=0;n<180&&s.teams[1][0].mode!=='recon';n++)s.step(dt)
  assert.equal(s.teams[1][0].mode,'recon')
  h.flushEvents();h.sendState()
  await until(()=>scout().mode==='recon')
  assert.equal(scout().roe,'hold')
  assert.deepEqual(guest.reports,s.reports)
  assert.equal(guest.reports.filter(r=>r.kind==='guard').length,4)
  assert.equal(guest.sync[1].targets.length,0)
  for(const [i,{id,x,z}] of guest.guards.slice(0,3).entries()){
    g.command('identify',[0,'identify',{x,z,id}])
    await until(()=>s.sync[1].targets.length===i+1)
    h.sendState()
    await until(()=>guest.sync[1].targets.length===i+1)
    assert.deepEqual(guest.sync[1],s.sync[1])
    for(const sim of [s,guest]){
      assert.deepEqual(guardMarker(sim,0,sim.units[id]),{number:0})
      assert.equal(guardMarker(sim,1,sim.units[id]).number,i+1)
      assert.equal(sim.sync[0].targets.length,0)
    }
    const ids=guest.sync[1].assignments.filter(Boolean)
    assert.equal(ids.length,i||2)
    if(i)assert.equal(new Set(ids).size,i)
  }
  const p=s.players[1],target=s.guards[2]
  g.step(dt,{...neutral(),fire:true,yaw:bearing(p,target),pitch:Math.atan2(up(target)-up(p),dist(p,target))})
  await until(()=>h.queue.some(i=>i.fire))
  h.step(dt,neutral());h.sendState()
  await until(()=>guest.stats.shots===1)
  assert(s.players[1].rise>0&&Math.abs(guest.players[1].rise-s.players[1].rise)<1e-6)
  for(const sim of [s,guest]){
    const shots=sim.events.filter(e=>e.type==='shot'&&sim.units[e.id].side===1)
    assert.equal(shots[0].id,sim.players[1].id)
    assert.equal(shots.length,3)
    assert.equal(new Set(shots.map(e=>e.id)).size,3)
    assert.equal(sim.sync[1].targets.length,0)
  }
  console.log('Planned route under Hold fire, recon reports, three guest IDs and synchronized volley passed.')
}
async function handoff(h,g){
  const host=h.app.sim,guest=g.app.sim
  g.command('order',[1,'hold'])
  g.command('switch',[])
  await until(()=>host.players[1].name==='Vale')
  h.sendState()
  await until(()=>guest.players[1].name==='Vale')
  const casualty=host.players[1]
  host.damage(host.guards[0],casualty,60,false,'blast')
  casualty.down=BLEED_OUT-.03
  h.step(1/30,neutral());h.step(1/30,neutral())
  await until(()=>guest.players[1].name==='Knox')
  assert.equal(guest.units[casualty.id].dead,true)
  assert.equal(guest.teams[1][0].mode,'hold')
  console.log('Bravo handoff and automatic reassignment after bleed-out passed.')
}
async function broker(){
  const a=client('Oak'),b=client('Ash')
  const c=client('Hazel',{...emptyMap(),name:'Signal station'}),d=client('Pine')
  const extra=client('Extra')
  await Promise.all([a.open(true),c.open(true)])
  await until(()=>a.stage==='lobby'&&c.stage==='lobby')
  assert.notEqual(a.code,c.code)
  await Promise.all([b.open(false,a.code),d.open(false,c.code)])
  await Promise.all([deploy(a,b,true),deploy(c,d)])
  assert.equal(b.map.name,'First Light');assert.equal(d.map.name,'Signal station')
  console.log('Two independent rooms deployed to different missions.')
  await extra.open(false,a.code)
  await until(()=>extra.lastError)
  assert.match(extra.lastError,/two players/);assert.equal(extra.map,null)
  console.log('A third player was denied with no mission transfer.')
  b.command('order',[2,'free'])
  d.command('order',[1,'free'])
  // First Light starts Bravo at z=63 behind cover. Compare both networked
  // paths with local movement from the real spawn, including collisions.
  const forward={...a.app.sim.players[1]},right={...c.app.sim.players[1]}
  for(let step=0;step<60;step++){
    const north={...neutral(),z:1,fire:step===8},east={...neutral(),x:1}
    movePlayer(a.app.sim.world,forward,north,1/30)
    movePlayer(c.app.sim.world,right,east,1/30)
    b.step(1/30,north)
    d.step(1/30,east)
    await wait(15)
    a.step(1/30,neutral());c.step(1/30,neutral())
    await wait(18)
  }
  assert.equal(a.app.sim.teams[1][1].roe,'free')
  assert.equal(c.app.sim.teams[1][1].roe,'hold')
  assert.equal(a.app.sim.teams[1][0].roe,'hold')
  assert.equal(c.app.sim.teams[1][0].roe,'free')
  assert.equal(a.app.sim.stats.shots,1);assert.equal(c.app.sim.stats.shots,0)
  assert.equal(b.app.sim.stats.shots,1);assert.equal(d.app.sim.stats.shots,0)
  for(const [h,g,expected] of [[a,b,forward],[c,d,right]]){
    assert(dist(at(h.map,'bravo'),expected)>5)
    assert(dist(h.app.sim.players[1],expected)<.2)
    const error=dist(h.app.sim.players[1],g.app.sim.players[1])
    assert(error<.2)
    console.log(h.app.sim.map.name,'position difference in metres',error.toFixed(3))
  }
  const atTime=a.app.sim.time
  b.destroy()
  await until(()=>a.suspended)
  await b.open(false,a.code)
  await deploy(a,b)
  assert.equal(a.app.sim.time,atTime)
  assert.equal(a.app.sim.stats.shots,1);assert.equal(b.app.sim.stats.shots,1)
  console.log('Rejoin retained the host mission, timer and stats.')
}
let status=0
try{
  if(mode==='--direct'&&process.argv.includes('--injury'))await injury()
  else if(mode==='--direct'&&process.argv.includes('--forces'))await forceOperation()
  else if(mode==='--direct'&&process.argv.includes('--story'))await storyOperation()
  else if(mode==='--direct'&&process.argv.includes('--cinder'))await cinderOperation()
  else if(mode==='--direct')await direct()
  else await broker()
}catch(error){
  console.error(error)
  status=1
}finally{
  for(const n of clients)n.destroy()
  await wait(200)
  // node-webrtc's native event thread can keep the process alive after close.
  process.exit(status)
}
