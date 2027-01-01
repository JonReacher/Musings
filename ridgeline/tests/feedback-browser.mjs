// Exercise the actual embedded MP3 banks, Chromium mixer and gamepad event path.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {ARMORY,configure} from '../src/arsenal.js'
import {KITS,seat} from '../src/kits.js'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    // Isolate combat shake from the bodycam's independent roll.
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',bodycam:false,volume:100,rumble:'strong',shake:10,combatEffects:'invalid'}))
    window.effects=[]
    const draw=CanvasRenderingContext2D.prototype.fillText
    window.labels=[];window.widths=[]
    CanvasRenderingContext2D.prototype.fillText=function(copy,...args){
      if(this.canvas.id==='hud'){
        labels.push(String(copy))
        if(args[2]&&copy)widths.push(args[2]/this.measureText(copy).width)
      }
      return draw.call(this,copy,...args)
    }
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
        labels.length=widths.length=0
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
      if(s.audible&&['muzzle','rifle','arms','reload','crack','ordnance','foot','valley','forest','siesta','radio'].every(id=>s.buffers[id]))return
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
        // A loud click can pass the peak check. Measure the low end under
        // 200 Hz after the initial crack, from 20 to 100 ms into each take.
        if(['carbine','lmg','pdw','pistol','pistolCan','baffle'].includes(name)){
          const rate=buffer.sampleRate,k=1-Math.exp(-2*Math.PI*200/rate)
          let low=0,bass=0,energy=0
          for(let j=0;j<rate*.1;j++){
            low+=k*(channel[start+j]-low)
            bass+=k*(low-bass)
            if(j>=rate*.02)energy+=bass*bass
          }
          const rms=Math.sqrt(energy/(rate*.08))
          if(!(rms>.1))bad.push([name,i,'bass',rms])
        }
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
      const cases=g.view.gun.userData.cases
      const ejected=cases.slots.filter(s=>s.mesh.visible).map(s=>s.type)
      return {effects,heard,spent:ammo-p.ammo,ejected,pending:cases.root.visible}
    },id)
    const shots=result.heard.filter(([name])=>name===weapon)
    assert.equal(shots.length,result.spent,weapon)
    assert.equal(shots.length,id===3?4:1,weapon)
    assert(shots.every(([,take],i)=>!i||take!==shots[i-1][1]))
    assert(result.pending,'The local shot entered the case pool')
    assert.deepEqual(result.ejected,id===2?[]:Array(result.spent).fill(id===3?'pistol':'rifle'))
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
    return [heard.filter(c=>c[0]==='dry').length,effects.filter(e=>e.rightTrigger).length,
      g.view.gun.userData.cases.root.visible]
  })
  assert.deepEqual(dry,[1,1,false])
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
  assert.deepEqual(await page.evaluate(async map=>{
    g.start(map)
    await tick()
    const v=g.view,p=g.sim.players[0]
    const crack=()=>g.sim.emit('pass',{id:p.id,side:0,x:p.x+.5*Math.cos(p.yaw),z:p.z+.5*Math.sin(p.yaw),y:v.camera.position.y})
    crack();await tick()
    const shaken=v.camera.rotation.z>0&&v.feedback.suppression>0
    g.pause();g.visit('settings')
    const option=(key,value)=>{
      const el=document.querySelector('[data-opt="'+key+'"]')
      const initial=el.parentElement.querySelector('output').textContent
      el.value=value;el.dispatchEvent(new Event('input'))
      return [initial,el.parentElement.querySelector('output').textContent]
    }
    const visual=option('combatEffects',.45),shake=option('shake',0)
    const stored=JSON.parse(localStorage.getItem('ridgeline.options'))
    g.resume()
    const clear=!v.feedback.suppression
    crack();await tick()
    const steady=v.camera.rotation.z===0&&v.feedback.suppression>0
    g.pause();g.visit('settings');option('combatEffects',1);option('shake',1);g.resume()
    return [shaken,visual,shake,stored.combatEffects,stored.shake,clear,steady]
  },emptyMap()),[true,['100%','45%'],['100%','0%'],.45,0,true,true])
  const sidearm=configure('g19',{muzzle:'omega',rail:'x400'})
  const squad=['scar','m16','m7','mk20','sniper'].map(id=>seat(KITS[ARMORY[id].role],
    id==='scar'?configure(id,{rail:'mawl'}):ARMORY[id],sidearm))
  const swap=await page.evaluate(async ({map,squad})=>{
    g.settings.rumble='strong'
    g.start(map,0,false,'regular',[squad])
    await tick()
    const p=g.sim.players[0],ammo=p.ammo,roe=g.sim.teams[0][0].roe
    await tick([6],10)
    const high=[g.view.scoped,g.view.power,g.input.aimGain(1),labels.includes('LASER')]
    await tick([6,8]);await tick([8]);await tick()
    const low=[g.view.power,g.input.aimGain(1),roe===g.sim.teams[0][0].roe,g.input.zoom]
    g.input.stopRumble();effects.length=heard.length=0
    await tick([6,3]);await tick([3],8);await tick([],20)
    const drawn=[p===g.sim.players[0],p.drawn,p.stowed===ammo,g.view.gun.userData.id,
      labels.includes('LIGHT + LASER'),labels.some(t=>t.includes('SWAP')&&t.includes('SCAR')),
      heard.some(c=>c[0]==='shift')]
    const pistol=p.ammo
    await tick([7],9)
    const fired=[pistol-p.ammo,heard.some(c=>c[0]==='pistolCan'),effects.some(e=>e.rightTrigger>0)]
    // RT was held at the exchange. It must be released before the primary fires.
    await tick([6,7,3]);await tick([7],21);await tick()
    return {high,low,drawn,fired,back:[p.drawn,p.ammo===ammo,g.view.power,g.input.zoom]}
  },{map:emptyMap(),squad})
  assert(swap.high[0]&&swap.high[1]===4&&swap.high[2]<1&&swap.high[3])
  assert.deepEqual(swap.low,[1,1,true,0])
  assert.deepEqual(swap.drawn,[true,true,true,'g19',true,true,true])
  assert.deepEqual(swap.fired,[1,true,true])
  assert.deepEqual(swap.back,[false,true,1,0])
  await page.keyboard.press('n')
  await page.evaluate(async()=>{g.input.mouseAim=true;await tick([],10)})
  assert.equal(await page.evaluate(()=>g.view.power),4)
  const wheel=await page.evaluate(async()=>{
    const result=[]
    for(const deltaY of [100,100,-100]){
      window.dispatchEvent(new WheelEvent('wheel',{deltaY}))
      await tick()
      result.push(g.view.power)
    }
    g.input.mouseAim=false
    return result
  })
  assert.deepEqual(wheel,[1,1,4])
  await page.keyboard.press('y')
  assert(await page.evaluate(()=>g.sim.players[0].drawn))
  await page.keyboard.press('x')
  await page.keyboard.press('y')
  assert(await page.evaluate(()=>g.input.tool&&g.sim.players[0].drawn))
  await page.keyboard.press('x')
  const scopes=await page.evaluate(async()=>{
    const result=[]
    for(let id=1;id<=4;id++){
      g.sim.switchSoldier(0,id);g.checkControl()
      await tick();await tick([6],9)
      const v=g.view
      result.push([v.scoped,v.power,v.gun.userData.id,labels.some(t=>t.startsWith(v.power+'×'))])
      await tick()
    }
    return result
  })
  assert.deepEqual(scopes,['m16','m7','mk20','sniper'].map(id=>[true,ARMORY[id].power,id,true]))
  const spare=squad.slice()
  spare[0]=seat(KITS.rifleman,configure('scar',{rail:'mawl'}),ARMORY.m17)
  const cache=await page.evaluate(({map,squad,spare})=>{
    const original=g.view.env
    g.start(map,0,false,'regular',[squad])
    const reused=g.view.env===original
    g.start(map,0,false,'regular',[spare])
    return [reused,g.view.env!==original,g.view.gun.userData.key===g.sim.players[0].primary.key]
  },{map:emptyMap(),squad,spare})
  assert.deepEqual(cache,[true,true,true])
  // Compare actual lens markings on a small screen. Sample only the central
  // patch of the transparent HUD, clear of corners, prompts and range text.
  const sights=['acog','elcan','mgo','razor','atacr','mk5','pmii','g33','t2pair','exps']
  const builds=sights.map(optic=>{
    const id=({mgo:'m240',mk5:'sniper',pmii:'l115'})[optic]||'carbine'
    return seat(KITS[ARMORY[id].role],configure(id,{optic}))
  })
  await page.setViewportSize({width:640,height:360})
  const lenses=await page.evaluate(async({map,builds})=>{
    function glass(){
      const ctx=g.hud.ctx,x=ctx.canvas.width/2,y=ctx.canvas.height/2
      const pixels=ctx.getImageData(x-71,y-71,142,142).data
      let red=0,dark=0,center=false
      for(let j=0;j<pixels.length;j+=4){
        const r=pixels[j],green=pixels[j+1],a=pixels[j+3]
        if(a>120&&r-green>64){
          red++
          if(Math.abs(j/4%142-71)<3&&Math.abs(Math.floor(j/568)-71)<3)center=true
        }
        if(a>170&&r<40)dark++
      }
      return {red,dark,center}
    }
    const result={}
    for(let n=0;n<builds.length;n++){
      if(n%5){g.sim.switchSoldier(0,n%5);g.checkControl()}
      else g.start(map,0,false,'regular',[builds.slice(n,n+5)])
      await tick();await tick([6],14)
      const v=g.view,p=g.sim.players[0],s=p.primary.sight
      const lens=result[p.primary.slots.optic]={...glass(),scope:v.scoped,width:Math.min(...widths)}
      if(s.flip){
        const state=()=>[v.camera.fov,g.input.aimGain(1),v.gun.userData.open]
        const high=state()
        await tick([6,8]);await tick([6])
        const mid=state()
        await tick([6],5)
        lens.low=glass()
        const low=state()
        lens.smooth=high.every((x,k)=>x<mid[k]&&mid[k]<low[k])
        lens.open=!v.scoped&&v.power===1&&v.gun.userData.red.visible&&low[2]===1
        g.settings.motion=false
        await tick([6,8])
        lens.snap=v.scoped&&v.power===3&&v.gun.userData.open===0
        g.settings.motion=true
      }
      await tick()
    }
    return result
  },{map:emptyMap(),builds})
  await page.setViewportSize({width:960,height:600})
  for(const id of sights){
    const lens=lenses[id]
    assert(lens.center&&lens.width>.88,id+' '+JSON.stringify(lens))
    assert.equal(lens.scope,id!=='exps',id)
    if(lens.low)assert(lens.smooth&&lens.open&&lens.snap&&lens.low.center,id+' '+JSON.stringify(lens))
  }
  assert.equal(new Set(sights.slice(0,7).map(id=>lenses[id].dark)).size,7)
  assert(lenses.g33.red>lenses.t2pair.red*3)
  assert.equal(lenses.g33.low.red,lenses.exps.red)
  assert(lenses.exps.red>lenses.t2pair.low.red*3)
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
    g.input.optics(true);await tick()
    const unmarked=labels.some(t=>t.includes('AK-47'))
    await tick([7])
    const intel=labels.some(t=>t.includes('AK-47'))
    g.input.optics(false);await tick()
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
    return {unmarked,intel,drawn,knife,blows,out,seated}
  },encounter)
  assert(!handling.unmarked)
  assert(handling.intel)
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
    for(let i=0;i<250&&!(s.loop&&s.buffers.muzzle&&s.buffers.rifle);i++)await new Promise(resolve=>setTimeout(resolve,25))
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
  const bindings=await page.evaluate(()=>['rs','rb'].map(button=>{
    g.action('settings')
    const option=document.querySelector('[data-opt="quickButton"]')
    option.value=button;option.dispatchEvent(new Event('input'))
    g.action('controls')
    const rows=Array.from(document.querySelectorAll('.binding'),row=>Array.from(row.children,el=>el.textContent))
    const keys=label=>rows.find(row=>row[0]===label).slice(1)
    return [keys('Swap primary and sidearm'),keys('Change scope power'),keys('Open from Squad setup'),
      keys('Inspect full screen'),keys('Quick order')[1],keys('Mark guard or location')[1]]
  }))
  for(const [j,keys] of bindings.entries()){
    assert.deepEqual(keys.slice(0,4),[['Y','Tap Y'],['N / Scroll while aiming','LT + View'],['W','RT'],['F','X']])
    assert.deepEqual(keys.slice(4),j?['RB','Press RS']:['Press RS','RB'])
  }
  assert.deepEqual(errors,[])
  console.log('Weapon banks, channel reuse, recoil, swaps, variable scopes, binocular ID, dry fire, launchers, mine, knife, reload, mute, disconnect, spatial timing and overload mix passed.')
}finally{await browser.close()}
