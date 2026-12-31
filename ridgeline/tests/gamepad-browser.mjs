// Drive the normal animation loop and renderer using a simulated Xbox pad.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'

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
    // A press starts the timer at zero. Advance to just before the 500 ms
    // threshold, then cross it explicitly in the test.
    window.hold490=button=>{
      poll([button])
      for(let n=0;n<5;n++)poll([button],undefined,.098)
    }
  },mission)
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  const js=code=>page.evaluate(code)
  await js('window.g=testGame;tick();tap(12);tap(0)')
  assert.equal(await js('g.screen'),'settings')
  // Mouse activation changes active input to keyboard/mouse; the test
  // must still drive the detected controller even with gameplay rumble Off.
  await js("g.settings.rumble='off';g.input.device(false);effects.length=0")
  await page.locator('[data-do=test-rumble]').click()
  assert(await js('effects.includes(2000)'))
  assert.equal(await js('g.settings.rumble'),'off')
  assert.match(await page.locator('#rumble-status').innerText(),/Xbox Wireless Controller.*dual-rumble/)
  await js("g.input.stopRumble();g.settings.rumble='light';effects.length=0")

  // Allow one pass through Settings as new controls are added. Keep using
  // D-pad presses so missing or unreachable controls still fail the test.
  const visited=await js(`(()=>{
    const path=[]
    for(let i=g.input.navButtons().length;i>0&&document.activeElement.dataset.opt!=='deadzone';i--){
      tap(13);path.push(document.activeElement.dataset.opt)
    }
    return path
  })()`)
  assert(visited.includes('blastHearing')&&visited.includes('pad'))
  assert.equal(await js('document.activeElement.dataset.opt'),'deadzone')
  assert.equal(await js('tap(15);JSON.parse(localStorage.getItem("ridgeline.options")).deadzone'),18)
  await js('tap(1);tap(13);tap(3)')
  assert.equal(await js('g.screen'),'controls')
  assert.equal(await js('tick([],[0,0,0,1],4);document.querySelector("#screen").scrollTop>0'),true)
  await js('tap(1);tick([0],undefined,3)')
  assert.equal(await js('g.screen'),'brief') // Holding A must not deploy too.
  assert.match(await page.locator('.brief-hint').innerText(),/LB/)
  // One step up from Deploy changes time. Then move past difficulty to
  // Mission and choose the saved rescue without leaving the controller.
  await js('tick();tap(12);tap(15)')
  assert.equal(await js('g.night'),true)
  assert.match(await page.locator('.brief-hint').innerText(),/THERMAL/i)
  await js('tap(14);tap(12);tap(12);tap(15);tap(0)')
  assert.equal(await js('g.sim.night'),false)
  assert.deepEqual(await js('[g.choice,g.screen,g.pad,g.input.locked]'),[1,'game',true,false])
  // Two forward pushes are still walking. Clicking LS during a stride
  // sprints, while LT + LS in an empty lane requests a visible target.
  await js('window.player=g.sim.players[0];window.forward=[0,-1,0,0];tick([],forward);tick();tick([],forward)')
  assert(await js('!player.sprinting && player.moving>0'))
  await js('tick([10],forward)')
  assert(await js('player.sprinting && !g.hud.log.some(m=>/visible guard/.test(m.text))'))
  await js('tick([],forward,4)')
  assert.ok(await js('player.sprinting && player.z<7'))
  await js('tick();tick([6]);tick([6,10],forward)')
  assert(await js('player.aim && !player.sprinting && !g.sim.sync[0].targets.length && g.hud.log.some(m=>/visible guard/.test(m.text))'))
  await js('tick([],forward)')
  assert(await js('!player.sprinting'),'An aimed ID attempt must not start a sprint when LT comes up')
  await js('tick();tap(0);tick([1],undefined,3);tick()')
  assert.ok(await js('g.sim.saved && player.crouch && !player.sprinting'))
  await js('tick();tap(1);tap(14);tap(13);tap(5)')
  assert.deepEqual(await js('[g.group,g.sim.teams[0][0].mode,g.sim.pings[0].kind]'),[1,'hold','mark'])
  await js('tick([12])')
  assert.deepEqual(await js('[g.sim.teams[0][0].roe,player.zoom]'),['return',0])
  await js('tick();tap(12);tap(13)')
  assert.deepEqual(await js('[g.sim.teams[0][0].roe,g.sim.teams[0][0].mode]'),['sync','follow'])
  await js('hold490(12)')
  assert.deepEqual(await js('[g.input.zoom,g.sim.teams[0][0].roe]'),[0,'sync'])
  await js('poll([12],undefined,.01)')
  assert.equal(await js('g.input.zoom'),3)
  await js('tick([12],undefined,6);tick()')
  assert.deepEqual(await js('[player.zoom,g.sim.teams[0][0].roe]'),[3,'sync'])
  await js('tap(1)')
  assert.deepEqual(await js('[player.zoom,player.crouch]'),[0,false])
  await js('tick([12],undefined,6);tick();tap(12)')
  assert.deepEqual(await js('[player.zoom,g.sim.teams[0][0].roe]'),[0,'sync'])
  await js('tick([4]);tick([4,7],[-1,0,1,0]);tick([7],[-1,0,1,0],2)')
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
  await fieldChecks(js)
  await squadChecks(js)
  assert.deepEqual(errors,[])
  console.log('Xbox sprint, IDs, switching, optics, knife, LS wheel, recon routes, staged orders, reconnect and rescue passed.')
}finally{await browser.close()}

async function fieldChecks(js){
  const encounter=emptyMap()
  encounter.items.push(item('guard',-9,54.2))
  await js(`window.denyPads=false;tick();g.start(${JSON.stringify(encounter)})
    window.lead=g.sim.players[0];window.nextSoldier=g.sim.squads[0][0];window.enemy=g.sim.guards[0]
    g.input.yaw=0;g.input.pitch=-.12;poll();poll([10],forward)`)
  assert(await js('g.input.sample(.02).sprint && !g.sim.sync[0].targets.length'))
  await js('poll();g.input.sample(.02);poll([6]);poll([6,10],forward)')
  assert(await js('!g.input.sample(.02).sprint && g.sim.sync[0].targets[0]?.id===enemy.id'))
  // Resolve this encounter before the guard has time to notice the player.
  // A knife opportunity takes priority over the usual RS quick order.
  await js('poll();window.beforeKnife=g.sim.stats.commands;push(11)')
  assert(await js('enemy.dead && g.sim.stats.takedowns===1 && g.sim.stats.commands===beforeKnife'))
  await js('tick([3])')
  assert(await js('g.sim.players[0]===lead'))
  await js('tick();tap(3)')
  assert(await js('g.sim.players[0]===nextSoldier && g.input.actor===nextSoldier.id'))
}

async function squadChecks(js){
  await js(`g.start(g.library[1])
    window.i=g.input;window.r=g.radial;window.team=g.sim.teams[0];window.commander=g.sim.players[0]
    window.orders=()=>g.sim.stats.commands
    window.north=[0,-1,0,0];window.south=[0,1,0,0];window.west=[-1,0,0,0];window.east=[1,0,0,0]
    i.pitch=-.52;poll();effects.length=0`)
  // Aim with a red dot. Neither the cross nor a pending fire-rule
  // release should change orders, recipients or binocular state.
  assert.deepEqual(await js(`poll([12]);poll([6]);poll()
    for(const n of [12,13,14,15]){poll([6,n]);poll([n]);poll()}
    [g.group,orders(),team[0].roe,team[0].mode,i.zoom]`),[0,0,'return','follow',0])
  // Down is still Hold/Follow on a tap. A long press changes the camera
  // once, consumes the release and is cancelled by raising the weapon.
  assert.deepEqual(await js('hold490(13);[g.view.vision,orders()]'),[0,0])
  assert.deepEqual(await js('poll([13],undefined,.01);poll([13],undefined,.6);poll();[g.view.vision,orders()]'),[1,0])
  assert.deepEqual(await js('hold490(13);poll([13,6]);poll([13]);poll();[g.view.vision,orders()]'),[1,0])
  for(const mode of [2,0]){
    assert.deepEqual(await js('hold490(13);poll([13]);poll();[g.view.vision,orders(),team[0].mode]'),[mode,0,'follow'])
  }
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

  // A latched selection survives the trip to A. RS alone cannot select or
  // replace an order, even when held all the way to the edge.
  await js('tap(4)')
  assert.match(await js('r.info.textContent'),/D-pad/)
  assert.match(await js('r.hints.textContent'),/LS\s*Point/)
  assert.equal(await js('tick([],[0,0,-1,0]);r.index'),-1)
  const before=await js('g.sim.time')
  await js('tick([],west);tick([],[0,0,1,0],9)')
  assert(Math.abs(await js('g.sim.time')-before-.25)<.034)
  assert.deepEqual(await js('[r.active,r.latched,r.index]'),[true,true,6])
  await js('tap(0)')
  assert.deepEqual(await js('[r.active,team[0].mode,orders()]'),[false,'hold',3])
  await js('g.settings.wheelSlow=false;tap(4)')
  assert.equal(await js('r.slow'),false)
  await js('g.settings.wheelSlow=true;push(1)')

  // Ignore a held stride until LS centers. A digital choice must stay
  // selected even while both sticks are held.
  await js(`window.both=[1,0,-1,0];poll([],both);poll([4],both)`)
  assert.deepEqual(await js('[g.group,r.index]'),[1,-1])
  await js('poll([4,13],both);poll([4],both);poll([4,13],both);poll([4],both)')
  assert.equal(await js('r.index'),1)
  await js('poll([1],both);poll()')
  assert.deepEqual(await js('[r.active,orders()]'),[false,3])
  await js('poll([4],[0,1,0,-1])')
  assert.deepEqual(await js('[g.group,r.index]'),[1,4])
  await js('poll([1]);poll()')

  // D-pad selects the recipient. Flick LS right, center, then point down
  // and release LB to issue Hold fire without a face-button press.
  await js('poll([4,15],[1,0,-1,0]);poll([4])')
  assert.deepEqual(await js('[g.group,r.page,r.index,r.latched]'),[2,'contact',-1,false])
  assert.match(await js('r.info.textContent'),/release LB/)
  await js('poll([4],south);poll([],south);poll()')
  assert.deepEqual(await js('[team[0].roe,team[1].roe,orders()]'),['return','hold',4])
  await js('poll([4,15],west);poll([4]);poll([],undefined,.06);poll()')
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
  await js(`push(1);g.layout.main[0]='move'
    poll([3]);poll([3,8]);poll([3]);poll([3,1]);poll()
    poll([12]);poll([12,4]);poll([12,1]);poll()
    poll([13]);poll([13,4]);poll([13,1]);poll()`)
  assert.deepEqual(await js('[g.screen,r.active,g.sim.players[0]===commander,team[1].roe,i.zoom,orders()]'),
    ['game',false,true,'hold',0,6],'Opening the map or wheel must cancel pending field taps')
  await js('hold490(3)')
  assert.deepEqual(await js('[team[1].mode,team[1].staged.cmd,orders()]'),['hold','move',6])
  await js('poll([3],undefined,.01)')
  assert.deepEqual(await js('[team[1].mode,team[1].staged,orders()]'),['move',null,7])
  await js('poll([3],undefined,.1);poll()')
  assert(await js('g.sim.players[0]===commander && orders()===7'),'Releasing Execute must not switch soldiers')

  await js(`g.settings.toggle=true;poll([4],west);poll();poll()
    dispatchEvent(new MouseEvent('mousemove',{movementX:91,movementY:8}))`)
  assert.deepEqual(await js('[r.active,r.index,g.pad,orders()]'),[true,6,true,7])
  await js('push(4);g.settings.toggle=false;poll([4]);poll([3]);poll()')
  assert.deepEqual(await js('[team[1].mode,r.page,r.latched]'),['hold','movement',true])
  await js('push(1);push(1);push(4);push(13);push(12);push(0)')
  assert.equal(await js('r.page'),'movement')
  await js('push(1);push(1)')
  assert.deepEqual(await js('[r.active,orders(),effects.length]'),[false,8,0])

  await planningChecks(js)
  // Held sticks, triggers and LS click must not bleed into the field,
  // including the exact frame the map closes.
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
    window.medicWheel=()=>{poll([4],[1,1,0,0]);poll([4]);poll([4],west)}
    medicWheel()`)
  assert.equal(await js('i.quick().label'),'Revive Reed')
  assert.match(await js('r.info.textContent'),/Revive Reed/)
  await js('unit[3].hp=60;r.frame(.2)')
  assert.match(await js('r.info.textContent'),/already revived/)
  await js('poll([],west);poll()')
  assert(await js('unit.every(u=>u.rescue==null)'))
  await js('unit[3].hp=0;medicWheel();unit[3].dead=true;r.frame(.2)')
  assert.match(await js('r.info.textContent'),/Teammate lost/)
  await js('poll([],west);poll()')
  assert(await js('unit.every(u=>u.rescue==null)'))
  await js('unit[3].dead=false;medicWheel();poll([],west);poll()')
  assert.deepEqual(await js('unit.filter(u=>u.rescue!=null).map(u=>u.rescue)'),[await js('unit[3].id')])

  // A replacement pad with a button held cannot accept Resume on disconnect.
  await js(`poll();poll([4],north)
    window.origPad=pads[2];pads[0]={...origPad,index:0,buttons:origPad.buttons.map((_,n)=>({pressed:n===0}))}
    pads[2]=null;dispatchEvent(Object.assign(new Event('gamepaddisconnected'),{gamepad:origPad}))
    i.poll(.04);i.poll(.04)`)
  assert.deepEqual(await js('[g.screen,r.active]'),['pause',false])
}

async function planningChecks(js){
  // Walking and turning when View opens the map must not choose or plot an
  // order. Both sticks become active again after their own neutral sample.
  await js(`poll([],both);poll([8],both);window.mapUI=g.mapUI;window.pair=team[1]
    window.startPoint={...mapUI.cursor};poll([],both)`)
  assert(await js('g.screen==="map" && mapUI.tool==="route" && mapUI.cursor.x===startPoint.x && mapUI.cursor.z===startPoint.z'))
  await js(`poll();window.keysIn=s=>[...document.querySelectorAll(s+' kbd')].filter(k=>{
      const box=k.getBoundingClientRect()
      return box.width>0 && box.height>0 && box.top>=0 && box.left>=0 && box.bottom<=innerHeight && box.right<=innerWidth
        && k.checkVisibility({visibilityProperty:true,opacityProperty:true})
    }).map(k=>k.textContent)
    window.rsEast=[0,0,1,0];window.rsNorth=[0,0,0,-1]`)
  assert.deepEqual(await js('keysIn(".tm-groups")'),['←','→'])
  assert.deepEqual(await js('keysIn(".tm-hints")'),['RS','LT','X','Press RS'])
  assert.deepEqual(await js('keysIn(".tm-heading")'),['RT'])
  assert.deepEqual(await js('keysIn(".tm-header")'),['B'])
  const menu=async(name,commands,selected,verb)=>{
    assert.deepEqual(await js(`Array.from(document.querySelectorAll('.tm-pages [aria-pressed=true]'),el=>el.textContent)`),[name])
    assert.deepEqual(await js('mapUI.sectors.map(el=>el.dataset.cmd)'),commands)
    assert.deepEqual(await js('mapUI.sectors.filter(el=>el.classList.contains("is-picked")).map(el=>el.dataset.cmd)'),[selected])
    assert.deepEqual(await js('keysIn(".tm-next")'),['Y'])
    assert.match(await js('document.querySelector(".tm-next").textContent'),/Next menu/i)
    assert.deepEqual(await js('keysIn(".tm-keys")'),['LS','↑ ↓','A','RB','LB'])
    assert.deepEqual(await js('keysIn(".tm-dial .rw-center")'),['A'])
    assert.equal(await js('mapUI.center.querySelector("strong").textContent'),verb)
  }
  await menu('Movement',['route','recon','moveRoute','undoPoint'],'route','Add stop')
  assert.deepEqual(await js('[push(14),g.group,push(15),g.group].filter(Number.isInteger)'),[1,2])
  assert.equal(await js('push(12);mapUI.tool'),'undoPoint')
  await js('poll([],south);poll([13],south);poll([],south);poll([13],south);poll([],south);poll()')
  assert.deepEqual(await js('[mapUI.tool,pair.roe,pair.mode]'),['route','hold','hold'])
  await js(`mapUI.aim({x:0,z:0})
    poll([],rsEast,.1);window.fast=mapUI.cursor.x;poll()
    poll([6],rsEast,.1);window.fine=mapUI.cursor.x-fast;poll()`)
  assert(await js('fast>0 && Math.abs(fine/fast-.16)<1e-6 && mapUI.tool==="route"'))
  await js('tick([],undefined,37)')
  assert.equal(await js('g.hud.log.length'),0)

  // X and Press RS are shortcuts. LS selects a recon stop independently
  // of RS cursor travel. Only a fresh LB gesture can commit on release.
  await js('push(2);poll([],rsNorth,.1);poll();push(2);push(11);poll([],east);poll();push(4)')
  assert.deepEqual(await js('[team[0].draft.length,pair.draft.length,pair.mode,mapUI.tool]'),[0,1,'hold','recon'])
  assert.match(await js('mapUI.center.textContent'),/Add recon/)
  // The very first frame must say Release LB, even if the new flick
  // highlights the same stop as before.
  await js('poll([4],[1,0,0,-1]);mapUI.frame(.016)')
  assert.deepEqual(await js('keysIn(".tm-dial .rw-center")'),['LB'])
  assert.match(await js('mapUI.center.textContent'),/Release/)
  await js('tick();poll([],[0,-1,0,-1],.1);poll();push(0)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,false])
  assert.match(await js('mapUI.plan.textContent'),/3 stops · 1 recon/)
  await js('poll([],east);poll()')
  assert.match(await js('mapUI.center.textContent'),/Change/)
  await js('push(0)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,true])
  await js('push(2)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,false])

  // Y opens one menu. A held LS must recenter before it can switch from
  // Recon point (east) to On my shot (east) on the next page.
  await js('poll([],east);poll([3],east);poll([],east);poll()')
  await menu('Engagement',['free','sync','silent','return'],'silent','Set rule')
  await js('poll([],north);push(0)')
  assert.deepEqual(await js('[pair.draftRoe,pair.roe,pair.mode,team[0].draftRoe]'),['free','hold','hold',null])
  assert.match(await js('mapUI.plan.textContent'),/Travel Weapons free/)
  await js('push(3);poll([],east);poll()')
  await menu('Coordination',['go','stage','clear','clearDraft'],'stage','Stage')
  await js('push(0)')
  assert.deepEqual(await js('[pair.staged.cmd,pair.staged.roe,pair.staged.points[1].recon,pair.mode]'),['moveRoute','free',true,'hold'])
  await js('poll([],south);push(0)')
  assert.equal(await js('pair.staged'),null)

  // Stage again with RB. Edit the draft without mutating that saved order,
  // execute it, then send the revised route immediately from Movement.
  await js(`push(5);poll([],south)
    poll([3],south);poll([],south);poll([3],south);poll([],south);poll()`)
  assert.equal(await js('mapUI.tool'),'free','Holding LS through two Y presses must not select Hold fire')
  await js('poll([],west);push(0)')
  assert.deepEqual(await js('[pair.staged.roe,pair.draftRoe,pair.mode]'),['free','return','hold'])
  assert.match(await js('mapUI.summary.textContent'),/Draft changed/)
  await js('push(3);poll([],north);push(0)')
  assert.deepEqual(await js('[pair.mode,pair.roe,pair.points[1].recon,pair.staged,pair.draft.length]'),['move','free',true,null,3])
  await js('push(3);poll([],south);push(0)')
  assert.deepEqual(await js('[pair.roe,pair.draftRoe,pair.points.length,pair.draft.length]'),['return',null,3,0])
}
