// Run node build.mjs --qa first. Two independent Chromium profiles share an
// ordered in-memory transport. network-live.mjs checks real WebRTC separately.
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {cooperativeMap} from './network-operation.mjs'

const output=process.env.NET_OUTPUT||'reports/network-operations'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const errors=[]
const wait=(page,fn)=>page.waitForFunction(fn,null,{polling:30})
const button=(page,id)=>page.locator('[data-do="'+id+'"]').first().click()
async function peer(host){
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  page.setDefaultTimeout(30000)
  page.on('pageerror',error=>errors.push(error.message))
  await page.route('https://ridgeline.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(m=>{
    // Keep both clocks under test control, including the background tab.
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',mute:true,
      assetQuality:m?'high':'basic',callsign:m?'Birch':'Ash'}))
    if(m)localStorage.setItem('ridgeline.maps',JSON.stringify([m]))
  },host?cooperativeMap():null)
  await page.goto('https://ridgeline.test/')
  await page.evaluate(()=>{window.game=testGame;game.input.unlocked=true;return document.fonts.ready})
  await button(page,'online')
  await page.evaluate(host=>{
    const net=game.net
    Object.assign(net,{role:host?'host':'guest',code:'P7NTJ9M8',ticket:'2842',localName:host?'Birch':'Ash',
      stage:host?'lobby':'joining',peer:{destroy(){}},map:host?game.original:null})
    net.render()
  },host)
  return page
}
async function exchange(a,b){
  for(const [from,to,bridge] of [[a,b,'deliver'+browser.contexts().indexOf(b.context())],[b,a,'deliver']]){
    await from.exposeFunction(bridge,packet=>to.isClosed()?null:to.evaluate(raw=>endpoint.accept(raw),packet))
    await from.evaluate(bridge=>{
      const handlers={}
      let queue=Promise.resolve()
      window.endpoint={open:true,on(key,fn){handlers[key]=fn},accept(packet){if(this.open)handlers.data(packet)},
        close(){this.open=false;handlers.close()},send(packet){queue=queue.then(()=>this.open&&window[bridge](packet))}}
      game.net.bind(endpoint)
    },bridge)
  }
  await button(a,'net-accept')
  await wait(b,()=>!!game.net.map)
}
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
    ['grenadier','support','rifleman','engineer'],['engineer','rifleman','support','recon']])
  assert.match(metrics.tasks,/Search the post.*Disable the truck/)
  assert.match(metrics.tasks,/Second pair in stage 2/)
}
async function launch(a,b){
  await button(b,'net-ready')
  await wait(a,()=>game.net.ready)
  await button(a,'net-launch')
  for(const p of [a,b])await wait(p,()=>game.screen==='game'&&game.net.streaming)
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
      game.sim.night,game.sim.difficulty,game.sim.squads[1][2].waiting]),[195,1,true,'regular',true])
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
