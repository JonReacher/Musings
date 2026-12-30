// Two separate profiles finish a one-second authored round. Only the
// transport and frame scheduling are local. No game state is injected.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {infernoMap} from '../src/inferno/map.js'
import {checkMission} from '../src/world.js'
import {lobbyPeers} from './lobby-peers.mjs'

const map=infernoMap()
map.battlefield.territory={x:0,z:0,radius:28,timeLimit:1}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const {peer,exchange,launch,wait,errors}=lobbyPeers(browser,checkMission(map),{assetQuality:'basic'})
  const pages=await Promise.all([peer(true),peer(false)])
  const [host,guest]=pages
  await host.locator('#net-map').selectOption('1')
  await exchange(host,guest)
  await launch(host,guest)
  await host.evaluate(()=>{
    for(let i=0;i<30;i++)game.net.step(1/30,{...game.sim.inputs[0]})
  })
  await wait(guest,()=>game.sim.status==='draw')
  for(const p of pages){
    await p.evaluate(()=>game.update(0,0))
    await p.locator('#app[data-screen="debrief"] .battle-report').waitFor()
    assert.match(await p.innerText('.battle-report'),/time expired/i)
    assert.equal(await p.locator('.zone-squads tbody tr').count(),2)
    assert.equal(await p.locator('.zone-history svg').count(),1)
  }
  for(const selector of ['.zone-body','.zone-clock'])assert.equal(await guest.innerHTML(selector),await host.innerHTML(selector))
  assert.match(await guest.innerText('.battle-report footer'),/waiting for the host/i)
  assert.equal(await guest.locator('[data-do="restart"]').count(),0)
  assert.equal(await host.locator('[data-do="restart"]').count(),1)
  for(const [width,height] of [[960,540],[390,844],[320,568]]){
    await guest.setViewportSize({width,height})
    assert.ok(await guest.locator('#screen').evaluate(el=>el.scrollWidth<=el.clientWidth),'Horizontal overflow at '+width)
    const rect=await guest.locator('.battle-report').boundingBox()
    assert.ok(rect.x>=0&&rect.x+rect.width<=width)
  }
  assert.deepEqual(errors,[])
  console.log('Battle report · identical guest timeline, squad totals, draw and responsive layout passed')
}finally{await browser.close()}
