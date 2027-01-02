// Deploy a normal, selectable mission. Drive aim, IDs and trigger through the
// browser input APIs and inspect the text the HUD actually sends to canvas.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    // This check targets fixed screen coordinates with the classic sight.
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',mute:true,bodycam:false}))
    const frames=[]
    window.requestAnimationFrame=f=>frames.push(f)
    let pad
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    const draw=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(value,x,y,...rest){
      if(this.canvas.id==='hud')paint.push({text:String(value),x,y,color:this.fillStyle})
      if(this.canvas.id==='tm-canvas')pins.push(String(value))
      return draw.call(this,value,x,y,...rest)
    }
    window.paint=[];window.pins=[]
    window.tick=(down=[],axes=[0,0,0,0],n=1)=>{
      pad={id:'Xbox Controller',mapping:'standard',connected:true,index:0,axes,
        buttons:Array.from({length:17},(_,i)=>({pressed:down.includes(i),value:Number(down.includes(i))}))}
      for(let i=0;i<n;i++){
        paint.length=0
        for(const f of frames.splice(0))f(testGame.last+34)
      }
    }
    window.tap=b=>{tick([b]);tick()}
    window.pressID=()=>{tick([6]);tick([6,10]);tick([6])}
    window.aimAt=i=>{
      const g=testGame.sim.guards[i]
      for(let n=0;n<32;n++){
        // A bodycam turn keeps moving after releasing RS. Center the requested
        // heading, then let the sights settle before clicking LS in ADS.
        const p=testGame.sim.players[0],input=testGame.input
        const delta=Math.atan2(g.x-p.x,p.z-g.z)-(input.shoulder?.targetYaw??input.yaw)
        if(Math.abs(delta)<.018){
          tick([],undefined,3)
          if(testGame.target().id===g.id)return
        }else tick([],[0,0,Math.sign(delta)*(Math.abs(delta)>.11?.92:.57),0])
      }
      throw Error('Could not line up sentry '+i)
    }
    window.plotAt=(x,z)=>{
      for(let n=0;n<90;n++){
        const p=testGame.mapUI.cursor,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)
        if(d<.29){tick();return}
        tick(d<3?[6]:[],[0,0,dx/d,dz/d])
      }
      throw Error('Map cursor failed to reach '+x+', '+z)
    }
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/**',r=>r.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/?practice=1')
  await page.evaluate('document.fonts.ready')
  const js=code=>page.evaluate(code)
  const snapshot=async name=>{
    if(process.env.SYNC_SCREENSHOTS)await page.screenshot({path:process.env.SYNC_SCREENSHOTS+'/'+name+'.png'})
  }
  const restart=async()=>{
    await js('tap(9);for(let n=0;n<3;n++)tap(13);tap(0);s=g.sim;plan=s.sync[0]')
    assert.deepEqual(await js('[g.screen,s.stats.shots,plan.targets.length]'),['game',0,0])
  }
  await js('window.g=testGame;tick();tap(10)')
  assert.deepEqual(await js('[g.screen,g.map.name,g.library.length]'),['brief','Four Pines',1])
  await snapshot('practice')
  await js('tap(0);tick();window.s=g.sim;window.plan=s.sync[0]')
  assert.deepEqual(await js('[g.screen,g.pad,g.group,s.guards.length]'),['game',true,0,4])
  await snapshot('sightlines')
  await js('tick([],undefined,22)')
  assert(await js('!plan.targets.length && !s.stats.shots && s.guards.every(u=>!u.tagged&&!u.known)'),
    'Squadmates cannot tag guards or assign IDs on their own')
  const layouts=[[1,1,1,1],[1,0,0,0],[1,2,0,0],[1,2,3,0]]
  const names=['VEGA','PIKE','SATO','REED']
  for(const [i,expected] of layouts.entries()){
    await js('aimAt('+i+')')
    const hip=await js('paint.map(t=>t.text)')
    assert(!hip.some(t=>t.includes('ID TARGET')),'Looking at a guard cannot highlight them')
    if(i===0){
      await js('tick([10])')
      assert.deepEqual(await js('[s.players[0].sprinting,plan.targets.length]'),[false,0])
      await js('tick()')
    }
    await js('tick([6])')
    assert(await js('s.players[0].aim'))
    assert(await js('paint.some(t=>t.text==="RS")'))
    await js('tick([6,10]);tick([6])')
    assert(await js('paint.some(t=>t.text.includes("REMOVE ID '+(i+1)+'"))'))
    await js('tick([],undefined,5)')
    // From the far right sentry, pan back and let the bodycam catch up
    // so all four heads are on screen.
    if(i===3)await js('tick([],[0,0,-.8,0],3);tick([],undefined,5)')
    assert.deepEqual(await js('plan.assignments'),expected)
    const drawn=await js('paint')
    const digits=drawn.filter(t=>t.color==='#ff625c'&&/^[1-4]$/.test(t.text))
    for(const [slot,name] of names.entries()){
      const at=drawn.find(t=>t.text===name&&t.y>550)
      assert(at,'Missing squad member '+name)
      const label=digits.find(t=>Math.abs(t.y-at.y)<3&&t.x>at.x&&t.x<at.x+63)
      assert.equal(label?.text,expected[slot]?String(expected[slot]):undefined,name+' assignment')
    }
    const heads=digits.filter(t=>t.y<550)
    assert.deepEqual(heads.map(t=>+t.text).sort(),Array.from({length:i+1},(_,k)=>k+1))
    assert(drawn.some(t=>t.text.includes('SYNC SHOT')&&t.text.includes(expected.filter(Boolean).length+' READY')))
    assert(await js('s.teams[0].every(o=>o.roe==="hold"&&o.preSync==="hold") && !s.stats.shots'))
    await snapshot('id'+(i+1))
  }
  await js('tick([],[0,0,-.8,0],4);tick([],undefined,5)')
  await snapshot('all-ids')
  await js('tick([2],undefined,16);tick()')
  assert(await js('g.input.tool && paint.some(t=>t.text.includes("STOW EQUIPMENT"))'))
  assert(await js('!paint.some(t=>t.text.includes("[ RT ]   SYNC SHOT"))'))
  await js('tap(1)')
  assert(await js('!g.input.tool && paint.some(t=>t.text.includes("[ RT ]   SYNC SHOT"))'))
  assert(await js('new Set(plan.assignments.filter(Boolean)).size===3 && (!plan.player || !plan.assignments.includes(plan.player))'))
  await js('tap(8);tick([],undefined,3)')
  assert(await js('g.screen==="map" && [1,2,3,4].every(n=>pins.includes(String(n)))'))
  await snapshot('id-map')
  await js('tap(1);tick([7]);tick()')
  assert.equal(await js('s.stats.shots'),1)
  assert.deepEqual(await js('plan.assignments'),[0,0,0,0])
  assert.deepEqual(await js('s.teams[0].map(o=>o.roe)'),['hold','hold'])
  assert.equal(await js('s.squads[0].filter(u=>u.ammo<u.primary.mag).length'),3)
  assert(await js('!paint.some(t=>t.color==="#ff625c"&&/^[1-4]$/.test(t.text))'))
  await snapshot('volley')
  // A second run exercises removal, clearing off target and a complete
  // travel + recon plan. No writes to live game state or command handlers.
  await restart()
  await js('tap(14);aimAt(1);pressID();tick();tap(10)')
  assert.deepEqual(await js('plan.assignments'),[1,1,0,0])
  await js('pressID();tick()')
  assert.deepEqual(await js('plan.assignments'),[0,0,0,0])
  await js('pressID();tick([],[0,0,.75,0],3);tick()')
  assert(await js('g.target().id==null'))
  await js('tick([10],undefined,18);tick()')
  assert.deepEqual(await js('plan.assignments'),[1,1,0,0],'Hip LS cannot clear IDs')
  await js('tick([6]);tick([6,10],undefined,8);tick([10],undefined,12);tick()')
  assert.deepEqual(await js('plan.assignments'),[1,1,0,0],'Releasing LT must cancel the clear gesture')
  await js('tick([6]);tick([6,10],undefined,12)')
  assert.deepEqual(await js('plan.assignments'),[1,1,0,0])
  assert(await js('paint.some(t=>t.text.includes("HOLD TO CLEAR"))'))
  await js('tick([6,10],undefined,6);tick()')
  assert.deepEqual(await js('plan.assignments'),[0,0,0,0])
  await js('pressID();tick()')
  assert.equal(await js('plan.targets.length'),0,'Off-target LS must not acquire another guard')
  await js('tap(8);plotAt(-3,25);tap(2);plotAt(-5,20);tick([],[1,0,0,0]);tap(0)')
  assert(await js('g.screen==="map" && s.teams[0][0].draft[1].recon && pins.includes("R2")'))
  await snapshot('route-draft')
  await js('tap(1);tick([6])')
  assert(await js('paint.some(t=>t.text==="MOVE ROUTE")'))
  await js('tick([6,11]);tick([],undefined,8);window.pair=s.teams[0][0]')
  assert.deepEqual(await js('[pair.mode,pair.roe,s.teams[0][1].mode]'),['move','hold','follow'])
  await js('tap(8);pins.length=0;tick([],undefined,135)')
  assert.deepEqual(await js('[pair.mode,pair.reconUntil,s.reports.filter(r=>r.kind==="guard").length]'),['recon',0,4])
  assert(await js('s.guards.every(u=>!u.tagged&&!u.known)'),'Recon reports leave guards unmarked')
  assert.match(await page.locator('.tm-pair').first().innerText(),/Recon · Hold fire/i)
  assert(await js('pins.includes("PRISONER · SEEN") && pins.includes("EXTRACT · SEEN")'))
  await js('plotAt(-2.45,12);tick([],undefined,3)')
  assert(!await js('pins.some(t=>t.includes("· GUARD ·"))'))
  await snapshot('recon-reports')
  await js('tick([7]);tick([7],undefined,3)')
  assert.equal(await js('g.mapUI.zoom'),2)
  await snapshot('recon-close')
  await js('tick([1,7]);tick([7],undefined,2);tick()')
  assert.equal(await js('s.stats.shots'),0,'A held zoom trigger must never fire on return to the field')
  assert(await js('paint.some(t=>t.text==="HOLD FIRE")'))

  // Moving without LT uses LS for sprint. Keyboard Z changes soldier unless
  // the player is aiming with the right mouse button.
  await restart()
  await js('aimAt(1);tick([10],[0,-1,0,0])')
  assert.deepEqual(await js('[s.players[0].sprinting,plan.targets.length]'),[true,0])
  await js('tick();aimAt(1);tick()')
  await page.mouse.move(640,360)
  await page.keyboard.press('l')
  await page.waitForFunction('g.input.locked||g.input.unlocked',null,{polling:50,timeout:3000})
  await page.mouse.down({button:'right'})
  await js('tick()')
  assert(await js('!g.pad && s.players[0].aim && g.target().id===s.guards[1].id'))
  assert(await js('paint.some(t=>t.text==="F")'))
  await page.keyboard.press('z')
  await js('tick()')
  assert.deepEqual(await js('[s.players[0].name,plan.assignments]'),['Alpha',[1,1,1,1]])
  assert(await js('paint.some(t=>t.text.includes("[ Z ]")&&t.text.includes("REMOVE ID 1"))'))
  await page.keyboard.press('z')
  await page.mouse.up({button:'right'})
  await js('tick()')
  assert.deepEqual(await js('[s.players[0].name,plan.targets.length]'),['Alpha',0])
  await page.keyboard.press('z')
  await js('tick()')
  assert.equal(await js('s.players[0].name'),'Vega')
  for(const key of [4,5,6,7]){
    const id=await js('s.squads[0]['+(key-4)+'].id')
    await page.keyboard.press(String(key))
    await js('tick()')
    assert.deepEqual(await js('[s.players[0].id,g.input.actor,plan.targets.length,s.stats.shots]'),[id,id,0,0])
  }
  assert.deepEqual(errors,[])
  console.log('Practice passed. ADS IDs, four HUD layouts, volley, clear, travel, recon, sprint and keyboard switching.')
}finally{await browser.close()}
