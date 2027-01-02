// Compare actual WebGL pixels with an arriving actor in and out of the
// draw, at the same tick, looking directly at its entry. A visible squad
// member is the positive control. Also look through binoculars at the
// two support routes, with only an antenna showing or the whole tank hidden.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {at,checkMission} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {exposed} from '../src/forces/access.js'
import slate from '../../ghost-studio/examples/forces/slate-junction.json' with {type:'json'}
import {DEFAULT_SQUAD} from '../src/kits.js'
import {pressureTrial} from './force-pressure.mjs'

const {map,kits,seed}=pressureTrial(false)
Object.assign(at(map,'alpha'),{x:-165,z:106})
Object.assign(at(map,'bravo'),{x:70,z:122})
checkMission(map)
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
  await page.route('https://ridgeline.test/',r=>r.fulfill({path:fileURLToPath(new URL('fixture.html',import.meta.url)),contentType:'text/html'}))
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0})
  await page.goto('https://ridgeline.test/')
  for(const [side,mission] of [[0,map],[1,map],[0,slate]]){
    await page.evaluate(({map,side,squads,seed})=>{
      const g=testGame
      Object.assign(g.settings,{backend:'gpu',quality:'enhanced',adaptive:false,assetQuality:'high',motion:false,mute:true})
      g.input.unlocked=true
      g.start(map,side,true,'regular',squads,false,{index:0,seed})
      if(g.view.renderer.software)throw Error('WebGL 2 unavailable')
    },{map:mission,side,squads:[kits,DEFAULT_SQUAD],seed})
    await page.waitForFunction(()=>{
      const env=testGame.view.env
      return env.surface.userData.ready&&env.uniforms.fieldAtlas.value.userData.ready&&
        env.sky.material.uniforms.skyMap.value.image?.width&&env.terrain.material.uniforms.ground.value.image?.width
    },null,{polling:50})
    const samples=await page.evaluate(({side,support})=>{
      const {sim:s,view:v}=testGame,p=s.players[side],gl=v.renderer.getContext()
      const read=()=>{
        const {width:w,height:h}=v.canvas,data=new Uint32Array(w*h)
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(data.buffer))
        if(gl.getError())throw Error('WebGL read failed')
        return data
      }
      function difference(a,b){
        let n=0
        for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++
        return n
      }
      function compare(u,tank=false){
        if(!p.hp||u.waiting)throw Error('Invalid observation')
        const dx=u.x-p.x,dz=u.z-p.z,distance=Math.hypot(dx,dz)
        const yaw=Math.atan2(dx,-dz),pitch=Math.atan2(s.world.height(u.x,u.z)-s.world.height(p.x,p.z)+(tank?1.8:-.6),distance)
        const draw=()=>v.render(0,{...s.inputs[side],yaw,pitch,fire:false})
        v.remember()
        draw()
        draw()
        if(!tank&&!v.people[u.id].root.visible)throw Error('Entry outside camera frustum')
        const live=read()
        if(tank)u.active=false
        else u.waiting=true
        draw()
        const hidden=read()
        if(tank)u.active=true
        else u.waiting=false
        draw()
        return {id:u.id,source:u.source,distance:Math.round(distance),changed:difference(live,hidden),repeat:difference(live,read())}
      }
      if(support){
        p.zoom=8
        return [
          [0,29.15334,170.70006,true], [1,-54.36248,-85.82875,true],
          [0,78.36684,65.11222,false], [1,-92.05354,-169.81534,false]
        ].map(([index,x,z,seen])=>{
          Object.assign(p,{x,z})
          return {index,x,z,seen,...compare(s.battlefield.vehicles[index],true)}
        })
      }
      const control=compare(s.friendlies.find(u=>u.side===side&&u!==p))
      const arrivals=[]
      for(let i=0;i<225;i++){
        const waiting=s.units.filter(u=>u.force?.spec.id===(side?'bridge':'green')&&u.waiting)
        s.inputs[0].fire=i===6
        s.inputs[0].pitch=i===6?.65:0
        s.step(1/30)
        s.events.length=0
        for(const u of waiting)if(!u.waiting)arrivals.push(compare(u))
        if(arrivals.length===2)break
      }
      return {side,control,arrivals}
    },{side,support:mission===slate})
    console.log(JSON.stringify(samples))
    if(mission===slate){
      const sim=new Mission(slate)
      for(const obs of samples){
        const v=sim.battlefield.vehicles[obs.index]
        Object.assign(sim.players[0],{x:obs.x,z:obs.z})
        assert.equal(exposed(sim,v.from,v.pool.spec.clearance,v.kind,v.yaw),obs.seen)
        assert.equal(obs.repeat,0)
        assert.equal(obs.changed>0,obs.seen)
      }
      continue
    }
    assert(samples.control.changed>100)
    assert.equal(samples.control.repeat,0)
    assert.equal(samples.arrivals.length,2)
    for(const a of samples.arrivals){
      assert.equal(a.repeat,0)
      assert.equal(a.changed,0)
    }
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
