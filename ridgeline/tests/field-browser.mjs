// Use the normal input, simulation, HUD and renderer with a standard-mapped pad.
// Only the setup of each encounter is scripted. Actions go through the controls.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {mkdir} from 'node:fs/promises'
import {chromium} from 'playwright'
import {emptyMap,item,height} from '../src/world.js'

const output='reports/field'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.addInitScript(()=>{
    // Classic applies the scripted sight lines and the 180° return vault immediately.
    localStorage.setItem('ridgeline.options',JSON.stringify({bodycam:false}))
    const frames=[]
    window.requestAnimationFrame=cb=>frames.push(cb)
    window.hudLabels=[]
    const draw=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(value,...args){
      if(this.canvas.id==='hud')hudLabels.push(String(value))
      return draw.call(this,value,...args)
    }
    const pad={index:0,id:'Xbox',connected:true,mapping:'standard',axes:[0,0,0,0],buttons:[]}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.tick=(down=[],axes=[0,0,0,0],count=1,ms=100)=>{
      pad.axes=axes
      pad.buttons=Array.from({length:17},(_,i)=>({pressed:down.includes(i),value:+down.includes(i)}))
      for(let j=0;j<count;j++){
        hudLabels.length=0
        for(const cb of frames.splice(0))cb(testGame.last+ms)
      }
    }
    window.tap=n=>{tick([n]);tick()}
    window.begin=map=>{
      g.start(map)
      window.s=g.sim;window.lead=s.players[0]
      s.order(0,0,'hold');s.order(0,0,'silent')
      s.events.length=0;tick()
    }
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  const js=code=>page.evaluate(code)
  const snap=async name=>{
    assert.deepEqual(errors,[])
    await page.screenshot({path:output+'/'+name+'.png'})
  }
  const start=async(...items)=>{
    const map=emptyMap()
    map.items.push(...items)
    await page.evaluate(map=>begin(map),map)
  }
  await js('document.fonts.ready')
  await js(`window.g=testGame
    g.settings.backend='cpu';g.settings.quality='low';g.settings.mute=true;g.input.unlocked=true
    tap(15);begin(g.original)`)
  await page.waitForFunction('g.view.env.surface.userData.ready',{},{polling:100})
  await js('tick([],undefined,3)')
  await snap('field')
  await start()
  await js('tick([4]);tick([4],[0,0,-1,0]);')
  assert.equal(await js('g.radial.index'),-1,'RS must not select a wheel command')
  await js('tick([4],[-1,0,0,0]);tick([],[-1,0,0,0],3);tick()')
  assert.deepEqual(await js('[g.radial.active,lead.x]'),[false,-9])

  await start()
  await js('tap(3);tick([],undefined,4)')
  assert.ok(await js('lead.drawn && s.players[0]===lead'))
  await js('tap(3);tap(3);tick([],undefined,4)')
  assert.ok(await js('lead.drawn && s.players[0]!==lead && !s.players[0].drawn'))
  await start()
  // A deflected walking stick must be centered before picking a command.
  await js('tick([],[1,0,0,0]);tick([4],[1,0,0,0]);tick([],[1,0,0,0])')
  assert.ok(await js('g.radial.active&&g.radial.index===-1'))
  assert.match(await page.locator('.rw-detail').innerText(),/center the left stick/i)
  await js('tap(1)')
  await js('s.order(0,0,"stage");s.order(0,0,"hold");tick([3],undefined,6);tick()')
  assert.ok(await js('s.players[0]===lead&&s.teams[0].every(o=>o.mode==="hold"&&!o.staged)'))

  await start()
  await js(`Object.assign(s.squads[0][0],{x:lead.x,z:lead.z-1.5,ammo:17})
    s.damage(lead,lead,60);tick([],undefined,7)`)
  assert.ok(await js('lead.revive>0'))
  await snap('down')
  await js('tap(3);tap(3)')
  assert.deepEqual(await js('[s.players[0].name,s.players[0].ammo,lead.revive,g.input.actor]'),['Vega',17,0,1])
  await js('tick([0,6],undefined,20)')
  assert.ok(await js('lead.revive>=1.9&&lead.hp===0&&!g.view.gun.visible&&g.view.aim<.01'))
  await snap('revive')
  await js('tick()')
  assert.equal(await js('lead.revive'),0)
  await js('tick([0],undefined,49)')
  assert.equal(await js('lead.hp'),0)
  await js('tick([0]);tick()')
  assert.deepEqual(await js('[lead.hp,s.stats.revives]'),[60,1])
  await page.keyboard.press('4')
  await js('tick()')
  assert.equal(await js('s.players[0]===lead'),true)
  await js('s.damage(lead,s.squads[0][0],60,true)')
  await page.keyboard.down('e')
  await js('tick([],undefined,49)')
  assert.ok(await js('s.squads[0][0].revive>4.8&&!s.squads[0][0].hp'))
  await js('tick()')
  await page.keyboard.up('e')
  assert.ok(await js('s.squads[0][0].hp===60&&s.stats.revives===2'))
  await js(`for(const a of s.squads[0])Object.assign(a,{x:70,z:-67})
    s.damage(lead,lead,60);lead.down=19.93;tick()`)
  assert.deepEqual(await js('[lead.dead,s.players[0].name,g.input.actor]'),[true,'Vega',1])

  await start(item('guard',-9,30))
  await js(`window.enemy=s.guards[0];g.input.yaw=0
    g.input.pitch=-.19;tick([12],undefined,6);tick();tap(6);tap(6)`)
  assert.ok(await js('lead.zoom===9&&g.view.camera.fov<10&&!g.view.gun.visible'))
  await js(`g.input.pitch=Math.atan2(${height(-9,30)+1.44}-g.view.camera.position.y,26);tick()`)
  assert(!await js('hudLabels.some(t=>/GUARD  |TAGGED/.test(t))'))
  await js('tap(7)')
  assert(await js('hudLabels.some(t=>t.includes("TAGGED"))'))
  assert.ok(await js('enemy.known>20&&s.stats.shots===0&&lead.ammo===30'))
  await snap('optics')
  await js('tick([1,7]);tick([7]);tick()')
  assert.deepEqual(await js('[lead.zoom,lead.crouch,lead.ammo,g.view.gun.visible]'),[0,false,30,true])
  await page.keyboard.press('b')
  await page.mouse.wheel(0,-120)
  await page.waitForFunction('g.input.zoom===6',{},{polling:50,timeout:2000})
  await js('tick()')
  assert.equal(await js('lead.zoom'),6)
  await page.keyboard.press('b')
  await js('tick()')
  await js(`g.input.pitch=Math.atan2(${height(-9,30)+1.62}-g.view.camera.position.y,26)
    tick([6],undefined,3);tick([6,7]);tick()`)
  assert.ok(await js('enemy.dead&&lead.ammo===29&&s.stats.shots===1'))

  await start(item('guard',-9,54.2))
  await js('g.input.yaw=0;tick([1],undefined,1,10);tick();tick()')
  assert.ok(await js('!!g.input.knife()'))
  assert.deepEqual(await js('hudLabels.filter(t=>t.includes("PRESS RS"))'),['[ PRESS RS ]  SILENT TAKEDOWN'])
  await snap('knife-prompt')
  await js('tick([11],undefined,2)')
  assert.ok(await js('s.stats.takedowns===1&&s.stats.alarms===0&&g.view.gun.userData.knife.visible'))
  await snap('knife')
  await js('tick([],undefined,7)')
  assert.ok(await js('!g.view.gun.userData.knife.visible&&g.view.gun.userData.main.visible'))
  assert.ok(await js('hudLabels.includes("PRESS RS")&&!hudLabels.some(t=>t.includes("TAKEDOWN"))'))
  await start(item('wall',-9,55))
  await js('g.input.yaw=0;tick();tick([0],undefined,3)')
  assert.ok(await js('lead.lift>1.5'))
  await snap('vault')
  await js('tick([],undefined,5)')
  assert.ok(await js('!lead.vault&&lead.z<54.5&&!s.world.blocked(lead.x,lead.z)'))
  await js('g.input.yaw=Math.PI;tick()')
  await page.keyboard.press('Space')
  await js('tick([],undefined,8)')
  assert.ok(await js('lead.z>55.8&&lead.ammo===30'))

  await start(item('barrier',-9,55.2))
  await js('g.input.yaw=0;tick([6]);tick([6,1],[-1,0,0,0],3)')
  assert.ok(await js('lead.lean===-1&&lead.x===-9&&!lead.crouch'))
  await js('tick([6],[-1,0,0,0],3)')
  assert.ok(await js('!lead.lean&&lead.x===-9&&!lead.crouch'))
  await js('tick([6]);tick([6,1]);tick([6]);tick()')
  assert.ok(await js('lead.crouch&&!lead.lean'))
  await js('tick([0]);tick([],undefined,8)')
  assert.ok(await js('!lead.vault&&lead.z<54.5'))
  await js('tick([2]);tick([2,3]);tick()')
  assert.ok(await js('lead.nextLoad===1&&lead.reload>0&&s.players[0]===lead'))
  await page.keyboard.press('i')
  await js('tick([],undefined,40)')
  assert.ok(await js('lead.primaryLoad===2&&!lead.reload&&s.players[0]===lead'))

  await start()
  await js('g.input.yaw=0;g.input.pitch=-.32;tick([1],undefined,6)')
  assert.ok(await js('g.input.grenade===0&&g.view.gun.userData.throwing.visible&&!g.view.gun.userData.rifle.visible'))
  await js('tick([1,14]);tick([1])')
  assert.ok(await js('g.input.grenade===3&&hudLabels.some(t=>t.includes("PHOSPHORUS"))'))
  await snap('grenade-pad')
  await js('tick([1,2]);tick()')
  assert.ok(await js('!g.input.tool&&!s.thrown.length&&lead.grenades===15'))
  await js('tick([1],undefined,14);tick([2]);tick()')
  assert.ok(await js('!g.input.tool&&!s.thrown.length&&lead.grenades===15'))
  await page.keyboard.down('u')
  await page.keyboard.press('n')
  await js('tick()')
  assert.ok(await js('g.input.grenade===1&&hudLabels.some(t=>t.includes("RELEASE U"))'))
  await snap('grenade-mouse')
  await page.keyboard.up('u')
  await js('tick()')
  assert.ok(await js('s.thrown.length===1&&s.thrown[0].index===1&&lead.grenades===13&&!lead.reload'))
  await js('tick([],undefined,32)')
  assert.ok(await js('s.world.smoke.length&&!s.thrown.length&&g.view.gun.userData.rifle.visible'))
  await snap('grenade-screen')
  await js('g.input.yaw=.95;g.input.pitch=-.4;tick([1],undefined,6);tick([1,15]);tick([1]);tick()')
  assert.ok(await js('s.thrown.length===1&&s.thrown[0].index===2&&lead.grenades===9&&lead.ammo===30'))
  await js('tick([],undefined,23)')
  assert.ok(await js('s.thrown[0].burning'))
  await snap('grenade-fire')

  await start(item('guard',2,-9))
  await js('s.saved=true;tick()')
  assert.ok(await js('s.execution?.remaining>5'))
  assert(await js('!s.guards[0].known&&!hudLabels.includes("STOP GUARD")'))
  await snap('warning')
  await js('tap(8)')
  assert.match(await page.locator('.tm-objective').innerText(),/prisoner at risk.*[56] s/i)
  await snap('map-warning')
  await js('s.guards[0].stress=2;tick([],undefined,18)')
  assert.ok(await js('s.execution.pinned'))
  assert.match(await page.locator('.tm-objective').innerText(),/guard pinned/i)
  await js('tap(1)')
  await js('tick([],undefined,61)')
  assert.deepEqual(await js('[g.screen,s.status,s.prisoner.dead]'),['debrief','lost',true])
  assert.match(await page.locator('.debrief').innerText(),/Prisoner lost/i)
  await snap('loss')
  assert.deepEqual(errors,[])
  console.log('Field controls, LS wheel, B, revivals, switching, binoculars, knife, vault, grenades and prisoner loss passed.')
}finally{await browser.close()}
