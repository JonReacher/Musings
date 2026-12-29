// A real launcher shot on the host and its rendered result on Bravo. Only
// the transport is in memory, leaving the game's packet checks active.
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {lobbyPeers} from './lobby-peers.mjs'
const map=JSON.parse(await readFile(new URL('../../ghost-studio/examples/cinder-lane.json',import.meta.url)))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
try{
  const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,map,{assetQuality:'high',windSpeed:15,windDirection:'2'})
  const pages=await Promise.all([peer(true),peer(false)])
  const [host,guest]=pages
  await host.locator('#net-map').selectOption('1')
  await host.evaluate(()=>game.net.setSquad(['engineer','rifleman','support','recon','engineer']))
  await exchange(host,guest)
  await launch(host,guest)
  assert.equal(await host.evaluate(()=>game.sim.players[0].kit),'engineer')
  await host.evaluate(()=>{
    game.command('tool',.56,.06)
    for(let i=0;i<32;i++)game.net.step(1/30,{...game.sim.inputs[0],yaw:.56,pitch:.06})
  })
  await wait(guest,()=>game.sim.time>1)
  const [a,b]=await Promise.all(pages.map(page=>page.evaluate(async()=>{
    const {view:v,sim:s}=game
    for(const e of s.events.splice(0))v.event(e)
    await v.render(1/30,s.inputs[game.side],0,0,1,true)
    const d=v.inferno.environment.damage
    return {wind:s.wind,smoke:s.world.smoke.length,panes:d.panes.used,power:d.grid.count,
      sites:s.environmentFx.sites.map(({kind,x,y,z,age})=>[kind,...[x,y,z,age].map(v=>Math.round(v*100))])}
  })))
  console.log('Alpha',a,'Bravo',b)
  assert.deepEqual(errors,[])
  assert.deepEqual(a,b)
  assert(a.smoke===1&&a.panes&&a.power&&a.wind.mph===15&&a.sites.find(s=>s[0]==='structure'))
}finally{await browser.close()}
