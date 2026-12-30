// After npm run build:qa, run node tests/inferno-front-browser.mjs.
// Supply "release" for index.html, or a game URL to check the deployed bundle.
// Add --coop to exercise two profiles through the game's relay client.
// Use DIRECT_RTC=1 with --coop for native WebRTC on a machine allowing UDP.
// When required by a managed proxy use node --use-env-proxy --use-system-ca.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {chromium} from 'playwright'

const coop=process.argv.includes('--coop')
const direct=coop&&process.env.DIRECT_RTC==='1'
const target=process.argv.slice(2).find(arg=>arg!=='--coop'),qa=!target,remote=target&&target!=='release'
const local=await readFile(new URL(qa?'fixture.html':'../index.html',import.meta.url))
const url=remote?target:'https://inferno.test/'+(qa?'?mission=inferno':'')
let body=local
if(remote){
  // Use the system proxy and trust store for the standalone HTML. Pass only
  // the actual deployed response to the browser, even when testing localhost.
  const response=await fetch(url,{cache:'no-store'})
  assert.ok(response.ok,'Deployment returned HTTP '+response.status)
  body=Buffer.from(await response.arrayBuffer())
  const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
  assert.equal(hash(body),hash(local),'Deployed game differs from local index.html')
  console.log(response.url,hash(body))
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
const errors=[]
// Replace only the remote mailbox service. The in-game relay handles queues,
// acknowledgements, map transfer, both players' input and state updates.
const boxes={host:'',guest:''}
async function mailbox(route){
  const {op,box}=route.request().postDataJSON()
  const json={active:true,tag:'local'}
  if(op==='host'||op==='guest'){
    boxes[op]=box
    json.box=boxes[op==='host'?'guest':'host']
  }
  await route.fulfill({json})
}
async function open(){
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await page.route(url,route=>route.fulfill({body,contentType:'text/html'}))
  await page.addInitScript(direct=>{
    // Use native peer connections with local ICE candidates only.
    if(direct)window.RTCPeerConnection=class extends RTCPeerConnection{
      constructor(config){super({...config,iceServers:[]})}
    }
    localStorage['ridgeline.options']=JSON.stringify({quality:'low',assetQuality:'basic',backend:'cpu',mute:true})
    const draw=CanvasRenderingContext2D.prototype.fillText
    window.labels=new Set()
    CanvasRenderingContext2D.prototype.fillText=function(value,...args){
      if(this.canvas.id==='hud')labels.add(String(value))
      return draw.call(this,value,...args)
    }
  },direct)
  await page.goto(url,{timeout:90000})
  if(!qa)assert.equal(await page.evaluate(()=>typeof testGame),'undefined')
  return page
}
async function observe(page,authority=true){
  const line=page.locator('#battle-line')
  await line.waitFor({state:'visible'})
  const initial=await line.innerText()
  assert.match(initial,/Rangers\s*\d+.*Hostiles\s*\d+/is)
  if(qa&&authority){
    for(const side of [4,2])assert.ok(await page.evaluate(side=>
      testGame.sim.battlefield.units.some(u=>u.side===side&&u.battle&&u.hp>0),side))
    await page.waitForFunction(()=>testGame.sim.battlefield.stats.shots.every(n=>n>0),null,{timeout:60000})
    if(process.env.LONG_BATTLE)await page.waitForFunction(()=>{
      const {vehicles}=testGame.sim.battlefield.stats
      return vehicles.tank&&vehicles.mg&&vehicles.apc&&vehicles.heli&&vehicles.kills&&testGame.sim.battlefield.stats.impacts.smoke
    },null,{timeout:150000})
    const result=await page.evaluate(()=>{
      const s=testGame.sim
      return {at:s.time,leaderShots:s.stats.shots,...s.battlefield.stats}
    })
    assert.equal(result.leaderShots,0)
    console.log('Unassisted combat',result)
  }
  await page.waitForFunction(before=>{
    const counts=text=>text.match(/(?:Rangers|Hostiles)\s*\d+/gi)?.join()
    const current=counts(document.getElementById('battle-line').innerText)
    return current&&current!==counts(before)
  },initial,{timeout:60000})
  console.log('Observed from spawn',initial,'→',await line.innerText())
  if(process.env.WATCH_TASK){
    await page.waitForFunction(()=>/s left/.test(document.getElementById('battle-line').innerText),null,{timeout:50000})
    console.log('Live assignment',await line.innerText())
  }
}
async function solo(){
  const page=await open()
  const click=action=>page.locator('[data-do="'+action+'"]').first().click()
  const press=key=>page.keyboard.press(key)
  const screen=name=>page.waitForSelector('#app[data-screen="'+name+'"]')
  const line=page.locator('#battle-line')
  if(new URL(url).searchParams.get('mission')!=='inferno'){
    await click('solo')
    await page.selectOption('#maps','inferno')
  }
  await screen('brief')
  assert.equal(await page.locator('#maps').inputValue(),'inferno')
  assert.match(await page.locator('.brief-panel').innerText(),/Ash Crossing/i)
  const intensity=process.env.INTENSITY
  if(intensity)await page.selectOption('#battle-intensity',intensity)
  await click('deploy')
  await screen('game')
  if(qa&&intensity)assert.equal(await page.evaluate(()=>testGame.sim.battlefield.config.preset),intensity)
  if(process.env.WATCH_LULL){
    await page.getByText(/Regroup.*Rangers/).waitFor({timeout:180000})
    await page.getByText(/Reinforcing.*Rangers/).waitFor({timeout:120000})
    await page.getByText(/Offensive.*Rangers/).waitFor({timeout:120000})
    console.log('Regroup, rally and offensive visible from the overlook.')
  }
  await observe(page)
  await press('h')
  await page.waitForFunction(()=>labels.has('HOLD'))
  await page.keyboard.down('w')
  await page.waitForFunction(()=>Array.from(labels).some(t=>t.startsWith('WALK')))
  await page.keyboard.up('w')
  await press('Tab')
  await screen('map')
  await press('Tab')
  await screen('game')
  if(process.env.SNAPSHOT)await page.screenshot({path:process.env.SNAPSHOT})
  await press('p')
  await screen('pause')
  await click('restart')
  await screen('game')
  await line.waitFor({state:'visible'})
  await press('p')
  await click('leave')
  await click('solo')
  await page.selectOption('#maps','0')
  await page.evaluate(()=>labels.clear())
  await click('deploy')
  await screen('game')
  await page.waitForFunction(()=>labels.has('FREE THE SCOUT'))
  assert.ok(!await line.isVisible())
  if(qa)assert.ok(!await page.evaluate(()=>!!testGame.sim.battlefield))
  console.log('Ash Crossing, hold, walk, map, pause, restart and return to First Light passed.')
}
async function online(){
  const click=(page,id)=>page.locator('[data-do="'+id+'"]').first().click()
  const host=await open(),guest=await open()
  for(const page of [host,guest]){
    if(new URL(url).searchParams.get('mission')==='inferno')await page.keyboard.press('Escape')
    if(!direct){
      await page.route('**/relay',mailbox)
      await page.evaluate(()=>document.head.insertAdjacentHTML('beforeend','<meta name="ridgeline-relay">'))
    }
    await click(page,'online')
    if(direct){
      await click(page,'net-manual')
      await click(page,page===host?'net-direct-host':'net-direct-join')
    }
  }
  if(direct){
    for(const [from,to] of [[host,guest],[guest,host]]){
      await to.fill('#net-in',await from.inputValue('#net-out'))
      await click(to,'net-exchange')
    }
  }else{
    await click(host,'net-relay')
    await guest.fill('#net-join-code',await host.innerText('#net-code'))
    await click(guest,'net-join')
  }
  assert.equal(await host.innerText('.net-request b'),await guest.innerText('.net-check b'))
  await click(host,'net-accept')
  if(await host.inputValue('#net-map')!=='inferno')await host.selectOption('#net-map','inferno')
  await guest.locator('.net-lobby h2',{hasText:'Ash Crossing'}).waitFor()
  const preset=process.env.INTENSITY
  if(preset){
    await host.selectOption('#net-intensity',preset)
    await guest.locator('.net-lobby .cap',{hasText:preset}).first().waitFor()
  }
  await click(guest,'net-ready')
  await click(host,'net-launch')
  await Promise.all([observe(host),observe(guest,false)])
  if(qa&&process.env.WATCH_TASK){
    const tasks=await Promise.all([host,guest].map(page=>page.evaluate(()=>{
      const {point,kind,until}=testGame.sim.battlefield.task
      return {point,kind,until:Math.round(until*100)}
    })))
    assert.deepEqual(tasks[0],tasks[1])
  }
  if(qa&&preset)for(const page of [host,guest])
    assert.equal(await page.evaluate(()=>testGame.sim.battlefield.config.preset),preset)
  await guest.keyboard.press('h')
  await guest.waitForFunction(()=>labels.has('HOLD'))
  if(qa)await host.waitForFunction(()=>testGame.sim.teams[1].every(order=>order.mode==='hold'))
  console.log(direct?'Native WebRTC':'Local relay','partner approval, live combat on both peers and Bravo orders passed.')
}
try{
  if(coop)await online()
  else await solo()
  assert.deepEqual(errors,[])
}finally{await browser.close()}
