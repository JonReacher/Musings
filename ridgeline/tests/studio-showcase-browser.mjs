// Run after npm run build:qa. Default is native CPU, --gpu exercises WebGL
// at reduced resolution for SwiftShader. Set FX_SHOTS for PNG captures.
import assert from 'node:assert/strict'
import {mkdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {readMission,exportMission} from '../../ghost-studio/src/files.js'
import {checkMission} from '../src/world.js'

const backend=process.argv.includes('--gpu')?'gpu':'cpu'
const gpu=backend==='gpu'
const viewport=gpu?{width:640,height:360}:{width:1280,height:720}
const profile={backend,quality:gpu?'low':'native',assetQuality:gpu?'basic':'high'}
const shots=process.env.FX_SHOTS
const poses={
  'ember-square':[0,3,49,0,3,26],
  'white-quay':[0,3,43,0,2,19],
  'last-bell':[0,3,38,0,2,10]
}
const levels=Object.keys(poses).filter(id=>!process.env.FX_MAP||id===process.env.FX_MAP)
assert(levels.length,'No matching showcase map')
const maps=await Promise.all(levels.map(async id=>{
  const text=await readFile(new URL('../../ghost-studio/examples/inferno/'+id+'.json',import.meta.url),'utf8')
  return checkMission(JSON.parse(exportMission(readMission(text))))
}))
if(shots)await mkdir(shots,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport})
  page.setDefaultTimeout(90000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))})
  await page.addInitScript(({profile,maps})=>{
    localStorage['ridgeline.options']=JSON.stringify({...profile,
      adaptive:false,mute:false,volume:72,weaponVolume:100})
    localStorage['ridgeline.maps']=JSON.stringify(maps)
    window.requestAnimationFrame=()=>0
  },{profile,maps})
  const path=fileURLToPath(new URL('fixture.html',import.meta.url))
  await page.route('https://showcase.test/**',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://showcase.test/',{timeout:90000})
  await page.addScriptTag({path:fileURLToPath(new URL('../../ghost-studio/headless/inspect-page.js',import.meta.url))})
  const step=ticks=>page.evaluate(async n=>{
    await testGame.update(n/30,n/30)
    const {sim,view,sound,cuePlayer}=testGame
    const player=sim.players[0]
    return {status:sim.status,time:sim.time,x:player.x,z:player.z,
      cpu:!!view.renderer.software,triangles:view.renderer.info.render.triangles,
      played:cuePlayer.played,sites:view.inferno.environment.local.sites.map(s=>s.kind),
      triggered:cuePlayer.watching.filter(row=>row.attempts).map(row=>row.cue.id),
      traces:view.effects.traces.geometry.instanceCount,
      particles:view.effects.cloud.geometry.instanceCount,
      voices:sound.voices.size,audio:[...sound.samples.keys()],
      passes:[...sound.battle.machines.voices.keys()],
      impact:sim.battlefield?.stats.impacts,shots:sim.battlefield?.stats.shots}
  },ticks)
  for(const [index,id] of levels.entries()){
    await page.locator('[data-do="solo"]').first().click()
    await page.selectOption('#maps',String(index+1))
    await page.evaluate(()=>{testGame.input.unlocked=true})
    await page.locator('[data-do="deploy"]').first().click()
    const deployment=await page.evaluate(async()=>{
      const g=testGame
      if(!g.sim)throw Error('Deployment failed')
      await g.sound.ctx.resume()
      g.input.yaw=0
      g.input.pitch=.015
      return [g.sim.map.name,g.sim.night,g.sound.ctx.state,g.sim.players[0].z,g.view.quality,g.view.env.assetQuality]
    })
    assert.deepEqual(deployment.slice(0,3),[maps[index].name,maps[index].environment.time==='night','running'])
    assert.deepEqual(deployment.slice(4),[profile.quality,profile.assetQuality])
    console.log(id,'deployed',profile)
    await page.waitForFunction('inspection.ready',null,{polling:40})
    await page.keyboard.down('w')
    const initial=await step(1)
    for(let i=0;i<3;i++)await step(6)
    await step(id==='last-bell'?4:6)
    await page.keyboard.up('w')
    // Catch the second eastbound tracer in flight at Last Bell. Sample
    // 30 Hz from immediately before the shot through the observer frame.
    if(id==='last-bell')await step(1)
    const active=await step(id==='last-bell'?1:6)
    assert.equal(active.status,'live')
    assert(active.z<deployment[3]-.5,'Forward input did not move the leader')
    assert.equal(active.cpu,backend==='cpu')
    assert(active.triangles>0&&active.played>initial.played)
    let current=active
    if(id==='ember-square'){
      // First salvo is announced at 3 s and impacts 700 ms later.
      for(let i=0;i<7;i++)await step(11)
      current=await step(5)
      assert.equal(current.sites.filter(k=>k==='structure').length,2)
      assert(current.shots.every(count=>count>0))
      assert(current.impact.mortar>0&&current.triggered.includes('environment.power'))
      assert(current.audio.includes('audio.mortar'))
    }else if(id==='white-quay'){
      for(let i=0;i<5;i++)await step(12)
      current=await step(5)
      assert.equal(current.sites.filter(k=>k==='smoke').length,5)
      assert(current.passes.includes('tracks')&&current.passes.includes('flyover'))
    }else{
      assert(current.traces>0)
      assert(current.audio.includes('audio.echo'))
    }
    console.log(id,backend,{initial:initial.played,active:active.played,...current})
    if(shots){
      await page.screenshot({path:join(shots,id+'-'+backend+'.png')})
      if(backend==='cpu'){
        const download=page.waitForEvent('download')
        await page.evaluate(pose=>inspection.capture({name:'street',pose}),poses[id])
        await (await download).saveAs(join(shots,id+'.png'))
      }
    }
    assert.equal(current.status,'live')
    assert.equal(current.cpu,backend==='cpu')
    assert.deepEqual(errors,[])
    assert(await page.evaluate(()=>{
      const g=testGame
      g.leave()
      return !g.cuePlayer&&!g.sim&&!g.view.env&&g.screen==='menu'
    }))
  }
}finally{await browser.close()}
