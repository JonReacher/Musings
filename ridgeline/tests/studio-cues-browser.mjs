// Run after npm run build:qa. Use real game ticks, input, Inferno and
// Web Audio. Only the animation clock is under test control.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {readMission,exportMission} from '../../ghost-studio/src/files.js'

const map=emptyMap()
map.name='Foundry'
Object.assign(map.items[0],{x:0,z:9})
Object.assign(map.items[1],{x:6,z:9})
map.items.push(item('crate',-4,0))
map.studioEffects={version:1,cues:[
  {id:'environment.structure',mode:'attached',item:4,height:1},
  {id:'environment.dust',mode:'area',x:3,z:-4,count:2,spread:2},
  {id:'environment.smoke',mode:'path',x:-3,z:-8,to:{x:3,z:-8},count:3},
  {id:'combat.round',mode:'direction',direction:90,distance:8,x:-4,z:-1,height:1.6,material:'metal'},
  {id:'audio.cannon',mode:'global'},
  {id:'environment.flare',mode:'point',x:1,z:2,time:'night',trigger:{kind:'enter',radius:10}},
  {id:'combat.blast',mode:'point',x:0,z:1,time:'day'},
  {id:'environment.wreck',mode:'point',x:0,z:1,disabled:true}
]}
const source=JSON.parse(exportMission(readMission(JSON.stringify(map))))
const fixture=fileURLToPath(new URL('fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:800,height:450}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))})
  await page.addInitScript(()=>{
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',adaptive:false,mute:false}))
    window.requestAnimationFrame=()=>0
  })
  await page.route('https://foundry.test/**',route=>route.fulfill({path:fixture,contentType:'text/html'}))
  await page.goto('https://foundry.test/')
  await page.mouse.click(5,5)
  await page.evaluate(async map=>{
    window.g=testGame
    g.input.unlocked=true
    g.sound.start()
    await g.sound.ctx.resume()
    window.deploy=night=>g.start(map,0,false,'regular',[g.squad],night)
    deploy(true)
  },source)
  const tick=()=>page.evaluate(async()=>{
    await g.update(1/30,1/30)
    const {view,sim,sound,cuePlayer}=g,{sites}=view.inferno.environment.local
    return {
      played:cuePlayer.played,sites:sites.map(s=>s.kind),
      fire:sites.find(s=>s.kind==='structure')?.x,
      smoke:sites.filter(s=>s.kind==='smoke').map(s=>s.x),
      tracer:view.effects.hits.get(0,view.feedbackTime)?.end.x,
      blast:view.effects.bursts.count,cannon:sound.samples.has('audio.cannon'),
      particles:view.effects.cloud.geometry.instanceCount,
      aiSmoke:sim.world.smoke.length,z:sim.players[0].z
    }
  })
  const night=await tick()
  assert.equal(night.played,9)
  assert.equal(night.fire,-4)
  assert.deepEqual(night.smoke,[-3,0,3])
  assert.equal(night.tracer,4)
  assert(night.particles>0&&night.cannon)
  assert.equal(night.aiSmoke,0)
  assert.equal(night.blast,0)
  assert.deepEqual(night.sites,['structure','dust','dust','smoke','smoke','smoke','flare'])
  await page.keyboard.down('w')
  const moved=await page.evaluate(async()=>{
    for(let i=0;i<3;i++)await g.update(.1,.1)
    return g.sim.players[0].z
  })
  await page.keyboard.up('w')
  assert(moved<night.z-.3)
  const fresh=await page.evaluate(()=>{
    g.restart()
    return [g.cuePlayer.played,g.view.inferno.environment.local.sites.length,g.view.effects.rounds.count]
  })
  assert.deepEqual(fresh,[0,0,0])
  assert.equal((await tick()).played,9)
  await page.evaluate(()=>deploy(false))
  const day=await tick()
  assert.equal(day.blast,1)
  assert(!day.sites.includes('flare'))
  assert(await page.evaluate(()=>{g.leave();return !g.cuePlayer&&!g.sim&&g.screen==='menu'}))
  assert.deepEqual(errors,[])
  console.log('Studio export passed six placement modes, night/day, audio, movement, restart and cleanup.')
}finally{await browser.close()}
