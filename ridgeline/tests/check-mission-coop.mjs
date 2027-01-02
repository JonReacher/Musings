// Two real Commander profiles and a local ordered channel, with no signaling.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {chromium} from 'playwright'
import {checkMission} from '../src/world.js'
import {fieldReserves} from '../src/forces/strength.js'
import {transferLimit} from '../src/network.js'
import {lobbyPeers} from './lobby-peers.mjs'

// Compare the positions received from the host, before interpolation. The
// locally predicted Bravo leader has no remote interpolation target.
function state(){
  const {sim:s,net,view,side}=game,op=s.operation
  if(game.screen!=='game'||!net?.streaming||!s.coop||s.status!=='live'||view.env.assetQuality!=='high')
    throw Error('Expected a live co-op deployment with High assets on both sides')
  // JSON transmits -0 as 0 when a soldier crosses a map axis. Compare
  // the same centimetres on both sides without retaining the sign of zero.
  const cm=value=>Math.round(100*value)+0
  const units=s.units.map(u=>{
    const p=net.replica?.targets[u.id]??u
    return [u.id,u.side,u.role,u.slot,u.hp,!!u.waiting,u.kit,cm(p.x),cm(p.z)]
  })
  const zone=s.map.battlefield?.territory,t=s.territory
  const goals=zone&&!op?[['territory',zone.x,zone.z,zone.radius,zone.ratio,zone.hold,zone.minimum]]:
    op?op.stages.flatMap(stage=>stage.goals.map(g=>
    [g.kind,g.name,g.x,g.z,g.active,g.done,Math.round(100*g.elapsed)])):
    (s.intel??[s.prisoner]).map(o=>[o.name,o.x,o.z,!!o.done])
  return {side,run:{time:Math.round(100*s.time),night:s.night,level:s.difficulty,
    operation:op?{index:op.index,seed:op.seed,name:op.name,stage:op.stage,stages:op.stages.length}:null,
    units,players:s.players.map(p=>p.id),bravoCrouched:s.players[1].crouch,
    territory:t?{counts:t.counts,active:t.active,starting:t.starting,deployed:t.deployed,reserves:t.reserves,
      replacements:t.replacements,leader:t.leader,held:Math.round(100*t.held),reason:t.reason}:null,
    ...(s.notebook?{notebook:s.notebook}:{}),exit:zone&&!op?null:[s.extract.x,s.extract.z],goals}}
}
async function synchronized(pages){
  const [a,b]=await Promise.all(pages.map(p=>p.evaluate(state)))
  assert.deepEqual([a.side,b.side],[0,1])
  assert.equal(new Set(a.run.players).size,2)
  assert.deepEqual(a.run,b.run,'Actor or objective data differ between Alpha and Bravo')
  return a.run
}

async function inspect(file){
  if(!file||process.argv.length!==3)throw Error('Run node ridgeline/tests/check-mission-coop.mjs MISSION.json')
  if(!existsSync(new URL('./fixture.html',import.meta.url)))throw Error('Run npm --prefix ridgeline run build:qa first')
  const raw=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  const map=checkMission(raw),wire=JSON.stringify(map)
  if(wire.length>transferLimit(map))throw Error('Mission exceeds the co-op transfer limit. Reduce objects or terrain edits.')
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
    args:['--disable-dev-shm-usage']})
  const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,raw,
    {assetQuality:'high',quality:'native',adaptive:false})
  try{
    const pages=await Promise.all([peer(true),peer(false)])
    const [host,guest]=pages
    assert.equal(await guest.evaluate(()=>game.net.map===null&&!localStorage['ridgeline.maps']),true)
    await host.locator('#net-map').selectOption('1')
    const counts={}
    await exchange(host,guest,packet=>{counts[packet.t]=(counts[packet.t]??0)+1})
    for(const page of pages){
      assert.equal(await page.evaluate(()=>JSON.stringify(game.net.map))===wire,true,'Transferred mission differs from source')
      assert.deepEqual(await page.evaluate(()=>game.net.selection),map.deployment??null)
    }
    assert.ok(counts.chunk&&counts.manifest===1,'Missing mission transfer')
    await launch(host,guest)
    const start=await synchronized(pages)
    if(map.deployment?.index){
      const {index,seed}=map.deployment,op=map.operations[index-1]
      assert.deepEqual(start.operation,{index,seed,name:op.name,stage:0,stages:op.stages.length})
      assert.ok(start.goals.some(g=>g[4]),'No active operation objective')
    }else if(map.battlefield?.territory){
      const zone=map.battlefield.territory
      assert.deepEqual(start.goals,[['territory',zone.x,zone.z,zone.radius,zone.ratio,zone.hold,zone.minimum]])
      assert.deepEqual(start.territory.reserves,fieldReserves(map))
      assert.deepEqual(start.territory.starting,start.territory.deployed)
    }else{
      assert.equal(start.operation,null)
      assert.equal(start.goals.length,map.collectIntel?3:1)
    }
    // Exercise guest prediction, input delivery and an acknowledged update.
    await guest.evaluate(()=>game.net.step(1/30,{...game.sim.inputs[1],crouch:true}))
    await wait(host,()=>game.net.queue.length>0)
    await host.evaluate(()=>{
      for(let i=0;i<2;i++)game.net.step(1/30,{...game.sim.inputs[0]})
    })
    await wait(guest,()=>game.sim.time>0&&!game.net.replica.pending.length)
    const end=await synchronized(pages)
    assert.ok(end.bravoCrouched&&end.time>start.time,'Bravo input was not applied')
    for(const type of ['ready','start','loaded','input','state'])assert.ok(counts[type],'Missing '+type+' packet')
    assert.deepEqual(errors,[])
    return {ok:true,mission:map.name,transport:'ordered-memory',profiles:2,chunks:counts.chunk,
      transferUnits:wire.length,operation:start.operation,night:start.night,actors:start.units.length,
      ...(start.territory?{territory:end.territory}:{}),
      objectives:start.goals.length,ready:true,streaming:true,inputAcknowledged:true}
  }catch(e){
    if(errors.length)throw Error(errors[0])
    throw e
  }finally{
    await browser.close()
  }
}

try{
  console.log(JSON.stringify(await inspect(process.argv[2])))
}catch(e){
  console.log(JSON.stringify({ok:false,error:e.message.slice(0,500)}))
  process.exitCode=1
}
