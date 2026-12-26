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
    window.effects=[]
    const pad=(index,down=[],axes=[0,0,0,0])=>({
      index,id:'Xbox Wireless Controller',mapping:'standard',connected:true,axes,
      vibrationActuator:{playEffect:async(name,e)=>{effects.push(e.duration)}},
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
    // Raw polls allow precise button edge and spring-return timing without
    // conflating them with rendering time on a slow software test runner.
    window.poll=(buttons=[],axes,dt=.016)=>{
      pads[2]=pad(2,buttons,axes)
      testGame.input.poll(dt)
    }
    window.push=i=>{poll([i]);poll()}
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
  await js('tick();tap(1);tap(14);tap(13);tap(5)')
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
  await squadChecks(js)
  assert.deepEqual(errors,[])
  console.log('Xbox menus, deployment, rescue, quick orders, wheel, staging, map, combat, reconnect and extraction passed.')
}finally{await browser.close()}

async function squadChecks(js){
  await js(`window.denyPads=false;tick();g.start(g.library[1])
    window.i=g.input;window.r=g.radial;window.team=g.sim.teams[0]
    window.orders=()=>g.sim.stats.commands
    window.north=[0,0,0,-1];window.south=[0,0,0,1];window.west=[0,0,-1,0];window.east=[0,0,1,0]
    i.pitch=-.52;poll();effects.length=0`)
  assert.deepEqual(await js('[push(14),g.group,push(15),g.group,push(15),g.group].filter(Number.isInteger)'),[1,2,0])
  assert.deepEqual(await js(`poll([12,14]);poll([12]);poll();[g.group,team[0].roe,orders()]`),[1,'return',0])
  await js('g.settings.cyclePairs=true;push(15)')
  assert.equal(await js('g.group'),2)
  await js('g.settings.cyclePairs=false;push(14);window.aimed=i.quick().point;tick([11],undefined,3);tick()')
  assert.equal(await js('orders()'),1)
  assert.deepEqual(await js('[team[0].points[0],team[1].mode]'),[await js('aimed'),'follow'])
  assert(await js('effects.includes(32)&&effects.includes(78)'))
  await js(`g.settings.quickButton='rb';tap(11);tap(5)`)
  assert.deepEqual(await js('[g.sim.pings[0].kind,orders()]'),['mark',2])
  await js(`g.settings.quickButton='rs';g.settings.rumble='off';effects.length=0
    i.pitch=1;push(11);i.pitch=-.52;g.waiting=true;poll([4,7,11,15],north);g.waiting=false;poll([7]);poll()`)
  assert.deepEqual(await js('[r.active,g.group,orders(),g.tapFire]'),[false,1,2,false])

  // A latched selection survives the trip to A and no longer has a timer.
  await js('tap(4)')
  assert.match(await js('r.info.textContent'),/D-pad/)
  const before=await js('g.sim.time')
  await js('tick([],west);tick([],undefined,9)')
  assert(Math.abs(await js('g.sim.time')-before-.25)<.034)
  assert.deepEqual(await js('[r.active,r.latched,r.index]'),[true,true,6])
  await js('tap(0)')
  assert.deepEqual(await js('[r.active,team[0].mode,orders()]'),[false,'hold',3])
  await js('g.settings.wheelSlow=false;tap(4)')
  assert.equal(await js('r.slow'),false)
  await js('g.settings.wheelSlow=true;push(1)')

  // Ignore the sticks already in use for walking/looking. A digital choice
  // must stay selected even if the right stick has yet to come to rest.
  await js(`window.both=[1,0,-1,0];poll([],both);poll([4],both)`)
  assert.deepEqual(await js('[g.group,r.index]'),[1,-1])
  await js('poll([4,13],both);poll([4],both);poll([4,13],both);poll([4],both)')
  assert.equal(await js('r.index'),1)
  await js('poll([1],both);poll()')
  assert.deepEqual(await js('[r.active,orders()]'),[false,3])
  await js('poll([4],[0,1,0,-1])')
  assert.deepEqual(await js('[g.group,r.index]'),[1,0])
  await js('poll([1]);poll()')

  // Left stick selects independently. Flick right, center, then point down
  // and release to issue Hold fire without a face-button press.
  await js('poll([4],[1,0,1,0]);poll([4])')
  assert.deepEqual(await js('[g.group,r.page,r.index,r.latched]'),[2,'contact',-1,false])
  assert.match(await js('r.info.textContent'),/release LB/)
  await js('poll([4],south);poll([],south);poll()')
  assert.deepEqual(await js('[team[0].roe,team[1].roe,orders()]'),['return','hold',4])
  await js('poll([4],[0,-1,-1,0]);poll([4]);poll([],undefined,.06);poll()')
  assert.deepEqual(await js('[g.group,orders(),team[1].mode]'),[0,5,'hold'])
  await js('poll([4],north);poll([4]);poll([4],undefined,.1);poll([],undefined,.1)')
  assert.deepEqual(await js('[r.active,orders()]'),[false,5])

  // Test complete one-poll gestures, including accidental trigger pressure.
  await js(`window.pitch=i.pitch;poll([1,4,7],north);poll([7],north);window.cancelled=i.sample(.1);poll()
    poll([4,5,7,10,15],[0,-1,0,-1]);window.leak=i.sample(.1);poll([7,10],[0,-1,0,-1]);window.held=i.sample(.1);poll()`)
  assert(await js('[cancelled,leak,held].every(u=>!u.fire&&!u.sprint&&!u.x&&!u.z&&u.pitch===pitch)'))
  assert.deepEqual(await js('[r.active,g.group,team[1].mode,team[1].staged.cmd,team[0].staged,orders()]'),
    [false,2,'hold','move',null,6])
  await js('poll([4,5]);poll([4],north);poll([],north);poll()')
  assert.deepEqual(await js('[r.active,r.latched,orders()]'),[true,true,6])
  // No RB gesture may release into a non-stageable command like Execute.
  await js(`push(1);g.layout.main[0]='go';poll([4],north);poll([5],north);poll()`)
  assert.match(await js('r.info.textContent'),/Cannot stage/)
  assert.equal(await js('team[1].mode'),'hold')
  await js(`push(1);g.layout.main[0]='move';push(3)`)
  assert.deepEqual(await js('[team[1].mode,team[1].staged,orders()]'),['move',null,7])

  await js(`g.settings.toggle=true;poll([4],west);poll();poll()
    dispatchEvent(new MouseEvent('mousemove',{movementX:91,movementY:8}))`)
  assert.deepEqual(await js('[r.active,r.index,g.pad,orders()]'),[true,6,true,7])
  await js('push(4);g.settings.toggle=false;poll([4]);poll([3]);poll()')
  assert.deepEqual(await js('[team[1].mode,r.page,r.latched]'),['hold','movement',true])
  await js('push(1);push(1);push(4);push(13);push(12);push(0)')
  assert.equal(await js('r.page'),'movement')
  await js('push(1);push(1)')
  assert.deepEqual(await js('[r.active,orders(),effects.length]'),[false,8,0])

  // Planning and sending, including the exact frame of map exit.
  await js(`push(8);window.mapUI=g.mapUI;mapUI.aim({x:0,z:0})
    poll([],[1,0,0,0],.1);window.fast=mapUI.cursor.x;poll()
    poll([],east,.1);window.fine=mapUI.cursor.x-fast;poll()`)
  assert(await js('Math.abs(fine/fast-.16)<1e-6'))
  assert.deepEqual(await js('[push(6),mapUI.tool,push(7),mapUI.tool,push(3),mapUI.tool].filter(Number.isInteger)'),[7,0,1])
  await js('tick([],undefined,37)')
  assert.equal(await js('g.hud.log.length'),0)
  await js('push(2);poll([],[0,-1,0,0],.1);poll();push(2);push(11)')
  assert.deepEqual(await js('[team[0].draft.length,team[1].draft.length,team[1].mode]'),[0,1,'hold'])
  await js(`poll([10],[0,-1,0,0]);poll([6,10],[0,-1,0,0]);poll([1,6,10,7],[0,-1,1,0])
    poll([6,7,10],[0,-1,1,0]);window.exit=i.sample(.1)`)
  assert.deepEqual(await js('[g.screen,team[1].mode,team[1].draft.length,exit.z,exit.sprint,exit.fire,exit.aim,i.yaw]'),
    ['game','move',0,0,false,false,false,0])
  await js('poll();poll([6,7],[0,-1,0,0])')
  assert(await js('i.sample(.02).fire&&i.sample(.02).aim&&i.sample(.02).z===1'))
  await js('poll([6]);poll([4,6]);poll([1,6]);poll([6])')
  assert(await js('i.sample(.02).aim'))

  // With two casualties the field prompt and wheel must name the same one.
  // If the selected casualty gets up mid-gesture, don't send another medic.
  await js(`poll();push(14);window.unit=g.sim.squads[0]
    Object.assign(unit[2],{...unit[0].home,hp:0})
    Object.assign(unit[3],{x:0,z:4,hp:0})
    for(i.pitch=-1;i.pitch<.5&&i.quick().id!=='help';i.pitch+=.02){}
    window.medicWheel=()=>{poll([4],[0,0,1,1]);poll([4]);poll([4],west)}
    medicWheel()`)
  assert.equal(await js('i.quick().label'),'Revive Reed')
  assert.match(await js('r.info.textContent'),/Revive Reed/)
  await js('unit[3].hp=65;r.frame(.2)')
  assert.match(await js('r.info.textContent'),/already revived/)
  await js('poll([],west);poll()')
  assert(await js('unit.every(u=>u.rescue==null)'))
  await js('unit[3].hp=0;medicWheel();poll([],west);poll()')
  assert.deepEqual(await js('unit.filter(u=>u.rescue!=null).map(u=>u.rescue)'),[await js('unit[3].id')])

  // A replacement pad with a button held cannot accept Resume on disconnect.
  await js(`poll();poll([4],north)
    window.origPad=pads[2];pads[0]={...origPad,index:0,buttons:origPad.buttons.map((_,n)=>({pressed:n===0}))}
    pads[2]=null;dispatchEvent(Object.assign(new Event('gamepaddisconnected'),{gamepad:origPad}))
    i.poll(.04);i.poll(.04)`)
  assert.deepEqual(await js('[g.screen,r.active]'),['pause',false])
}
