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
    // Classic keeps idle aim fixed so any motion after a menu closes reveals stick input.
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',mute:true,bodycam:false}))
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
  // Step past Fog from Deploy to change time. Then move past difficulty to
  // Mission and choose the saved rescue without leaving the controller.
  await js('tick();tap(12);tap(12);tap(15)')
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
  assert.deepEqual(await js('[g.group,g.sim.teams[0][0].mode,g.sim.stats.commands]'),[1,'hold',1])
  await js('tick([12])')
  assert.deepEqual(await js('[g.sim.teams[0][0].roe,player.zoom]'),['hold',0])
  await js('tick()')
  assert.equal(await js('g.sim.teams[0][0].roe'),'free')
  await js('tap(12);tap(13)')
  assert.deepEqual(await js('[g.sim.teams[0][0].roe,g.sim.teams[0][0].mode]'),['hold','follow'])
  await js('hold490(12)')
  assert.deepEqual(await js('[g.input.zoom,g.sim.teams[0][0].roe]'),[0,'hold'])
  await js('poll([12],undefined,.01)')
  assert.equal(await js('g.input.zoom'),3)
  await js('tick([12],undefined,6);tick()')
  assert.deepEqual(await js('[player.zoom,g.sim.teams[0][0].roe]'),[3,'hold'])
  await js('tap(1)')
  assert.deepEqual(await js('[player.zoom,player.crouch]'),[0,false])
  await js('tick([12],undefined,6);tick();tap(12)')
  assert.deepEqual(await js('[player.zoom,g.sim.teams[0][0].roe]'),[0,'hold'])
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
  await awarenessChecks(js)
  await squadChecks(js)
  assert.deepEqual(errors,[])
  console.log('Xbox sprint, IDs, switching, optics, knife, LS wheel, recon routes, aimed movement, reconnect and rescue passed.')
}finally{await browser.close()}

async function fieldChecks(js){
  // Practice preserves the authored short sightlines instead of moving spawns to safety.
  const encounter=emptyMap()
  encounter.items.push(item('guard',-9,54.2))
  await js(`window.denyPads=false;tick();g.practice=true;g.start(${JSON.stringify(encounter)})
    window.lead=g.sim.players[0];window.nextSoldier=g.sim.squads[0][0];window.enemy=g.sim.guards[0]
    g.input.yaw=0;g.input.pitch=-.12;poll();poll([10],forward)`)
  assert(await js('g.input.sample(.02).sprint && !g.sim.sync[0].targets.length'))
  await js('poll();g.input.sample(.02);poll([6]);poll([6,10],forward)')
  assert(await js('!g.input.sample(.02).sprint && g.sim.sync[0].targets[0]?.id===enemy.id'))
  // Resolve this encounter before the guard has time to notice the player.
  // The same stick click is a takedown once the sights are lowered.
  await js('poll();window.beforeKnife=g.sim.stats.commands;push(11)')
  assert(await js('enemy.dead && g.sim.stats.takedowns===1 && g.sim.stats.commands===beforeKnife'))
  await js('tick([3])')
  assert(await js('g.sim.players[0]===lead'))
  await js('tick();tap(3)')
  assert(await js('g.sim.players[0]===nextSoldier && g.input.actor===nextSoldier.id'))
}

async function awarenessChecks(js){
  const field=emptyMap()
  field.items.push(item('guard',-12,34),item('guard',10,34))
  await js(`g.start(${JSON.stringify(field)},0,true)
    window.i=g.input;window.team=g.sim.teams[0];poll()
    g.order('hold');g.order('free')
    // Keep RT held while choosing a soldier and raising the sights.
    window.cover=(button,yaw)=>{
      poll([7,button]);poll([7]);poll([7,6,11]);poll([7,6])
      i.yaw=yaw;poll([7,6,11]);poll([7])
    }
    tick([7],undefined,7);cover(14,1.4);tick([7],undefined,3);cover(15,-1.3);tick([7],undefined,5)`)
  assert.deepEqual(await js('team.map(o=>[o.watch,o.mode,o.roe])'),[[1.4,'hold','free'],[-1.3,'hold','free']])
  assert(await js('g.sim.stats.shots>4&&g.sim.stats.commands===4&&g.sim.teams[1].every(o=>o.watch==null)'))
  assert(await js('g.hud.log.some(m=>m.text.includes("Pike  /  Cover W 286°"))'))
  await js('poll([7,6,11]);poll([7,6]);poll([7,6,11]);poll();tick()')
  assert.deepEqual(await js('team.map(o=>o.watch??null)'),[1.4,null])
  assert(await js('g.hud.log.some(m=>m.text.includes("Head on a swivel"))'))
}

async function squadChecks(js){
  await js(`g.practice=false;g.start(g.library[1])
    window.i=g.input;window.r=g.radial;window.team=g.sim.teams[0];window.commander=g.sim.players[0]
    window.orders=()=>g.sim.stats.commands
    window.north=[0,-1,0,0];window.south=[0,1,0,0];window.west=[-1,0,0,0];window.east=[1,0,0,0]
    i.pitch=-.52;poll();effects.length=0`)
  // Aim with a red dot. Neither the cross nor a pending fire-rule
  // release should change orders, recipients or binocular state.
  assert.deepEqual(await js(`poll([12]);poll([6]);poll()
    for(const n of [12,13,14,15]){poll([6,n]);poll([n]);poll()}
    [g.group,orders(),team[0].roe,team[0].mode,i.zoom]`),[0,0,'hold','follow',0])
  // Down is still Hold/Follow on a tap. A long press changes the camera
  // once, consumes the release and is cancelled by raising the weapon.
  assert.deepEqual(await js('hold490(13);[g.view.vision,orders()]'),[0,0])
  assert.deepEqual(await js('poll([13],undefined,.01);poll([13],undefined,.6);poll();[g.view.vision,orders()]'),[1,0])
  assert.deepEqual(await js('hold490(13);poll([13,6]);poll([13]);poll();[g.view.vision,orders()]'),[1,0])
  for(const mode of [2,0]){
    assert.deepEqual(await js('hold490(13);poll([13]);poll();[g.view.vision,orders(),team[0].mode]'),[mode,0,'follow'])
  }
  assert.deepEqual(await js('[push(14),g.group,push(15),g.group,push(15),g.group].filter(Number.isInteger)'),[1,2,0])
  assert.deepEqual(await js(`poll([12,14]);poll([12]);poll();[g.group,team[0].roe,orders()]`),[1,'hold',0])
  await js('g.settings.cyclePairs=true;push(15)')
  assert.equal(await js('g.group'),2)
  // A point order requires the sights on Xbox. Pressing LT and RS in
  // the same sample should be enough, even with the stick held down.
  await js('g.settings.cyclePairs=false;push(14);push(11);push(5)')
  assert.equal(await js('orders()'),0)
  await js('window.aimed=i.quick().point;poll([6,11]);poll([6,11]);poll();poll([],undefined,.25)')
  assert.equal(await js('orders()'),1)
  assert.deepEqual(await js('[team[0].points[0],team[1].mode]'),[await js('aimed'),'follow'])
  await js('tick()')
  assert(await js('effects.includes(32)&&effects.includes(78)'))
  await js(`g.settings.rumble='off';effects.length=0
    g.waiting=true;poll([4,7,11,15],north);g.waiting=false;poll([7]);poll()`)
  assert.deepEqual(await js('[r.active,g.group,orders(),g.tapFire]'),[false,1,1,false])

  // A latched selection survives the trip to A. RS alone cannot select or
  // replace an order, even when held all the way to the edge.
  await js('tap(4)')
  assert.match(await js('r.info.textContent'),/D-pad/)
  assert.match(await js('r.hints.textContent'),/LS\s*Point/)
  assert.equal(await js('tick([],[0,0,-1,0]);r.index'),-1)
  const before=await js('g.sim.time')
  await js('tick([],north);tick([],[0,0,1,0],9)')
  assert(Math.abs(await js('g.sim.time')-before-.25)<.034)
  assert.deepEqual(await js('[r.active,r.latched,r.index]'),[true,true,0])
  await js('tap(0)')
  assert.deepEqual(await js('[r.active,team[0].mode,orders()]'),[false,'hold',2])
  await js('g.settings.wheelSlow=false;tap(4)')
  assert.equal(await js('r.slow'),false)
  await js('g.settings.wheelSlow=true;push(1)')

  // Ignore a held stride until LS centers. A digital choice must stay
  // selected even while both sticks are held.
  await js('window.both=[1,0,-1,0];poll([],both);poll([4],both)')
  assert.deepEqual(await js('[g.group,r.index]'),[1,-1])
  await js('poll([4,13],both);poll([4],both);poll([4,13],both);poll([4],both)')
  assert.equal(await js('r.index'),1)
  await js('poll([1],both);poll()')
  assert.deepEqual(await js('[r.active,orders()]'),[false,2])
  await js('poll([4],[0,1,0,-1])')
  assert.deepEqual(await js('[g.group,r.index]'),[1,2])
  await js('poll([1]);poll()')

  // D-pad changes the recipient while the wheel is open. A brief spring
  // return may precede LB release, but a deliberate return cancels.
  await js('poll([4,15],east);poll([4]);poll([],undefined,.06);poll()')
  assert.deepEqual(await js('[g.group,team[0].roe,team[1].roe,orders()]'),[2,'hold','free',3])
  await js('poll([4,15],north);poll([],north);poll()')
  assert.deepEqual(await js('[g.group,orders(),team[1].mode,team[1].roe]'),[0,4,'hold','free'])
  await js('poll([4],south);poll([4]);poll([4],undefined,.1);poll([],undefined,.1)')
  assert.deepEqual(await js('[r.active,orders()]'),[false,4])

  // One-poll gestures, including accidental trigger pressure.
  await js(`window.pitch=i.pitch;poll([1,4,7],north);poll([7],north);window.cancelled=i.sample(.1);poll()
    poll([4,5,7,10,15],[0,1,0,-1]);window.leak=i.sample(.1);poll([7,10],[0,1,0,-1]);window.held=i.sample(.1);poll()`)
  assert(await js('[cancelled,leak,held].every(u=>!u.fire&&!u.sprint&&!u.x&&!u.z&&u.pitch===pitch)'))
  assert.deepEqual(await js('[r.active,g.group,team[1].mode,team[1].roe,orders()]'),
    [false,2,'follow','free',5])
  await js(`poll([3]);poll([3,8]);poll([3]);poll([3,1]);poll()
    poll([12]);poll([12,4]);poll([12,1]);poll()
    poll([13]);poll([13,4]);poll([13,1]);poll()`)
  assert.deepEqual(await js('[g.screen,r.active,g.sim.players[0]===commander,team[1].roe,i.zoom,orders()]'),
    ['game',false,true,'free',0,5],'Opening the map or wheel must cancel pending field taps')

  await js(`g.settings.toggle=true;poll([4],west);poll();poll()
    dispatchEvent(new MouseEvent('mousemove',{movementX:91,movementY:8}))`)
  assert.deepEqual(await js('[r.active,r.index,g.pad,orders()]'),[true,3,true,5])
  await js('push(4);g.settings.toggle=false')
  assert.deepEqual(await js('[r.active,team[1].roe,orders(),effects.length]'),[false,'hold',6,0])

  await planningChecks(js)
  // Held sticks, triggers and LS click must not bleed into the field,
  // including the exact frame the map closes.
  await js(`poll([10],[0,-1,0,0]);poll([6,10],[0,-1,0,0]);poll([1,6,10,7],[0,-1,1,0])
    poll([6,7,10],[0,-1,1,0]);window.exit=i.sample(.1)`)
  assert.deepEqual(await js('[g.screen,team[1].mode,team[1].draft.length,exit.z,exit.sprint,exit.fire,exit.aim,i.yaw]'),
    ['game','hold',3,0,false,false,false,0])
  await js('poll();poll([6]);poll([6,11]);poll();poll([],undefined,.25)')
  assert.deepEqual(await js('[team[0].mode,pair.mode,pair.roe,pair.points.map(p=>!!p.recon),pair.draft.length]'),
    ['hold','move','hold',[false,true,false],0])
  await js('poll([6,7],[0,-1,0,0])')
  assert(await js('i.sample(.02).fire&&i.sample(.02).aim&&i.sample(.02).z===1'))
  await js('poll([6]);poll([4,6]);poll([1,6]);poll([6])')
  assert(await js('i.sample(.02).aim'))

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
  await js(`push(13);poll([],both);poll([8],both);window.mapUI=g.mapUI;window.pair=team[1]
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
  assert.deepEqual(await js('mapUI.sectors.map(el=>el.dataset.cmd)'),['route','recon','clearDraft','undoPoint'])
  assert.deepEqual(await js('mapUI.sectors.filter(el=>el.classList.contains("is-picked")).map(el=>el.dataset.cmd)'),['route'])
  assert.deepEqual(await js('keysIn(".tm-keys")'),['LS','↑ ↓','A'])
  assert.deepEqual(await js('keysIn(".tm-dial .rw-center")'),['A'])
  assert.equal(await js('mapUI.center.querySelector("strong").textContent'),'Add stop')
  assert.match(await js('mapUI.plan.textContent'),/Move here/)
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

  // X plots a regular stop, RS click undoes it and south clears the draft.
  // Selecting a tool with LS cannot give an order until A confirms it.
  await js('push(2);poll([],south);push(0)')
  assert.deepEqual(await js('[pair.draft.length,pair.mode,mapUI.tool]'),[0,'hold','clearDraft'])
  await js('push(2);poll([],rsNorth,.1);poll();push(2);push(11);poll([],east);poll();push(4)')
  assert.deepEqual(await js('[team[0].draft.length,pair.draft.length,pair.mode,mapUI.tool]'),[0,1,'hold','recon'])
  assert.match(await js('mapUI.center.textContent'),/Add recon/)
  await js('push(0);poll([],[0,-1,0,-1],.1);poll();push(0)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,false])
  assert.match(await js('mapUI.plan.textContent'),/3 stops · 1 recon/)
  await js('poll([],east);poll()')
  assert.match(await js('mapUI.center.textContent'),/Change/)
  await js('push(0)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,true])
  await js('push(2)')
  assert.deepEqual(await js('pair.draft.map(p=>!!p.recon)'),[false,true,false])

  assert.match(await js('mapUI.plan.textContent'),/Move route/)
  await js('push(14)')
  assert.match(await js('mapUI.plan.textContent'),/Move here/)
  await js('push(15);push(3);push(5)')
  assert.deepEqual(await js('[g.group,mapUI.tool,pair.mode,pair.roe,pair.draft.length]'),[2,'recon','hold','hold',3])
}
