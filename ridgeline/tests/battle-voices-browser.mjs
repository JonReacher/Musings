// Exercise the actual standalone banks, caption slot and radio interruption.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {infernoMap} from '../src/inferno/map.js'
import shouts from '../assets/shouts.json' with {type:'json'}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:960,height:540}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',
      voice:true,radioVolume:76,radioCaptions:true,weaponVolume:0}))
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  assert.deepEqual(errors,[])
  assert(await page.evaluate(()=>typeof testGame.sound.line==='function'))
  await page.keyboard.press('KeyW')
  await page.waitForFunction(()=>testGame.sound.audible&&testGame.sound.buffers.radio&&testGame.sound.shouts,
    null,{polling:50})
  const map=emptyMap()
  map.items.push(item('guard',4,0))
  const first=await page.evaluate(map=>{
    window.g=testGame
    g.start(map)
    window.s=g.sound
    const sim=g.sim,p=sim.players[0]
    window.guard=sim.guards[0]
    Object.assign(p,{x:0,z:0,yaw:0})
    window.calls=[]
    const line=s.line.bind(s)
    s.line=(offset,length,gain,options)=>{
      const source=line(offset,length,gain,options)
      if(!source)throw Error('missing battle voice')
      calls.push({offset,length,options,source})
      return source
    }
    const caption=document.getElementById('radio-caption')
    window.say=()=>[caption.hidden,caption.firstElementChild.textContent,caption.lastElementChild.textContent]
    s.updateRadio([{type:'shot',id:guard.id}],1)
    const {offset,length,options,source}=calls[0],b=source.buffer
    const peaks={}
    const pcm=b.getChannelData(0)
    for(const [id,[at,t]] of Object.entries(s.shouts)){
      const end=Math.round((at+t)*b.sampleRate)
      if(end>pcm.length)throw Error('Truncated take '+id)
      let peak=0
      for(let j=Math.round(at*b.sampleRate);j<end;j++)peak=Math.max(peak,Math.abs(pcm[j]))
      peaks[id]=peak
    }
    return {offset,length,options,peaks,caption:say(),radio:b===s.buffers.radio}
  },map)
  assert(!first.radio)
  assert.deepEqual(Object.keys(first.peaks).sort(),Object.keys(shouts).sort())
  assert(Object.values(first.peaks).every(v=>v>.15&&v<1))
  assert.deepEqual(first.caption,[false,'Enemy',shouts['enemy.engage'][2]])
  assert.equal(first.options.pan,1)
  assert.equal(first.options.shout,'enemy.engage')
  assert.deepEqual([first.offset,first.length],shouts['enemy.engage'].slice(0,2))
  // A local order retains its normal timing even during world speech.
  const order=await page.evaluate(async()=>{
    const stopped=new Promise(resolve=>calls[0].source.addEventListener('ended',()=>resolve(true),{once:true}))
    g.sim.order(0,0,'hold')
    s.updateRadio(g.sim.events.splice(0),1.05)
    s.updateRadio([],1.25)
    const active=s.speaker?.buffer===s.buffers.radio
    const ended=await Promise.race([stopped,new Promise(resolve=>setTimeout(()=>resolve(false),450))])
    return {active,ended,caption:say()}
  })
  assert(order.active&&order.ended)
  assert.deepEqual(order.caption,[false,'Vega','Holding.'])
  const field=await page.evaluate(map=>{
    g.start(map)
    const b=g.sim.battlefield,a=b.teams[0].find(u=>u.hp),p=g.sim.players[0]
    Object.assign(a,{x:p.x-3,z:p.z})
    p.yaw=0
    const shout={type:'shot',id:a.id}
    s.updateRadio([shout],5)
    const ranger=say(),options=calls.at(-1).options
    s.updateRadio([{type:'battle',event:'infantry.wave',f:0,x:a.x,z:a.z}],9)
    const radio=say(),net=calls.at(-1).source.buffer===s.buffers.radio
    g.pause()
    const paused=say()[0]
    g.resume()
    g.settings.mute=true;s.set()
    s.updateRadio([shout],15)
    const muted=say()
    g.settings.radioBrief=true
    s.updateRadio([shout],34)
    return {ranger,options,radio,net,paused,muted,brief:say()[0],count:calls.length}
  },infernoMap())
  assert.deepEqual(field.ranger,[false,'Ranger',shouts['friendly.engage'][2]])
  assert.equal(field.options.pan,-1)
  assert.equal(field.options.shout,'friendly.engage')
  assert.equal(field.radio[1],'Rangers · Radio')
  assert(field.net&&field.paused&&field.brief)
  assert.deepEqual(field.muted,field.ranger)
  assert.equal(field.count,3)
  assert.deepEqual(errors,[])
  console.log('8 decoded shouts, live left/right sources with weapon volume zero, command priority, Ranger radio, mute and urgent-only captions passed.')
}finally{await browser.close()}
