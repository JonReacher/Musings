// The actual standalone client, embedded bank, command path and Web Audio graph.
import assert from 'node:assert/strict'
import {readFile,mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap} from '../src/world.js'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',voice:true}))
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  await page.keyboard.press('KeyW')
  await page.waitForFunction(()=>testGame.sound.audible&&!!testGame.sound.buffers.radio,null,{polling:50})
  const cues=JSON.parse(await readFile(new URL('../assets/radio-cues.json',import.meta.url)))
  const mix=await page.evaluate(cues=>{
    const b=testGame.sound.buffers.radio,pcm=b.getChannelData(0)
    let lines=0,peak=0,worst=0,head=Infinity
    for(const bank of Object.values(cues))for(const [t,length] of Object.values(bank)){
      const i=Math.round(t*b.sampleRate/1000),end=i+Math.round(length*b.sampleRate/1000)
      if(end>=pcm.length)throw Error('Missing recording at '+t)
      let p=0
      for(let j=i;j<end;j++)p=Math.max(p,Math.abs(pcm[j]))
      for(let j=end+300;j<end+900;j++)worst=Math.max(worst,Math.abs(pcm[j]))
      head=Math.min(head,p);peak=Math.max(peak,p)
      lines++
    }
    return {lines,peak,worst,head,mono:b.numberOfChannels===1,bytes:pcm.byteLength}
  },cues)
  assert(mix.lines>400&&mix.mono&&mix.bytes<36e6)
  assert(mix.head>.15&&mix.peak<1&&mix.worst<.003,JSON.stringify(mix))
  const initial=await page.evaluate(map=>{
    window.g=testGame;window.s=g.sound;window.caption=document.getElementById('radio-caption')
    g.show('settings')
    window.option=(name,value)=>{
      const el=document.querySelector('[data-opt='+name+']')
      if(el.type==='checkbox')el.checked=value
      else el.value=value
      el.dispatchEvent(new Event('input'))
    }
    const first=[g.settings.voice,g.settings.radioBrief,g.settings.radioCaptions,g.settings.radioVolume]
    option('radioCaptions',true);option('radioVolume',76)
    const settings=JSON.parse(localStorage.getItem('ridgeline.options'))
    if(settings.radioVolume!==76||!settings.radioCaptions)throw Error('settings were not saved')
    g.start(map)
    window.sim=g.sim
    window.stamp=0
    const update=s.updateRadio.bind(s)
    s.updateRadio=events=>update(events,window.stamp)
    window.step=async t=>{window.stamp=t;await g.update(0,0)}
    window.say=()=>[caption.hidden,caption.firstElementChild.textContent,caption.lastElementChild.textContent,!!s.speaker]
    return first
  },emptyMap())
  assert.deepEqual(initial,[true,false,false,85])
  assert.deepEqual(await page.evaluate(async()=>{
    sim.order(0,0,'hold')
    await step(0);await step(.2)
    return say()
  }),[false,'Vega','Holding.',true])
  assert.deepEqual(await page.evaluate(async()=>{
    const original=s.speaker
    sim.order(0,2,'follow')
    await step(.28);await step(.58)
    const busy=original===s.speaker
    g.pause()
    const paused=caption.hidden&&!s.speaker&&!s.radio
    g.resume();await step(2)
    return [busy,paused,caption.hidden,!s.speaker]
  }),[true,true,true,true])
  assert.deepEqual(await page.evaluate(async()=>{
    const [vega,pike]=sim.squads[0]
    sim.damage(sim.players[0],pike,60)
    await step(3)
    return say()
  }),[false,'Vega','Pike is down!',true])
  await mkdir('reports/radio',{recursive:true})
  await page.screenshot({path:'reports/radio/down.png'})
  await page.evaluate(()=>{g.settings.mute=true;s.set()})
  assert(await page.evaluate(()=>caption.hidden&&!s.speaker))
  assert.deepEqual(await page.evaluate(async()=>{
    const [vega,pike]=sim.squads[0]
    await step(4)
    pike.reviver=vega.id;pike.revive=.25
    await step(4.4);await step(4.5)
    return say()
  }),[false,'Vega','Reviving Pike.',false])
  assert(await page.evaluate(async()=>{await step(6.7);return caption.hidden}))
  assert.deepEqual(await page.evaluate(async()=>{
    g.settings.radioBrief=true
    sim.order(0,2,'hold')
    await step(7);await step(7.3)
    const held=caption.hidden
    sim.damage(sim.players[0],sim.squads[0][2],60)
    await step(8)
    return [held,...say()]
  }),[true,false,'Reed','Sato is down!',false])
  assert(await page.evaluate(async()=>{
    g.settings.mute=false;g.settings.voice=false;s.set()
    sim.order(0,2,'hold');await step(9)
    return !s.speaker&&caption.hidden&&!s.radio
  }))
  await page.evaluate(async()=>{
    g.settings.voice=true;g.settings.radioBrief=false;s.set();g.restart()
    await step(10)
    g.sim.order(0,2,'sync')
    await step(10.1);await step(10.4)
  })
  assert.deepEqual(await page.evaluate(()=>say()),[false,'Sato','On your shot.',true])
  await page.evaluate(()=>g.restart())
  assert(await page.evaluate(()=>!s.speaker&&!s.radio&&caption.hidden))
  await page.evaluate(()=>{g.show('settings');document.querySelector('[data-opt=radioCaptions]').scrollIntoView({block:'center'})})
  await page.screenshot({path:'reports/radio/settings.png'})
  assert.deepEqual(errors,[])
  console.log('Squad radio ·',mix.lines,'embedded cues, spacing, channel priority, names, mute, captions and mission resets passed.')
}finally{await browser.close()}
