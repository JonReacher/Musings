// Exercise the game protocol and both browser UIs with separate storage and
// independent clocks. Default transport is an ordered local queue. --native
// uses two real local WebRTC endpoints in Node (same optional dependency as
// tests/network-live.mjs), even on CI browsers with no local ICE candidates.
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {bearing,dist} from '../src/world.js'
import {up} from '../src/combat.js'

const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
const output='reports/squad-live'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const errors=[]
const click=(p,id)=>p.locator('[data-do="'+id+'"]').first().evaluate(el=>el.click())
const until=(p,expr)=>p.waitForFunction(expr,undefined,{polling:50,timeout:20000})
const select=(p,selector)=>p.locator(selector).evaluate(el=>el.click())
const role=(p,id)=>select(p,'.sq-roles [data-role="'+id+'"]')
const slot=(p,i)=>select(p,'.sq-own [data-slot="'+i+'"]')
const gear=(p,id)=>select(p,'.sq-special [data-id="'+id+'"]')
const kits=(p,container)=>p.locator(container+' [data-kit]').evaluateAll(els=>els.map(el=>el.dataset.kit))
async function player(name,team,assetQuality){
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  page.on('pageerror',e=>errors.push(name+' '+e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(name+' '+m.text())})
  await page.route('https://ridgeline.test/',r=>r.fulfill({path,contentType:'text/html'}))
  await page.addInitScript(({name,team,assetQuality})=>{
    localStorage.setItem('ridgeline.squad',JSON.stringify(team))
    // The scripted shot below sets a geometric bearing to the vehicle.
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',assetQuality,mute:true,callsign:name,bodycam:false}))
    const draw=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(text,x,...rest){
      if(this.canvas.id==='hud'&&String(text).startsWith('BRAVO · CEDAR ·')){
        const scale=this.getTransform().a,half=this.measureText(text).width/2
        window.partnerLabel={text,visible:(x-half)*scale>=0&&(x+half)*scale<=this.canvas.width}
      }
      return draw.call(this,text,x,...rest)
    }
    // Drive a fixed number of frames on each machine. RTC events still
    // arrive independently, including during local menu edits and loading.
    const frames=[]
    window.requestAnimationFrame=fn=>frames.push(fn)
    window.advance=(n=1)=>{
      for(let j=0;j<n;j++)for(const f of frames.splice(0))f(testGame.last+100)
    }
  },{name,team,assetQuality})
  await page.goto('https://ridgeline.test/')
  await page.evaluate('window.g=testGame; g.input.unlocked=true; document.fonts.ready')
  await click(page,'online')
  return page
}
const pcs=[]
async function connect(a,b){
  const receive=page=>{
    let queue=Promise.resolve()
    return msg=>{queue=queue.then(()=>page.evaluate(data=>deliver(data),msg)).catch(e=>errors.push(e.message))}
  }
  const toA=receive(a),toB=receive(b)
  let sendA=toB,sendB=toA
  if(process.argv.includes('--native')){
    const require=createRequire(new URL('./network-runtime/package.json',import.meta.url))
    const {RTCPeerConnection}=require('@roamhq/wrtc')
    const host=new RTCPeerConnection({iceServers:[]}),guest=new RTCPeerConnection({iceServers:[]})
    pcs.push(host,guest)
    const left=host.createDataChannel('squads',{ordered:true})
    const right=new Promise(resolve=>{guest.ondatachannel=e=>resolve(e.channel)})
    const offer=async(pc,desc)=>{
      const ready=new Promise(resolve=>{pc.onicecandidate=e=>{if(!e.candidate)resolve()}})
      await pc.setLocalDescription(desc)
      await ready
      return pc.localDescription
    }
    const opened=new Promise(resolve=>{left.onopen=resolve})
    await guest.setRemoteDescription(await offer(host,await host.createOffer()))
    await host.setRemoteDescription(await offer(guest,await guest.createAnswer()))
    const peer=await right
    await opened
    left.onmessage=e=>toA(e.data)
    peer.onmessage=e=>toB(e.data)
    sendA=data=>left.send(data)
    sendB=data=>peer.send(data)
  }
  for(const [page,host,send] of [[a,true,sendA],[b,false,sendB]]){
    await page.exposeFunction('sendToPeer',send)
    await page.evaluate(host=>{
      const n=g.net,handlers={}
      if(!host)n.squads.reverse()
      Object.assign(n,{role:host?'host':'guest',stage:host?'lobby':'joining',map:host?g.original:null,
        localName:g.settings.callsign,ticket:'7854',code:'PNCTJ9M8'})
      n.render()
      window.deliver=data=>handlers.data(data)
      n.bind({open:true,on(key,fn){handlers[key]=fn},send:sendToPeer,close(){this.open=false}})
    },host)
  }
}
try{
  const initial=['support','miner','grenadier','rifleman','engineer']
  // Match render presets, but play and restart with different artwork.
  const [a,b]=await Promise.all([player('Birch',DEFAULT_SQUAD,'high'),player('Cedar',initial,'basic')])
  await connect(a,b)
  await click(a,'net-accept')
  await until(a,'g.net.edits[1]>0')
  assert.deepEqual(await kits(a,'.sq-line[data-side="1"]'),initial.slice(0,3))
  assert.deepEqual(await kits(b,'.sq-line[data-side="0"]'),DEFAULT_SQUAD.slice(0,3))
  console.log(pcs.length?'Native WebRTC':'Local queue','· independent rosters and host approval passed')

  await click(b,'net-setup')
  assert.deepEqual(await b.locator('.sq-own .sq-name strong').allTextContents(),['Bravo','Vale','Knox'])
  assert.deepEqual(await b.locator('.sq-other .sq-name strong').allTextContents(),['Alpha','Vega','Pike'])
  assert.doesNotMatch(await b.locator('.sq-board').innerText(),/Pair 0?[12]/i)
  await click(b,'sq-default')
  assert.deepEqual(await b.evaluate('g.squad'),[...DEFAULT_SQUAD.slice(0,3),...initial.slice(3)])
  assert(await b.locator('[data-do="sq-default"]').isDisabled())
  await click(b,'sq-undo')
  await b.keyboard.press('ArrowUp')
  assert.equal(await b.evaluate('g.setup.slot'),2)
  await until(a,'g.net.partnerSlot===2')
  assert.equal(await a.locator('.sq-line[data-side="1"] [data-selecting]').getAttribute('data-kit'),'grenadier')
  await b.locator('[data-id="grenadier"]').evaluate(el=>el.focus())
  await a.locator('#net-map').selectOption('kit')
  await until(b,'g.net.map.name==="Motor Pool"')
  await until(a,'g.net.edits[1]>0')
  await click(a,'net-setup')
  assert.equal(await a.locator('.sq-other [data-selecting]').getAttribute('data-slot'),'2')
  await role(a,'engineer')
  await until(b,'document.querySelector(".sq-other [data-slot]").dataset.kit==="engineer"')
  assert.deepEqual(await b.evaluate('[g.setup.slot,document.activeElement.dataset.id]'),[2,'grenadier'])
  assert.deepEqual(await kits(a,'.sq-other'),initial.slice(0,3))
  await a.screenshot({path:output+'/setup.png'})
  await Promise.all([slot(a,2),slot(b,0)])
  await Promise.all([role(a,'engineer'),role(b,'engineer')])
  await Promise.all([gear(a,'heavy'),gear(b,'miner')])
  await slot(a,1)
  await Promise.all([role(a,'engineer'),click(b,'sq-all')])
  await gear(a,'grenadier')
  await until(a,'g.net.squads[1].slice(0,3).every(x=>x==="miner")')
  await until(b,'g.net.squads[0][1]==="grenadier"')
  assert(await b.locator('[data-do="sq-all"]').isDisabled())
  assert.equal(await b.locator('.sq-other [data-selecting]').getAttribute('data-slot'),'1')
  assert.equal(await a.locator('.sq-other [data-selecting]').getAttribute('data-slot'),'0')
  const bravo=Array(3).fill('miner')
  assert.deepEqual(await kits(a,'.sq-other'),bravo)
  assert.deepEqual(await kits(b,'.sq-own'),bravo)
  assert.equal(await a.locator('.sq-other button').count(),0)
  assert.equal(await b.locator('.sq-other button').count(),0)
  await a.screenshot({path:output+'/alpha.png'})
  await b.screenshot({path:output+'/bravo.png'})
  await click(b,'sq-done')
  await click(b,'net-ready')
  await until(a,'g.net.ready')
  assert.equal(await a.locator('.sq-other [data-selecting]').count(),0)
  await slot(a,2)
  await until(b,'g.net.partnerSlot===2')
  assert(await b.evaluate('g.net.ready'))
  await slot(a,1)
  await role(a,'recon')
  await until(b,'!g.net.ready && g.net.squads[0][1]==="recon"')
  await click(a,'sq-done')
  assert(await a.locator('[data-do="net-launch"]').isDisabled())
  const alpha=['engineer','recon','heavy']
  assert.deepEqual(await kits(b,'.sq-line[data-side="0"]'),alpha)
  const saved=[[...alpha,...DEFAULT_SQUAD.slice(3)],[...bravo,...initial.slice(3)]]
  for(const [page,roster] of [[a,saved[0]],[b,saved[1]]]){
    assert.deepEqual(await page.evaluate('JSON.parse(localStorage.getItem("ridgeline.squad"))'),roster)
    assert.deepEqual(await page.evaluate('g.net.squads'),saved)
    assert.equal(await page.evaluate('g.library.length'),1)
  }
  await a.screenshot({path:output+'/lobby.png'})
  console.log('Mission transfer, concurrent edits, retained focus and Ready invalidation passed')

  await click(b,'net-ready')
  await until(a,'g.net.ready')
  await click(a,'net-launch')
  for(const page of [a,b]){
    await until(page,'g.net.streaming && !g.waiting')
    assert.equal(await page.evaluate('g.view.env.assetQuality'),page===a?'high':'basic')
    assert.deepEqual(await page.evaluate('g.sim.rosters.map(t=>t.map(u=>u.kit))'),[alpha,bravo])
    assert.deepEqual(await page.evaluate('g.sim.players.map(p=>p.charges)'),[2,3])
    assert.equal(await page.evaluate('g.sim.map.name'),'Motor Pool')
    await page.evaluate('advance()')
    await page.keyboard.press('x')
    await page.keyboard.press('Enter')
  }
  // Both pages have paused clocks. Wait for the packet, then let the host
  // apply it after the matching movement tick instead of before that tick.
  await until(a,'g.net.queue.some(i=>i.after?.some(cmd=>cmd.name==="tool"))')
  assert.equal(await a.evaluate('g.sim.mines.length'),0)
  await a.evaluate('advance(5)')
  assert.equal(await a.evaluate('g.sim.mines.length'),1)
  await until(b,'g.sim.mines.length===1 && g.sim.vehicles[0].integrity===0')
  await b.evaluate('advance(3)')
  for(const page of [a,b]){
    assert.deepEqual(await page.evaluate('g.sim.players.map(p=>[p.kit,p.charges,p.ammo])'),
      [['engineer',1,40],['miner',2,40]])
    assert.equal(await page.evaluate('g.sim.mines[0].owner'),3)
  }
  // Solo-only shortcuts must leave the current leader in control.
  for(const key of ['6','7'])await a.keyboard.press(key)
  await a.evaluate('advance()')
  assert.equal(await a.evaluate('g.sim.players[0].name'),'Alpha')
  // Switch to the heavy specialist. Aim at the actual carrier body, then
  // use the normal equip and launch keys on Alpha's client.
  await a.keyboard.press('5')
  await a.evaluate('advance()')
  const [p,v,partner]=await a.evaluate('[g.sim.players[0],g.sim.vehicles[1],g.sim.players[1]]')
  assert.equal(p.kit,'heavy')
  // The nearer co-op formation changes the angle to Bravo from Pike's position.
  await a.evaluate(yaw=>{Object.assign(g.input,{yaw,pitch:0});advance()},bearing(p,partner))
  await a.keyboard.press('x')
  // Let the rifle's bodycam settle before aiming the equipped launcher.
  await a.evaluate('advance()')
  const yaw=bearing(p,v),pitch=Math.atan2(v.y+1.45-up(p),dist(p,v))
  await a.evaluate(({yaw,pitch})=>{Object.assign(g.input,{yaw,pitch})},{yaw,pitch})
  await a.evaluate('advance()')
  assert.equal(await a.evaluate('g.view.gun.userData.id'),'heavyrocket')
  assert.deepEqual(await a.evaluate('window.partnerLabel'),{text:'BRAVO · CEDAR · MIN',visible:true})
  await a.screenshot({path:output+'/heavy.png'})
  await a.keyboard.press('Enter')
  await a.evaluate('advance(7)')
  assert.equal(await a.evaluate('g.sim.vehicles[1].integrity'),0)
  await until(b,'g.sim.vehicles[1].integrity===0 && g.sim.players[0].charges===0')
  await b.keyboard.press('x')
  await b.keyboard.press('z')
  await until(a,'g.sim.players[1].id===4')
  await a.evaluate('advance(2)')
  await until(b,'g.sim.players[1].id===4')
  assert.deepEqual(await b.evaluate('g.sim.squads[1].map(u=>u.charges)'),[2,3])
  assert.deepEqual(await b.evaluate('[g.input.tool,g.input.actor]'),[true,3])
  await b.keyboard.press('Enter')
  await b.evaluate('advance()')
  assert.deepEqual(await b.evaluate('[g.input.tool,g.input.actor]'),[false,4])
  await b.keyboard.press('Tab')
  await b.evaluate('advance(2)')
  assert.deepEqual(await b.locator('.tm-groups .rw-pair:not([data-group="0"]) span').allTextContents(),['Bravo','Knox'])
  await b.screenshot({path:output+'/field-map.png'})
  assert.deepEqual(await a.evaluate('[g.sim.mines.length,g.sim.players[1].charges]'),[1,3])
  await a.keyboard.press('p')
  await click(a,'restart')
  for(const page of [a,b]){
    await until(page,'g.net.session===2 && g.net.streaming && !g.waiting')
    assert.equal(await page.evaluate('g.view.env.assetQuality'),page===a?'high':'basic')
    assert.deepEqual(await page.evaluate('g.sim.rosters.map(t=>t.map(u=>u.kit))'),[alpha,bravo])
    assert.deepEqual(await page.evaluate('[g.sim.mines.length,g.sim.vehicles.map(v=>v.integrity),g.sim.players[1].charges]'),[0,[1,2],3])
  }
  // Set Pike's fire rule without changing Vega's, then use Alpha's light AT.
  for(const key of ['3','q','ArrowRight'])await a.keyboard.press(key)
  assert.deepEqual(await a.locator('#wheel .rw-pair:not([data-group="0"]) span').allTextContents(),['Vega','Pike'])
  assert.deepEqual(await a.locator('#wheel .rw-sector').evaluateAll(nodes=>nodes.map(n=>n.dataset.cmd)),['hold','free','follow','silent'])
  await a.screenshot({path:output+'/fire-rule.png'})
  await a.keyboard.press('Enter')
  await a.evaluate('advance(2)')
  await until(b,'g.sim.teams[0][1].roe==="free"')
  for(const page of [a,b])assert.deepEqual(await page.evaluate('g.sim.teams[0].map(o=>o.roe)'),['hold','free'])
  await a.keyboard.press('x')
  await a.keyboard.press('Enter')
  await a.evaluate('advance(7)')
  await until(b,'g.sim.vehicles[0].integrity===0')
  for(const page of [a,b]){
    assert.deepEqual(await page.evaluate('[g.sim.players[0].charges,g.sim.squads[0][1].charges,g.sim.vehicles[1].integrity]'),[1,1,2])
  }
  // Fast-forward the rescue to the last step of extraction and let the
  // live simulation finish it. Both debriefs should count the rocket.
  await a.evaluate(()=>{
    const s=g.sim,{x,z}=s.extract
    for(const u of [s.players[0],s.prisoner])Object.assign(u,{x,z})
    s.saved=true;s.escort=0;s.progress=1.45
    advance(2)
  })
  await until(b,'g.sim.status==="won"')
  await b.evaluate('advance()')
  const summary=page=>page.locator('.sq-results').innerText()
  const result=await summary(a)
  assert.match(result,/1 charge used/i)
  assert.match(result,/1\s+vehicle disabled/i)
  assert.equal(await summary(b),result)
  await a.screenshot({path:output+'/results.png'})
  assert.deepEqual(errors,[])
  console.log('Mixed High and Basic deployment, light and heavy AT, guest mine, handoff, tactical map, restart, independent fire rules and debrief passed')
}finally{
  if(errors.length)console.error(errors)
  for(const pc of pcs)pc.close()
  await browser.close()
}
