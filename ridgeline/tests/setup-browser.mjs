// Exercise the ordinary DOM, keyboard, mouse and standard Xbox paths. The
// simulated clock makes a long hold reproducible on the CPU renderer.
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {DEFAULT_SQUAD,KITS,scopeRadius} from '../src/kits.js'

const output='reports/setup'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(()=>{
    const frames=[]
    window.requestAnimationFrame=fn=>frames.push(fn)
    // Exercise the fixed reticle, where the software renderer can mask the scope.
    localStorage.setItem('ridgeline.options',JSON.stringify({bodycam:false,backend:'cpu',quality:'low',mute:true}))
    // An old or corrupt preference must never become an unplayable squad.
    if(!localStorage.getItem('ridgeline.squad'))localStorage.setItem('ridgeline.squad','["toString"]')
    const pad={index:0,id:'Xbox',connected:true,mapping:'standard',axes:[0,0,0,0],buttons:[]}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.labels=[]
    const draw=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(str,...args){
      if(this.canvas.id==='hud'||this.canvas.id==='tm-canvas')labels.push(String(str))
      return draw.call(this,str,...args)
    }
    window.tick=(buttons=[],n=1)=>{
      pad.buttons=Array.from({length:17},(_,i)=>({pressed:buttons.includes(i),value:+buttons.includes(i)}))
      for(let j=0;j<n;j++){
        labels.length=0
        for(const cb of frames.splice(0))cb(testGame.last+100)
      }
    }
    window.press=i=>{tick([i]);tick()}
  })
  const js=code=>page.evaluate(code)
  const shot=async name=>{
    assert.deepEqual(errors,[])
    await page.screenshot({path:output+'/'+name+'.png'})
  }
  const key=k=>page.keyboard.press(k)
  const click=async selector=>{
    const box=await page.locator(selector).first().boundingBox()
    assert(box,selector)
    await page.mouse.click(box.x+box.width/2,box.y+box.height/2)
  }
  const button=id=>click('[data-do="'+id+'"]')
  const init=()=>js('window.g=testGame;g.input.unlocked=true;tick();document.fonts.ready')
  await page.goto('https://ridgeline.test/')
  await init()
  await js('press(13);press(13);press(13);press(0)')
  assert.deepEqual(await js('[g.screen,g.squad,g.setup.slot]'),['setup',DEFAULT_SQUAD,0])
  await js('press(14);press(2)')
  assert.equal(await js('g.squad[0]'),'heavy')
  await js('press(2)')
  assert.equal(await js('g.squad[0]'),'grenadier')
  await js('press(2);press(4)')
  assert.deepEqual(await js('g.squad'),Array(5).fill('miner'))
  await js('press(5)')
  assert.deepEqual(await js('g.squad'),DEFAULT_SQUAD)
  await js('press(3)')
  assert.deepEqual(await js('g.squad'),Array(5).fill('miner'))
  await shot('all-mines')
  await key('Control+z')
  assert.deepEqual(await js('g.squad'),['miner',...DEFAULT_SQUAD.slice(1)])
  await key('e')
  assert.equal(await js('g.squad[0]'),'engineer')
  await key('ArrowDown')
  await key('ArrowRight')
  assert.equal(await js('g.squad[1]'),'support')
  await key('Escape')
  assert.equal(await js('g.screen'),'menu')
  await page.reload()
  await init()
  assert.deepEqual(await js('g.squad'),['engineer','support','support','recon','engineer'])
  await button('solo')
  await page.locator('#maps').selectOption('kit')
  assert.equal(await js('g.map.name'),'Motor Pool')
  await button('setup')
  const select=async (index,id)=>{
    const k=KITS[id]
    await click('.sq-own [data-slot="'+index+'"]')
    await click('.sq-roles [data-role="'+k.role+'"]')
    if(k.specialty)await click('.sq-special [data-id="'+id+'"]')
    assert.deepEqual(await js('Array.from(document.querySelectorAll(".sq-details canvas"),el=>el.dataset.model)'),[k.weapon,k.tool])
    assert(await js(`[...document.querySelectorAll('.sq-details canvas')].every(c=>{
      const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      return data.some((v,i)=>i%4===3&&v===255)
    })`))
  }
  for(const id of Object.keys(KITS)){
    await select(0,id)
    await button('sq-all')
    assert.deepEqual(await js('g.squad'),Array(5).fill(id))
    await button('sq-undo')
    assert(await js('const e=document.getElementById("screen");e.scrollHeight===e.clientHeight'))
    await shot(id)
  }
  const squad=['engineer','support','recon','grenadier','miner']
  for(const [i,id] of squad.entries())await select(i,id)
  await button('sq-done')
  assert.deepEqual(await js('[g.screen,g.map.name,g.squad]'),['brief','Motor Pool',squad])
  await shot('motor-pool')
  await button('deploy')
  await js('window.s=g.sim')
  assert(await js('!!s.world.surfaces'))
  await js('tick()')
  await page.waitForFunction('g.view.env.surface.userData.ready',undefined,{polling:100})
  assert.deepEqual(await js('s.rosters[0].map(u=>u.kit)'),squad)
  assert.equal(await js('g.view.gun.userData.id'),'pdw')
  await key('x')
  await js('tick()')
  assert.equal(await js('g.view.gun.userData.id'),'rocket')
  assert(await js('labels.some(t=>t.includes("DISABLE TRUCK"))'))
  await shot('rocket')
  await page.keyboard.down('Enter')
  await js('tick([],10)')
  await page.keyboard.up('Enter')
  assert.deepEqual(await js('[s.players[0].charges,s.players[0].ammo,s.vehicles[0].integrity,s.stats.shots,g.input.tool]'),[1,40,0,0,false])
  await shot('truck-disabled')
  await key('p')
  await button('restart')
  assert(await js('g.sim.world!==s.world&&g.sim.world.surfaces===s.world.surfaces'))
  await js('s=g.sim;tick()')
  assert.deepEqual(await js('[s.players[0].charges,s.vehicles[0].integrity,s.mines.length]'),[2,1,0])
  await js('tick([2],6);tick()')
  assert(await js('g.input.tool'))
  await js('tick([7],10);tick()')
  assert.deepEqual(await js('[s.players[0].ammo,s.players[0].charges,s.stats.shots,g.input.tool]'),[40,1,0,false])
  await js('press(7);press(2)')
  assert(await js('s.players[0].ammo<40 && s.players[0].reload>0'))
  await js('press(9)')
  await button('restart')
  await js('s=g.sim;tick()')
  await key('4')
  await js('tick()')
  assert.deepEqual(await js('[s.players[0].kit,g.view.gun.userData.id]'),['support','lmg'])
  await key('x')
  await js('tick()')
  await page.mouse.click(640,360)
  await js('tick()')
  assert.deepEqual(await js('[s.players[0].charges,g.input.tool,s.stats.shots]'),[2,true,0])
  await key('Escape')
  assert.equal(await js('g.screen'),'game')
  await js('s.players[0].reserve=0')
  await key('x')
  await page.mouse.click(640,360)
  await js('tick()')
  assert.deepEqual(await js('[s.players[0].charges,s.players[0].reserve,g.input.tool]'),[1,300,false])
  await key('5')
  await js('tick()')
  await page.mouse.down({button:'right'})
  await js('tick([],5)')
  assert(await js('g.view.scoped && g.view.gun.userData.id==="sniper"'))
  assert(await js('g.view.renderer.rgb[0] === 0xff070805 && g.view.renderer.depth[0] === 64'))
  await shot('scope')
  const [w,h]=await js('[g.view.renderer.w,g.view.renderer.h]')
  assert.equal(await page.evaluate(radius=>{
    const v=g.view,r=v.renderer,{w,h}=r,masked=r.rgb.slice()
    // Render the same frame without rejecting the area behind the scope.
    // Pixels visible through the sight must be identical.
    r.scopeMask=()=>{}
    r.lastCam=''
    try{
      r.renderScene(v)
      let changed=0
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        if((x+.5-w/2)**2+(y+.5-h/2)**2<radius**2&&masked[y*w+x]!==r.rgb[y*w+x])changed++
      }
      return changed
    }finally{delete r.scopeMask;r.lastCam=''}
  },scopeRadius(w,h)),0)
  await page.mouse.up({button:'right'})
  await key('x')
  await js('tick([],4)')
  assert(await js('!g.view.scoped && g.view.renderer.depth[0] < 64 && g.view.renderer.rgb[0] !== 0xff070805'))
  await shot('scanner')
  await key('Enter')
  await js('tick()')
  assert(await js('s.guards.some(g=>g.tagged>17)&&s.players[0].charges===2'))
  await key('6')
  await js('tick()')
  await key('x')
  await js('tick()')
  assert.equal(await js('g.view.gun.userData.id'),'grenade')
  await shot('grenade')
  await key('7')
  // Input between the switch and the next frame still sees the old sight.
  await key('Enter')
  assert.deepEqual(await js('[s.players[0].kit,s.players[0].charges,s.mines.length]'),['miner',3,0])
  await js('tick()')
  assert(await js('!g.input.tool && s.players[0].kit==="miner"'))
  await key('x')
  await js('tick()')
  await shot('mine')
  await key('Enter')
  await js('tick([],17)')
  assert.deepEqual(await js('[s.mines.length,s.mines[0].arm,s.mines[0].owner,s.players[0].charges]'),[1,0,4,2])
  await key('Tab')
  await js('tick()')
  assert.equal(await page.locator('.tm-kit').count(),4)
  const canvas=await page.locator('#tm-canvas').boundingBox()
  const hover=async expr=>{
    const {x,z}=await js(expr)
    await page.mouse.move(canvas.x+canvas.width*(x+80)/160,canvas.y+canvas.height*(z+80)/160)
    await js('tick()')
  }
  await hover('s.squads[0][0]')
  assert(await js('labels.some(t=>t.includes("M136 AT4"))'))
  await shot('tactical-map')
  await key('Tab')
  await key('p')
  await button('leave')
  assert.deepEqual(await js('[g.screen,g.squad,g.library.length]'),['menu',squad,1])
  // A local HTML file may have no storage permission. The same lineup
  // must still survive leaving setup, briefing and deploying on this tab.
  await js(`Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Storage unavailable','SecurityError')}})`)
  await button('setup')
  await select(0,'heavy')
  assert.equal(await page.locator('.sq-save').textContent(),'Session only')
  await button('sq-done')
  await button('solo')
  await button('deploy')
  await js('tick()')
  assert.deepEqual(await js('g.sim.rosters[0].map(u=>u.kit)'),['heavy',...squad.slice(1)])
  assert.deepEqual(errors,[])
  console.log('Squad setup, saved choices, kit previews, practice, keyboard, mouse, Xbox, scope, resupply, explosives and field map passed')
}finally{await browser.close()}
