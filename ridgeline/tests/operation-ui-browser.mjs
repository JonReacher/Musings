// Run after node build.mjs --qa. The first action releases one enemy and
// changes visibility. The solo reserves stay off the co-op roster.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {createOperation,createStage,createGoal,createPost,zone} from '../src/operation-plan.js'
import {configureOperations} from '../src/editor-state.js'

const map=emptyMap()
map.items.push(item('truck',5,30),item('cabin',-23,20))
map.roads.push([{x:-8,z:63},{x:-8,z:6},{x:0,z:-24}])
const op=createOperation(map)
const goal=(kind,name,x,z,extra={})=>({...createGoal(map,kind),name,at:zone({x,z}),...extra})
const stage=(name,visibility,...goals)=>({...createStage(map),name,visibility,goals})
op.stages=[
  {...stage('Seize the radio station',0,
    goal('search','Scan the operations log',-9,56,{seconds:2}),
    goal('secure','Clear the main approach',-10,24),
    goal('disable','Disable their transport',-1,30,{optional:true}),
    goal('defend','Keep the road open',-15,36,{optional:true,after:3})),mode:'any'},
  stage('Hold out through the fog',25,goal('survive','Survive the counterattack',-9,28,{seconds:6})),
  stage('Withdrawal',0,goal('extract','Return to the pickup site',-9,38))
]
op.posts=[{...createPost({x:-10,z:4,r:0}),stage:2}]
Object.assign(op,{support:2,rally:zone({x:-7,z:48}),level:'scout',recovery:0,jitter:0,limit:360,exit:zone({x:-9,z:38})})
configureOperations(map,[op],{index:1,seed:83})
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-accelerated-2d-canvas','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  for(const path of ['wasm','js','gpu']){
    const viewport=path==='wasm'?{width:1280,height:720}:{width:800,height:450}
    const errors=[],page=await browser.newPage({viewport})
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.route('https://operations.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
    await page.addInitScript(path=>{
      window.requestAnimationFrame=()=>0
      if(path==='js')window.WebAssembly=undefined
    },path)
    await page.goto('https://operations.test/')
    await page.evaluate(({map,path})=>{
      const g=window.g=testGame
      g.input.unlocked=true
      Object.assign(g.settings,{backend:path==='gpu'?'gpu':'cpu',quality:'native',adaptive:false,motion:false,mute:true})
      g.start(map,0,true)
      const v=window.v=g.view,s=window.s=g.sim
      g.input.yaw=0;g.input.pitch=-.055
      window.draw=()=>v.render(0,g.input.sample(0))
      window.step=n=>{for(let i=0;i<n;i++)s.step(1/30)}
      window.reserves=s.units.filter(u=>u.waiting)
      const c=g.hud.ctx,fill=c.fillText.bind(c),labels=[]
      c.fillText=(text,...args)=>{labels.push(text);fill(text,...args)}
      window.hud=()=>{labels.length=0;g.hud.draw(0);return labels.join('|')}
      window.frameHash=()=>{
        draw()
        const r=v.renderer,{width:w,height:h}=v.canvas
        let pixels=r.rgb
        if(!r.software){
          const gl=r.getContext()
          pixels=new Uint32Array(w*h)
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
          if(gl.getError())throw Error('WebGL error')
        }
        let hash=0
        for(let i=0;i<pixels.length;i++)hash=(Math.imul(hash,31)+pixels[i])|0
        return hash
      }
    },{map,path})
    await page.waitForFunction('v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&v.env.cover.pines.material.uniforms.map.value.image?.width&&v.env.sky.material.uniforms.skyMap.value.image?.width',null,{polling:50})
    const start=await page.evaluate(()=>{
      draw();draw()
      const text=hud()
      g.toggleMap();g.mapUI.frame(.1)
      const m=g.mapUI,screen=document.querySelector('#screen'),goals=m.goals.innerText
      const boxes=m.chart.goalLabels
      const clear=boxes.every((b,i)=>boxes.slice(0,i).every(a=>
        Math.abs(a.x-b.x)>=a.half+b.half||Math.abs(a.y-b.y)>=a.high+b.high))
      const visible=screen.scrollWidth<=innerWidth&&screen.scrollHeight<=innerHeight
      m.goals.querySelector('[data-goal="1"]').click()
      const zoom=m.zoom,point=m.cursor
      g.toggleMap();g.input.yaw=0;g.input.pitch=-.055
      return {text,goals,clear,visible,zoom,point,count:boxes.length,units:reserves.length,
        hidden:reserves.every(u=>!v.people[u.id].root.visible&&v.people[u.id].shadowSlot===-1),
        path:v.renderer.software?v.renderer.fast?'wasm':'js':'gpu'}
    })
    assert.equal(start.path,path)
    assert(start.hidden&&start.units===1)
    assert(start.clear&&start.visible&&start.count===5)
    assert(start.zoom>1&&start.point.x===-10&&start.point.z===24)
    assert.match(start.goals,/Bonus.*After C/s)
    assert.match(start.text,/STAGE 1 \/ 3.*06:00 LEFT.*ANY ONE.*AFTER C/)
    assert.match(start.text,/VEGA.*PIKE/)
    assert.doesNotMatch(start.text,/PRISONER|KILLED IN ACTION|RESERVE · STAGE|PAIR [12]/)
    assert.match(await page.evaluate('s.interact(0);step(30);hud()'),/YOU · 1S/)
    const result=await page.evaluate(()=>{
      g.toggleMap();g.mapUI.frame(.1)
      const group=()=>[0,1,2].map(i=>document.querySelector('.tm-groups [data-group="'+i+'"]').lastElementChild.textContent)
      const before=group()
      step(30);g.mapUI.frame(.1)
      const after=group()
      g.toggleMap();g.input.yaw=0;g.input.pitch=-.055;draw()
      const scene=v.env,target=v.resolve,fog=frameHash()
      s.operation.visibility=0
      const clear=frameHash()
      s.operation.visibility=25
      const repeat=frameHash()
      return {before,after,fog,clear,repeat,same:v.env===scene&&v.resolve===target,text:hud(),
        visible:s.friendlies.length===6&&reserves.every(u=>!u.waiting)&&
          reserves.some(u=>u.role==='guard'&&v.people[u.id].root.visible&&v.people[u.id].shadowSlot>=0)}
    })
    assert(result.visible&&result.same)
    assert.deepEqual(result.before,['Both','Vega','Pike'])
    assert.deepEqual(result.after,result.before)
    assert.match(result.text,/STAGE 2 \/ 3.*SURVIVE ANYWHERE/)
    assert.doesNotMatch(result.text,/RESERVE · STAGE/)
    assert.notEqual(result.fog,result.clear)
    assert.equal(result.fog,result.repeat)
    const exit=await page.evaluate(()=>{
      step(180)
      Object.assign(s.players[0],{x:s.extract.x,z:s.extract.z})
      step(20);draw()
      const field=hud()
      g.toggleMap();g.mapUI.frame(.1)
      return {field,air:v.env.air,text:g.mapUI.goals.innerText}
    })
    assert.equal(exit.air,null)
    assert.match(exit.field,/STAGE 3 \/ 3.*1\/2 IN ZONE/)
    assert.match(exit.text,/1\/2 in zone/)
    assert.deepEqual(errors,[])
    await page.close()
    console.log(path+' passed operation HUD, map, reserve, weather and extraction checks')
  }
}finally{await browser.close()}
