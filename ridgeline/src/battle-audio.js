import {audioCatalog,blastScale} from './effect-catalog.js'
import {BattleMachines} from './battle-machines.js'
import {OrdnanceAudio} from './battle-ordnance.js'
import {spatial} from './weapon-feedback.js'
import {clamp} from './world.js'

// Exterior sources lose presence across the threshold. Same-room and
// point-blank sounds retain their attack. No extra ray per playing voice.
export function roomFilter(world,room,at){
  if(!room||!at||world.roomAt(at.x,at.z)===room)return null
  return room.k==='tent'?canvas:masonry
}
const canvas={gain:.82,hz:6400},masonry={gain:.56,hz:2200}

class Hearing {
  constructor(sound){
    this.sound=sound
    this.reset()
  }
  connect(ctx,bus){
    const filter=this.filter=ctx.createBiquadFilter(),volume=this.volume=ctx.createGain()
    filter.type='lowpass'
    filter.frequency.value=ctx.sampleRate/2
    filter.Q.value=-5
    filter.connect(volume);volume.connect(bus)
    return filter
  }
  trigger(id,e,sim,p){
    const {ctx,app}=this.sound
    if(app.settings.blastHearing===false||!this.filter||![e.x,e.y,e.z].every(Number.isFinite))return false
    const loc=spatial(sim.world,p,e,true)
    const scale=Number.isFinite(e.scale)?clamp(e.scale,.1,2):blastScale(e.kind)
    const strength=clamp(1-loc.distance/(18*scale),0,1)*(loc.blocked?.32:1)
    if(strength<.08)return false
    const now=ctx.currentTime
    if(this.until>now&&strength<this.force*(this.until-now)/this.duration)return false
    const start=now+loc.delay+.035
    this.duration=.65+strength*2.05
    this.until=start+this.duration
    this.force=strength
    const low=this.filter.frequency,gain=this.volume.gain
    // The initial pressure transient passes first. Schedule on audio time
    // so a stalled frame doesn't hold the listener under a low-pass filter.
    low.cancelScheduledValues(now);gain.cancelScheduledValues(now)
    low.setTargetAtTime(600+5000*(1-strength)**3,start,.025)
    gain.setTargetAtTime(1-strength*.61,start,.028)
    const recover=start+this.duration*.21
    low.setTargetAtTime(ctx.sampleRate/2,recover,this.duration*.23)
    gain.setTargetAtTime(1,recover,this.duration*.18)
    low.setValueAtTime(ctx.sampleRate/2,this.until)
    gain.setValueAtTime(1,this.until)
    if(!this.tone){
      const tone=this.tone=ctx.createOscillator(),level=this.ring=ctx.createGain()
      tone.frequency.value=2650
      level.gain.value=0
      tone.connect(level);level.connect(this.sound.ringing)
      tone.onended=()=>{tone.disconnect();level.disconnect();if(this.tone===tone)this.tone=null}
      tone.start(now)
    }
    const level=this.ring.gain
    level.cancelScheduledValues(now)
    level.setTargetAtTime(.027*strength*strength,start,.045)
    level.setTargetAtTime(0,start+.16,this.duration*.19)
    this.tone.stop(this.until+.04)
    return true
  }
  reset(){
    this.force=this.until=0
    if(!this.filter)return
    const ctx=this.sound.ctx
    const now=ctx.currentTime
    for(const [param,value] of [[this.volume.gain,1],[this.filter.frequency,ctx.sampleRate/2],[this.ring?.gain,0]]){
      param?.cancelScheduledValues(now)
      param?.setTargetAtTime(value,now,.008)
    }
    this.tone?.stop(now+.038)
    this.tone=this.ring=null
  }
}

export class BattleAudio {
  constructor(sound){
    this.sound=sound
    this.machines=new BattleMachines(sound)
    this.ordnance=new OrdnanceAudio(sound)
    this.hearing=new Hearing(sound)
  }
  trigger(id,e={},sim=this.sound.app.sim,p=sim?.players[this.sound.app.side]){
    if(!this.sound.weaponsAudible||!sim||!p||!Object.hasOwn(audioCatalog,id))return false
    return this[audioCatalog[id]].trigger(id,e,sim,p)
  }
  events(events,sim,p){
    if(!this.sound.weaponsAudible||!p)return
    for(const e of events){
      if(e.silent)continue
      if(e.type==='pass'&&e.id===p.id&&e.side===p.side)this.trigger('audio.snap',e,sim,p)
      if(e.type==='impact'&&e.solid)this.trigger('audio.debris',e,sim,p)
      if(e.type==='shot'){
        const walls=e.id===p.id&&this.sound.app.weapons?.room?.returns
        this.trigger('audio.echo',walls?{...e,returns:walls}:e,sim,p)
      }
      if(e.type==='tool'&&e.kind==='heavyrocket')this.trigger('audio.cannon',e,sim,p)
      const hull=e.type==='battle'&&sim.battlefield?.vehicles?.[e.vehicle]
      if(hull&&e.event==='vehicle.fire'&&hull.kind==='tank')this.trigger('audio.cannon',e,sim,p)
      if(e.type==='blast'||hull&&(e.event==='vehicle.hit'||e.event==='vehicle.loss')){
        if(e.kind==='armor')this.trigger('audio.cannon',e,sim,p)
        this.trigger('audio.artillery',e,sim,p)
        this.trigger('audio.debris',e,sim,p)
        this.trigger('audio.concussion',e,sim,p)
      }
    }
  }
  frame(sim,p,dt,shelter){
    if(!sim||!this.sound.weaponsAudible)return
    this.machines.frame(sim,p,dt,shelter)
    this.ordnance.frame(sim,p,dt)
  }
  reset(){
    this.machines.reset()
    this.ordnance.reset()
    this.hearing.reset()
  }
}
