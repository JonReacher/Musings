// Build with --qa. Drive real mission interactions on a deterministic clock.
// Stage the actors at their objectives just as in siesta-browser.py. Never
// assign a result, notebook entry, campaign win or completed objective.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}}),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage['ridgeline.options']=JSON.stringify({mute:true,backend:'cpu',quality:'low',adaptive:false,autoFullscreen:false})
  })
  const js=(fn,arg)=>page.evaluate(fn,arg)
  const click=selector=>page.locator(selector).first().evaluate(el=>el.click())
  const press=id=>click('[data-do='+id+']')
  const country=id=>click('button[data-country='+id+']')
  const brief=id=>click('[data-mission='+id+']')
  const confirm=async expected=>assert.equal(await js(()=>g.screen),expected)
  const wins=()=>js(()=>JSON.parse(localStorage['ridgeline.gazprimov.v1']??'[]'))
  const known=()=>js(()=>[...document.querySelectorAll('.gc-world [data-country]')].map(el=>el.dataset.country).sort())
  const load=async()=>{
    await page.goto('https://ridgeline.test/')
    await js(()=>{
      window.g=testGame
      g.input.unlocked=true
      window.frame=()=>g.update(.034,.034)
      window.ticks=n=>{for(let i=0;i<n;i++)g.sim.step(1/30)}
      window.move=(p,{x,z},dx=0,dz=0)=>Object.assign(p,{x:x+dx,z:z+dz})
      window.clearArea=()=>{
        const s=g.sim
        for(const guard of s.guards)guard.hp=0
        s.order(0,0,'hold')
      }
    })
    await confirm('menu')
    assert.equal(await page.locator('.menu-list button').first().getAttribute('data-do'),'campaign')
  }
  const enter=async()=>{
    await press('campaign')
    await confirm('intro')
    await press('gc-skip')
    await confirm('campaign')
    assert.equal(await page.locator('.gc-world path').count(),179)
  }
  const deploy=async name=>{
    await confirm('brief')
    assert.equal(await js(()=>g.briefMap.name),name)
    assert.equal(await page.locator('#maps').count(),0)
    await press('deploy')
    await confirm('game')
    await js(()=>frame())
    assert.ok(await js(n=>g.sim.map.name===n&&g.sim.status==='live'&&g.sim.squads[0].length>0&&g.view.sim===g.sim,name))
    console.log('Deployed',name)
  }
  const returnMap=async()=>{
    await press('leave')
    await confirm('campaign')
    assert.ok(await js(()=>!g.sim&&!g.campaign.mission&&!g.sound.narration))
  }
  const searchSites=async()=>{
    const recovered=await js(()=>{
      clearArea()
      const s=g.sim
      for(const site of s.intel){
        move(s.players[0],site,-.9,.8)
        move(s.squads[0][0],site,.9,.8)
        if(s.nextInteraction(0)?.action!=='intel')throw Error(s.nextInteraction(0)?.label??'No case')
        s.interact(0)
        ticks(91)
      }
      return [s.status,s.intel.filter(c=>c.done).length,s.saved]
    })
    assert.deepEqual(recovered,['live',3,true])
  }
  const extract=async()=>{
    await js(()=>{
      const s=g.sim
      move(s.players[0],s.extract)
      if(s.prisoner)move(s.prisoner,s.extract,1)
      ticks(63)
      return frame()
    })
    await confirm('debrief')
    assert.equal(await js(()=>g.sim.status),'won')
  }
  const rescue=async()=>{
    const saved=await js(()=>{
      clearArea()
      const s=g.sim,v=s.prisoner
      move(s.players[0],v,-.8)
      move(s.squads[0][0],v,.8)
      if(s.nextInteraction(0)?.action!=='vip')throw Error('Rescue not available')
      s.interact(0)
      ticks(64)
      return s.saved
    })
    assert.ok(saved)
    await extract()
  }
  await load()
  await press('solo')
  await page.selectOption('#maps','inferno')
  await press('back')
  await enter()
  assert.deepEqual(await known(),['MEX','ROU'])
  await press('gc-europe')
  assert.equal(await page.locator('.gc-mission').count(),3)
  await press('gc-world')
  await page.locator('.gc-world [data-country=MEX]').dispatchEvent('click')
  await brief('siesta')
  await press('setup')
  await confirm('setup')
  await page.keyboard.press('Escape')
  await deploy('Siesta Village')
  assert.equal(await js(()=>g.sim.intel.length),3)
  // Keyboard movement and fire reach the normal input router and simulation.
  const before=await js(()=>[g.sim.players[0].z,g.sim.players[0].ammo])
  await page.keyboard.down('w')
  await page.keyboard.down('Enter')
  await js(async()=>{for(let i=0;i<8;i++)await frame()})
  await page.keyboard.up('w')
  await page.keyboard.up('Enter')
  const after=await js(()=>[g.sim.players[0].z,g.sim.players[0].ammo])
  assert.ok(after[0]<before[0]&&after[1]<before[1],JSON.stringify({before,after}))
  await page.keyboard.press('p')
  await confirm('pause')
  await returnMap()
  assert.deepEqual(await wins(),[])
  assert.equal(await js(()=>g.choice),'inferno')
  await brief('siesta')
  await deploy('Siesta Village')
  await searchSites()
  assert.deepEqual(await wins(),[])
  await js(()=>{
    for(const u of g.sim.friendlies)u.hp=0
    ticks(2)
    return frame()
  })
  await confirm('debrief')
  assert.equal(await js(()=>g.sim.status),'lost')
  assert.deepEqual(await wins(),[])
  await press('restart')
  await searchSites()
  await extract()
  assert.deepEqual(await wins(),['siesta'])
  assert.match(await page.innerText('.gc-result'),/Bosnia and Herzegovina/)
  await returnMap()
  assert.deepEqual(await known(),['BIH','MEX','ROU'])
  assert.equal(await js(()=>g.campaign.selected),'BIH')
  await brief('first-light')
  await deploy('First Light')
  await rescue()
  await returnMap()
  assert.deepEqual(await wins(),['siesta','first-light'])
  assert.equal(await page.locator('[data-mission=first-light] .gc-complete').count(),1)
  await country('MEX')
  await brief('siesta')
  await deploy('Siesta Village')
  await searchSites()
  await extract()
  assert.equal(await page.locator('.gc-result').count(),0)
  await returnMap()
  assert.deepEqual(await known(),['BIH','MEX','ROU'])
  assert.deepEqual(await wins(),['siesta','first-light'])
  await country('ROU')
  await brief('cinder-lane')
  await deploy('Cinder Lane')
  await rescue()
  await returnMap()
  await brief('cinder-inferno')
  await deploy('Cinder Lane: Inferno')
  // Keep the opposing force outside the city while the simulation
  // counts a continuous friendly hold. Only the game can declare victory.
  await js(()=>{
    const s=g.sim,zone=s.map.battlefield.territory
    for(let i=0;i<(zone.hold+2)*30&&s.status==='live';i++){
      for(const u of s.units)if(u.side===2&&u.battle)move(u,zone,0,-zone.radius-18)
      move(s.players[0],zone)
      s.step(1/30)
    }
    return frame()
  })
  await confirm('debrief')
  assert.equal(await js(()=>g.sim.territory.reason),'hold')
  await returnMap()
  const previous=['siesta','first-light','cinder-lane','cinder-inferno']
  assert.deepEqual(await wins(),previous)
  assert.deepEqual(await known(),['BIH','MEX','ROU'])
  await brief('cinder-story')
  assert.equal(await page.locator('#op-index').count(),0)
  await deploy('Cinder Lane · Night Register')
  const recoveredIntel=()=>js(()=>g.sim.notebook.filter(e=>e.kind==='Required intelligence').map(e=>e.text))
  assert.deepEqual(await recoveredIntel(),[])
  await js(()=>{
    const s=g.sim,goal=s.operation.stages[0].goals[0]
    move(s.players[0],goal)
    s.interact(0)
    ticks(66)
  })
  assert.ok(await js(()=>g.sim.notebook.some(e=>e.radio==='recovered')&&g.sim.status==='live'))
  assert.match((await recoveredIntel())[0],/rifles.+ammunition seized from the resistance/i)
  assert.deepEqual(await wins(),previous)
  await extract()
  assert.match(await page.innerText('.gc-result'),/Bulgaria/)
  assert.deepEqual(await wins(),[...previous,'cinder-story'])
  await press('notebook')
  await page.keyboard.press('Escape')
  await confirm('debrief')
  await returnMap()
  assert.deepEqual(await known(),['BGR','BIH','MEX','ROU'])
  assert.equal(await js(()=>g.campaign.selected),'BGR')
  await press('gc-older')
  assert.match(await page.innerText('.gc-ledger'),/Bosnia and Herzegovina/)
  await press('gc-newer')
  assert.match(await page.innerText('.gc-ledger'),/Bulgaria/)
  await brief('inferno')
  await deploy('Ash Crossing')
  await searchSites()
  await extract()
  await returnMap()
  assert.deepEqual(await wins(),[...previous,'cinder-story','inferno'])
  assert.equal(await js(()=>g.campaign.state.reports.length),3)
  await load()
  await enter()
  assert.deepEqual(await known(),['BGR','BIH','MEX','ROU'])
  await country('ROU')
  assert.equal(await page.locator('.gc-mission .gc-complete').count(),3)
  await press('back')
  await confirm('menu')
  // Start Solo with a clean ledger. An accidental Solo award would now
  // be visible instead of being hidden by duplicate-win filtering.
  await js(()=>localStorage.removeItem('ridgeline.gazprimov.v1'))
  await load()
  await press('solo')
  assert.equal(await page.inputValue('#maps'),'0')
  await page.selectOption('#maps','siesta')
  await press('deploy')
  await searchSites()
  await extract()
  assert.deepEqual(await wins(),[])
  await press('leave')
  await confirm('menu')
  // Use the normal controller router from a clean title screen. The first
  // country reached by moving up from Siesta is Romania.
  await js(()=>{
    const pad={id:'Xbox Wireless Controller',index:0,mapping:'standard',connected:true,
      axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.tap=i=>{
      for(const down of [true,false]){
        pad.buttons[i]={pressed:down,value:+down}
        g.input.poll(.034)
      }
    }
    g.input.poll(.034)
    tap(0)
  })
  await confirm('intro')
  await page.waitForFunction(()=>g.campaign.film.track.duration>150,null,{polling:100})
  await js(()=>{tap(0);tap(12);tap(15)})
  assert.ok(await js(()=>g.campaign.film.track.paused&&g.campaign.film.track.time>=5))
  await js(()=>tap(0))
  assert.ok(await js(()=>!g.campaign.film.track.paused))
  await js(()=>tap(1))
  await confirm('campaign')
  await js(()=>{tap(12);tap(0)})
  assert.equal(await js(()=>document.activeElement.dataset.mission),'cinder-story')
  await js(()=>tap(0))
  await confirm('brief')
  assert.equal(await js(()=>g.briefMap.name),'Cinder Lane · Night Register')
  await js(()=>tap(1))
  await confirm('campaign')
  await js(()=>tap(1))
  await confirm('menu')
  // A browser that blocks storage should still be able to advance the
  // campaign in this session, with an explicit warning about persistence.
  await load()
  await js(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Denied','SecurityError')}}))
  await enter()
  await brief('siesta')
  await deploy('Siesta Village')
  await searchSites()
  await extract()
  assert.match(await page.innerText('#notice'),/Progress will last for this session/)
  await returnMap()
  assert.deepEqual(await known(),['BIH','MEX','ROU'])
  assert.deepEqual(errors,[])
  console.log('Campaign objectives, failure, replay, reload, notebook, Solo isolation and gamepad navigation passed.')
}finally{await browser.close()}
