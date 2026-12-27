// Exercise the actual embedded MP3 banks, Chromium mixer and gamepad event path.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',volume:100,rumble:'strong'}))
    window.effects=[]
    const pad=index=>({index,id:'Xbox',mapping:'standard',connected:true,axes:[0,0,0,0],
      buttons:Array.from({length:17},()=>({pressed:false,value:0})),
      vibrationActuator:{effects:['dual-rumble','trigger-rumble'],
        playEffect:async(kind,params)=>effects.push({index,kind,...params}),
        reset:async()=>effects.push({index,kind:'reset'})}})
    window.pads=[pad(0),null,pad(2)]
    Object.defineProperty(navigator,'getGamepads',{value:()=>pads})
    window.tick=async(buttons=[],frames=1)=>{
      for(const [i,b] of pads[2].buttons.entries())b.pressed=buttons.includes(i)
      for(let n=0;n<frames;n++){
        testGame.input.poll(1/30)
        await testGame.update(1/30,1/30)
      }
    }
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://ridgeline.test/',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://ridgeline.test/')
  // A modifier alone may not grant activation. A player who pressed
  // one first must still be able to start the mixer with the keyboard.
  await page.keyboard.press('Shift')
  await page.keyboard.press('KeyW')
  await page.evaluate(async()=>{
    const s=testGame.sound
    for(let i=0;i<250;i++){
      if(s.audible&&Object.keys(s.buffers).length===9)return
      await new Promise(resolve=>setTimeout(resolve,25))
    }
    throw Error('Sound failed to start. '+s.ctx?.state+' / '+Object.keys(s.buffers))
  })
  assert.deepEqual(await page.evaluate(()=>{
    const s=testGame.sound,source=s.loop
    s.ambience(true)
    const desert=s.loop
    s.ambience(true,1)
    s.ambience(true,2)
    const sheltered=s.shelter===2&&s.loop===desert
    s.ambience(false)
    return [source.buffer===s.buffers.forest,desert.buffer===s.buffers.siesta,desert.loop,
      Math.round(desert.buffer.duration),sheltered,s.loop.buffer===s.buffers.forest,s.shelter]
  }),[true,true,true,32,true,true,0])
  const clips=JSON.parse(await readFile(new URL('../assets/weapon-cues.json',import.meta.url)))
  const decoded=await page.evaluate(clips=>{
    const {buffers}=testGame.sound
    const bad=[]
    for(const [name,[bank,first,length,count,gap]] of Object.entries(clips)){
      const buffer=buffers[bank],channel=buffer.getChannelData(0)
      for(let i=0;i<count;i++){
        const start=Math.round((first+i*(length+gap))*buffer.sampleRate/1000)
        const end=start+Math.round(length*buffer.sampleRate/1000)
        let peak=0
        for(let j=start;j<end;j++)peak=Math.max(peak,Math.abs(channel[j]))
        if(!(peak>.1&&peak<1))bad.push([name,i,peak])
      }
    }
    return bad
  },clips)
  assert.deepEqual(decoded,[])
  const reused=await page.evaluate(async()=>{
    const s=testGame.sound,result=[]
    for(const cutoff of [0,1500]){
      const first=s.cue('dry',.25,{pan:-1,cutoff,at:{x:-3,z:0}})
      const original=[...s.voices].find(v=>v.source===first)
      s.frame({x:0,z:0,yaw:Math.PI/2,moving:0},.03)
      await new Promise(resolve=>first.addEventListener('ended',resolve,{once:true}))
      const next=s.cue('dry',.5,{pan:1,cutoff:cutoff*4})
      const current=[...s.voices].find(v=>v.source===next)
      result.push([current.pan===original.pan,current.pan.value,current.gain.value])
      s.stopWeapons()
    }
    return result
  })
  assert.deepEqual(reused,[[true,1,.5],[true,1,.5]])
  await page.evaluate(map=>{
    window.g=testGame
    g.input.device(true)
    g.start(map,0,false,'regular',[['rifleman','support','recon','engineer','miner']])
    window.heard=[]
    const play=g.sound.cue.bind(g.sound)
    g.sound.cue=(name,...args)=>{
      const source=play(name,...args)
      if(source)heard.push([name,g.sound.last[name]])
      return source
    }
  },emptyMap())
  const durations=new Set()
  for(const [id,weapon] of ['carbine','lmg','sniper','pdw'].entries()){
    const result=await page.evaluate(async id=>{
      if(id){g.sim.switchSoldier(0,id);g.checkControl()}
      const p=g.sim.players[0],ammo=p.ammo
      await tick()
      effects.length=heard.length=0
      await tick([7],id===3?7:1)
      await tick()
      return {effects,heard,spent:ammo-p.ammo}
    },id)
    const shots=result.heard.filter(([name])=>name===weapon)
    assert.equal(shots.length,result.spent,weapon)
    assert.equal(shots.length,id===3?4:1,weapon)
    assert(shots.every(([,take],i)=>!i||take!==shots[i-1][1]))
    const recoil=result.effects.filter(e=>e.kind==='trigger-rumble')
    assert.equal(recoil.length,shots.length,weapon)
    assert(recoil.every(e=>e.index===2&&e.rightTrigger>0))
    durations.add(recoil[0].duration)
  }
  assert.equal(durations.size,4)
  const dry=await page.evaluate(async()=>{
    const p=g.sim.players[0]
    p.ammo=p.reserve=0
    await tick([],2)
    g.input.stopRumble();effects.length=heard.length=0
    await tick([7],6);await tick()
    return [heard.filter(c=>c[0]==='dry').length,effects.filter(e=>e.rightTrigger).length]
  })
  assert.deepEqual(dry,[1,1])
  const levels=await page.evaluate(async()=>{
    g.sim.players[0].ammo=12
    const result=[]
    for(const [mute,weaponVolume,rumble] of [[true,100,'strong'],[false,0,'light'],[false,100,'off']]){
      Object.assign(g.settings,{mute,weaponVolume,rumble})
      g.sound.set()
      g.input.stopRumble();effects.length=heard.length=0
      await tick([7]);await tick([],2)
      result.push([heard.filter(c=>c[0]==='pdw').length,effects.filter(e=>e.rightTrigger).length])
    }
    return result
  })
  assert.deepEqual(levels,[[0,1],[0,1],[1,0]])
  const ordnance=await page.evaluate(async map=>{
    g.settings.rumble='strong'
    g.start(map,0,false,'regular',[['engineer','heavy','grenadier','miner','rifleman']])
    g.sim.order(0,0,'hold')
    const launches=[]
    for(let id=0;id<4;id++){
      if(id){g.sim.switchSoldier(0,id);g.checkControl()}
      const p=g.sim.players[0],before=p.charges
      effects.length=heard.length=0
      g.input.yaw=0;g.input.pitch=id===2?-.23:-.362
      pads[2].buttons[2].pressed=true
      for(let j=0;j<6;j++)g.input.poll(.1)
      await tick();await tick([7]);await tick([],id===3?46:23)
      launches.push({spent:before-p.charges,heard:heard.map(c=>c[0]),effects:effects.map(e=>e.kind)})
    }
    return launches
  },emptyMap())
  for(const [i,name] of ['rocket','heavyrocket','grenade','place'].entries()){
    const launch=ordnance[i]
    assert.equal(launch.spent,1,name)
    assert(launch.heard.includes(name)&&launch.heard.includes(i===3?'arm':'pressure'),name)
    assert(launch.effects.includes(i===3?'dual-rumble':'trigger-rumble'),name)
  }
  const encounter=emptyMap()
  encounter.items.push(item('guard',-9,54.2))
  const handling=await page.evaluate(async map=>{
    g.start(map)
    g.input.yaw=0;g.input.pitch=-.12
    effects.length=heard.length=0
    await tick([11]);await tick([],8)
    const drawn=heard.map(c=>c[0])
    await tick([],14)
    const knife=heard.map(c=>c[0])
    const blows=effects.filter(e=>e.kind==='dual-rumble').length
    await tick([7]);await tick([2])
    heard.length=0
    await tick([],43)
    const out=heard.map(c=>c[0])
    await tick([],4)
    const seated=heard.map(c=>c[0])
    return {drawn,knife,blows,out,seated}
  },encounter)
  assert.deepEqual(handling.drawn,['draw','swipe'])
  assert.deepEqual(handling.knife,['draw','swipe','stab','cloth'])
  assert.equal(handling.blows,2)
  assert(handling.out.includes('remove')&&!handling.out.includes('seat'))
  assert.equal(handling.seated.filter(name=>name==='seat').length,1)
  const stopped=await page.evaluate(()=>{
    g.settings.rumble='strong'
    g.input.rumble('heavyrocket')
    g.pause()
    const pause=[g.sound.voices.size,effects.at(-1).kind]
    g.visit('settings')
    const option=(key,value)=>{
      const el=document.querySelector('[data-opt="'+key+'"]')
      el.value=value;el.dispatchEvent(new Event('input'))
    }
    option('rumble','light');option('weaponVolume',63)
    const stored=JSON.parse(localStorage.getItem('ridgeline.options'))
    g.resume()
    g.input.rumble('sniper')
    pads[2]=null;g.input.poll(.01)
    return {pause,volume:stored.weaponVolume,rumble:stored.rumble,screen:g.screen,last:effects.at(-1)}
  })
  assert.deepEqual(stopped,{pause:[0,'reset'],volume:63,rumble:'light',screen:'pause',last:{index:2,kind:'reset'}})
  // Render the production signal graph at a different common sample rate.
  // A hard-left delayed shot must not bleed across the sprite boundary.
  // Follow with a simultaneous volley beyond the voice limit.
  const audio=await page.evaluate(async()=>{
    const rate=48000,ctx=new OfflineAudioContext(2,rate*3,rate)
    const Audio=window.AudioContext
    window.AudioContext=function(){return ctx}
    const s=new g.sound.constructor({settings:{...g.settings,weaponVolume:100}})
    try{s.start()}finally{window.AudioContext=Audio}
    for(let i=0;i<250&&Object.keys(s.buffers).length<9;i++)await new Promise(resolve=>setTimeout(resolve,25))
    s.loop.stop()
    // An offline context is suspended until the graph has been built.
    Object.defineProperty(s,'audible',{value:true})
    s.cue('carbine',1,{pan:-1,delay:.1,rate:1.4,priority:4})
    for(let i=0;i<60;i++)s.cue('lmg',.9,{delay:.8,priority:1})
    const accepted=!!s.cue('sniper',1.2,{delay:.8,priority:4})
    const voices=s.voices.size,buf=await ctx.startRendering()
    const peak=(channel,a,b)=>{
      let v=0
      for(const x of buf.getChannelData(channel).subarray(a*rate,b*rate))v=Math.max(v,Math.abs(x))
      return v
    }
    return {accepted,voices,pre:peak(0,0,.098),left:peak(0,.1,.35),right:peak(1,.1,.35),
      gap:peak(0,.363,.798),volley:peak(0,.8,1.5),end:peak(0,2,3)}
  })
  assert(audio.accepted&&audio.voices===48)
  assert(audio.left>.3&&audio.pre<.0001&&audio.right<.0001&&audio.gap<.0001)
  assert(audio.volley>.85&&audio.volley<.95&&audio.end<.0001)
  assert.deepEqual(errors,[])
  console.log('Weapon banks, channel reuse, recoil, dry fire, launchers, mine, knife, reload, mute, disconnect, spatial timing and overload mix passed.')
}finally{await browser.close()}
