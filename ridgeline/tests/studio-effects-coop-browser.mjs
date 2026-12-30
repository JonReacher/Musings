// After npm run build:qa. Two independent Commander profiles, plus a
// replacement Bravo. Only the ordered transport and frame clock are local.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {infernoMap} from '../src/inferno/map.js'
import {checkMission} from '../src/world.js'
import {readMission,exportMission} from '../../ghost-studio/src/files.js'
import {lobbyPeers} from './lobby-peers.mjs'

const layout=infernoMap()
layout.name='Studio crossing'
layout.battlefield.points[1].name='Courtyard'
layout.studioEffects={version:1,cues:[
  {id:'environment.structure',mode:'point',x:1,z:44,duration:60,group:'Approach'},
  {id:'environment.smoke',mode:'path',x:-3,z:40,to:{x:3,z:40},count:3,duration:12,group:'Approach'},
  {id:'environment.wreck',x:4,z:44,trigger:{kind:'threshold',threshold:.9}},
  {id:'environment.dust',x:5,z:50,trigger:{kind:'enter',radius:3}},
  {id:'combat.blast',x:-3,z:45,disabled:true}
]}
const file=JSON.parse(exportMission(readMission(JSON.stringify(layout))))
const map=checkMission(file)
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,file,{assetQuality:'basic'})
const counts={}
function count(packet){counts[packet.t]=(counts[packet.t]??0)+1}

async function frame(page){
  return page.evaluate(async()=>{
    // Present exactly the last acknowledged state without advancing time.
    await game.update(0,1/30)
    const {sim,view,side,cuePlayer}=game
    const local=view.inferno.environment.local.sites
    return {side,played:cuePlayer.played,sites:local.map(s=>[s.kind,s.x,s.z]),
      duration:local.find(s=>s.kind==='structure')?.duration,smoke:sim.world.smoke.length,
      particles:view.effects.cloud.geometry.instanceCount,phase:sim.battlefield.director.phase,
      point:sim.battlefield.points[1].name,vehicles:sim.battlefield.vehicles.length}
  })
}
async function clean(page){
  assert(await page.evaluate(()=>!game.sim&&!game.cuePlayer&&!game.view.env&&game.screen==='menu'))
}
async function opening(host,guest){
  const [alpha,bravo]=await Promise.all([frame(host),frame(guest)])
  for(const [i,run] of [alpha,bravo].entries()){
    assert.equal(run.side,i)
    assert.equal(run.phase,'contact')
    assert.equal(run.point,'Courtyard')
    assert.equal(run.vehicles,8)
    assert.equal(run.smoke,0,'Decorative smoke must stay out of AI sight checks')
    assert(run.particles>0)
    assert.deepEqual(run.sites,[
      ['structure',1,44],['smoke',-3,40],['smoke',0,40],['smoke',3,40],
      ['wreck',4,44],...i?[['dust',5,50]]:[]
    ])
    assert.equal(run.played,5+i)
  }
}
try{
  const [host,guest]=await Promise.all([peer(true),peer(false)])
  assert(await guest.evaluate(()=>!game.net.map&&!localStorage['ridgeline.maps']))
  await host.locator('#net-map').selectOption('1')
  await exchange(host,guest,count)
  assert.equal(counts.manifest,1)
  assert.ok(counts.chunk>0)
  for(const p of [host,guest])assert.deepEqual(await p.evaluate(()=>game.net.map),map)
  await launch(host,guest)
  await opening(host,guest)
  console.log('Custom Studio battlefield and local entry triggers passed on Alpha and Bravo.')

  await host.evaluate(()=>game.restart())
  for(const page of [host,guest]){
    await wait(page,()=>game.net.session===2&&game.net.streaming)
    assert.deepEqual(await page.evaluate(()=>[game.cuePlayer.played,game.view.inferno.environment.local.sites.length]),[0,0])
  }
  await opening(host,guest)
  await host.evaluate(()=>{
    for(let i=0;i<32;i++)game.net.step(1/30,{...game.sim.inputs[0]})
    game.net.sendState()
  })
  await wait(guest,()=>game.sim.time>1)
  await host.evaluate(()=>endpoint.close())
  await guest.evaluate(()=>endpoint.close())
  await wait(host,()=>game.net.suspended)
  await clean(guest)

  const replacement=await peer(false)
  await exchange(host,replacement,count)
  assert.deepEqual(await replacement.evaluate(()=>game.net.map),map)
  await launch(host,replacement)
  const joined=await frame(replacement)
  assert.deepEqual(joined.sites,[['structure',1,44],['smoke',-3,40],['smoke',0,40],['smoke',3,40]])
  assert(joined.duration>58&&joined.duration<59)
  assert.equal(joined.played,4)
  assert.equal((await frame(host)).played,5)
  for(const page of [replacement,host]){
    await page.evaluate(()=>game.leave())
    await clean(page)
  }
  assert.deepEqual(errors,[])
  console.log('Restart, fresh-guest recovery without replaying triggers and cleanup passed.')
}finally{
  await browser.close()
}
