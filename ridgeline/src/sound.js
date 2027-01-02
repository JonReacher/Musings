import {Narration} from './narration.js'
import {hudLevels} from './hud-settings.js'
import forest from '../assets/forest.mp3'
import siesta from '../assets/siesta-morning.mp3'
import rifle from '../assets/rifle.mp3'
import muzzle from '../assets/muzzle.mp3'
import arms from '../assets/arms.mp3'
import crack from '../assets/crack.mp3'
import reload from '../assets/reload.mp3'
import ordnance from '../assets/ordnance.mp3'
import valley from '../assets/valley.mp3'
import clips from '../assets/weapon-cues.json'
import foot from '../assets/foot.mp3'
import radio from '../assets/radio.mp3'
import transmissions from '../assets/radio-cues.json'
import shouts from '../assets/shouts.mp3'
import shoutCues from '../assets/shouts.json'
import {BattleAudio,roomFilter} from './battle-audio.js'
import {BattleVoices} from './battle-voices.js'
import {budgets} from './effect-catalog.js'
import {storyClips} from './story-clips.js'
import {SquadRadio} from './radio.js'
import {bearing,clamp} from './world.js'
import {FieldAudio,bedGain,windGain} from './ambience.js'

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
    this.direct=[];this.filtered=[];this.passes=[];this.lines=[];this.net=[]
    this.samples=new Map()
    this.shoutCues=shoutCues
    this.battle=new BattleAudio(this)
    this.battleVoices=new BattleVoices(this)
  }
  resume(){
    const ctx=this.ctx
    if((ctx.state==='suspended'||ctx.state==='interrupted')&&!ctx.startRendering&&navigator.userActivation?.hasBeenActive!==false)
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
    this.mixLevel=this.bus.gain.value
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
    this.worldBus=this.battle.hearing.connect(ctx,this.fieldBus)
    this.ringing=ctx.createGain();this.ringing.connect(this.bus)
    // Give the radio a little space around consonants while a line plays.
    // Keep the low end of gunfire intact and ambience at its usual level.
    this.effects=ctx.createGain()
    this.presence=ctx.createBiquadFilter()
    this.presence.type='peaking';this.presence.frequency.value=2150
    this.presence.Q.value=.62;this.presence.gain.value=0
    this.effects.connect(this.presence);this.presence.connect(this.worldBus)
    this.set()
    const sounds={muzzle,rifle,arms,reload,crack,ordnance,valley,forest,siesta,foot,radio,shouts}
    for(const [id,url] of Object.entries(storyClips))sounds['story.'+id]=url
    for(const [name,url] of Object.entries(sounds)){
      const raw=atob(url.split(',')[1]),data=new Uint8Array(raw.length)
      for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i)
      decode(ctx,name,data.buffer).then(buffer=>{
        if(name==='shouts'){this.shoutBank=buffer;this.shouts=shoutCues;return}
        this.buffers[name]=buffer
        if(name==='forest'||name==='siesta')this.ambience(this.arid,this.shelter)
      }).catch(()=>{this.buffers[name]=null})
    }
  }
  narrate(url,onEnd){
    this.narration?.close()
    const track=this.narration=new Narration(this,url,onEnd)
    track.load()
    return track
  }
  scene(sim,intel){
    if(this.mission!==sim){
      this.mission=sim
      this.listenerRoom=null
      this.battle.reset()
    }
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
      this.fieldAudio=new FieldAudio(ctx,this.worldBus,this.field.map,this.field.night)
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
      const source=this.loop=ctx.createBufferSource(),air=this.air=channel(ctx,this.worldBus,true,false)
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
    // Legacy fields have the outdoor recording only. Keep gunfire, voices
    // and the separate fire layer at their existing levels.
    this.air.input.gain.setTargetAtTime(gain*windGain,now,.12)
    this.air.frequency.setTargetAtTime([19000,6700,2400][shelter],now,.11)
  }
  set(){
    const s=this.app.settings
    const {mute,volume}=this.narration??s
    const level=mute||document.hidden?0:clamp(volume/100,0,1)
    if(document.hidden||!s.voice||!level||s.radioVolume===0)this.resetRadio()
    if(!this.ctx)return
    const now=this.ctx.currentTime
    this.master.gain.setTargetAtTime(level,now,.015)
    this.effects.gain.setTargetAtTime(clamp(s.weaponVolume/100,0,1),now,.015)
    this.cracks.gain.setTargetAtTime(clamp(s.weaponVolume/100,0,1),now,.015)
    this.ringing.gain.setTargetAtTime(clamp(s.weaponVolume/100,0,1),now,.015)
    if(!level||!s.weaponVolume)this.stopWeapons(!!level)
    else if(s.blastHearing===false)this.battle.hearing.reset()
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
  stopWeapons(keepLines=false){
    this.battle.reset()
    for(const v of this.voices)if(!keepLines||!v.line)this.stopVoice(v)
  }
  sample(id,makeBuffer,gain,options={}){
    if(!this.weaponsAudible||!(gain>=.004))return
    if(!this.samples.has(id))this.samples.set(id,makeBuffer(this.ctx))
    const buf=this.samples.get(id)
    return this.play(buf,gain,options.rate??1,options.pan??0,0,buf.duration,false,options)
  }
  line(offset,duration,gain,options){
    const s=this.app.settings
    if(!s.voice||!this.audible||!s.radioVolume)return
    return this.play(options.shout?this.shoutBank:'radio',gain*clamp(s.radioVolume/100,0,1),
      options.rate??1,options.pan??0,offset,duration,false,{...options,line:true})
  }
  reserve(gain,priority){
    if(this.voices.size<budgets.voices)return true
    const now=this.ctx.currentTime
    let quiet,score=priority+gain
    for(const v of this.voices){
      const value=v.priority+v.level*Math.min(1,Math.max(0,v.end-now)/.25)
      if(value<score){quiet=v;score=value}
    }
    if(!quiet)return false
    this.stopVoice(quiet)
    return true
  }
  // Each row is [bank, first offset ms, take length ms, take count, gap ms].
  // Pick without immediate repeats. Never draw from the simulation's RNG.
  cue(name,gain,options={}){
    if(!this.weaponsAudible||gain<.004||!Object.hasOwn(clips,name))return
    const [bank,first,length,count,gap]=clips[name]
    if(!this.buffers[bank])return
    const last=this.last[name]
    const i=last==null?Math.floor(Math.random()*count):(last+1+Math.floor(Math.random()*(count-1)))%count
    this.last[name]=i
    const offset=(first+i*(length+gap))/1000
    return this.play(bank,gain,options.rate??1,options.pan??0,offset,length/1000,false,name==='pass'?{...options,pass:true}:options)
  }
  play(name,gain,rate=1,pan=0,offset=0,duration=null,loop=false,options=null){
    const ctx=this.ctx,buf=typeof name==='string'?this.buffers[name]:name
    if(!buf||!ctx||!Number.isFinite(gain)||!Number.isFinite(rate)||rate<=0||!Number.isFinite(pan))return
    if(options&&!this.reserve(gain,options.priority??1))return
    const source=ctx.createBufferSource(),when=ctx.currentTime+(options?.delay||0)
    const {at,cutoff=ctx.sampleRate/2,line,pass}=options||{}
    const filtered=!!pass||!!at||cutoff<ctx.sampleRate*.45
    const pool=options&&(pass?this.passes:line?(at?this.lines:this.net):filtered?this.filtered:this.direct)
    const dest=pass?this.cracks:line?(at?this.worldBus:this.bus):pool?this.effects:name==='foot'?this.worldBus:this.bus
    const strip=pool?.pop()??channel(ctx,dest,filtered,options||pan)
    const {input,pan:balance,frequency}=strip
    const wall=roomFilter(this.app.sim?.world,this.listenerRoom,at)
    input.gain.value=gain*(wall?.gain??1)
    if(frequency)frequency.value=Math.min(cutoff,wall?.hz??ctx.sampleRate/2)
    if(balance)balance.value=clamp(pan,-1,1)
    source.buffer=buf;source.playbackRate.value=rate;source.loop=loop
    source.connect(input)
    if(options){
      const v={source,gain:input.gain,level:gain,priority:options.priority??1,end:when+duration/rate,
        pan:balance,target:pan,line,at,cutoff,frequency,width:options.width??1}
      this.voices.add(v)
      source.onended=()=>{
        source.disconnect()
        // Interrupted channels have a fade in progress. Discard those and
        // clear any position automation before reusing a finished channel.
        if(this.voices.delete(v)&&pool.length<(line?1:budgets.channels)){
          balance?.cancelScheduledValues(0)
          input.gain.cancelScheduledValues(0)
          frequency?.cancelScheduledValues(0)
          pool.push(strip)
        }else strip.output.disconnect()
      }
    }else source.onended=()=>{source.disconnect();strip.output.disconnect()}
    if(duration)source.start(when,offset,duration)
    else source.start(when,offset)
    return source
  }
  steel({delay,gain,cutoff,pan}){
    if(!this.weaponsAudible||this.voices.size>=budgets.voices)return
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
    this.battleVoices.reset()
    this.captionEnd=0
    this.radio=null
  }
  // Use the existing mic, ducking, caption and mute controls. The cursor
  // is local and survives radio resets. A resolved request is never replayed.
  nextTransmission(sim,captions){
    const entries=sim.notebook
    while(this.nextNote<entries.length){
      const e=entries[this.nextNote]
      if(!e.radio||e.radio==='request'&&sim.territory?.reason){this.nextNote++;continue}
      const audio=e.clip&&Object.hasOwn(storyClips,e.clip)?'story.'+e.clip:null
      if(audio&&this.ctx&&this.buffers[audio]===undefined)return
      this.nextNote++
      const duration=this.buffers[audio]?.duration
      if(!duration&&!captions)continue
      return {speaker:e.source,kind:e.radio==='request'?'danger':'orders',audio:duration?audio:null,
        cue:[0,duration?duration*1000:clamp(e.text.length*58,2600,16000),e.text]}
    }
  }
  updateRadio(events,now=performance.now()/1000){
    const {sim,side,settings:s}=this.app
    const captions=hudLevels(s,this.app.input?.reveal).captions
    for(const e of events)if(e.type==='order'||e.type==='ping')this.event(e)
    if(sim?.status==='live'&&this.app.screen==='game')this.battle.events(events,sim,sim.players[side])
    // A recorded order can be ready before the longer squad bank.
    // Check the selected source before playback, even with captions on.
    const audible=this.audible&&s.radioVolume>0
    const ready=audible&&(this.buffers.radio||sim?.notebook)
    if(!sim||sim.status!=='live'||!s.voice||document.hidden||!ready&&!captions){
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
    const free=now>=this.voicing&&!this.speaker
    const report=free&&sim.notebook&&this.nextTransmission(sim,captions)
    const call=this.radio.step(events,now,free&&!report,s.radioBrief)
    if(!call&&!report){
      for(const e of events)this.battleVoices.event(e,sim,sim.players[side])
      this.battleVoices.frame(sim,sim.players[side])
      return
    }
    const {key,actor,kind}=report||call,bank=transmissions[actor?.name]
    const cue=report?.cue||(call.hot&&bank?.[key+'Hot'])||bank?.[key]
    if(!cue)return
    this.battleVoices.interrupt()
    const [offset,length,words]=cue,duration=length/1000
    this.voicing=now+duration+.19
    this.currentCall=call
    if(captions){
      const caption=this.caption??=document.getElementById('radio-caption')
      caption.classList.toggle('simple',captions==='simple')
      caption.firstElementChild.textContent=report?.speaker??actor.name
      caption.lastElementChild.textContent=words
      caption.classList.toggle('urgent',kind==='danger'||kind==='down')
      caption.hidden=false
      this.captionEnd=now+Math.max(1.45,duration+.4)
    }
    if(!audible||!(report?report.audio:this.buffers.radio))return
    const source=this.speaker=this.play(report?.audio??'radio',1.35*clamp(s.radioVolume/100,0,1),1,0,offset/1000,duration)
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
    const sim=this.app.sim,room=sim?.world.roomAt(p.x,p.z)
    const shelter=!room?0:room.k==='tent'?1:2
    if(this.arid||this.field){
      this.ambience(this.arid,shelter)
      this.fieldAudio?.frame(p,shelter)
    }
    if(!this.app.waiting)this.battle.frame(sim,p,dt,shelter)
    if(room!==this.listenerRoom){
      this.listenerRoom=room
      const now=this.ctx.currentTime
      for(const v of this.voices)if(v.at){
        const wall=roomFilter(sim.world,room,v.at)
        v.gain.setTargetAtTime(v.level*(wall?.gain??1),now,.038)
        v.frequency.setTargetAtTime(Math.min(v.cutoff,wall?.hz??this.ctx.sampleRate/2),now,.046)
      }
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
