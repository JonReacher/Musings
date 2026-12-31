// Build with npm run build:qa. Fixed clocks, real controls, separate Chromium
// profiles and the ordered lobby transport. See network-live.mjs for WebRTC.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {lobbyPeers} from './lobby-peers.mjs'
import mission from './fixtures/story.json' with {type:'json'}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage']})
const {peer,button,wait,launch,exchange,errors}=lobbyPeers(browser,mission,{assetQuality:'high',radioCaptions:true})
const press=(page,key)=>page.keyboard.press(key)
const screen=page=>page.evaluate(()=>game.screen)
const book=page=>page.evaluate(()=>game.sim.notebook)
async function solo(){
  const p=await peer(true)
  await p.evaluate(()=>{game.net.destroy();game.net=null;game.show('menu')})
  await button(p,'solo')
  await p.locator('#maps').selectOption('1')
  assert.doesNotMatch(await p.locator('#screen').innerText(),/carbon copy|bonus|control zone/i)
  await button(p,'deploy')
  await p.evaluate(async()=>{
    game.input.yaw=0
    await game.update(1/30,1/30)
  })
  assert.match(await p.locator('#radio-caption').innerText(),/designated intelligence/i)
  await press(p,'Tab')
  assert.equal(await screen(p),'map')
  assert.equal(await p.locator('.tm-rail,[data-do=map-goal]').count(),0)
  await press(p,'Tab')
  const advance=async(frames,walk=false)=>{
    if(walk)await p.keyboard.down('w')
    await p.evaluate(n=>{
      const s=game.sim
      for(let i=0;i<n;i++){
        s.inputs[0]=game.input.sample(1/30)
        s.step(1/30)
      }
    },frames)
    if(walk)await p.keyboard.up('w')
  }
  await p.keyboard.down('q')
  const label=await p.evaluate(()=>{
    const wheel=game.radial
    const g=game.sim.operation.stages[0].goals[0]
    wheel.target={x:g.x,z:g.z}
    wheel.paint()
    return wheel.center.querySelector('.rw-position b').textContent
  })
  assert.match(label,/^Target/)
  await p.keyboard.up('q')
  await p.evaluate(()=>game.radial.close())
  await advance(60,true)
  assert.equal((await book(p)).length,2)
  await press(p,'e')
  await advance(31)
  assert.equal((await book(p)).at(-1).title,'Carbon copy')
  await press(p,'p')
  await press(p,'ArrowDown')
  await press(p,'Enter')
  assert.equal(await screen(p),'notebook')
  assert.match(await p.locator('article').innerText(),/Carbon copy/i)
  assert.doesNotMatch(await p.locator('#screen').innerText(),/civilian driver/)
  await press(p,'Enter')
  // An independent territorial alert can arrive before the carbon copy.
  if((await book(p)).at(-2).radio==='request'){
    assert.match(await p.locator('article').innerText(),/Call for assistance/i)
    await press(p,'Enter')
  }
  assert.match(await p.locator('article').innerText(),/Local orders/i)
  await press(p,'Escape')
  await press(p,'Escape')
  await advance(60,true)
  await press(p,'e')
  await advance(62)
  assert.equal(await p.evaluate(()=>game.sim.operation.stage),1)
  await advance(130)
  assert.ok(await p.evaluate(()=>game.sim.territory.outcome&&game.sim.status==='live'))
  // Test the real mapped Menu, D-pad, A and B paths, including local paging.
  await p.evaluate(()=>{
    const pad={index:0,id:'Xbox Wireless Controller',mapping:'standard',connected:true,axes:[0,0,0,0]}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    function poll(n){
      pad.buttons=Array.from({length:17},(_,i)=>({pressed:n===i,value:+(n===i)}))
      game.input.poll(.02)
    }
    window.tap=n=>{poll(n);poll(-1)}
    poll(-1);tap(9);tap(13);tap(0)
  })
  assert.equal(await screen(p),'notebook')
  const index=await p.evaluate(()=>game.entryIndex)
  await p.evaluate(()=>tap(0))
  assert.equal(await p.evaluate(()=>game.entryIndex),index-1)
  for(const width of [360,1280]){
    await p.setViewportSize({width,height:720})
    assert.ok(await p.evaluate(()=>document.querySelector('#screen').scrollWidth<=innerWidth+1))
  }
  if(process.env.STORY_CAPTURE)await p.screenshot({path:process.env.STORY_CAPTURE})
  await p.evaluate(()=>{tap(1);tap(1)})
  assert.equal(await screen(p),'game')
  await advance(420,true)
  await advance(63)
  assert.equal(await p.evaluate(()=>game.sim.status),'won')
  await p.evaluate(()=>game.update(.01,.01))
  assert.match(await p.locator('#screen').innerText(),/operation complete/i)
  await button(p,'notebook')
  await press(p,'Escape')
  assert.equal(await screen(p),'debrief')
  console.log('Solo field, notebook, extraction and debrief passed.',await p.evaluate(()=>({
    actors:game.sim.units.length,heap:performance.memory?.usedJSHeapSize,elapsed:game.sim.time})))
  await p.close()
}

async function connect(a,b){
  await exchange(a,b)
  assert.doesNotMatch(await b.locator('.net-tip').innerText(),/carbon copy|superiority/i)
  await launch(a,b)
}
async function cooperative(){
  const [a,b]=await Promise.all([peer(true),peer(false)])
  await a.locator('#net-map').selectOption('1')
  await connect(a,b)
  let partner=b
  async function compare(){
    const state=()=>[game.sim.operation.seed,game.sim.operation.stages[0].goals.map(g=>[g.x,g.z,g.done]),
      game.sim.territory.outcome,game.sim.notebook,game.sim.status]
    assert.deepEqual(await partner.evaluate(state),await a.evaluate(state))
  }
  await compare()
  // Hold each remote input for six fixed ticks, inside the host's timeout.
  // Both leaders traverse the road on foot. No actor or goal is repositioned.
  async function move(batches,x,z,alpha=0){
    for(let j=0;j<batches;j++){
      if(x||z)await partner.evaluate(([x,z])=>game.net.step(1/30,{...game.sim.inputs[1],x,z,yaw:0}),[x,z])
      if(x||z)await a.waitForFunction(()=>game.net.queue.length,{},{polling:5})
      await a.evaluate(forward=>{
        for(let i=0;i<6;i++)game.net.step(1/30,{...game.sim.inputs[0],z:forward,yaw:0})
        game.sim.events.length=0
      },alpha)
    }
    const time=await a.evaluate(()=>{game.net.sendState();return game.sim.time})
    await partner.waitForFunction(t=>game.sim.time>=t-.01,time,{polling:10})
  }
  await move(15,1,0,1)
  await move(20,0,1)
  await press(b,'e')
  await wait(a,()=>game.sim.operation.stages[0].goals[0].side===1)
  await move(17,0,0)
  await compare()
  assert.equal(await a.evaluate(()=>game.sim.operation.stage),1)
  assert.equal((await book(b)).filter(e=>e.kind==='Required intelligence').length,1)
  assert.ok(!(await book(b)).some(e=>e.title==='Carbon copy'))
  assert.ok(await a.evaluate(()=>game.sim.territory.outcome&&game.sim.status==='live'))
  await a.evaluate(()=>endpoint.close())
  await b.evaluate(()=>endpoint.close())
  await wait(a,()=>game.net.suspended)
  partner=await peer(false)
  await connect(a,partner)
  await compare()
  assert.equal(await partner.evaluate(()=>game.sound.nextNote),(await book(a)).length)
  await move(75,0,0,1)
  await move(12,0,0)
  assert.equal(await a.evaluate(()=>game.sim.status),'live','Bravo still outside')
  await move(69,0,1)
  await move(12,0,0)
  assert.equal(await a.evaluate(()=>game.sim.status),'won')
  await compare()
  console.log('Two-profile deployment, Bravo recovery, fresh guest rejoin and joint extraction passed.')
}
try{
  if(!process.argv.includes('--coop'))await solo()
  if(!process.argv.includes('--solo'))await cooperative()
  assert.deepEqual(errors,[])
}finally{
  await browser.close()
}
