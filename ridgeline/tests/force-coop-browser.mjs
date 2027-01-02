// Use real Commander profiles and the checked manifest, session and state
// packets. Only the ordered transport and frame clock are local.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {lobbyPeers} from './lobby-peers.mjs'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {at,checkMission,dist} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {exposed} from '../src/forces/access.js'
import source from '../../ghost-studio/examples/forces/ashbrook.json' with {type:'json'}

// A copy of Ashbrook with one moved start. At this point Bravo can
// observe both southern gates from beyond the proximity cutoff. Alpha
// at the village cannot see either gate. No AI or map geometry overrides.
const map=structuredClone(source)
Object.assign(at(map,'bravo'),{x:132,z:180})
const checked=checkMission(map)
const probe=new Mission(checked,{coop:true,battleSeed:923})
const bridge=probe.forces.fields[0],points=bridge.sources.flatMap(s=>s.points)
assert(points.length>0)
for(const q of points){
  const [alpha,bravo]=probe.players
  assert(dist(bravo,q)>bridge.spec.clearance)
  assert(!exposed({players:[alpha],world:probe.world},q,bridge.spec.clearance,'infantry'))
  assert(exposed(probe,q,bridge.spec.clearance,'infantry'))
}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,map,{assetQuality:'high',quality:'native',adaptive:false})
const packets={states:0,peak:0,manifests:0}
function record(packet){
  if(packet.t==='manifest'){
    assert.equal(packet.forces,1)
    packets.manifests++
  }
  if(packet.t==='state'){
    packets.states++
    const size=JSON.stringify(packet).length
    assert(size<=15900)
    assert(!('forces' in packet||'groups' in packet||'trace' in packet))
    packets.peak=Math.max(packets.peak,size)
  }
}

function shared(){
  const {sim:s,net}=game,cm=v=>Math.round(100*v)+0
  if(!net.streaming||s.status!=='live'||s.territory)throw Error('Expected a live rescue mission.')
  return {time:cm(s.time),orders:s.players.map(p=>p.id),units:s.units.map(u=>{
    const p=net.replica?.targets[u.id]??u
    return [u.id,u.side,u.force?.spec.id??'',u.hp,!!u.dead,!!u.waiting,cm(p.x),cm(p.z)]
  })}
}
function ledger(){
  return Object.fromEntries(game.sim.forces.groups.map(p=>[p.spec.id,{
    deployed:p.deployed,waves:p.waves,remaining:p.remaining,pending:p.pending,starting:p.starting,
    sources:p.sources.map(s=>[s.remaining??0,s.cursor,s.until??0]),next:p.next,retry:p.retry,
    slots:p.units.map(u=>u.id)
  }]))
}
async function compare(a,b){
  const host=await a.evaluate(shared)
  await b.waitForFunction(t=>Math.round(game.sim.time*100)===t,host.time,{polling:25,timeout:15000})
  const replica=await b.evaluate(shared)
  assert.deepEqual(replica,host)
  assert.deepEqual(errors,[])
  return host
}
async function forward(host,guest,ticks,fire=false){
  await host.evaluate(({ticks,fire})=>{
    for(let i=0;i<ticks;i++)game.net.step(1/30,{...game.sim.inputs[0],pitch:.65,fire:fire&&i===6})
    game.net.sendState()
  },{ticks,fire})
  return compare(host,guest)
}
try{
  const [host,guest]=await Promise.all([peer(true),peer(false)])
  await host.locator('#net-map').selectOption('1')
  const kits=[...DEFAULT_SQUAD]
  ;[kits[0],kits[2]]=[kits[2],kits[0]]
  assert(await host.evaluate(k=>game.net.setSquad(k),kits))
  await exchange(host,guest,record)
  await launch(host,guest)
  const initial=await compare(host,guest)
  const before=await host.evaluate(ledger)
  await guest.evaluate(()=>game.net.step(1/30,{...game.sim.inputs[1],yaw:0,crouch:false}))
  await wait(host,()=>game.net.queue.length>0)
  await forward(host,guest,224,true)
  const spent=await host.evaluate(ledger)
  assert(spent.green.remaining<before.green.remaining)
  assert.equal(spent.farm.remaining,before.farm.remaining)
  assert.equal(spent.bridge.remaining,before.bridge.remaining)
  assert.equal(spent.bridge.pending,2)
  assert.equal(spent.ridge.remaining,before.ridge.remaining)
  assert.equal(await guest.evaluate(()=>game.net.replica.pending.length),0)
  // A guest cannot tick a second deployment manager.
  assert.deepEqual(await guest.evaluate(ledger),before)

  await guest.evaluate(()=>game.net.partner.close())
  await host.evaluate(()=>game.net.partner.close())
  await wait(host,()=>game.net.suspended)
  await host.evaluate(()=>{
    for(let i=0;i<60;i++)game.net.step(1/30,game.sim.inputs[0])
  })
  assert.deepEqual(await host.evaluate(ledger),spent)
  const late=await peer(false)
  await exchange(host,late,record)
  assert.equal(await late.evaluate(()=>game.net.suspended),true)
  await launch(host,late)
  await compare(host,late)
  assert.deepEqual(await host.evaluate(ledger),spent)
  const end=await forward(host,late,104)
  const resumed=await host.evaluate(ledger)
  assert.equal(resumed.ridge.remaining,before.ridge.remaining-2)
  assert.equal(resumed.bridge.pending,2)
  assert.equal(resumed.bridge.remaining,before.bridge.remaining)
  assert.equal(resumed.farm.remaining,before.farm.remaining)
  for(const [id,p] of Object.entries(resumed)){
    assert.deepEqual(p.slots,before[id].slots)
    assert.equal(p.deployed-p.starting,before[id].remaining-p.remaining)
  }
  // Restart is a fresh run. It cannot reapply the last session's states.
  const session=await host.evaluate(()=>game.net.session)
  await host.evaluate(()=>game.restart())
  for(const page of [host,late])await page.waitForFunction(n=>game.net.session===n&&game.net.streaming,session+1,{polling:30})
  assert.deepEqual(await host.evaluate(ledger),before)
  const fresh=await compare(host,late)
  assert.deepEqual(fresh,initial)
  await forward(host,late,90)
  assert.equal((await host.evaluate(ledger)).green.remaining,before.green.remaining)
  assert.equal(packets.manifests,2)
  assert(packets.states>150)
  console.log(JSON.stringify({ok:true,transport:'ordered-memory',profiles:3,actors:end.units.length,
    observationPoints:points.length,packets,greenSpent:before.green.remaining-resumed.green.remaining,
    bridgeWaiting:resumed.bridge.pending,ridgeSpent:before.ridge.remaining-resumed.ridge.remaining,
    suspended:true,resumed:true,restarted:true}))
}finally{await browser.close()}
