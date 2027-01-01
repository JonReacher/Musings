// Run node build.mjs --qa first. Two independent Chromium profiles share an
// ordered in-memory transport. network-live.mjs checks real WebRTC separately.
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {lobbyPeers} from './lobby-peers.mjs'
import {chromium} from 'playwright'
import {cooperativeMap} from './network-operation.mjs'

const output=process.env.NET_OUTPUT||'reports/network-operations'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const {peer,exchange,launch,button,wait,errors}=lobbyPeers(browser,cooperativeMap())
async function inspect(page,name,width,height){
  await page.setViewportSize({width,height})
  const metrics=await page.evaluate(()=>{
    const $=q=>document.querySelector(q)
    const host=game.net.role==='host'
    const chart=$('#net-chart')
    const action=$(host?'[data-do="net-launch"]':'[data-do="net-ready"]')
    return {
      width:$('#screen').scrollWidth,window:$('#screen').clientWidth,
      size:chart.getBoundingClientRect().width,pixels:chart.width,
      button:action.getBoundingClientRect().bottom,
      kits:Array.from(document.querySelectorAll('.sq-line'),e=>Array.from(e.querySelectorAll('[data-kit]'),s=>s.dataset.kit)),
      tasks:$('.net-tip').textContent
    }
  })
  await page.screenshot({path:output+'/'+name+'.png'})
  assert(metrics.width<=metrics.window+1,name+' scrolls horizontally')
  assert(metrics.pixels>200&&metrics.size>200)
  if(width===1280)assert(metrics.button<=height,name+' launch control is below the fold')
  assert.deepEqual(metrics.kits.map(side=>side.slice(1)),[
    ['grenadier','support'],['engineer','rifleman']])
  assert.match(metrics.tasks,/Search the post.*Disable the truck/)
  assert.match(metrics.tasks,/Two soldiers each/)
  assert.doesNotMatch(metrics.tasks,/pair/i)
}
try{
  const [a,b]=await Promise.all([peer(true),peer(false)])
  await exchange(a,b)
  await a.locator('#net-map').selectOption('1')
  await wait(b,()=>game.net.selection?.index===2)
  assert.equal(await b.locator('#net-op-index,#net-op-seed,#net-level,#net-time').count(),0)
  assert.match(await b.locator('.net-choice').textContent(),/Watch <east>.*Seed 23/)
  assert.equal(await b.locator('.net-tip .op-orders').textContent(),cooperativeMap().operations[1].brief)
  assert.equal(await b.locator('.net-kits [data-kit]').count(),6)
  await a.locator('#net-op-index').selectOption('0')
  await wait(b,()=>game.net.selection?.index===0)
  assert.equal(await a.locator('#net-time').count(),1)
  assert.equal(await b.locator('.net-first').count(),0)
  await a.locator('#net-op-index').selectOption('1')
  await wait(b,()=>game.net.selection?.index===1)
  assert.equal(await a.locator('#net-time').count(),0)
  assert.equal(await a.locator('#net-level').inputValue(),'scout')
  await button(b,'net-ready')
  await wait(a,()=>game.net.ready)
  await button(a,'net-op-roll')
  await wait(b,()=>!game.net.ready&&game.net.selection.seed!==23)
  assert(await a.locator('[data-do="net-launch"]').isDisabled())
  const seed=a.locator('#net-op-seed')
  await seed.fill('195');await seed.press('Enter')
  await wait(b,()=>game.net.selection.seed===195)
  await a.locator('#net-level').selectOption('regular')
  await wait(b,()=>game.net.level==='regular')
  await inspect(a,'host',1280,720)
  await inspect(b,'guest',1280,720)
  await inspect(a,'compact',860,580)
  await inspect(a,'narrow-host',390,844)
  await inspect(b,'narrow',412,915)
  for(const p of [a,b])await p.setViewportSize({width:1280,height:720})
  await seed.fill('4294967296');await seed.press('Enter')
  assert.equal(await seed.inputValue(),'195')
  await launch(a,b)
  for(const p of [a,b]){
    assert.equal(await p.evaluate(()=>game.view.env.assetQuality),p===a?'high':'basic')
    assert.deepEqual(await p.evaluate(()=>[game.sim.operation.seed,game.sim.operation.index,
      game.sim.night,game.sim.difficulty,game.sim.squads.map(squad=>squad.length)]),[195,1,true,'regular',[2,2]])
  }
  const next=await b.evaluate(()=>game.sim.squads[1][0].id)
  await b.keyboard.press('4')
  await a.waitForFunction(id=>game.sim.players[1].id===id,next,{polling:30})
  await a.evaluate(()=>{
    for(let i=0;i<32;i++)game.net.step(1/30,{...game.sim.inputs[0]})
    game.net.sendState()
  })
  await wait(b,()=>game.sim.operation.bonus===1)
  assert.equal(await b.evaluate(()=>game.sim.players[1].id),next)
  await a.evaluate(()=>endpoint.close())
  await b.evaluate(()=>endpoint.close())
  await wait(a,()=>game.net.suspended)
  assert.equal(await a.locator('#net-op-index,#net-map,#net-level,[data-do="net-setup"]').count(),0)
  const c=await peer(false)
  await exchange(a,c)
  assert.equal(await c.locator('#net-op-index,[data-do="net-setup"]').count(),0)
  await launch(a,c)
  assert.equal(await a.evaluate(()=>game.view.env.assetQuality),'high')
  assert.equal(await c.evaluate(()=>game.view.env.assetQuality),'basic')
  assert.deepEqual(await c.evaluate(()=>[game.sim.operation.seed,game.sim.operation.bonus,game.sim.players[1].id]),[195,1,next])
  assert.deepEqual(errors,[])
  console.log('Two-browser operation picker, preview, locked mission, deployment, handoff and fresh-guest resume passed.')
}finally{
  await browser.close()
}
