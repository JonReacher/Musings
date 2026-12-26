// Drive the normal animation loop and renderer using a simulated Xbox pad.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap} from '../src/world.js'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:1024,height:640}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const mission=emptyMap()
  // A short straight rescue with no guards, selectable from the briefing.
  for(const o of mission.items)if(o.k!=='bravo'){
    o.x=0;o.z={alpha:10,prisoner:4,extract:-3}[o.k]
  }
  await page.addInitScript(map=>{
    localStorage.setItem('ridgeline.maps',JSON.stringify([map]))
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',mute:true}))
    const queue=[]
    window.requestAnimationFrame=f=>queue.push(f)
    const pad=(index,down=[],axes=[0,0,0,0])=>({
      index,id:'Xbox Wireless Controller',mapping:'standard',connected:true,axes,
      buttons:Array.from({length:17},(_,i)=>({pressed:down.includes(i),value:+down.includes(i)}))
    })
    window.pads=[pad(0),null,null]
    Object.defineProperty(navigator,'getGamepads',{value:()=>{
      if(window.denyPads)throw new DOMException('Blocked','SecurityError')
      return pads
    }})
    window.tick=(buttons=[],axes,count=1)=>{
      pads[2]=buttons===null?null:pad(2,buttons,axes)
      for(let i=0;i<count;i++)for(const f of queue.splice(0))f(testGame.last+100)
    }
    window.tap=button=>{tick([button]);tick()}
  },mission)
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  const js=code=>page.evaluate(code)
  await js('window.g=testGame;tick();tap(12);tap(0)')
  assert.equal(await js('g.screen'),'settings')
  await js(`for(let i=0;i<25&&document.activeElement.dataset.opt!=='deadzone';i++)tap(13)`)
  assert.equal(await js('document.activeElement.dataset.opt'),'deadzone')
  assert.equal(await js('tap(15);JSON.parse(localStorage.getItem("ridgeline.options")).deadzone'),18)
  await js('tap(1);tap(13);tap(3)')
  assert.equal(await js('g.screen'),'controls')
  assert.equal(await js('tick([],[0,0,0,1],4);document.querySelector("#screen").scrollTop>0'),true)
  await js('tap(1);tick([0],undefined,3)')
  assert.equal(await js('g.screen'),'brief') // Holding A must not deploy too.
  assert.match(await page.locator('.brief-hint').innerText(),/LB/)
  await js('tick();tap(12);tap(12);tap(15);tap(0)')
  assert.deepEqual(await js('[g.choice,g.screen,g.pad,g.input.locked]'),[1,'game',true,false])
  await js('window.player=g.sim.players[0];tick([10],[0,-1,0,0],6)')
  assert.ok(await js('player.sprinting && player.z<7'))
  await js('tick();tap(0);tick([1],undefined,3)')
  assert.ok(await js('g.sim.saved && player.crouch && !player.sprinting'))
  await js('tick();tap(1);tap(15);tap(13);tap(5)')
  assert.deepEqual(await js('[g.group,g.sim.teams[0][0].mode,g.sim.pings[0].kind]'),[1,'hold','mark'])
  await js('tap(8);tap(12);tap(13)')
  assert.deepEqual(await js('[g.screen,g.sim.teams[0][0].roe,g.sim.teams[0][0].mode]'),['map','free','follow'])
  await js('tap(1);tick([4]);tick([4,7],[0,0,-1,0]);tick([7],[0,0,-1,0],2)')
  assert.deepEqual(await js('[g.radial.active,player.yaw,player.ammo]'),[false,0,30])
  await js('tick();tick([6,7],[0,0,.5,-.5])')
  assert.ok(await js('player.aim && player.ammo===29 && player.yaw>0 && player.pitch>-.115'))
  await js('tick();tap(2);tap(9)')
  assert.ok(await js('player.reload>0 && g.screen==="pause"'))
  // Loss of an unused pad leaves the mission running. Missing the active
  // pad in a poll must stop fire even if no disconnect event was delivered.
  await js(`tap(9)
    const event=Object.assign(new Event('gamepaddisconnected'),{gamepad:pads[0]})
    pads[0]=null;window.dispatchEvent(event);tick([7],[0,-1,0,0])`)
  assert.ok(await js('g.screen==="game" && g.sim.inputs[0].fire'))
  await js('tick(null)')
  assert.ok(await js('g.screen==="pause" && !g.padConnected && !g.input.sample(.1).fire'))
  await js('tick();tap(9);window.dispatchEvent(new Event("blur"));tick([0])')
  assert.equal(await js('g.screen'),'pause')
  await js('window.dispatchEvent(new Event("focus"));tick([0]);tick()')
  assert.equal(await js('g.screen'),'pause')
  await js('tap(9);tick([],[0,-1,0,0],23);tick([],undefined,20)')
  assert.deepEqual(await js('[g.screen,g.sim.status]'),['debrief','won'])
  await js('tap(1);tap(0)')
  await page.keyboard.press('ArrowUp')
  assert.match(await page.locator('.brief-hint').innerText(),/TAB/i)
  await js('window.denyPads=true;tick()')
  await page.keyboard.press('Escape')
  assert.match(await page.locator('#pad-state').innerText(),/unavailable/i)
  assert.deepEqual(errors,[])
  console.log('Xbox menu, deployment, rescue, orders, combat, reconnect and extraction passed.')
}finally{await browser.close()}
