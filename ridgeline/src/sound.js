import {hudLevels} from './hud-settings.js'
import forest from '../assets/forest.mp3'
import siesta from '../assets/siesta-morning.mp3'
import rifle from '../assets/rifle.mp3'
import arms from '../assets/arms.mp3'
import crack from '../assets/crack.mp3'
import reload from '../assets/reload.mp3'
import ordnance from '../assets/ordnance.mp3'
import valley from '../assets/valley.mp3'
import clips from '../assets/weapon-cues.json'
import foot from '../assets/foot.mp3'
import radio from '../assets/radio.mp3'
import transmissions from '../assets/radio-cues.json'
import {SquadRadio} from './radio.js'
import {bearing,clamp} from './world.js'
import {FieldAudio,bedGain} from './ambience.js'

// The headset rolls off above 4 kHz. Keep its long mono bank at the encoded
// rate even on 48/96 kHz devices. Web Audio resamples each short transmission.
function decode(ctx,name,data){
  if(name==='radio'&&window.OfflineAudioContext){
    try{return new OfflineAudioContext(1,1,16000).decodeAudioData(data)}catch{}
  }
  return ctx.decodeAudioData(data)
}
// Preserve ordinary transients and leave headroom for a simultaneous squad
// volley. One soft ceiling on the complete mix adds no look-ahead latency.
function mixBus(ctx,master){
  const bus=ctx.createGain(),limit=ctx.createWaveShaper()
  bus.gain.value=.25
  limit.curve=Float32Array.from({length:4097},(_,i)=>{
    const v=i/512-4,a=Math.abs(v)
    return a<.7?v:Math.sign(v)*(.7+.24*Math.tanh((a-.7)/.24))
  })
  bus.connect(limit);limit.connect(master)
  return bus
}

// A source can play only once. Its gain, filter and panner can serve
// another shot after it ends, without reconnecting the entire chain.
function channel(ctx,bus,filtered,stereo){
  const input=ctx.createGain()
  let output=input,pan,frequency
  if(filtered){
    const filter=ctx.createBiquadFilter()
    filter.type='lowpass';filter.Q.value=-3;frequency=filter.frequency
    output.connect(filter);output=filter
  }
  if(stereo&&ctx.createStereoPanner){
    const mixer=ctx.createStereoPanner()
    output.connect(mixer);output=mixer;pan=mixer.pan
  }
  output.connect(bus)
  return {input,output,pan,frequency}
}

export class Sound {
  constructor(app){
    this.app=app;this.buffers={};this.walk=0;this.voicing=0
    this.voices=new Set();this.last={}
    this.direct=[];this.filtered=[];this.passes=[]
  }
  resume(){
    const ctx=this.ctx
    if(ctx.state==='suspended'&&!ctx.startRendering&&navigator.userActivation?.hasBeenActive!==false)
      ctx.resume().catch(()=>{})
  }
  start(){
    if(this.ctx)return this.resume()
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio)return
    try{this.ctx=new Audio({latencyHint:'interactive'})}catch{return}
    // A fresh context can also start suspended. Use the original user
    // gesture while it is still active, before the first decode completes.
    this.resume()
    const ctx=this.ctx
    this.master=ctx.createGain();this.master.connect(ctx.destination)
    this.master.gain.value=0
    this.bus=mixBus(ctx,this.master)
    // Crossfade the outdoor bed, reports and footfalls into a muffled mix.
    // The dry path is untouched at rest. Radio, UI and the directional
    // crack of the round passing the listener stay clear above that mix.
    this.fieldBus=ctx.createGain();this.dry=ctx.createGain()
    this.lowpass=ctx.createBiquadFilter();this.wet=ctx.createGain()
    this.lowpass.type='lowpass';this.lowpass.Q.value=-3
    this.lowpass.frequency.value=1450;this.wet.gain.value=0
    this.fieldBus.connect(this.dry);this.dry.connect(this.bus)
    this.fieldBus.connect(this.lowpass);this.lowpass.connect(this.wet);this.wet.connect(this.bus)
    this.cracks=ctx.createGain();this.cracks.connect(this.bus)
    // Give the radio a little space around consonants while a line plays.
    // Keep the low end of gunfire intact and ambience at its usual level.
    this.effects=ctx.createGain()
    this.presence=ctx.createBiquadFilter()
    this.presence.type='peaking';this.presence.frequency.value=2150
    this.presence.Q.value=.62;this.presence.gain.value=0
    this.effects.connect(this.presence);this.presence.connect(this.fieldBus)
    this.set()
    for(const [name,url] of Object.entries({rifle,arms,reload,crack,ordnance,valley,forest,siesta,foot,radio})){
      const raw=atob(url.split(',')[1]),data=new Uint8Array(raw.length)
      for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i)
      decode(ctx,name,data.buffer).then(buffer=>{
        this.buffers[name]=buffer
        if(name==='forest'||name==='siesta')this.ambience(this.arid,this.shelter)
      }).catch(()=>{})
    }
  }
  scene(sim,intel){
    const current=sim?.map.version>=4?sim:null
    if(current!==this.field||current?.night!==this.fieldNight){
      this.fieldAudio?.stop()
      this.fieldAudio=null
      this.field=current
      this.fieldNight=current?.night
      this.shelter=null
    }
    const arid=current?['desert','tropical','coast'].includes(current.map.theater.region):!!intel
    this.ambience(arid,sim&&(arid||current)?this.shelter??0:0)
  }
  // Crossfade on mission changes. Keep the outdoor recording separate from
  // weapon channels, and let a canvas roof admit more sound than masonry.
  ambience(arid=false,shelter=0){
    this.arid=arid
    const ctx=this.ctx,buffer=this.buffers[arid?'siesta':'forest']
    if(!ctx)return
    const theater=this.field?.map.theater
    if(theater?.ambience&&!this.fieldAudio&&this.audible)
      this.fieldAudio=new FieldAudio(ctx,this.fieldBus,this.field.map,this.field.night)
    if(!buffer){
      this.air?.input.gain.setTargetAtTime(0,ctx.currentTime,.085)
      this.shelter=null
      return
    }
    const now=ctx.currentTime
    if(this.loop?.buffer!==buffer){
      if(this.loop){
        this.air.input.gain.setTargetAtTime(0,now,.085)
        this.loop.stop(now+.58)
      }
      const source=this.loop=ctx.createBufferSource(),air=this.air=channel(ctx,this.fieldBus,true,false)
      source.buffer=buffer;source.loop=true
      air.input.gain.value=0;air.frequency.value=19000
      source.connect(air.input)
      source.onended=()=>{source.disconnect();air.output.disconnect()}
      source.start()
      this.shelter=null
    }
    if(this.shelter===shelter)return
    this.shelter=shelter
    const gain=theater?bedGain(theater,this.field.night,shelter):arid?[.52,.34,.19][shelter]:.39
    this.air.input.gain.setTargetAtTime(gain,now,.12)
    this.air.frequency.setTargetAtTime([19000,6700,2400][shelter],now,.11)
  }
  set(){
    const s=this.app.settings
    const level=s.mute||document.hidden?0:clamp(s.volume/100,0,1)
    if(document.hidden||!s.voice||!level||s.radioVolume===0)this.resetRadio()
    if(!this.ctx)return
    const now=this.ctx.currentTime
    this.master.gain.setTargetAtTime(level,now,.015)
    this.effects.gain.setTargetAtTime(clamp(s.weaponVolume/100,0,1),now,.015)
    this.cracks.gain.setTargetAtTime(clamp(s.weaponVolume/100,0,1),now,.015)
    if(!level||!s.weaponVolume)this.stopWeapons()
  }
  pressure(amount=0){
    if(!this.ctx||amount===this.pressureLevel)return
    const now=this.ctx.currentTime,t=amount>(this.pressureLevel||0)?.035:.085
    this.pressureLevel=amount
    this.dry.gain.setTargetAtTime(1-.96*amount,now,t)
    this.wet.gain.setTargetAtTime(.76*amount,now,t)
    this.lowpass.frequency.setTargetAtTime(3600-2400*amount,now,t)
  }
  get audible(){
    const s=this.app.settings
    return this.ctx?.state==='running'&&!document.hidden&&!s.mute&&s.volume>0
  }
  get weaponsAudible(){return this.audible&&this.app.settings.weaponVolume>0}
  stopVoice(v){
    const now=this.ctx.currentTime
    v.gain.setTargetAtTime(0,now,.003)
    v.source.stop(now+.015)
    this.voices.delete(v)
  }
  stopWeapons(){
    for(const v of this.voices)this.stopVoice(v)
  }
  // Each row is [bank, first offset ms, take length ms, take count, gap ms].
  // Pick without immediate repeats. Never draw from the simulation's RNG.
  cue(name,gain,options={}){
    const {ctx}=this
    if(!this.weaponsAudible||gain<.004||!Object.hasOwn(clips,name))return
    const [bank,first,length,count,gap]=clips[name]
    if(!this.buffers[bank])return
    const now=ctx.currentTime,priority=options.priority??1
    if(this.voices.size>=48){
      let quiet,score=priority+gain
      for(const v of this.voices){
        const value=v.priority+v.level*Math.min(1,Math.max(0,v.end-now)/.25)
        if(value<score){quiet=v;score=value}
      }
      if(!quiet)return
      this.stopVoice(quiet)
    }
    const last=this.last[name]
    const i=last==null?Math.floor(Math.random()*count):(last+1+Math.floor(Math.random()*(count-1)))%count
    this.last[name]=i
    const offset=(first+i*(length+gap))/1000
    return this.play(bank,gain,options.rate??1,options.pan??0,offset,length/1000,false,name==='pass'?{...options,pass:true,cutoff:0}:options)
  }
  play(name,gain,rate=1,pan=0,offset=0,duration=null,loop=false,options=null){
    const ctx=this.ctx,buf=this.buffers[name]
    if(!buf||!ctx)return
    const source=ctx.createBufferSource(),when=ctx.currentTime+(options?.delay||0)
    const filtered=options?.cutoff&&options.cutoff<ctx.sampleRate*.45
    const pool=options&&(options.pass?this.passes:filtered?this.filtered:this.direct)
    const target=pool===this.passes?this.cracks:pool?this.effects:name==='foot'?this.fieldBus:this.bus
    const strip=pool?.pop()??channel(ctx,target,filtered,options||pan)
    const {input,pan:balance,frequency}=strip
    input.gain.value=gain
    if(frequency)frequency.value=options.cutoff
    if(balance)balance.value=clamp(pan,-1,1)
    source.buffer=buf;source.playbackRate.value=rate;source.loop=loop
    source.connect(input)
    if(options){
      const v={source,gain:input.gain,level:gain,priority:options.priority??1,end:when+duration/rate,
        pan:balance,target:pan,at:options.at,width:options.width??1}
      this.voices.add(v)
      source.onended=()=>{
        source.disconnect()
        // Interrupted channels have a fade in progress. Discard those and
        // clear any position automation before reusing a finished channel.
        if(this.voices.delete(v)&&pool.length<24){
          balance?.cancelScheduledValues(0)
          pool.push(strip)
        }else strip.output.disconnect()
      }
    }else source.onended=()=>{source.disconnect();strip.output.disconnect()}
    if(duration)source.start(when,offset,duration)
    else source.start(when,offset)
    return source
  }
  steel({delay,gain,cutoff,pan}){
    if(!this.weaponsAudible||this.voices.size>=48)return
    // A hard strike excites several inharmonic bending modes. Render once,
    // then use the same delayed, filtered effects bus as distant gunfire.
    if(!this.buffers.plate){
      const rate=this.ctx.sampleRate
      const buffer=this.buffers.plate=this.ctx.createBuffer(1,Math.ceil(1.4*rate),rate)
      const samples=buffer.getChannelData(0)
      const modes=[[544,.29,5],[831,.24,6],[1383,.18,8],[2121,.16,14],[3445,.09,19],[4782,.08,29]]
      for(let n=0;n<samples.length;n++){
        const t=n/rate
        let v=(Math.random()-.5)*.72*Math.exp(-155*t)
        for(const [hz,level,decay] of modes)v+=level*Math.sin(2*Math.PI*hz*t)*Math.exp(-decay*t)
        samples[n]=v*Math.min(1,t*3000)
      }
    }
    return this.play('plate',gain,1,pan,0,1.4,false,{delay,cutoff,priority:3})
  }
  tick(big=false){
    if(!this.audible)return
    const now=this.ctx.currentTime,osc=this.ctx.createOscillator(),g=this.ctx.createGain()
    osc.type='sine';osc.frequency.setValueAtTime(big?720:1350,now);osc.frequency.exponentialRampToValueAtTime(big?350:810,now+.033)
    g.gain.setValueAtTime(.025,now);g.gain.exponentialRampToValueAtTime(.0001,now+(big?.125:.047))
    osc.connect(g);g.connect(this.bus);osc.start(now);osc.stop(now+.14)
  }
  releaseMic(){
    if(this.speaker){
      this.speaker.stop();this.speaker=null
      const now=this.ctx.currentTime,gain=this.presence.gain
      gain.cancelScheduledValues(now);gain.setTargetAtTime(0,now,.018)
    }
    if(this.caption)this.caption.hidden=true
    this.currentCall=null;this.voicing=0
  }
  resetRadio(){
    this.releaseMic()
    this.radio=null
  }
  updateRadio(events,now=performance.now()/1000){
    const {sim,side,settings:s}=this.app
    const captions=hudLevels(s,this.app.input?.reveal).captions
    for(const e of events)if(e.type==='order'||e.type==='ping')this.event(e)
    const audible=this.audible&&s.radioVolume>0&&this.buffers.radio
    if(!sim||sim.status!=='live'||!s.voice||document.hidden||!audible&&!captions){
      if(this.radio)this.resetRadio()
      return
    }
    if(this.radio?.sim!==sim||this.radio.side!==side){
      this.resetRadio()
      this.radio=new SquadRadio(sim,side)
    }
    const current=this.currentCall
    // A medic can be interrupted mid-name. Finish a report already on air
    // unless the speaker himself falls. Queued reports must still be current.
    if(current&&current.actor.hp<=0)this.releaseMic()
    if(this.caption){
      this.caption.hidden=!captions||now>=this.captionEnd
      this.caption.classList.toggle('simple',captions==='simple')
    }
    const call=this.radio.step(events,now,now>=this.voicing&&!this.speaker,s.radioBrief)
    if(!call)return
    const {key,actor,kind}=call,bank=transmissions[actor.name]
    const cue=(call.hot&&bank?.[key+'Hot'])||bank?.[key]
    if(!cue)return
    const [offset,length,words]=cue,duration=length/1000
    this.voicing=now+duration+.19
    this.currentCall=call
    if(captions){
      const caption=this.caption??=document.getElementById('radio-caption')
      caption.classList.toggle('simple',captions==='simple')
      caption.firstElementChild.textContent=actor.name
      caption.lastElementChild.textContent=words
      caption.classList.toggle('urgent',kind==='danger'||kind==='down')
      caption.hidden=false
      this.captionEnd=now+Math.max(1.45,duration+.4)
    }
    if(!audible)return
    const source=this.speaker=this.play('radio',1.35*clamp(s.radioVolume/100,0,1),1,0,offset/1000,duration)
    source.addEventListener('ended',()=>{if(this.speaker===source)this.speaker=null},{once:true})
    const gain=this.presence.gain,t=this.ctx.currentTime
    gain.cancelScheduledValues(t)
    gain.setTargetAtTime(-7.5,t,.012)
    gain.setTargetAtTime(0,t+duration,.092)
  }
  event(e){
    if(e.type==='ping'||e.type==='order'&&(e.side===this.app.side||e.side===-1))this.tick(true)
  }
  frame(p,dt){
    this.pressure(p.suppression)
    if(!this.audible)return
    if(this.arid||this.field){
      const room=this.app.sim.world.roomAt(p.x,p.z)
      const shelter=!room?0:room.k==='tent'?1:2
      this.ambience(this.arid,shelter)
      this.fieldAudio?.frame(p,shelter)
    }
    // Delayed reports and long decays stay fixed in the world as you turn.
    for(const v of this.voices)if(v.at&&v.pan){
      const pan=Math.sin(bearing(p,v.at)-p.yaw)*v.width
      if(Math.abs(pan-v.target)>.02){
        v.target=pan
        v.pan.setTargetAtTime(pan,this.ctx.currentTime,.012)
      }
    }
    this.walk+=p.moving*dt
    if(this.walk>(p.sprinting?1.92:1.51)){
      this.walk=0
      this.play('foot',p.crouch?.16:p.sprinting?.4:.26,.9+Math.random()*.22,0,Math.random()>.5?.56:0,.506)
    }
  }
}
